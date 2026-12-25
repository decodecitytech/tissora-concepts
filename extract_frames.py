"""Combine source clips at 1.8x speed and extract 12 fps web-optimized WebP frames."""

from __future__ import annotations

import argparse
import os
import shutil
import subprocess
import sys
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DEFAULT_CLIPS = [
    BASE_DIR / "Couple_exchanging.mp4",
    BASE_DIR / "wedding.mp4",
    BASE_DIR / "decorated_house.mp4",
    BASE_DIR / "Corporate_event.mp4",
]
DEFAULT_OUTPUT_DIR = BASE_DIR / "hero frames"


def find_ffmpeg() -> str:
    """Locate the ffmpeg executable on PATH, in WinGet, or via imageio-ffmpeg."""
    found = shutil.which("ffmpeg")
    if found:
        return found

    local_appdata = os.environ.get("LOCALAPPDATA")
    if local_appdata:
        winget_links = Path(local_appdata) / "Microsoft" / "WinGet" / "Links" / "ffmpeg.exe"
        if winget_links.is_file():
            return str(winget_links)
        packages_dir = Path(local_appdata) / "Microsoft" / "WinGet" / "Packages"
        if packages_dir.is_dir():
            matches = sorted(packages_dir.glob("Gyan.FFmpeg*/**/bin/ffmpeg.exe"))
            if matches:
                return str(matches[0])

    try:
        import imageio_ffmpeg

        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception as exc:
        raise RuntimeError("Could not find ffmpeg.") from exc


def clean_existing_frames(output_dir: Path, prefix: str) -> int:
    """Remove previously extracted image frames matching the prefix."""
    removed = 0
    for ext in ("png", "webp", "jpg", "jpeg"):
        for file_path in output_dir.glob(f"{prefix}*.{ext}"):
            if file_path.is_file():
                file_path.unlink()
                removed += 1
    return removed


def build_filter_complex(num_clips: int, speed: float, fps: float, sharpen: float) -> str:
    """Build an FFmpeg filter_complex that speeds up, concatenates, sharpens, and samples clips."""
    parts = [f"[{i}:v]setpts=PTS/{speed:g}[v{i}]" for i in range(num_clips)]
    concat_inputs = "".join(f"[v{i}]" for i in range(num_clips))
    sharpen_filter = f",cas=strength={sharpen:g}" if sharpen > 0 else ""
    parts.append(
        f"{concat_inputs}concat=n={num_clips}:v=1:a=0,"
        f"fps={fps:g}{sharpen_filter},format=bgra[out]"
    )
    return ";".join(parts)


def extract_combined_frames(
    clips: list[Path],
    output_dir: Path,
    speed: float,
    fps: float,
    quality: int,
    sharpen: float,
    prefix: str,
    lossless: bool = False,
) -> list[Path]:
    """Speed up and concatenate clips, then write numbered WebP frames."""
    for clip in clips:
        if not clip.is_file():
            raise FileNotFoundError(f"Input video not found: {clip}")
    if speed <= 0 or fps <= 0:
        raise ValueError("Speed and FPS must be positive.")
    if not 1 <= quality <= 100:
        raise ValueError("Quality must be between 1 and 100.")
    if not 0.0 <= sharpen <= 1.0:
        raise ValueError("Sharpen strength must be between 0.0 and 1.0.")

    ffmpeg_exe = find_ffmpeg()
    output_dir.mkdir(parents=True, exist_ok=True)
    removed = clean_existing_frames(output_dir, prefix)
    if removed:
        print(f"Removed {removed} existing '{prefix}*' files.")

    cmd = [ffmpeg_exe, "-hide_banner", "-loglevel", "warning", "-y"]
    for clip in clips:
        cmd.extend(["-i", str(clip)])

    filter_complex = build_filter_complex(len(clips), speed=speed, fps=fps, sharpen=sharpen)
    output_pattern = output_dir / f"{prefix}%04d.webp"
    codec_args = (
        ["-lossless", "1", "-quality", "50", "-compression_level", "3"]
        if lossless
        else ["-quality", str(quality), "-compression_level", "6", "-preset", "photo"]
    )
    cmd.extend(
        [
            "-filter_complex",
            filter_complex,
            "-map",
            "[out]",
            "-sws_flags",
            "lanczos+accurate_rnd+full_chroma_int+full_chroma_inp",
            "-c:v",
            "libwebp",
            *codec_args,
            "-start_number",
            "1",
            str(output_pattern),
        ]
    )

    mode_label = "WebP LOSSLESS" if lossless else f"WebP q={quality}"
    print(
        f"Processing {len(clips)} clips at {speed:g}x speed, {fps:g} fps "
        f"-> {output_dir} ({mode_label})..."
    )
    result = subprocess.run(cmd, check=False)
    if result.returncode != 0:
        raise RuntimeError(f"FFmpeg failed with exit code {result.returncode}")

    frames = sorted(output_dir.glob(f"{prefix}*.webp"))
    if not frames:
        raise RuntimeError("No frames were generated.")
    return frames


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI arguments."""
    parser = argparse.ArgumentParser(
        description="Speed up, concatenate, and extract high-quality WebP frames."
    )
    parser.add_argument(
        "-i",
        "--inputs",
        nargs="+",
        type=Path,
        default=DEFAULT_CLIPS,
        help="Ordered list of input video files",
    )
    parser.add_argument(
        "-o",
        "--output",
        type=Path,
        default=DEFAULT_OUTPUT_DIR,
        help=f"Output folder (default: {DEFAULT_OUTPUT_DIR})",
    )
    parser.add_argument("--speed", type=float, default=1.8, help="Playback speed multiplier (default: 1.8)")
    parser.add_argument("--fps", type=float, default=12.0, help="Output frames per second (default: 12)")
    parser.add_argument("--quality", type=int, default=98, help="WebP quality 1-100 (default: 98)")
    parser.add_argument(
        "--sharpen",
        type=float,
        default=0.45,
        help="Contrast Adaptive Sharpening strength 0.0-1.0 (default: 0.45)",
    )
    parser.add_argument(
        "--lossless",
        action="store_true",
        help="Encode bit-for-bit lossless WebP frames",
    )
    parser.add_argument("--prefix", default="frame_", help="Output filename prefix (default: frame_)")
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = parse_args(argv)
    frames = extract_combined_frames(
        clips=[p.resolve() for p in args.inputs],
        output_dir=args.output.resolve(),
        speed=args.speed,
        fps=args.fps,
        quality=args.quality,
        sharpen=args.sharpen,
        prefix=args.prefix,
        lossless=args.lossless,
    )
    total_mb = sum(f.stat().st_size for f in frames) / (1024 * 1024)
    print(
        f"Done: extracted {len(frames)} frames "
        f"({frames[0].name} .. {frames[-1].name}, {total_mb:.2f} MB total)."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())

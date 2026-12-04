"""Build the distributable skill ZIP from tracked skill material or a source archive."""
import argparse
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


def main():
    root = Path(__file__).resolve().parents[1]
    skill = root / "ink-and-motion"
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=root / "dist" / "ink-and-motion.zip")
    args = parser.parse_args()
    if not (skill / "SKILL.md").is_file():
        parser.error("Missing skill entrypoint")
    paths = []
    for path in sorted(skill.rglob("*")):
        parts = path.relative_to(skill).parts
        if path.is_file() and not any(part.startswith(".") or part in ("source-frames", "__pycache__") for part in parts):
            if path.is_symlink():
                parser.error(f"Resolve symlink before packaging: {path}")
            if path.resolve() == args.output.resolve():
                parser.error("Choose an output path outside the skill.")
            paths.append(path)
    if skill in args.output.resolve().parents:
        parser.error("Choose an output path outside the skill.")
    args.output.parent.mkdir(parents=True, exist_ok=True)
    with ZipFile(args.output, "w", compression=ZIP_DEFLATED) as archive:
        for path in paths:
            entry = ZipInfo(path.relative_to(root).as_posix(), (2020, 1, 1, 0, 0, 0))
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, path.read_bytes(), compress_type=ZIP_DEFLATED, compresslevel=7)
    print(f"{len(paths)} files packaged at {args.output}")


if __name__ == "__main__":
    main()

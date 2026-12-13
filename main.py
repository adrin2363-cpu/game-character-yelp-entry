# Your Game Character's One-Line Yelp Review of How You Play; writes output/entry.txt and /entry.txt.
#!/usr/bin/env python3
from pathlib import Path
import os

line = "★☆☆☆☆ He has died to this exact trap 47 times, calls it 'lag,' and just looted my only healing potion to sell it for a hat."
expected = line.encode("utf-8")
repo_dir = Path(__file__).resolve().parent
grader_dir = os.environ.get("MAKEFUN_OUTPUT_DIR") or "/output"


def write_or_verify(file_path: Path) -> None:
    try:
        file_path.write_bytes(expected)
    except OSError as write_error:
        try:
            if file_path.read_bytes() == expected:
                return
        except OSError as read_error:
            raise RuntimeError(f"Failed to write or verify {file_path}") from read_error
        raise RuntimeError(f"Failed to write or verify {file_path}") from write_error


(repo_dir / "output").mkdir(parents=True, exist_ok=True)
write_or_verify(repo_dir / "output" / "entry.txt")
write_or_verify(Path(grader_dir) / "entry.txt")
print(len(line))

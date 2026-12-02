"""Exercise the packaged facade together with its pinned SimpleKeypad driver."""
import os
from pathlib import Path
import subprocess
import tempfile

fixture = Path(__file__).resolve().parent
repo = fixture.parents[1]
with tempfile.TemporaryDirectory() as directory:
    root = Path(directory)
    for library in ["KEYPAD4X4", "simple-keypad"]:
        subprocess.run(["bsdtar", "-xf", repo / library / "src.7z", "-C", root], check=True)
    facade = root / "src/AilyKeypad"
    scanner = root / "src/SimpleKeypad"
    executable = root / "test-keypad"
    subprocess.run([
        os.environ.get("CXX", "c++"), "-std=c++11", "-Wall", "-I", fixture,
        "-I", facade, "-I", scanner, fixture / "test.cpp", facade / "keypad.cpp",
        scanner / "SimpleKeypad.cpp", "-o", executable,
    ], check=True)
    subprocess.run([executable], check=True)

"""Exercise the library's archived ESP32 driver with quadrature GPIO input."""
from pathlib import Path
from tempfile import TemporaryDirectory
import os
import subprocess

tests = Path(__file__).resolve().parent
archive = tests.parents[1] / "EncoderMotor" / "src.7z"
with TemporaryDirectory(dir=os.environ.get("TMPDIR")) as work:
    source = Path(work) / "src" / "encoder-motor"
    subprocess.run(["tar", "-xf", archive, "-C", work], check=True)
    binary = Path(work) / "encoder-motor-feedback"
    subprocess.run(["c++", "-std=c++17", "-pthread", "-I", tests, "-I", source,
                    tests / "feedback.cpp", source / "encoder_motor.cpp",
                    source / "motor.cpp", "-o", binary], check=True)
    subprocess.run([binary], check=True)

"""Run the B1 receive/initialization contract against the source archive installed by Builder."""
from pathlib import Path
import subprocess
import tempfile

tests = Path(__file__).resolve().parent
archive = tests.parents[1] / 'seekfree_b1_controller' / 'src.7z'
with tempfile.TemporaryDirectory() as directory:
    tmp = Path(directory)
    subprocess.run(['tar', '-xf', archive, '-C', tmp], check=True)
    can = tmp / 'src/can'
    sensor = tmp / 'src/photoelectricity'
    binary = tmp / 'receive-test'
    subprocess.run(['c++', '-std=c++17', '-I', tests, '-I', can, '-I', sensor,
                    tests / 'receive.cpp', can / 'seekfree_can.cpp',
                    sensor / 'seekfree_photoelectricity.cpp', '-o', binary], check=True)
    subprocess.run([binary], check=True)

"""Exercise GPIO41/40 with the drivers shipped in the two ESP32-S3 libraries."""
from pathlib import Path
from tempfile import TemporaryDirectory
import subprocess

tests = Path(__file__).resolve().parent
root = tests.parents[1]
for library, driver in [('m5stack_dinmeter', 'M5DinMeter'), ('m5stack_dial', 'M5Dial')]:
    with TemporaryDirectory() as directory:
        tmp = Path(directory)
        subprocess.run(['tar', '-xf', root / library / 'src.7z', '-C', tmp], check=True)
        source = tmp / 'src' / driver / 'utility'
        binary = tmp / 'quadrature'
        subprocess.run(['c++', '-std=c++17', '-DARDUINO=10819', '-DESP32',
                        '-DCONFIG_IDF_TARGET_ESP32S3', '-DICACHE_RAM_ATTR=',
                        '-I', tests, '-I', source, tests / 'quadrature.cpp',
                        source / 'Encoder.cpp', '-o', binary], check=True)
        subprocess.run([binary], check=True)
        print(f'{driver} GPIO41/40 passed')

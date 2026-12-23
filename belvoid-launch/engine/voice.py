"""Speaks the lines of a brief with Kokoro, an open voice model (Apache 2.0) that runs on this computer.

Reads JSON from standard input: {"voice": "af_heart", "speed": 1, "lines": [{"text": "...", "out": "/path/line.wav"}]}
KOKORO_HOME is the folder that holds kokoro-v1.0.onnx and voices-v1.0.bin.
"""
import json
import os
import sys
import wave

import numpy as np
from kokoro_onnx import Kokoro

job = json.load(sys.stdin)
home = os.environ["KOKORO_HOME"]
model = Kokoro(os.path.join(home, "kokoro-v1.0.onnx"), os.path.join(home, "voices-v1.0.bin"))
if job["voice"] not in model.get_voices():
    sys.exit(f'voice "{job["voice"]}" does not exist, use one of: {", ".join(model.get_voices())}')
language = "en-gb" if job["voice"].startswith("b") else "en-us"
for line in job["lines"]:
    samples, rate = model.create(line["text"], voice=job["voice"], speed=job["speed"], lang=language)
    loud = np.flatnonzero(np.abs(samples) > 0.01)
    samples = samples[max(0, loud[0] - rate // 50) : loud[-1] + rate // 12]
    # Every line gets the same loudness, so no scene is quieter than the next.
    spoken = samples[np.abs(samples) > 0.01]
    samples = np.clip(samples * 0.16 / np.sqrt(np.mean(spoken**2)), -0.95, 0.95)
    with wave.open(line["out"], "wb") as file:
        file.setnchannels(1)
        file.setsampwidth(2)
        file.setframerate(rate)
        file.writeframes((samples * 32767).astype("<i2").tobytes())

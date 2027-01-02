"""the ramp: 2.5 turns from the outer side up to the gallery at 8.05 m; shared with bake_bowl.py"""
import math
PI = math.pi
TOP, R0, R1, END = 8.05, 4.1, 9.3, 5 * PI + .5
def height(a): return TOP * min(1, a / (4.72 * PI))
def helix(n=16): return [k * PI * 2 / n for k in range(int(END / (PI * 2 / n)) + 1)] + [END]
def open_(a): return a > 4.5 * PI and abs(math.sin(a) * R1) < 2.75 and math.cos(a) < 0          # where the bridge leaves

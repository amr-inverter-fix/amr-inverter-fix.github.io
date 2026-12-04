# Seven-segment baseline (synthetic)

Synthetic glyphs only. Not a test of the Worker reader or of any real photo. Seed 20261204, 20 trials per glyph per level, 25 glyphs.

## Part 1: structure (exact)

- 25 of 128 segment states are a listed glyph; 103 are not.
- 24 of 25 glyphs have at least one glyph exactly one segment away; 26 such pairs.

| glyph | one segment away |
|---|---|
| 0 | 8 U |
| 1 | 7 |
| 2 | - |
| 3 | 9 |
| 4 | H |
| 5 | 6 9 |
| 6 | 5 8 E b |
| 7 | 1 |
| 8 | 0 6 9 A |
| 9 | 3 5 8 |
| A | 8 H P |
| b | 6 o t |
| C | E L |
| d | o |
| E | 6 C F t |
| F | E P |
| H | 4 A |
| L | C t |
| n | o r |
| o | b d n |
| P | A F |
| r | - n |
| t | E L b |
| U | 0 |
| - | r |

## Part 2: decoder under degradation

| level | correct | accuracy | one-segment confusions | unreadable |
|---|---|---|---|---|
| clean | 500/500 | 1.0000 | 0 | 0 |
| blur1 | 500/500 | 1.0000 | 0 | 0 |
| noise0.10 | 500/500 | 1.0000 | 0 | 0 |
| dim lit 0.6 | 480/500 | 0.9600 | 0 | 19 |
| ghost 0.35 | 500/500 | 1.0000 | 0 | 0 |
| dim lit 0.45 | 480/500 | 0.9600 | 0 | 20 |
| ghost 0.5 | 500/500 | 1.0000 | 0 | 0 |
| one dead segment chance 0.05 per lit segment | 409/500 | 0.8180 | 20 | 67 |
| one dead segment chance 0.10 per lit segment | 350/500 | 0.7000 | 43 | 92 |
| harder: lit 0.7 ghost 0.3 noise 0.15 | 499/500 | 0.9980 | 1 | 0 |
| hard: lit 0.55 ghost 0.35 noise 0.12 | 480/500 | 0.9600 | 0 | 20 |

Top confusions with a dead segment (chance 0.10 per lit segment):

- 3 read as ?: 8
- U read as ?: 8
- 0 read as ?: 7
- 6 read as ?: 7
- E read as ?: 7
- F read as ?: 7
- 2 read as ?: 6
- 9 read as ?: 6

Reading the numbers: global dimming, blur and noise alone do not make this decoder confuse glyphs. A failing segment does. Most of the time the result is a segment pattern that is not a listed glyph, so the decoder says ? (unreadable). Some of the time it is a real one-segment neighbour from part 1, and then the read is wrong without any warning. An all-lit 8 has no unlit segment to compare against, so in dim light it is unreadable rather than wrong. The decoder also says ? when nothing is lit or the nearest glyph is a tie.

Negative control (decoder samples the wrong places), clean accuracy: 0.0000

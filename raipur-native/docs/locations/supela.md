# Supela, Bhilai (`supela`)

The busy quarter north of the railway: Supela Chowk, also called Ghadi Chowk, Supela Market, Kohka Road, the long flyover of the GE Road and the underbridge to the township.

## What is real (OpenStreetMap through Overture Maps, release 2026-12-16)
- centre 81.3472 E, 21.2063 N, half side 520 m, moved 235 m to the west of the chowk so that the western ramp of the flyover lies inside
- the course of both halves of the flyover (2.1 km in all, about 1 km of it here), the service roads beside it, Kohka Road with its two halves, Garage Road and the roundabout
- the three tracks of the main line and the road that dips under them, also the height bars before the underbridge (their places are moved a few metres)
- outlines of 2,713 houses, names of chowk, market, hospital, gurudwara, park and police station

## Written sources
- The Hitavada, 11 July 2022: flyover 2.1 km, 16 m of road and 2.5 m for median and barriers https://www.thehitavada.com/Encyc/2022/7/11/One-lane-of-Supela-Chowk-flyover-to-open-by-July-end.html
- The Hitavada, 27 August 2022: parking under the spans https://www.thehitavada.com/Encyc/2022/8/27/Provisions-of-parking-within-flyover-spans-in-Supela-Power-House.html

## Estimates and own design
- height of the flyover (6.6 m), length of its ramp, number of piers, depth of the underbridge (4.9 m)
- the clock: the chowk is named after one, but no photo or description of it was found. Ours is a small pillar with four dials that show Indian time, our own drawing (`clock_small`, tools/kit_city.py)
- storeys, fronts and colours of all houses. Shops, hotels and the petrol pump carry invented names

## How it is made
`zones.json` `supela`: `fly` with `"cut": 1` (the deck runs over the edge of the map), `rail` with `"line": 1` (tracks without a station) and `dip`, `things` (single pieces set by hand), `dial` (hands of the clock).

Checks: `--zone=supela --drive=auto --from=-470_0.6_58_1.75 --way=-395_41,-284_20,-172_-1,-38_-22,110_-45,300_-68` drives over the flyover; `--from=274_0.6_128_0.22 --way=281_160,287_190,292_215,298_240,306_266,318_279,336_287` through the underbridge.

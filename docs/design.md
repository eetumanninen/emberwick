# Emberwick: design notes

## Story

The Beacon of Hallowmere guided sky-ships home for centuries. Its keeper, Oriel, never let the
flame rest, and the shadow it cast grew into the Hollow. The Hollow swallowed the flame and split it
three ways. Wick, the last spark left in the brazier, descends through the tower to reclaim the three
flames. Oriel guides Wick from the shrines and eventually admits the Hollow is his own shadow.
In the ending, the Beacon is relit and finally allowed to rest at dawn.

## World grid

Each cell is one screen. Rooms spanning several cells are shown by repeating their name.

```
        x0        x1          x2          x3          x4          x5          x6          x7
y0                            Canopy                  BEACON
y1   [MOTH]     Grove        Hall      Thorn Gate    Steps      Scrap Yard   Foundry ... Foundry
y2              Glowbog      Roots                   Well       Coolant                  Furnace
y3              Atrium       Roots                   Well       Coolant     Boiler     [WARDEN]
y4              Stacks ...   Stacks                  Seal of 3
y5                           Reading ... Reading     [HOLLOW]
y6                                       [ARCHIVIST]
```

## Critical path

1. **Beacon → Steps → Rustworks.** Beat the **Rust Warden** (it charges, leaps and sprays; it's stunned after hitting a wall). Reward: **Ember Dash** + flame 1.
2. **Dash across the Thornfield Gate** into Mossdeep. Fall into the Hungry Roots to get the **Root Claws**, then wall-jump out.
3. **Climb the Moth Grove wall** with claws. Beat **Mother Moth** (spore fans, dives, summons). Reward: **Moth Wings** (double jump) + flame 2.
4. **Double jump onto the Glowbog plateau** and drop into the Archive. Get **Anchor Fall** (slam) in the Stacks and slam through the plated floor.
5. Beat **the Archivist** (teleports, page rings, homing pages, book rain). Reward: **Prism Flame** + flame 3.
6. Return to the Steps, **slam through the plated floor** into the Beacon Well, and **prism-shatter** the crystal walls.
7. The **Seal of Three** opens. Face **the Hollow**.

## The Hollow (final boss)

180 HP over three phases (120 / 60 thresholds). Normal hits only chip it for 1 damage. It takes
1.5× damage while stunned, which happens after you break a Veil or all of its Anchors.

| Attack | Counter | Phases |
|---|---|---|
| Aimed bursts, spirals | Movement and positioning | 1–3 |
| Twin sweeping beams | Dash through them (dashing makes you invulnerable) | 1–3 |
| The Veil: shield plus orbiting crystals | Prism shots; double jump or ledges to reach them | 1–3 |
| Shadow Anchors: shield until anchors are destroyed | Ground slam on each anchor | 2–3 |
| The Tide: the floor floods with darkness | Stay off the floor: walls (claws), ledges, double jump | 2–3 |
| Quad rotating beams | Dash | 3 |
| Floor eruptions | Leave the marked half of the arena | 3 |

## Secrets: six Ember Shards

| Room | How to reach it |
|---|---|
| Foundry Floor | Fake wall at the top right |
| Scrap Yard | High ledge; needs double jump |
| Cold Canopy | Above Mossdeep Hall; needs double jump |
| The Stacks | Cracked wall at the top right |
| Boiler Run | Crystal wall at the top left; needs prism |
| Glowbog | Fake wall inside the root mass |

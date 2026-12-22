# Block people

Block characters for [Constructive 3D](https://github.com/constructive-io/constructive-3d) scenes: toy figures
of four parts that clip together, with faces, prints, hair, hats, poses and walking as settings. A project for
fun, kept apart from the engine. It is a Constructive 3D project: one asset package of its own and the scenes
that use it.

## Use it

The engine is not changed. Its command-line tool is told to load this package:

```sh
constructive-3d view scenes/street.c3d --use assets/block-people.mjs
constructive-3d render scenes/street.c3d --use assets/block-people.mjs --frames 0-0 --out out/street --gpu
```

`assets/block-people.mjs` is built from `src/` and is committed, so a scene runs without building anything.
After changing `src/`:

```sh
npm install
npm run build
```

## The node

`blockCharacter` makes one figure, standing on the ground about the origin and facing +z.

```constructive-3d
add /geo/walker blockCharacter
set kind vendor
set path [[-40, 9], [40, 9]]
expr /geo/walker/travel "$T * 0.8"
add geo
name walker
roughness 0.3
connect /geo/walker/geometry /obj/walker/geometry
```

Every character is the same shape: the same legs, body, arms, hands and head. What differs is colour, what is
drawn on the face and the body, and the pieces that clip on: hair, a hat, a beard.

| Setting | Meaning |
| --- | --- |
| `kind` | One of forty-three characters, each a set of the settings below: `pal`, `vendor`, `racer`, `wizard`, `pirate`, `astronaut` and the rest (`blockKinds` in `src/block.ts`). |
| `pose` | `stand`, `wave`, `cheer`, `walk`, `hold`, `point`, `dance`, `sit`, `shrug`. |
| `face`, `glasses`, `whiskers`, `extra` | What is drawn on the head. |
| `hair`, `hat` | What clips on the head. A hat takes the place of short hair. |
| `print` | What is drawn on the body. |
| `holds` | What is in its hand. |
| `height` | From the ground to the top of the head. It makes all of the figure larger or smaller. |
| `travel`, `stride` | How far it has walked and how long two steps are: the legs and arms swing with it. |
| `path` | A list of `[x, z]` points to walk along, there and back. `travel` says how far along it is, and it faces the way it goes. |
| `turns` | Turns of its joints laid over the pose: `head`, `armL`, `armR`, `legL`, `legR`. |
| `wrists` | How far each hand is turned about its wrist, in degrees. |
| `explode` | From 0 to 1, how far its four parts are drawn apart. |
| `skinColor`, `topColor`, `pantsColor`, `hairColor`, `hatColor` and others | Its colours. |

It gives `geometry`, the whole figure; `legs`, `body`, `head` and `headgear`, each part alone; and `glass`,
what is clear on it, such as a visor, for an object that is seen through.

## The scenes

- `scenes/street.c3d`: a San Francisco neighbourhood of Victorian houses with block characters walking its
  sidewalks and driving its streets. The streets' own people and traffic are switched off. A car is driven by
  seating a block character in it and moving the two together.

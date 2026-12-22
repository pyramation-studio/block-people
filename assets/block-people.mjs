// src/kit.ts
var Mesh;
var chance;
var made;
var mat4FromTRS;
var mat4Multiply;
var mat4Translate;
var setUp;
var tube;
function bind(kit) {
  ({ Mesh, chance, made, mat4FromTRS, mat4Multiply, mat4Translate, setUp, tube } = kit);
}

// src/block.ts
var setUp2 = (props, node, kinds, colors) => setUp(props, node, kinds, colors, "invalid-block-character");
var blockColors = {
  skinColor: "#f6cf45",
  hairColor: "#4a2f1d",
  hatColor: "#d8402f",
  color: "#e0452f",
  shirtColor: "#f6efe0",
  printColor: "#f6efe0",
  accentColor: "#f4c531",
  pantsColor: "#4a5a78",
  shoeColor: "#2b2e36",
  eyeColor: "#1f1a1c",
  mouthColor: "#7a2a2a",
  cheekColor: "#f08a8a",
  heldColor: "#e84a6a"
};
var blockJoints = ["head", "armL", "armR", "legL", "legR"];
var blockPoses = {
  stand: {},
  wave: { head: [0, 0, 5], armL: [0, 0, 150] },
  cheer: { head: [-8, 0, 0], armL: [0, 0, 152], armR: [0, 0, -152] },
  walk: { armL: [-26, 0, 9], armR: [26, 0, -9], legL: [22, 0, 0], legR: [-22, 0, 0] },
  hold: { armL: [-30, 0, 7] },
  point: { head: [0, -14, 0], armR: [-88, 0, -24] },
  dance: { head: [0, 0, -10], armL: [0, 0, 140], armR: [0, 0, -58], legL: [0, 0, 16], legR: [-10, 0, 0] },
  sit: { armL: [-24, 0, 9], armR: [-24, 0, -9], legL: [-88, 0, 4], legR: [-88, 0, -4] },
  shrug: { head: [0, 0, 8], armL: [-20, 0, 62], armR: [-20, 0, -62] }
};
var blockChoices = {
  pose: Object.keys(blockPoses),
  face: ["smile", "grin", "wink", "smirk", "grumpy", "surprised", "sleepy", "cheeky"],
  glasses: ["none", "round", "square", "shades", "patch"],
  whiskers: ["none", "moustache", "handlebar", "goatee", "beard", "stubble", "sideburns"],
  extra: ["none", "blush", "freckles", "lashes", "nose"],
  hair: ["short", "side", "bob", "long", "spiky", "bun", "curly", "ponytail", "mohawk", "pigtails", "afro", "none"],
  hat: ["none", "cap", "hardhat", "beanie", "chef", "tophat", "crown", "party", "bucket", "wizard", "helmet", "bow", "cowboy", "beret", "racer"],
  print: ["plain", "buttons", "stripes", "zigzag", "overalls", "tie", "bowtie", "star", "heart", "jacket", "apron", "badge", "check", "hoodie", "vest", "suit", "waistcoat", "pockets"],
  holds: ["none", "balloon", "flower", "lollipop", "mug", "flag", "icecream"]
};
var still = { travel: 0, stride: 0.9, explode: 0, wrists: 0 };
var usual = { height: 1.5, ...still };
var blockKinds = {
  pal: {
    about: "A friend in a red shirt with buttons, hair swept to one side, waving.",
    numbers: usual,
    choices: { pose: "wave", face: "smile", glasses: "square", hair: "side", print: "buttons" },
    colors: { color: "#d8372b", printColor: "#2a1d1c", pantsColor: "#5d646e", hairColor: "#4b2c1c" }
  },
  student: {
    about: "In a team jacket over a pale shirt and dark trousers, with a knowing look.",
    numbers: usual,
    choices: { pose: "stand", face: "smirk", whiskers: "stubble", hair: "spiky", print: "jacket" },
    colors: { color: "#d9412f", shirtColor: "#f3e3ea", printColor: "#f6efe0", accentColor: "#2a2430", pantsColor: "#1f2a52", hairColor: "#1c1a1e" }
  },
  knitter: {
    about: "In a green jumper with a zigzag knitted across it and white trousers, arms up.",
    numbers: usual,
    choices: { pose: "cheer", face: "grin", extra: "lashes", hair: "bob", print: "zigzag" },
    colors: { color: "#2fb84a", printColor: "#d9e8a6", pantsColor: "#f1efe8", shoeColor: "#d8d4c8", hairColor: "#1d1b1f" }
  },
  baker: {
    about: "In whites and an apron under a tall puffed hat, with a moustache.",
    numbers: usual,
    choices: { pose: "stand", face: "smile", whiskers: "moustache", hair: "short", hat: "chef", print: "apron" },
    colors: { color: "#f3f0e8", printColor: "#e9dcc0", accentColor: "#c9553a", hatColor: "#fbfaf5", pantsColor: "#3a3f4c", hairColor: "#8a4a22" }
  },
  builder: {
    about: "In a hard hat and overalls, frowning at the plans, a mug of tea in hand.",
    numbers: usual,
    choices: { pose: "hold", face: "grumpy", hair: "short", hat: "hardhat", print: "overalls", holds: "mug" },
    colors: { skinColor: "#9a6844", color: "#f08a24", pantsColor: "#3f5f93", accentColor: "#f4d23c", hatColor: "#f2c21c", heldColor: "#f3efe6", hairColor: "#241a16", shoeColor: "#6a4a2c" }
  },
  gardener: {
    about: "In green overalls and a wide hat with hair tied back, holding a flower.",
    numbers: usual,
    choices: { pose: "hold", face: "smile", extra: "blush", hair: "ponytail", hat: "bucket", print: "overalls", holds: "flower" },
    colors: { color: "#f3a23c", pantsColor: "#5a9c3f", accentColor: "#f4d23c", hatColor: "#1f6b4c", heldColor: "#f06aa0", hairColor: "#b0582a", shoeColor: "#5d4630" }
  },
  sailor: {
    about: "In a striped top and a white cap, winking.",
    numbers: usual,
    choices: { pose: "stand", face: "wink", whiskers: "beard", hair: "short", hat: "cap", print: "stripes" },
    colors: { color: "#f4f1ea", printColor: "#263c7a", hatColor: "#f6f4ee", pantsColor: "#263c7a", hairColor: "#2a1c16" }
  },
  royal: {
    about: "In purple with a gold star and a crown on long hair.",
    numbers: usual,
    choices: { pose: "stand", face: "smirk", hair: "long", hat: "crown", print: "star" },
    colors: { skinColor: "#c48a5e", color: "#6a3fa8", printColor: "#f4c531", hatColor: "#f4c531", accentColor: "#e0453f", pantsColor: "#3d2466", hairColor: "#2a1a14" }
  },
  clown: {
    about: "Curly orange hair, a red nose, a pointed hat, a bow tie and a balloon.",
    numbers: usual,
    choices: { pose: "hold", face: "grin", extra: "nose", hair: "curly", hat: "party", print: "bowtie", holds: "balloon" },
    colors: { color: "#38b6c4", printColor: "#f06aa0", accentColor: "#f4c531", hatColor: "#e0453f", pantsColor: "#f4c531", shoeColor: "#d8372b", hairColor: "#f07a1c", heldColor: "#e0453f" }
  },
  scientist: {
    about: "In a white coat and a tie, hair in a bun, round glasses, astonished by a result.",
    numbers: usual,
    choices: { pose: "shrug", face: "surprised", glasses: "round", hair: "bun", print: "tie" },
    colors: { skinColor: "#8a5a3c", color: "#f3f2ee", printColor: "#3f8fd8", shirtColor: "#cfe0f0", pantsColor: "#4b5563", hairColor: "#1c1716" }
  },
  rocker: {
    about: "Spiked hair, dark glasses and a star on a black shirt, mid dance.",
    numbers: usual,
    choices: { pose: "dance", face: "cheeky", glasses: "shades", hair: "spiky", print: "star" },
    colors: { color: "#26232b", printColor: "#f04a8c", pantsColor: "#5b2a86", shoeColor: "#f4f1ea", hairColor: "#3fc0d8" }
  },
  granny: {
    about: "Grey hair in a bun, glasses and a heart on a pink cardigan.",
    numbers: usual,
    choices: { pose: "wave", face: "smile", glasses: "round", extra: "lashes", hair: "bun", print: "heart" },
    colors: { color: "#f2a0b8", printColor: "#d8372b", pantsColor: "#7a6a8c", shoeColor: "#5a4a5c", hairColor: "#c9c9cf" }
  },
  kid: {
    about: "Small, with a larger head, freckles and a cap, holding a lollipop.",
    numbers: usual,
    choices: { pose: "hold", face: "grin", extra: "freckles", hair: "short", hat: "cap", print: "stripes", holds: "lollipop" },
    colors: { color: "#3f8fd8", printColor: "#f6efe0", hatColor: "#2f5fb8", pantsColor: "#e0a030", shoeColor: "#d8372b", hairColor: "#b8702c", heldColor: "#f04a8c" }
  },
  skier: {
    about: "In a bobble hat and a patterned jumper, long hair, cheering.",
    numbers: usual,
    choices: { pose: "cheer", face: "grin", extra: "blush", hair: "long", hat: "beanie", print: "zigzag" },
    colors: { color: "#2f5fb8", printColor: "#f6efe0", hatColor: "#e0453f", accentColor: "#f6efe0", pantsColor: "#2a2d36", hairColor: "#e8c46a" }
  },
  wizard: {
    about: "A tall pointed hat, long grey hair and a beard, a star on a midnight robe, pointing.",
    numbers: usual,
    choices: { pose: "point", face: "surprised", whiskers: "beard", hair: "long", hat: "wizard", print: "star" },
    colors: { color: "#2a2f6e", printColor: "#f4d23c", hatColor: "#2a2f6e", accentColor: "#f4d23c", pantsColor: "#2a2f6e", shoeColor: "#5a3a24", hairColor: "#d8d8de" }
  },
  explorer: {
    about: "A domed helmet, a khaki jacket and a moustache, planting a flag.",
    numbers: usual,
    choices: { pose: "hold", face: "smirk", whiskers: "handlebar", hair: "short", hat: "helmet", print: "jacket", holds: "flag" },
    colors: { color: "#b89a5e", shirtColor: "#f1ead6", printColor: "#8a7240", accentColor: "#5a4a2a", hatColor: "#efe8d2", pantsColor: "#7a6a44", shoeColor: "#4a3220", hairColor: "#7a3c1c", heldColor: "#e0453f" }
  },
  vendor: {
    about: "In pink stripes and a cap, hair to one side, selling ice cream with a wink.",
    numbers: usual,
    choices: { pose: "hold", face: "wink", hair: "side", hat: "cap", print: "stripes", holds: "icecream" },
    colors: { skinColor: "#7a4a30", color: "#f6efe0", printColor: "#f28ab0", hatColor: "#f28ab0", pantsColor: "#f6efe0", shoeColor: "#f28ab0", hairColor: "#1c1514", heldColor: "#f6c1d6" }
  },
  runner: {
    about: "In a vest with a badge and shorts-blue legs, hair tied back, in mid stride.",
    numbers: { ...usual, travel: 1e-3 },
    choices: { pose: "walk", face: "grin", extra: "lashes", hair: "ponytail", print: "badge" },
    colors: { skinColor: "#b87a50", color: "#f4d23c", printColor: "#26232b", accentColor: "#e0453f", pantsColor: "#2f5fb8", shoeColor: "#f6efe0", hairColor: "#2a1a14" }
  },
  sleeper: {
    about: "Half asleep in heart pyjamas with untidy hair, holding a mug.",
    numbers: usual,
    choices: { pose: "hold", face: "sleepy", whiskers: "stubble", hair: "afro", print: "heart", holds: "mug" },
    colors: { color: "#a8c8f0", printColor: "#f28ab0", pantsColor: "#a8c8f0", shoeColor: "#f6efe0", hairColor: "#8a5a2c", heldColor: "#f4d23c" }
  },
  firefighter: {
    about: "In a red helmet and a dark coat with bright bands, with a big moustache.",
    numbers: usual,
    choices: { pose: "stand", face: "smile", whiskers: "handlebar", hair: "short", hat: "helmet", print: "vest" },
    colors: { color: "#2b2d33", printColor: "#f4d23c", accentColor: "#d9dde2", hatColor: "#d8372b", pantsColor: "#2b2d33", hairColor: "#7a3c1c" }
  },
  officer: {
    about: "In a dark blue uniform with a badge, a peaked cap and dark glasses.",
    numbers: usual,
    choices: { pose: "point", face: "grumpy", glasses: "shades", hair: "short", hat: "cap", print: "badge" },
    colors: { color: "#2a3f7a", printColor: "#f4d23c", accentColor: "#2a3f7a", hatColor: "#1f2c56", pantsColor: "#1f2c56", hairColor: "#2a1c16" }
  },
  doctor: {
    about: "In a white coat over a green shirt and tie, with round glasses and hair in a ponytail.",
    numbers: usual,
    choices: { pose: "wave", face: "smile", glasses: "round", extra: "lashes", hair: "ponytail", print: "suit" },
    colors: { skinColor: "#c48a5e", color: "#f3f2ee", shirtColor: "#bfe3d0", printColor: "#2f8f6a", accentColor: "#d8372b", pantsColor: "#3f8f8a", hairColor: "#1c1716" }
  },
  pirate: {
    about: "A patch over one eye, a black beard, a striped shirt and a red beret pulled down.",
    numbers: usual,
    choices: { pose: "shrug", face: "grin", glasses: "patch", whiskers: "beard", hair: "long", hat: "beret", print: "stripes" },
    colors: { color: "#f4f1ea", printColor: "#b8322a", hatColor: "#b8322a", pantsColor: "#4a3524", shoeColor: "#1f1a18", hairColor: "#1c1716" }
  },
  cowboy: {
    about: "In a wide hat, a checked shirt and blue jeans, unshaven.",
    numbers: usual,
    choices: { pose: "stand", face: "smirk", whiskers: "stubble", hair: "short", hat: "cowboy", print: "check" },
    colors: { color: "#c9442f", printColor: "#f1e6c8", hatColor: "#8a5a30", accentColor: "#3a2416", pantsColor: "#3f5f93", shoeColor: "#5a3a24", hairColor: "#5a3a1c" }
  },
  astronaut: {
    about: "In a white suit and helmet with a badge on the chest, astonished.",
    numbers: usual,
    choices: { pose: "wave", face: "surprised", extra: "freckles", hair: "short", hat: "helmet", print: "badge" },
    colors: { color: "#eef0f2", printColor: "#2f5fb8", accentColor: "#f4d23c", hatColor: "#eef0f2", pantsColor: "#eef0f2", shoeColor: "#9aa3ad", hairColor: "#b0582a" }
  },
  farmer: {
    about: "In blue overalls over a checked-red shirt and a straw hat, with sideburns, holding a flower.",
    numbers: usual,
    choices: { pose: "hold", face: "smile", whiskers: "sideburns", hair: "short", hat: "bucket", print: "overalls", holds: "flower" },
    colors: { color: "#c9442f", pantsColor: "#3f5f93", accentColor: "#d9dde2", hatColor: "#e2c26a", heldColor: "#f4d23c", shoeColor: "#5a3a24", hairColor: "#c9a24a" }
  },
  pilot: {
    about: "In a dark suit and tie, a cap and dark glasses, with a neat moustache.",
    numbers: usual,
    choices: { pose: "stand", face: "smirk", glasses: "shades", whiskers: "moustache", hair: "short", hat: "cap", print: "suit" },
    colors: { skinColor: "#9a6844", color: "#1f2c56", shirtColor: "#f3f2ee", printColor: "#1f1a18", accentColor: "#f4d23c", hatColor: "#1f2c56", pantsColor: "#1f2c56", hairColor: "#1c1716" }
  },
  professor: {
    about: "Bald, with a white beard, square glasses and a bow tie, explaining something.",
    numbers: usual,
    choices: { pose: "point", face: "surprised", glasses: "square", whiskers: "beard", hair: "none", print: "bowtie" },
    colors: { color: "#7a5a3a", shirtColor: "#f1ead6", printColor: "#b8322a", accentColor: "#f4d23c", pantsColor: "#4a4032", hairColor: "#e4e4e8" }
  },
  lumberjack: {
    about: "Broad, in a checked shirt and a woollen hat, with a full beard.",
    numbers: usual,
    choices: { pose: "stand", face: "grumpy", whiskers: "beard", hair: "short", hat: "beanie", print: "check" },
    colors: { color: "#b8322a", printColor: "#1f1a18", hatColor: "#2b2d33", accentColor: "#b8322a", pantsColor: "#3f4f6a", shoeColor: "#6a4a2c", hairColor: "#7a3c1c" }
  },
  mime: {
    about: "White-faced in black and white stripes and a beret, blushing, hands spread.",
    numbers: usual,
    choices: { pose: "shrug", face: "surprised", extra: "blush", hair: "bob", hat: "beret", print: "stripes" },
    colors: { skinColor: "#f4f1ea", color: "#f4f1ea", printColor: "#1f1a18", hatColor: "#1f1a18", pantsColor: "#1f1a18", hairColor: "#1f1a18", cheekColor: "#e0453f" }
  },
  king: {
    about: "A crown, a great brown beard and a red robe with a gold star.",
    numbers: usual,
    choices: { pose: "stand", face: "grin", whiskers: "beard", hair: "long", hat: "crown", print: "star" },
    colors: { color: "#b8322a", printColor: "#f4c531", hatColor: "#f4c531", accentColor: "#3f8fd8", pantsColor: "#7a1f1a", hairColor: "#7a4a22" }
  },
  detective: {
    about: "In a long tan coat and a brown hat, square glasses and a moustache, pointing at a clue.",
    numbers: usual,
    choices: { pose: "point", face: "smirk", glasses: "square", whiskers: "moustache", hair: "short", hat: "bucket", print: "jacket" },
    colors: { skinColor: "#c48a5e", color: "#b89a5e", shirtColor: "#f1ead6", printColor: "#7a6238", accentColor: "#4a3a20", hatColor: "#6a4a2c", pantsColor: "#b89a5e", shoeColor: "#3a2416", hairColor: "#2a1c16" }
  },
  painter: {
    about: "In a paint-marked apron and a beret, with a goatee.",
    numbers: usual,
    choices: { pose: "hold", face: "wink", whiskers: "goatee", hair: "side", hat: "beret", print: "apron", holds: "lollipop" },
    colors: { color: "#3f8fd8", printColor: "#f1ead6", accentColor: "#f04a8c", hatColor: "#26232b", pantsColor: "#4a4032", hairColor: "#26232b", heldColor: "#2fb84a" }
  },
  singer: {
    about: "Pigtails with a bow, long lashes and a heart on a bright top, dancing.",
    numbers: usual,
    choices: { pose: "dance", face: "grin", extra: "lashes", hair: "pigtails", hat: "bow", print: "heart" },
    colors: { skinColor: "#7a4a30", color: "#f04a8c", printColor: "#f6efe0", accentColor: "#f4d23c", pantsColor: "#38b6c4", shoeColor: "#f6efe0", hairColor: "#1c1514" }
  },
  grandpa: {
    about: "White sideburns and a moustache of them, round glasses and a buttoned cardigan.",
    numbers: usual,
    choices: { pose: "wave", face: "smile", glasses: "round", whiskers: "sideburns", hair: "none", print: "buttons" },
    colors: { color: "#5a7a5a", printColor: "#2a3a2a", pantsColor: "#8a7a5a", shoeColor: "#4a3a2a", hairColor: "#e4e4e8" }
  },
  magician: {
    about: "A top hat, a curled moustache and a bow tie on a dark suit, arms wide.",
    numbers: usual,
    choices: { pose: "cheer", face: "wink", whiskers: "handlebar", hair: "short", hat: "tophat", print: "bowtie" },
    colors: { color: "#26232b", shirtColor: "#f6efe0", printColor: "#d8372b", accentColor: "#d8372b", hatColor: "#26232b", pantsColor: "#26232b", hairColor: "#1c1716" }
  },
  biker: {
    about: "A mohawk, dark glasses, a goatee and a black jacket.",
    numbers: usual,
    choices: { pose: "stand", face: "grumpy", glasses: "shades", whiskers: "goatee", hair: "mohawk", print: "jacket" },
    colors: { color: "#26232b", shirtColor: "#f6efe0", printColor: "#8a8f98", accentColor: "#d9dde2", pantsColor: "#3f4f6a", shoeColor: "#1f1a18", hairColor: "#d8372b" }
  },
  librarian: {
    about: "Hair in a bun, square glasses and long lashes, in a hooded top, with a mug.",
    numbers: usual,
    choices: { pose: "hold", face: "smile", glasses: "square", extra: "lashes", hair: "bun", print: "hoodie", holds: "mug" },
    colors: { skinColor: "#8a5a3c", color: "#8a5aa8", printColor: "#6a3f8a", accentColor: "#f6efe0", pantsColor: "#4a4a5a", hairColor: "#1c1716", heldColor: "#f6efe0" }
  },
  barista: {
    about: "A big round head of curls, round glasses, a goatee and an apron, handing over a mug.",
    numbers: usual,
    choices: { pose: "hold", face: "grin", glasses: "round", whiskers: "goatee", hair: "afro", print: "apron", holds: "mug" },
    colors: { skinColor: "#b87a50", color: "#f3f2ee", printColor: "#3f6a4a", accentColor: "#f4d23c", pantsColor: "#2b2d33", hairColor: "#2a1a14", heldColor: "#f6efe0" }
  },
  racer: {
    about: "In a red helmet with a visor, a white top with a round emblem and red trousers.",
    numbers: usual,
    choices: { pose: "stand", face: "smirk", hair: "none", hat: "racer", print: "badge" },
    colors: { color: "#f3f0e6", printColor: "#2f9f5a", accentColor: "#d8372b", hatColor: "#d8372b", pantsColor: "#d8372b", shoeColor: "#b82a20" }
  },
  waiter: {
    about: "In a black waistcoat over a white shirt with a bow tie, hair neatly parted.",
    numbers: usual,
    choices: { pose: "hold", face: "smile", hair: "side", print: "waistcoat", holds: "mug" },
    colors: { color: "#1f1d22", shirtColor: "#f6f4ee", printColor: "#1f1d22", accentColor: "#c9ccd2", pantsColor: "#1f1d22", hairColor: "#1c1716", heldColor: "#f6f4ee" }
  },
  worker: {
    about: "In a blue work jacket with two chest pockets, curly dark hair and a few days of stubble, laughing.",
    numbers: usual,
    choices: { pose: "stand", face: "grin", whiskers: "stubble", hair: "curly", print: "pockets" },
    colors: { color: "#2456c8", shirtColor: "#cfdcec", printColor: "#1b3f96", accentColor: "#d8842a", pantsColor: "#4a4e55", hairColor: "#1c1b1f" }
  },
  gentleman: {
    about: "All in black: a tall hat, a full beard, a waistcoat and a worried brow.",
    numbers: usual,
    choices: { pose: "stand", face: "grumpy", whiskers: "beard", hair: "short", hat: "tophat", print: "waistcoat" },
    colors: { color: "#1f1d22", shirtColor: "#f6f4ee", printColor: "#1f1d22", accentColor: "#c9a24a", hatColor: "#1f1d22", pantsColor: "#1f1d22", hairColor: "#1c1b1f" }
  },
  robot: {
    about: "Not a person at all: grey all over with a star for a badge, no hair and wide eyes.",
    numbers: usual,
    choices: { pose: "shrug", face: "surprised", hair: "none", print: "badge" },
    colors: { skinColor: "#aab4be", color: "#7f8b97", printColor: "#3fc0d8", accentColor: "#f4d23c", pantsColor: "#5c6670", shoeColor: "#3c444c", eyeColor: "#13262c", mouthColor: "#13262c", cheekColor: "#3fc0d8" }
  }
};
var pw = (c, e) => Math.sign(c) * Math.abs(c) ** e;
var at = (m, [x, y, z]) => [m[0] * x + m[1] * y + m[2] * z + m[3], m[4] * x + m[5] * y + m[6] * z + m[7], m[8] * x + m[9] * y + m[10] * z + m[11]];
function skin(mesh, m, point, nu, nv, color, skip) {
  const first = mesh.positions.length / 3, points = [], normals = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i < nu; i++) {
    points.push(at(m, point(i / nu, j / nv)));
    normals.push([0, 0, 0]);
  }
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      if (skip?.(i, j)) continue;
      const a = j * nu + i, c = j * nu + (i + 1) % nu, b = a + nu, d = c + nu;
      for (const [p, q, r] of [[a, b, c], [c, b, d]]) {
        const u = [points[q][0] - points[p][0], points[q][1] - points[p][1], points[q][2] - points[p][2]], v = [points[r][0] - points[p][0], points[r][1] - points[p][1], points[r][2] - points[p][2]];
        const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
        if (Math.hypot(n[0], n[1], n[2]) < 1e-14) continue;
        for (const k of [p, q, r]) {
          normals[k][0] += n[0];
          normals[k][1] += n[1];
          normals[k][2] += n[2];
        }
        mesh.indices.push(first + p, first + q, first + r);
      }
    }
  }
  for (let j = 0; j <= nv; j++) {
    const row = points.slice(j * nu, j * nu + nu);
    if (row.every((p) => Math.hypot(p[0] - row[0][0], p[1] - row[0][1], p[2] - row[0][2]) < 1e-9)) {
      const sum = normals.slice(j * nu, j * nu + nu).reduce((s, n) => [s[0] + n[0], s[1] + n[1], s[2] + n[2]], [0, 0, 0]);
      for (let i = 0; i < nu; i++) normals[j * nu + i] = [...sum];
    }
  }
  points.forEach((p, k) => {
    const n = normals[k], size = Math.hypot(n[0], n[1], n[2]);
    mesh.positions.push(...p);
    mesh.normals.push(...size > 1e-14 ? [n[0] / size, n[1] / size, n[2] / size] : [0, 1, 0]);
    mesh.colors.push(...color);
  });
}
var blockAt = (rx, ry, rz, e, taper = 0, round = e) => (u, v) => {
  const lat = (v - 0.5) * Math.PI, lon = u * 2 * Math.PI, c = pw(Math.cos(lat), e), y = pw(Math.sin(lat), e);
  return [rx * (1 + taper * y) * c * pw(Math.cos(lon), round), ry * y, rz * c * pw(Math.sin(lon), round)];
};
function block(mesh, m, radii, e, color, taper = 0, fine = 1, round = e) {
  skin(mesh, m, blockAt(radii[0], radii[1], radii[2], e, taper, round), Math.round(28 * fine), Math.round(16 * fine), color);
}
var ball = (mesh, m, radii, color) => skin(mesh, m, blockAt(radii[0], radii[1], radii[2], 1), 16, 10, color);
function extrude(mesh, m, shape, half, middle, color, leave) {
  const round = [], n = shape.length;
  shape.forEach((p, i) => {
    const a = shape[(i + n - 1) % n], b = shape[(i + 1) % n], before = Math.atan2(p[1] - a[1], p[0] - a[0]), after = Math.atan2(b[1] - p[1], b[0] - p[0]);
    const bend = Math.abs((after - before + 3 * Math.PI) % (2 * Math.PI) - Math.PI);
    round.push(p);
    if (bend > 0.5) round.push(p);
  });
  const xs = [-half, -half, -half, half, half, half];
  skin(mesh, m, (u, v) => {
    const row = Math.round(v * 5), [z, y] = row === 0 || row === 5 ? middle : round[Math.round(u * round.length) % round.length];
    return [xs[row], y, z];
  }, round.length, 5, color, leave && ((i, j) => j === 2 && leave(round[i], round[(i + 1) % round.length])));
}
function cone(mesh, m, radius, height, color, lean = [0, 0, 0]) {
  skin(mesh, m, (u, v) => {
    const r = radius * (1 - v), a = u * 2 * Math.PI;
    return [r * Math.cos(a) + lean[0] * v * v, height * v, r * Math.sin(a) + lean[2] * v * v];
  }, 16, 6, color);
}
var frontOf = (rx, ry, rz, e, taper = 0, round = e) => (x, y, lift) => {
  const wide = rx * (1 + taper * Math.max(-1, Math.min(1, y / ry)));
  const level = Math.max(1e-6, 1 - Math.abs(y / ry) ** (2 / e)) ** (e / round);
  return [x, y, rz * Math.max(1e-6, level - Math.abs(x / wide) ** (2 / round)) ** (round / 2) + lift];
};
var Drawing = class {
  constructor(mesh, m, front, unit) {
    this.mesh = mesh;
    this.m = m;
    this.front = front;
    this.unit = unit;
  }
  corner(p, layer) {
    const lift = this.unit * 6e-3 * layer, d = this.unit * 0.01;
    const here = this.front(p[0], p[1], lift), dx = this.front(p[0] + d, p[1], lift), dy = this.front(p[0], p[1] + d, lift);
    const a = at(this.m, here), b = at(this.m, dx), c = at(this.m, dy);
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], size = Math.hypot(n[0], n[1], n[2]) || 1;
    return { p: a, n: [n[0] / size, n[1] / size, n[2] / size] };
  }
  /** Triangles of flat points, each wound either way. */
  fill(triangles, color, layer) {
    const small = [], limit = this.unit * 0.16, far = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
    const cut = (a, b, c, depth) => {
      if (depth > 4 || Math.max(far(a, b), far(b, c), far(c, a)) <= limit) {
        small.push([a, b, c]);
        return;
      }
      const ab = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], bc = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2], ca = [(c[0] + a[0]) / 2, (c[1] + a[1]) / 2];
      cut(a, ab, ca, depth + 1);
      cut(ab, b, bc, depth + 1);
      cut(ca, bc, c, depth + 1);
      cut(ab, bc, ca, depth + 1);
    };
    for (const [a, b, c] of triangles) cut(a, b, c, 0);
    for (const triangle of small) {
      const [a, b, c] = triangle, turn = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      if (Math.abs(turn) < 1e-12) continue;
      const first = this.mesh.positions.length / 3;
      for (const point of turn > 0 ? [a, b, c] : [a, c, b]) {
        const { p, n } = this.corner(point, layer);
        this.mesh.positions.push(...p);
        this.mesh.normals.push(...n);
        this.mesh.colors.push(...color);
      }
      this.mesh.indices.push(first, first + 1, first + 2);
    }
  }
  /** A shape that can be seen whole from `middle`: a fan of triangles from it to the points round it. */
  fan(middle, round, color, layer = 1) {
    this.fill(round.map((p, i) => [middle, p, round[(i + 1) % round.length]]), color, layer);
  }
  /** An oval. */
  disc(cx, cy, rx, ry, color, layer = 1, sides = 20) {
    this.fan([cx, cy], Array.from({ length: sides }, (_, i) => [cx + rx * Math.cos(i / sides * 2 * Math.PI), cy + ry * Math.sin(i / sides * 2 * Math.PI)]), color, layer);
  }
  /** A line of some width through points, with round ends. */
  line(points, width, color, layer = 1, round = true) {
    const triangles = [], side = (i) => {
      const a = points[Math.max(0, i - 1)], b = points[Math.min(points.length - 1, i + 1)], long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      return [-(b[1] - a[1]) / long * width / 2, (b[0] - a[0]) / long * width / 2];
    };
    for (let i = 0; i < points.length - 1; i++) {
      const s = side(i), t = side(i + 1), a = points[i], b = points[i + 1];
      const a0 = [a[0] + s[0], a[1] + s[1]], a1 = [a[0] - s[0], a[1] - s[1]], b0 = [b[0] + t[0], b[1] + t[1]], b1 = [b[0] - t[0], b[1] - t[1]];
      triangles.push([a0, a1, b0], [b0, a1, b1]);
    }
    this.fill(triangles, color, layer);
    if (round) for (const end of [points[0], points[points.length - 1]]) this.disc(end[0], end[1], width / 2, width / 2, color, layer, 10);
  }
  /** A rectangle, cut into strips so that it bends with the surface. */
  box(x0, y0, x1, y1, color, layer = 1) {
    const nx = 10, ny = 6, triangles = [];
    for (let i = 0; i < nx; i++) {
      for (let j = 0; j < ny; j++) {
        const xa = x0 + (x1 - x0) * i / nx, xb = x0 + (x1 - x0) * (i + 1) / nx, ya = y0 + (y1 - y0) * j / ny, yb = y0 + (y1 - y0) * (j + 1) / ny;
        triangles.push([[xa, ya], [xb, ya], [xb, yb]], [[xa, ya], [xb, yb], [xa, yb]]);
      }
    }
    this.fill(triangles, color, layer);
  }
};
var curve = (cx, cy, rx, ry, from, to, steps = 12) => Array.from({ length: steps + 1 }, (_, i) => {
  const a = (from + (to - from) * i / steps) * Math.PI / 180;
  return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
});
var star = (cx, cy, r) => Array.from({ length: 10 }, (_, i) => {
  const a = (90 + i * 36) * Math.PI / 180, far = i % 2 ? r * 0.45 : r;
  return [cx + far * Math.cos(a), cy + far * Math.sin(a)];
});
var WHITE = [0.97, 0.97, 0.95];
function drawFace(draw, w, h, face, extra, glasses, whiskers, tones) {
  const eye = tones.eye, X = 0.3 * w, Y = 0.1 * h, r = 0.075 * w, lineW = 0.04 * w;
  const open = (side, big = 1) => {
    draw.disc(side * X, Y, r * big, r * 1.25 * big, eye, 2);
    draw.disc(side * X + r * 0.3 * big, Y + r * 0.45 * big, r * 0.32 * big, r * 0.32 * big, WHITE, 3, 10);
  };
  const shut = (side, up) => draw.line(curve(side * X, Y + (up ? -r * 0.5 : r * 0.4), r * 1.25, r * 1.1, up ? 20 : 200, up ? 160 : 340, 8), lineW, eye, 2);
  const brow = (side, lift, tilt) => draw.line([[side * (X - r * 1.5), Y + r * (2.5 + lift) - side * tilt * r * 0], [side * (X + r * 1.5), Y + r * (2.5 + lift)]].map(([x, y], i) => [x, y + (i === 0 ? -tilt : tilt) * r * 0.55]), lineW, tones.hair, 2);
  const smile = (wide = 0.3, deep = 0.2, y = -0.3) => draw.line(curve(0, y * h + deep * h, wide * w, deep * h, 205, 335, 14), lineW, eye, 2);
  const mouthOpen = (wide, deep) => {
    const top = -0.3 * h, lip = curve(0, top, wide * w, deep * h, 180, 360, 16);
    draw.fan([0, top - deep * h * 0.4], lip, tones.mouth, 2);
    draw.box(-wide * w * 0.72, top - deep * h * 0.3, wide * w * 0.72, top, WHITE, 3);
    draw.disc(0, top - deep * h * 0.72, wide * w * 0.42, deep * h * 0.24, tones.cheek, 3, 12);
  };
  const tongue = () => {
    draw.disc(0.1 * w, -0.44 * h, 0.085 * w, 0.1 * h, tones.cheek, 3, 12);
  };
  if (glasses !== "shades") {
    if (face === "wink" || face === "cheeky") {
      open(-1);
      shut(1, true);
    } else if (face === "sleepy") {
      shut(-1, false);
      shut(1, false);
    } else if (face === "surprised") {
      open(-1, 1.2);
      open(1, 1.2);
    } else {
      open(-1);
      open(1);
    }
  }
  if (face === "smile") smile();
  if (face === "grin") mouthOpen(0.3, 0.3);
  if (face === "wink") smile(0.28, 0.22);
  if (face === "cheeky") {
    smile(0.3, 0.2);
    tongue();
  }
  if (face === "smirk") {
    draw.line([[-0.2 * w, -0.34 * h], [0, -0.36 * h], [0.16 * w, -0.31 * h], [0.27 * w, -0.22 * h]], lineW, eye, 2);
    brow(-1, 0, 0);
    brow(1, 0.9, 0.3);
  }
  if (face === "grumpy") {
    draw.line(curve(0, -0.52 * h, 0.24 * w, 0.14 * h, 25, 155, 12), lineW, eye, 2);
    for (const side of [-1, 1]) draw.line([[side * (X - r * 1.6), Y + r * 1.75], [side * (X + r * 1.5), Y + r * 2.9]], lineW * 1.2, tones.hair, 2);
  }
  if (face === "surprised") {
    draw.disc(0, -0.38 * h, 0.1 * w, 0.13 * h, tones.mouth, 2, 16);
    brow(-1, 1.3, 0.15);
    brow(1, 1.3, -0.15);
  }
  if (face === "sleepy") smile(0.16, 0.1, -0.36);
  if (extra === "blush") for (const side of [-1, 1]) draw.disc(side * 0.52 * w, -0.2 * h, 0.11 * w, 0.085 * h, tones.cheek, 1, 14);
  if (extra === "freckles") for (const side of [-1, 1]) for (const [dx, dy] of [[0, 0], [0.09, 0.05], [-0.08, 0.06]]) draw.disc(side * (0.5 + dx) * w, (-0.16 + dy) * h, 0.022 * w, 0.022 * w, tones.freckle, 1, 8);
  if (extra === "lashes" && glasses !== "shades") {
    for (const side of [-1, 1]) for (const [dx, dy] of [[1, 1.5], [1.5, 0.9]]) draw.line([[side * (X + r * 0.6), Y + r * 0.9], [side * (X + r * dx * 1.2), Y + r * dy * 1.2]], lineW * 0.7, eye, 2);
  }
  if (glasses === "round") {
    for (const side of [-1, 1]) draw.line(curve(side * X, Y, r * 2, r * 2, 0, 360, 24), lineW * 0.7, tones.eye, 4, false);
    draw.line([[-X + r * 2, Y + r * 0.3], [X - r * 2, Y + r * 0.3]], lineW * 0.7, tones.eye, 4, false);
  }
  if (glasses === "square") {
    for (const side of [-1, 1]) draw.line([[side * X - r * 2, Y - r * 1.5], [side * X + r * 2, Y - r * 1.5], [side * X + r * 2, Y + r * 1.7], [side * X - r * 2, Y + r * 1.7], [side * X - r * 2, Y - r * 1.5]], lineW * 0.8, tones.eye, 4);
    draw.line([[-X + r * 2, Y + r * 0.4], [X - r * 2, Y + r * 0.4]], lineW * 0.8, tones.eye, 4, false);
  }
  if (glasses === "shades") {
    for (const side of [-1, 1]) {
      draw.fan([side * X, Y], [...curve(side * X, Y, r * 2.2, r * 1.7, 180, 360, 12), [side * X + r * 2.2, Y + r * 1.1], [side * X - r * 2.2, Y + r * 1.1]], tones.eye, 4);
      draw.line([[side * X - r * 1.2, Y + r * 0.55], [side * X - r * 0.2, Y + r * 0.55]], lineW * 0.6, [0.5, 0.52, 0.58], 5);
    }
    draw.box(-X + r * 2, Y + r * 0.6, X - r * 2, Y + r * 1.1, tones.eye, 4);
  }
  if (glasses === "patch") {
    draw.disc(X, Y, r * 2.1, r * 2.1, tones.eye, 4);
    draw.line([[-0.98 * w, Y + r * 4.2], [X, Y + r * 1.2], [0.98 * w, Y - r * 0.6]], lineW * 0.9, tones.eye, 4, false);
  }
  const stubble = [0, 1, 2].map((i) => tones.skin[i] * 0.62 + tones.hair[i] * 0.38);
  if (whiskers === "moustache" || whiskers === "goatee" || whiskers === "beard") {
    for (const side of [-1, 1]) draw.line(curve(side * 0.17 * w, -0.2 * h, 0.17 * w, 0.09 * h, side > 0 ? 180 : 0, side > 0 ? 350 : -170, 10), lineW * 1.9, tones.hair, 3);
  }
  if (whiskers === "handlebar") {
    for (const side of [-1, 1]) draw.line([[0, -0.2 * h], [side * 0.16 * w, -0.25 * h], [side * 0.32 * w, -0.24 * h], [side * 0.42 * w, -0.14 * h], [side * 0.4 * w, -0.04 * h]], lineW * 1.7, tones.hair, 3);
  }
  if (whiskers === "goatee") draw.disc(0, -0.66 * h, 0.17 * w, 0.17 * h, tones.hair, 1, 14);
  if (whiskers === "stubble") {
    for (let i = -8; i <= 8; i++) {
      for (let j = 0; j < 6; j++) {
        const x = (i + j % 2 * 0.5) * 0.095 * w, y = (-0.86 + j * 0.13) * h, across = Math.abs(x) / w;
        if (across > 0.8 || across < 0.36 && y > -0.62 * h && y < -0.24 * h || y > (-0.16 + across * 0.5) * h || (x / (0.8 * w)) ** 2 + ((y + 0.1 * h) / (0.84 * h)) ** 2 > 1) continue;
        draw.disc(x, y, 0.02 * w, 0.02 * w, stubble, 1, 6);
      }
    }
  }
  if (whiskers === "sideburns") {
    for (const side of [-1, 1]) draw.box(side * 0.62 * w, -0.42 * h, side * 0.92 * w, 0.4 * h, tones.hair, 1);
    for (const side of [-1, 1]) draw.line(curve(side * 0.17 * w, -0.2 * h, 0.17 * w, 0.09 * h, side > 0 ? 180 : 0, side > 0 ? 350 : -170, 10), lineW * 1.9, tones.hair, 3);
  }
}
function drawPrint(draw, w, h, print, tones) {
  const ink = tones.print, accent = tones.accent;
  if (print === "buttons") {
    draw.line([[0, -0.95 * h], [0, 0.78 * h]], 0.035 * w, ink, 1, false);
    for (const y of [0.45, 0.1, -0.25, -0.6]) draw.disc(0.09 * w, y * h, 0.045 * w, 0.045 * w, WHITE, 2, 10);
    for (const side of [-1, 1]) draw.line([[0, 0.78 * h], [side * 0.26 * w, 0.93 * h]], 0.04 * w, ink, 2);
  }
  if (print === "stripes") for (const y of [0.52, 0.12, -0.28, -0.68]) draw.box(-0.99 * w, (y - 0.09) * h, 0.99 * w, (y + 0.09) * h, ink, 1);
  if (print === "zigzag") {
    for (const y of [0.22, -0.2]) {
      draw.line(Array.from({ length: 9 }, (_, i) => [(-0.8 + i * 0.2) * w, (y + (i % 2 ? 0.14 : -0.14)) * h]), 0.11 * w, ink, 1);
    }
  }
  if (print === "overalls") {
    draw.box(-0.99 * w, -0.99 * h, 0.99 * w, -0.42 * h, tones.pants, 1);
    draw.box(-0.52 * w, -0.5 * h, 0.52 * w, 0.3 * h, tones.pants, 1);
    for (const side of [-1, 1]) {
      draw.line([[side * 0.42 * w, 0.24 * h], [side * 0.52 * w, 0.9 * h]], 0.16 * w, tones.pants, 1, false);
      draw.disc(side * 0.42 * w, 0.2 * h, 0.06 * w, 0.06 * w, accent, 2, 12);
    }
    draw.line([[-0.24 * w, -0.02 * h], [-0.24 * w, -0.26 * h], [0.24 * w, -0.26 * h], [0.24 * w, -0.02 * h], [-0.24 * w, -0.02 * h]], 0.03 * w, accent, 2);
  }
  if (print === "tie" || print === "bowtie") {
    draw.fan([0, 0.7 * h], [[-0.36 * w, 0.95 * h], [0.36 * w, 0.95 * h], [0, 0.3 * h]], tones.shirt, 1);
  }
  if (print === "tie") {
    draw.fan([0, 0.62 * h], [[-0.09 * w, 0.72 * h], [0.09 * w, 0.72 * h], [0.06 * w, 0.52 * h], [-0.06 * w, 0.52 * h]], ink, 2);
    draw.fan([0, 0], [[-0.06 * w, 0.52 * h], [0.06 * w, 0.52 * h], [0.14 * w, -0.34 * h], [0, -0.52 * h], [-0.14 * w, -0.34 * h]], ink, 2);
  }
  if (print === "bowtie") {
    for (const side of [-1, 1]) draw.fan([side * 0.16 * w, 0.6 * h], [[0, 0.6 * h], [side * 0.32 * w, 0.76 * h], [side * 0.32 * w, 0.44 * h]], ink, 2);
    draw.disc(0, 0.6 * h, 0.07 * w, 0.07 * w, accent, 3, 12);
    for (const y of [0.12, -0.3]) draw.disc(0, y * h, 0.06 * w, 0.06 * w, accent, 2, 12);
  }
  if (print === "star") draw.fan([0, 0.02 * h], star(0, 0.02 * h, 0.46 * w), ink, 1);
  if (print === "heart") {
    for (const side of [-1, 1]) draw.disc(side * 0.17 * w, 0.14 * h, 0.2 * w, 0.2 * w, ink, 1, 16);
    draw.fan([0, 0], [[-0.35 * w, 0.06 * h], [0.35 * w, 0.06 * h], [0, -0.4 * h]], ink, 1);
  }
  if (print === "jacket") {
    draw.box(-0.26 * w, -0.99 * h, 0.26 * w, 0.92 * h, tones.shirt, 1);
    for (const side of [-1, 1]) {
      draw.line([[side * 0.3 * w, -0.96 * h], [side * 0.3 * w, 0.5 * h], [side * 0.46 * w, 0.9 * h]], 0.09 * w, ink, 2);
      for (const y of [0.2, -0.2, -0.6]) draw.disc(side * 0.44 * w, y * h, 0.04 * w, 0.04 * w, accent, 2, 10);
      draw.line([[side * 0.56 * w, -0.5 * h], [side * 0.8 * w, -0.38 * h]], 0.05 * w, ink, 2);
    }
    for (const y of [-0.82, -0.94]) draw.box(-0.99 * w, (y - 0.03) * h, -0.31 * w, (y + 0.03) * h, ink, 2);
    for (const y of [-0.82, -0.94]) draw.box(0.31 * w, (y - 0.03) * h, 0.99 * w, (y + 0.03) * h, ink, 2);
  }
  if (print === "apron") {
    draw.box(-0.72 * w, -0.99 * h, 0.72 * w, 0.32 * h, ink, 1);
    for (const side of [-1, 1]) draw.line([[side * 0.5 * w, 0.3 * h], [side * 0.3 * w, 0.92 * h]], 0.1 * w, ink, 1, false);
    draw.line([[-0.3 * w, -0.3 * h], [-0.3 * w, -0.62 * h], [0.3 * w, -0.62 * h], [0.3 * w, -0.3 * h], [-0.3 * w, -0.3 * h]], 0.035 * w, accent, 2);
  }
  if (print === "check") {
    for (const x of [-0.66, -0.22, 0.22, 0.66]) draw.box((x - 0.07) * w, -0.99 * h, (x + 0.07) * w, 0.95 * h, ink, 1);
    for (const y of [-0.66, -0.22, 0.22, 0.66]) draw.box(-0.99 * w, (y - 0.07) * h, 0.99 * w, (y + 0.07) * h, ink, 1);
  }
  if (print === "hoodie") {
    draw.fan([0, -0.62 * h], [[-0.5 * w, -0.9 * h], [0.5 * w, -0.9 * h], [0.38 * w, -0.36 * h], [-0.38 * w, -0.36 * h]], ink, 1);
    draw.line(curve(0, 0.98 * h, 0.4 * w, 0.3 * h, 200, 340, 12), 0.06 * w, ink, 1);
    for (const side of [-1, 1]) {
      draw.line([[side * 0.1 * w, 0.7 * h], [side * 0.12 * w, 0.22 * h]], 0.035 * w, accent, 2);
      draw.disc(side * 0.12 * w, 0.2 * h, 0.035 * w, 0.035 * w, accent, 2, 8);
    }
  }
  if (print === "vest") {
    for (const side of [-1, 1]) draw.box(side * 0.5 * w - 0.1 * w, -0.99 * h, side * 0.5 * w + 0.1 * w, 0.95 * h, ink, 1);
    draw.box(-0.99 * w, -0.5 * h, 0.99 * w, -0.28 * h, ink, 1);
    for (const side of [-1, 1]) draw.box(side * 0.5 * w - 0.035 * w, -0.99 * h, side * 0.5 * w + 0.035 * w, 0.95 * h, accent, 2);
    draw.box(-0.99 * w, -0.43 * h, 0.99 * w, -0.35 * h, accent, 2);
  }
  if (print === "suit") {
    draw.fan([0, 0.5 * h], [[-0.36 * w, 0.95 * h], [0.36 * w, 0.95 * h], [0, -0.2 * h]], tones.shirt, 1);
    draw.fan([0, 0.62 * h], [[-0.08 * w, 0.72 * h], [0.08 * w, 0.72 * h], [0.055 * w, 0.54 * h], [-0.055 * w, 0.54 * h]], ink, 2);
    draw.fan([0, 0.2 * h], [[-0.055 * w, 0.54 * h], [0.055 * w, 0.54 * h], [0.1 * w, 0.02 * h], [0, -0.12 * h], [-0.1 * w, 0.02 * h]], ink, 2);
    draw.line([[0, -0.2 * h], [0, -0.98 * h]], 0.03 * w, accent, 1, false);
    for (const y of [-0.42, -0.7]) draw.disc(0.08 * w, y * h, 0.04 * w, 0.04 * w, accent, 2, 10);
    draw.line([[-0.78 * w, 0.22 * h], [-0.46 * w, 0.22 * h]], 0.05 * w, accent, 1, false);
  }
  if (print === "waistcoat") {
    draw.fan([0, 0.4 * h], [[-0.4 * w, 0.95 * h], [0.4 * w, 0.95 * h], [0.16 * w, -0.6 * h], [0, -0.78 * h], [-0.16 * w, -0.6 * h]], tones.shirt, 1);
    for (const side of [-1, 1]) draw.fan([side * 0.14 * w, 0.62 * h], [[0, 0.62 * h], [side * 0.28 * w, 0.76 * h], [side * 0.28 * w, 0.48 * h]], ink, 2);
    draw.disc(0, 0.62 * h, 0.06 * w, 0.06 * w, ink, 3, 10);
    for (const y of [0.3, 0.05, -0.2, -0.45]) draw.disc(0, y * h, 0.04 * w, 0.04 * w, accent, 2, 10);
    draw.line([[-0.72 * w, -0.2 * h], [-0.42 * w, -0.2 * h]], 0.05 * w, tones.shirt, 1, false);
  }
  if (print === "pockets") {
    draw.box(-0.24 * w, -0.99 * h, 0.24 * w, 0.92 * h, tones.shirt, 1);
    for (const side of [-1, 1]) {
      draw.line([[side * 0.28 * w, 0.9 * h], [side * 0.5 * w, 0.62 * h], [side * 0.28 * w, 0.5 * h]], 0.05 * w, ink, 2);
      draw.box(side * 0.6 * w - 0.22 * w, 0.02 * h, side * 0.6 * w + 0.22 * w, 0.4 * h, ink, 1);
      draw.box(side * 0.6 * w - 0.25 * w, 0.32 * h, side * 0.6 * w + 0.25 * w, 0.46 * h, accent, 2);
      draw.disc(side * 0.6 * w, 0.39 * h, 0.035 * w, 0.035 * w, ink, 3, 8);
      draw.box(side * 0.99 * w - (side > 0 ? 0.68 * w : 0), -0.52 * h, side * 0.99 * w + (side < 0 ? 0.68 * w : 0), -0.38 * h, accent, 1);
    }
  }
  if (print === "badge") {
    draw.disc(0.42 * w, 0.34 * h, 0.2 * w, 0.2 * w, ink, 1, 18);
    draw.fan([0.42 * w, 0.34 * h], star(0.42 * w, 0.34 * h, 0.14 * w), accent, 2);
    draw.box(-0.99 * w, -0.8 * h, 0.99 * w, -0.64 * h, ink, 1);
  }
}
function hairShell(mesh, m, head, e, color, front, back, narrow, grow, sweep = 0) {
  const inner = blockAt(head[0] * 0.99, head[1] * 0.99, head[2] * 0.99, e, 0, 1), outer = blockAt(head[0] * grow[0], head[1], head[2] * grow[2], e, 0, 1), rows = 15, rise = (Math.max(1.44, grow[1]) - 1) * head[1];
  skin(mesh, m, (u, t) => {
    const facing = (1 + Math.cos((u - 0.25) * 2 * Math.PI)) / 2, side = Math.sin((u - 0.25) * 2 * Math.PI);
    const low = back + (front - back) * facing ** narrow + sweep * side * facing;
    const row = Math.round(t * rows);
    if (row === 0) return inner(u, low);
    const up = Math.max(0, row - 2) / (rows - 2), p = outer(u, low + (1 - low) * up);
    return [p[0], p[1] + rise * Math.sin(up * Math.PI / 2) ** 2, p[2]];
  }, 40, rows, color);
}
function blockParts(props, node) {
  const { read, tone, pick, invalid } = setUp2(props, node, blockKinds, blockColors);
  const pose = { ...blockPoses[pick("pose", blockChoices.pose)] };
  const travel = read("travel", -1e7, 1e7), stride = read("stride", 0.1, 8);
  let path;
  if (props.path !== void 0) {
    const given = props.path;
    if (!Array.isArray(given) || given.length < 2 || !given.every((point) => Array.isArray(point) && point.length === 2 && point.every(Number.isFinite))) return invalid("path must be a list of at least two [x, z] points");
    path = given;
  }
  if ((pick("pose", blockChoices.pose) === "walk" || path) && travel !== 0) {
    const swing = Math.cos(travel / stride * Math.PI * 2);
    Object.assign(pose, { armL: [-30 * swing, 0, 9], armR: [30 * swing, 0, -9], legL: [26 * swing, 0, 0], legR: [-26 * swing, 0, 0] });
  }
  if (props.turns !== void 0) {
    const turns = props.turns;
    if (typeof turns !== "object" || turns === null || Array.isArray(turns)) return invalid("turns must be an object of joints, each with its turns about x, y and z");
    for (const [joint, turn2] of Object.entries(turns)) {
      if (!blockJoints.includes(joint)) return invalid(`turns has no joint ${joint}: there are ${blockJoints.join(", ")}`);
      if (!Array.isArray(turn2) || turn2.length !== 3 || !turn2.every((angle) => typeof angle === "number" && Math.abs(angle) <= 360)) return invalid(`turns.${joint} must be three numbers of degrees`);
      pose[joint] = turn2;
    }
  }
  const face = pick("face", blockChoices.face), extra = pick("extra", blockChoices.extra), glasses = pick("glasses", blockChoices.glasses), whiskers = pick("whiskers", blockChoices.whiskers), hair = pick("hair", blockChoices.hair), hat = pick("hat", blockChoices.hat);
  const print = pick("print", blockChoices.print), holds = pick("holds", blockChoices.holds);
  const tones = {};
  for (const name of Object.keys(blockColors)) tones[name.replace(/Color$/, "")] = tone(name);
  tones.top = tones.color;
  tones.freckle = [tones.skin[0] * 0.72, tones.skin[1] * 0.56, tones.skin[2] * 0.46];
  const s = read("height", 0.3, 3) / 0.932, big = 1, wide = 1;
  const hipY = 0.166, plateY = 0.305, bw = 0.1885, bh = 0.17, bd = 0.104, bodyY = 0.51, taper = -0.114, neckY = 0.68;
  const hw = 0.135, hh = 0.112, hd = 0.135, headE = 0.42, bodyE = 0.13;
  const parts = { legs: new Mesh(), body: new Mesh(), head: new Mesh(), headgear: new Mesh() }, clear = new Mesh();
  const apart = read("explode", 0, 1), lifted = (by) => mat4FromTRS({ translate: [0, by * apart * 0.13 * s, 0], scale: [s, s, s] });
  let mesh = parts.legs, root = lifted(0);
  const turn = (joint, otherwise = [0, 0, 0]) => [...pose[joint] ?? otherwise];
  const legD = 0.104, legWide = 0.098, toe = 0.178, toeHigh = 0.075;
  const legShape = [[toe, -hipY], [toe, -hipY + toeHigh], [legD, -hipY + toeHigh], ...curve(0, 0, legD, legD, 0, 180, 16), [-legD, -hipY]];
  for (const side of [1, -1]) {
    const leg = mat4Multiply(root, mat4FromTRS({ translate: [side * 0.105, hipY, 0], rotate: turn(side > 0 ? "legL" : "legR") }));
    extrude(mesh, leg, legShape, legWide, [0.02, -hipY + 0.04], tones.pants);
  }
  block(mesh, mat4Multiply(root, mat4Translate(0, hipY - 0.02, 0)), [0.012, 0.07, 0.07], 0.4, tones.pants);
  block(mesh, mat4Multiply(root, mat4Translate(0, plateY, 0)), [0.21, 0.035, 0.104], 0.14, tones.pants);
  for (const side of [1, -1]) block(mesh, mat4Multiply(root, mat4Translate(side * 0.105, plateY + 0.055, 0)), [0.064, 0.022, 0.064], 0.3, tones.pants, 0, 1, 1);
  mesh = parts.body;
  root = lifted(1);
  const body = mat4Multiply(root, mat4Translate(0, bodyY, 0));
  block(mesh, body, [bw, bh, bd], bodyE, tones.top, taper, 1.3);
  drawPrint(new Drawing(mesh, body, frontOf(bw, bh, bd, bodyE, taper), bw), bw, bh, print, tones);
  const hands = {}, wrists = read("wrists", -180, 180) * Math.PI / 180, held = holds !== "none";
  for (const side of [1, -1]) {
    const name = side > 0 ? "armL" : "armR";
    const arm = mat4Multiply(root, mat4FromTRS({ translate: [side * 0.218, 0.615, 0], rotate: turn(name, [0, 0, side * 7]) }));
    const turned = wrists + (held && side > 0 ? Math.PI / 2 : 0), twist = [Math.cos(turned), Math.sin(turned)];
    const elbow = [0, -0.11, -0.012], end = [0, -0.2, 0.05], along = [0, -0.5, 0.866], across = [0, 0.866, 0.5];
    ball(mesh, arm, [0.06, 0.06, 0.06], tones.top);
    const bent = Array.from({ length: 13 }, (_, i) => {
      const t = i / 12, a = 1 - t, mix = (k) => a * a * 0 + 2 * a * t * elbow[k] + t * t * end[k];
      return [0, mix(1), mix(2)];
    });
    tube(mesh, bent.map((p) => at(arm, p)), 0.058 * s, tones.top, 20);
    tube(mesh, [-0.02, 0.045].map((far) => at(arm, [0, end[1] + along[1] * far, end[2] + along[2] * far])), 0.036 * s, tones.skin, 14);
    const palm = [0, end[1] + along[1] * 0.1, end[2] + along[2] * 0.1];
    skin(mesh, arm, (u, v) => {
      const a = (-50 + 280 * v) * Math.PI / 180, section = u * 2 * Math.PI, closed = Math.min(1, Math.sin(v * Math.PI) * 24);
      const out = 0.058 + 0.02 * Math.cos(section) * closed, deep = 0.05 * Math.sin(section) * closed;
      const flat = out * Math.cos(a), x = flat * twist[1] - deep * twist[0] * side, over = flat * twist[0] * side + deep * twist[1];
      return [palm[0] + x, palm[1] - along[1] * out * Math.sin(a) + across[1] * over, palm[2] - along[2] * out * Math.sin(a) + across[2] * over];
    }, 16, 26, tones.skin);
    hands[name] = at(arm, palm);
  }
  block(mesh, mat4Multiply(root, mat4Translate(0, neckY + 0.012, 0)), [0.064, 0.028, 0.064], 0.3, tones.top, 0, 1, 1);
  mesh = parts.head;
  root = lifted(2);
  const headAt = (from) => mat4Multiply(mat4Multiply(from, mat4FromTRS({ translate: [0, neckY, 0], rotate: turn("head") })), mat4Translate(0, hh + 0.028, 0));
  const headM = headAt(root);
  block(mesh, mat4Multiply(headM, mat4Translate(0, hh + 0.018, 0)), [0.064, 0.02, 0.064], 0.3, tones.skin, 0, 1, 1);
  block(mesh, mat4Multiply(headM, mat4Translate(0, -hh - 0.012, 0)), [0.088, 0.018, 0.088], 0.5, tones.skin, 0, 1, 1);
  const head = [hw, hh, hd];
  block(mesh, headM, head, headE, tones.skin, 0, 1.5, 1);
  drawFace(new Drawing(mesh, headM, frontOf(hw, hh, hd, headE, 0, 1), hw), hw, hh, face, extra, glasses, whiskers, tones);
  if (extra === "nose") ball(mesh, mat4Multiply(headM, mat4Translate(0, -0.08 * hh, hd * 1.02)), [0.07 * big, 0.07 * big, 0.07 * big], [0.86, 0.16, 0.14]);
  mesh = parts.headgear;
  const gearM = headAt(lifted(3.3));
  if (whiskers === "beard") {
    skin(mesh, gearM, (u, t) => {
      const facing = (1 + Math.cos((u - 0.25) * 2 * Math.PI)) / 2, top = (-0.05 - 0.5 * facing ** 3) * hh, row = Math.round(t * 8);
      const a = u * 2 * Math.PI, thick = 1.06 + 0.16 * facing, drop = (1 + 0.5 * facing) * hh;
      const ring = (scale, y) => [hw * scale * Math.cos(a), y, hd * scale * Math.sin(a) + (scale > 1.02 ? hd * 0.1 * facing : 0)];
      if (row === 0) return ring(0.98, top);
      if (row <= 2) return ring(thick, top);
      if (row <= 4) return ring(thick, top - (top + drop) * 0.6);
      if (row <= 6) return ring(thick * 0.8, -drop);
      return ring(0.3, -drop);
    }, 36, 8, tones.hair);
  }
  const on = (x, y, z) => mat4Multiply(gearM, mat4Translate(x * hw, y * hh, z * hd));
  const hatted = hat !== "none" && hat !== "bow";
  if (["chef", "tophat", "crown", "party", "wizard", "cowboy", "beret"].includes(hat)) block(mesh, on(0, 1.2, 0), [0.078, 0.03, 0.078], 0.4, tones.hat, 0, 1, 1);
  const hangs = hair === "long" || hair === "bob" || hair === "ponytail" || hair === "pigtails";
  if (hair !== "none" && (!hatted || hangs)) {
    const grow = [1.13, 1.12, 1.13];
    if (hair === "short" || hair === "spiky" || hair === "bun" || hair === "ponytail" || hair === "curly" || hair === "pigtails" || hair === "mohawk" || hair === "afro") hairShell(mesh, gearM, head, headE, tones.hair, 0.8, 0.4, 2, grow);
    if (hair === "side") hairShell(mesh, gearM, head, headE, tones.hair, 0.76, 0.4, 2, [1.14, 1.14, 1.14], 0.22);
    if (hair === "bob") hairShell(mesh, gearM, head, headE, tones.hair, 0.78, 0.2, 7, [1.2, 1.12, 1.2]);
    if (hair === "long") {
      hairShell(mesh, gearM, head, headE, tones.hair, 0.78, 0.2, 7, [1.18, 1.12, 1.18]);
      block(mesh, on(0, -0.9, -0.72), [hw * 0.98, hh * 1.05, hd * 0.42], 0.5, tones.hair);
    }
    if (hair === "ponytail") {
      ball(mesh, on(0, 0.35, -1.12), [0.05 * big, 0.05 * big, 0.05 * big], tones.accent);
      block(mesh, mat4Multiply(on(0, -0.2, -1.3), mat4FromTRS({ rotate: [18, 0, 0] })), [0.06 * big, 0.14 * big, 0.055 * big], 0.8, tones.hair);
    }
    if (hair === "pigtails") {
      for (const side of [-1, 1]) {
        ball(mesh, on(side * 1.15, 0.1, -0.2), [0.03 * big, 0.03 * big, 0.03 * big], tones.accent);
        block(mesh, mat4Multiply(on(side * 1.4, -0.35, -0.2), mat4FromTRS({ rotate: [0, 0, side * 16] })), [0.05 * big, 0.1 * big, 0.05 * big], 0.8, tones.hair);
      }
    }
    if (!hatted) {
      if (hair === "mohawk") block(mesh, on(0, 1.36, -0.1), [hw * 0.2, hh * 0.5, hd * 1.02], 0.7, tones.hair);
      if (hair === "afro") ball(mesh, on(0, 0.62, -0.22), [hw * 1.5, hh * 1.4, hd * 1.4], tones.hair);
      if (hair === "side") block(mesh, mat4Multiply(on(0.12, 1.24, 0.5), mat4FromTRS({ rotate: [14, 0, -14] })), [hw * 0.82, hh * 0.24, hd * 0.56], 0.75, tones.hair);
      if (hair === "spiky") {
        for (let i = 0; i < 9; i++) {
          const x = (i % 3 - 1) * 0.5 + (chance(i, 1) - 0.5) * 0.2, z = (Math.floor(i / 3) - 1) * 0.5 + (chance(i, 2) - 0.5) * 0.2;
          cone(mesh, mat4Multiply(on(x, 1.22 - 0.2 * Math.hypot(x, z), z), mat4FromTRS({ rotate: [z * 38, 0, -x * 38] })), 0.07 * big, 0.14 * big, tones.hair);
        }
      }
      if (hair === "bun") ball(mesh, on(0, 1.5, -0.3), [0.085 * big, 0.08 * big, 0.085 * big], tones.hair);
      if (hair === "curly") {
        for (let i = 0; i < 26; i++) {
          const a = chance(i, 3) * 2 * Math.PI, up = 0.15 + chance(i, 4) * 0.85, out = Math.sqrt(1 - up * up * 0.8), x = Math.cos(a) * out, z = Math.sin(a) * out;
          if (z > 0.45 && up < 0.72) continue;
          const size = (0.06 + chance(i, 5) * 0.03) * big;
          ball(mesh, on(x * 1.08, up * 1.36, z * 1.08), [size, size, size], tones.hair);
        }
      }
    }
  }
  const rim = (v) => pw(Math.sin((v - 0.5) * Math.PI), headE);
  if (hat === "cap") {
    hairShell(mesh, gearM, head, 0.55, tones.hat, 0.67, 0.5, 1.6, [1.16, 1.5, 1.16]);
    block(mesh, mat4Multiply(on(0, 0.66, 1.62), mat4FromTRS({ rotate: [4, 0, 0] })), [hw * 0.98, 0.012, hd * 0.78], 0.7, tones.hat);
  }
  if (hat === "hardhat") {
    hairShell(mesh, gearM, head, 0.7, tones.hat, 0.68, 0.64, 1, [1.2, 1.3, 1.2]);
    block(mesh, on(0, 0.6, 0.12), [hw * 1.3, 0.016 * big, hd * 1.42], 0.85, tones.hat);
    block(mesh, on(0, 1.38, 0), [hw * 0.14, hh * 0.14, hd * 0.9], 0.8, tones.hat);
  }
  if (hat === "beanie") {
    hairShell(mesh, gearM, head, 0.75, tones.hat, 0.7, 0.6, 1, [1.19, 1.3, 1.19]);
    block(mesh, on(0, 0.62, 0), [hw * 1.2, hh * 0.2, hd * 1.2], 0.6, tones.accent);
    ball(mesh, on(0, 1.62, 0), [0.06, 0.06, 0.06], tones.accent);
  }
  if (hat === "chef") {
    block(mesh, on(0, 1.12, 0), [hw * 0.84, hh * 0.42, hd * 0.9], 0.45, tones.hat);
    for (let i = 0; i < 6; i++) ball(mesh, on(Math.cos(i * Math.PI / 3) * 0.6, 1.72, Math.sin(i * Math.PI / 3) * 0.66), [hw * 0.5, hh * 0.44, hd * 0.52], tones.hat);
    ball(mesh, on(0, 1.86, 0), [hw * 0.62, hh * 0.44, hd * 0.64], tones.hat);
  }
  if (hat === "tophat") {
    block(mesh, on(0, 0.9, 0), [hw * 1.22, 0.018 * big, hd * 1.3], 0.9, tones.hat);
    block(mesh, on(0, 1.5, 0), [hw * 0.8, hh * 0.62, hd * 0.86], 0.3, tones.hat);
    block(mesh, on(0, 1.06, 0), [hw * 0.83, hh * 0.12, hd * 0.89], 0.3, tones.accent);
  }
  if (hat === "crown") {
    block(mesh, on(0, 1, 0), [hw * 0.74, hh * 0.2, hd * 0.8], 0.6, tones.hat);
    for (let i = 0; i < 6; i++) {
      const x = Math.cos((i + 0.5) * Math.PI / 3) * 0.6, z = Math.sin((i + 0.5) * Math.PI / 3) * 0.66;
      cone(mesh, on(x, 1.08, z), 0.045 * big, 0.085 * big, tones.hat);
      ball(mesh, on(x, 1.08 + 0.085 * big / hh, z), [0.018 * big, 0.018 * big, 0.018 * big], tones.accent);
    }
  }
  if (hat === "party") {
    const tilted = mat4Multiply(on(0.2, 0.86, 0), mat4FromTRS({ rotate: [0, 0, -10] }));
    cone(mesh, tilted, hw * 0.5, hh * 1.5, tones.hat);
    ball(mesh, tilted, [hw * 0.52, hh * 0.07, hw * 0.52], tones.accent);
    ball(mesh, mat4Multiply(tilted, mat4Translate(0, hh * 1.5, 0)), [0.04 * big, 0.04 * big, 0.04 * big], tones.accent);
  }
  if (hat === "bucket") {
    hairShell(mesh, gearM, head, headE, tones.hat, 0.7, 0.64, 1, [1.19, 1.2, 1.19]);
    block(mesh, on(0, rim(0.68) * 1.3, 0), [hw * 1.5, 0.02 * big, hd * 1.6], 0.95, tones.hat);
  }
  if (hat === "wizard") {
    block(mesh, on(0, 0.82, 0), [hw * 1.5, 0.02 * big, hd * 1.6], 0.95, tones.hat);
    cone(mesh, on(0, 0.84, 0), hw * 0.86, hh * 3, tones.hat, [0, 0, -hd * 1.1]);
    block(mesh, on(0, 0.98, 0), [hw * 0.84, hh * 0.1, hd * 0.92], 0.9, tones.accent);
  }
  if (hat === "helmet") {
    hairShell(mesh, gearM, head, 0.8, tones.hat, 0.72, 0.64, 1, [1.2, 1.36, 1.2]);
    block(mesh, on(0, 0.62, 0.1), [hw * 1.34, 0.02 * big, hd * 1.52], 0.95, tones.hat);
  }
  if (hat === "cowboy") {
    skin(mesh, on(0, 0.84, 0), (u, v) => {
      const a = u * 2 * Math.PI, lat = (v - 0.5) * Math.PI, out = Math.cos(lat), x = hw * 1.85 * out * Math.cos(a);
      return [x, 0.012 * big * Math.sin(lat) + 0.16 * x * x / (hw * 1.85), hd * 1.7 * out * Math.sin(a)];
    }, 32, 8, tones.hat);
    block(mesh, on(0, 1.3, 0), [hw * 0.82, hh * 0.48, hd * 0.9], 0.6, tones.hat, -0.14);
    block(mesh, on(0, 0.98, 0), [hw * 0.9, hh * 0.09, hd * 0.95], 0.8, tones.accent);
  }
  if (hat === "beret") {
    block(mesh, mat4Multiply(on(0.12, 0.98, 0), mat4FromTRS({ rotate: [0, 0, -9] })), [hw * 1.28, hh * 0.24, hd * 1.28], 0.9, tones.hat, 0, 1, 1);
    ball(mesh, on(0.16, 1.24, 0), [0.012 * big, 0.022 * big, 0.012 * big], tones.hat);
  }
  if (hat === "racer") {
    hairShell(mesh, gearM, head, 0.8, tones.hat, 0.66, 0.02, 3.2, [1.24, 1.26, 1.24]);
    skin(clear, gearM, (u, v) => {
      const side = u < 0.5 ? u * 2 : 2 - u * 2, a = (-14 + 208 * side) * Math.PI / 180, thick = (u < 0.5 ? 1.33 : 1.3) + 0.06 * Math.sin(v * Math.PI);
      return [hw * thick * Math.cos(a), (-0.42 + 1 * v) * hh, hd * thick * Math.sin(a)];
    }, 64, 8, [0.62, 0.82, 0.95]);
  }
  if (hat === "bow") {
    for (const side of [-1, 1]) block(mesh, mat4Multiply(on(0.45 + side * 0.24, 1.06, 0.3), mat4FromTRS({ rotate: [0, 0, side * 24] })), [0.06 * big, 0.045 * big, 0.03 * big], 0.8, tones.accent);
    ball(mesh, on(0.45, 1.06, 0.3), [0.028 * big, 0.028 * big, 0.028 * big], tones.accent);
  }
  mesh = parts.body;
  if (holds !== "none") {
    const [x, y, z] = hands.armL, g = s, up = (dx, dy, dz) => mat4FromTRS({ translate: [x + dx * g, y + dy * g, z + dz * g], scale: [g, g, g] });
    const held2 = tones.held, stick = [0.93, 0.9, 0.82];
    if (holds === "balloon") {
      tube(mesh, [[x, y, z], [x + 0.01 * g, y + 0.22 * g, z], [x + 0.04 * g, y + 0.45 * g, z - 0.01 * g], [x + 0.03 * g, y + 0.62 * g, z]], 4e-3 * g, stick, 5);
      skin(mesh, up(0.03, 0.8, 0), (u, v) => {
        const lat = (v - 0.5) * Math.PI, r = Math.cos(lat) * (0.15 + 0.03 * Math.sin(lat));
        return [r * Math.cos(u * 2 * Math.PI), 0.19 * Math.sin(lat), r * Math.sin(u * 2 * Math.PI)];
      }, 24, 16, held2);
      cone(mesh, mat4Multiply(up(0.03, 0.6, 0), mat4FromTRS({ rotate: [180, 0, 0], translate: [0, 0.03, 0] })), 0.022, 0.03, held2);
    }
    if (holds === "flower") {
      tube(mesh, [[x, y - 0.05 * g, z], [x, y + 0.2 * g, z]], 8e-3 * g, [0.3, 0.6, 0.25], 6);
      for (let i = 0; i < 6; i++) ball(mesh, up(Math.cos(i * Math.PI / 3) * 0.05, 0.22 + Math.sin(i * Math.PI / 3) * 0.05, 0), [0.032, 0.032, 0.018], held2);
      ball(mesh, up(0, 0.22, 0.012), [0.03, 0.03, 0.02], tones.accent);
      ball(mesh, up(0.035, 0.08, 0), [0.035, 0.012, 0.018], [0.3, 0.6, 0.25]);
    }
    if (holds === "lollipop") {
      tube(mesh, [[x, y - 0.05 * g, z], [x, y + 0.16 * g, z]], 7e-3 * g, stick, 6);
      ball(mesh, up(0, 0.21, 0), [0.07, 0.07, 0.022], held2);
      new Drawing(mesh, up(0, 0.21, 0), (px, py, lift) => [px, py, 0.022 * Math.sqrt(Math.max(0.01, 1 - (px * px + py * py) / 49e-4)) + lift], 0.07).line(Array.from({ length: 40 }, (_, i) => [Math.cos(i * 0.5) * i * 14e-4, Math.sin(i * 0.5) * i * 14e-4]), 0.01, WHITE, 1);
    }
    if (holds === "mug") {
      block(mesh, up(0, 0.075, 0.01), [0.05, 0.055, 0.05], 0.75, held2);
      ball(mesh, up(0, 0.126, 0.01), [0.04, 6e-3, 0.04], [0.42, 0.26, 0.16]);
      tube(mesh, curve(0, 0, 0.032, 0.034, -80, 80, 8).map(([px, py]) => [x + (0.045 + px) * g, y + (0.075 + py) * g, z + 0.01 * g]), 9e-3 * g, held2, 6);
    }
    if (holds === "flag") {
      tube(mesh, [[x, y - 0.2 * g, z], [x, y + 0.5 * g, z]], 9e-3 * g, stick, 6);
      ball(mesh, up(0, 0.51, 0), [0.016, 0.016, 0.016], tones.accent);
      skin(mesh, up(0, 0.4, 0), (u, v) => {
        const a = u * 2 * Math.PI, along = (Math.cos(a) + 1) / 2 * 0.24, wave = Math.sin(along * 22) * 0.012 * (along / 0.24);
        return [along, (v - 0.5) * 0.16 * (v === 0 || v === 1 ? 0.999 : 1), wave + Math.sin(a) * 3e-3];
      }, 28, 4, held2);
    }
    if (holds === "icecream") {
      cone(mesh, mat4Multiply(up(0, 0.1, 0), mat4FromTRS({ rotate: [180, 0, 0] })), 0.04, 0.14, [0.85, 0.66, 0.4]);
      ball(mesh, up(0, 0.125, 0), [0.048, 0.042, 0.048], held2);
      ball(mesh, up(5e-3, 0.185, 0), [0.04, 0.036, 0.04], WHITE);
      ball(mesh, up(5e-3, 0.225, 0), [0.012, 0.012, 0.012], [0.82, 0.12, 0.16]);
    }
  }
  const every = [...Object.values(parts), clear];
  let low = Infinity;
  for (const each of every) for (let i = 1; i < each.positions.length; i += 3) low = Math.min(low, each.positions[i]);
  for (const each of every) for (let i = 1; i < each.positions.length; i += 3) each.positions[i] -= low;
  if (path) {
    const legs = path.slice(1).map(([x, z], i) => ({ x: path[i][0], z: path[i][1], dx: x - path[i][0], dz: z - path[i][1], long: Math.hypot(x - path[i][0], z - path[i][1]) })).filter((leg2) => leg2.long > 0);
    const length = legs.reduce((sum, leg2) => sum + leg2.long, 0);
    if (!length) return invalid("path must go somewhere: its points are all one place");
    const round = (travel % (2 * length) + 2 * length) % (2 * length), back = round >= length;
    let along = back ? 2 * length - round : round, leg = legs[0];
    for (const one of legs) {
      leg = one;
      if (along <= one.long) break;
      along -= one.long;
    }
    const share = Math.min(1, along / leg.long), heading = Math.atan2(leg.dx, leg.dz) + (back ? Math.PI : 0);
    const x0 = leg.x + leg.dx * share, z0 = leg.z + leg.dz * share, cos = Math.cos(heading), sin = Math.sin(heading);
    for (const each of every) {
      for (let i = 0; i < each.positions.length; i += 3) {
        const x = each.positions[i], z = each.positions[i + 2], nx = each.normals[i], nz = each.normals[i + 2];
        each.positions[i] = x0 + x * cos + z * sin;
        each.positions[i + 2] = z0 - x * sin + z * cos;
        each.normals[i] = nx * cos + nz * sin;
        each.normals[i + 2] = -nx * sin + nz * cos;
      }
    }
  }
  const whole = new Mesh();
  for (const each of Object.values(parts)) whole.add(each.mesh, [0, 0, 0]);
  return { geometry: made(whole), glass: made(clear), legs: made(parts.legs), body: made(parts.body), head: made(parts.head), headgear: made(parts.headgear) };
}

// src/index.ts
var blockNotes = {
  height: "From the ground to the top of the head, standing straight. Hair and a hat add to it. Every block character is the same shape: this makes all of it larger or smaller.",
  travel: 'How far it has walked, in scene units. It swings the legs and arms through their stride and, with a `path`, moves it along. An expression can drive it: `expr /geo/walker/travel "$T * 0.8"`.',
  stride: "How far it goes in two steps, a left and a right.",
  wrists: "How far each hand is turned about its wrist, in degrees. At 0 the ring of the hand shows from the side; at 90 it shows from the front.",
  explode: "From 0 to 1, how far its four parts are drawn apart, one above another: at 0 it is put together."
};
var blockPeopleParts = [{
  type: "block::blockCharacter",
  group: "people",
  about: "A block character: a toy figure of four parts that clip together, legs, body, head and what is worn on the head, with a face drawn on the head and a print on the body. It stands on the ground about the origin and faces +z, with the left hand toward +x.",
  kinds: blockKinds,
  choices: blockChoices,
  colors: blockColors,
  driven: ["travel"],
  lists: {
    turns: `An object of joints, each with its turns about x, y and z in degrees, laid over the pose. The joints are ${blockJoints.map((joint) => "`" + joint + "`").join(", ")}.`,
    path: "A list of `[x, z]` points to walk along, there and back: `travel` says how far along it is, and it faces the way it goes."
  },
  gives: {
    legs: "Its legs and hips alone, with the two pegs the body fits over.",
    body: "Its body alone, with its arms and hands, the peg at its neck and whatever it holds.",
    head: "Its head alone, with its face.",
    headgear: "What is worn on the head alone: hair, a hat, a beard.",
    glass: "What is clear on it, a visor: for an object that is seen through."
  },
  make: (props, node) => blockParts(props, node)
}];
function blockPeople(base, tools) {
  bind(tools.kit);
  return tools.kit.withNodes(base, tools.kit.partNodeTypes(blockPeopleParts));
}
export {
  blockNotes,
  blockPeopleParts,
  blockPeople as default
};

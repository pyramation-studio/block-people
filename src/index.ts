import type * as Core from '@constructive-3d/core';
import type * as Kit from '@constructive-3d/kit';

import { blockChoices, blockColors, blockJoints, blockKinds, blockParts } from './block.js';
import { bind, type Part } from './kit.js';

/** What each number of a block character means. */
export const blockNotes: Readonly<Record<string, string>> = {
  height: 'From the ground to the top of the head, standing straight. Hair and a hat add to it. Every block character is the same shape: this makes all of it larger or smaller.',
  travel: 'How far it has walked, in scene units. It swings the legs and arms through their stride and, with a `path`, moves it along. An expression can drive it: `expr /geo/walker/travel "$T * 0.8"`.',
  stride: 'How far it goes in two steps, a left and a right.',
  wrists: 'How far each hand is turned about its wrist, in degrees. At 0 the ring of the hand shows from the side; at 90 it shows from the front.',
  explode: 'From 0 to 1, how far its four parts are drawn apart, one above another: at 0 it is put together.',
};

export const blockPeopleParts: readonly Part[] = [{
  type: 'block::blockCharacter', group: 'people',
  about: 'A block character: a toy figure of four parts that clip together, legs, body, head and what is worn on the head, with a face drawn on the head and a print on the body. It stands on the ground about the origin and faces +z, with the left hand toward +x.',
  kinds: blockKinds, choices: blockChoices, colors: blockColors,
  driven: ['travel'],
  lists: {
    turns: `An object of joints, each with its turns about x, y and z in degrees, laid over the pose. The joints are ${blockJoints.map(joint => '`' + joint + '`').join(', ')}.`,
    path: 'A list of `[x, z]` points to walk along, there and back: `travel` says how far along it is, and it faces the way it goes.',
  },
  gives: {
    legs: 'Its legs and hips alone, with the two pegs the body fits over.', body: 'Its body alone, with its arms and hands, the peg at its neck and whatever it holds.',
    head: 'Its head alone, with its face.', headgear: 'What is worn on the head alone: hair, a hat, a beard.', glass: 'What is clear on it, a visor: for an object that is seen through.',
  },
  make: (props, node) => blockParts(props, node),
}];

/** The package, as `constructive-3d --use` loads it: it is handed the contexts so far and Constructive 3D's tools. */
export default function blockPeople(base: readonly Core.ExtensionContextDefinition[], tools: { kit: typeof Kit }): readonly Core.ExtensionContextDefinition[] {
  bind(tools.kit);
  return tools.kit.withNodes(base, tools.kit.partNodeTypes(blockPeopleParts));
}

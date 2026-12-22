import type * as Kit from '@constructive-3d/kit';

export type { M4, Made, Part, PartKinds, Props, Rgb, Vec3 } from '@constructive-3d/kit';

/**
 * Constructive 3D's kit, as the tool hands it to this package when it loads it: nothing is imported at run time,
 * so the one built file runs in the command-line tool and in the browser.
 */
export type Mesh = Kit.Mesh;
export let Mesh: typeof Kit.Mesh;
export let chance: typeof Kit.chance;
export let made: typeof Kit.made;
export let mat4FromTRS: typeof Kit.mat4FromTRS;
export let mat4Multiply: typeof Kit.mat4Multiply;
export let mat4Translate: typeof Kit.mat4Translate;
export let setUp: typeof Kit.setUp;
export let tube: typeof Kit.tube;

export function bind(kit: typeof Kit): void {
  ({ Mesh, chance, made, mat4FromTRS, mat4Multiply, mat4Translate, setUp, tube } = kit);
}

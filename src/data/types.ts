export type TypeId =
  | 'tsundere'
  | 'yandere'
  | 'kuudere'
  | 'dandere'
  | 'deredere'
  | 'himedere'
  | 'kamidere'
  | 'bakadere'
  | 'sadodere'
  | 'mayadere';

export interface DereType {
  id: TypeId;
  name: string;
  kana: string;
  tagline: string;
  /** Primary accent color used for cards, bars and OG art. */
  color: string;
  /** Softer companion color for gradients. */
  colorAlt: string;
}

import rawTypes from './types.json' with { type: 'json' };

export const types: DereType[] = rawTypes as DereType[];

export const typeMap: Record<TypeId, DereType> = Object.fromEntries(
  types.map((t) => [t.id, t]),
) as Record<TypeId, DereType>;

export const typeIds = types.map((t) => t.id);

export function isTypeId(value: string): value is TypeId {
  return Object.prototype.hasOwnProperty.call(typeMap, value);
}

export function getType(id: TypeId): DereType {
  return typeMap[id];
}

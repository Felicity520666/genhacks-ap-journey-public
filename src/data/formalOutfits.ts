// Prom selection and campus equipment are deliberately separate domains.
export const FREE_PROM_OUTFITS=['classic','modern'] as const;
export const PAID_PROM_OUTFITS=['rose-prom-dress','midnight-prom-gown','ivory-formal-set','plum-formal-suit'] as const;
export type FreePromOutfit=typeof FREE_PROM_OUTFITS[number];
export type PaidPromOutfit=typeof PAID_PROM_OUTFITS[number];
export type FormalOutfit=FreePromOutfit|PaidPromOutfit;
export const isFreePromOutfit=(v:unknown):v is FreePromOutfit=>FREE_PROM_OUTFITS.includes(v as FreePromOutfit);
export const isPaidPromOutfit=(v:unknown):v is PaidPromOutfit=>PAID_PROM_OUTFITS.includes(v as PaidPromOutfit);
export const isFormalOutfit=(v:unknown):v is FormalOutfit=>isFreePromOutfit(v)||isPaidPromOutfit(v);

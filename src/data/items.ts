import { ASSET_MANIFEST } from './assetManifest';

export type ItemId =
  | 'study-notebook'
  | 'graphing-calculator'
  | 'friendship-bracelet'
  | 'energy-snack'
  | 'camera'
  | 'lucky-pencil';

export type ItemCategory = 'study-tool' | 'relationship-gift' | 'consumable' | 'quest-item' | 'collectible';
export type ItemEffect =
  | { kind: 'none' }
  | { kind: 'energy'; amount: 'modest' }
  | { kind: 'confidence'; amount: 'small'; once: true };

export interface ItemCatalogEntry {
  id: ItemId;
  name: string;
  category: ItemCategory;
  art: string;
  purpose: string;
  effect: ItemEffect;
  automaticallyGranted: false;
}

export const ITEM_CATALOG: Record<ItemId, ItemCatalogEntry> = {
  'study-notebook': {
    id: 'study-notebook', name: 'Study notebook', category: 'study-tool', art: ASSET_MANIFEST.itemArt['study-notebook'],
    purpose: 'Review notes and maintain a wrong-answer log; never an exam cheat sheet.', effect: { kind: 'none' }, automaticallyGranted: false,
  },
  'graphing-calculator': {
    id: 'graphing-calculator', name: 'Graphing calculator', category: 'study-tool', art: ASSET_MANIFEST.itemArt['graphing-calculator'],
    purpose: 'Generic practice and calculator-section tool with no real-world brand.', effect: { kind: 'none' }, automaticallyGranted: false,
  },
  'friendship-bracelet': {
    id: 'friendship-bracelet', name: 'Friendship bracelet', category: 'relationship-gift', art: ASSET_MANIFEST.itemArt['friendship-bracelet'],
    purpose: 'Relationship gift or friendship-event reward.', effect: { kind: 'none' }, automaticallyGranted: false,
  },
  'energy-snack': {
    id: 'energy-snack', name: 'Energy snack', category: 'consumable', art: ASSET_MANIFEST.itemArt['energy-snack'],
    purpose: 'A modest Energy recovery item.', effect: { kind: 'energy', amount: 'modest' }, automaticallyGranted: false,
  },
  camera: {
    id: 'camera', name: 'Camera', category: 'quest-item', art: ASSET_MANIFEST.itemArt.camera,
    purpose: 'Theo photography-quest item.', effect: { kind: 'none' }, automaticallyGranted: false,
  },
  'lucky-pencil': {
    id: 'lucky-pencil', name: 'Lucky pencil', category: 'collectible', art: ASSET_MANIFEST.itemArt['lucky-pencil'],
    purpose: 'A non-magical collectible or small one-time Confidence bonus.', effect: { kind: 'confidence', amount: 'small', once: true }, automaticallyGranted: false,
  },
};

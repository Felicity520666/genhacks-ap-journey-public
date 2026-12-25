import type { Artwork } from './drawing';

export type ArtworkEntry = { profile: string; id: string; title: string; updated: number; thumbnail: Blob };
type DocumentEntry = { profile: string; id: string; art: Artwork };
type WallEntry = { profile: string; school: string; slots: (string | null)[] };
export const FRAME_COUNT = 6;
let connection: Promise<IDBDatabase> | undefined;

function database() {
  if (!connection) connection = new Promise<IDBDatabase>((resolve, reject) => {
    const open = indexedDB.open('apjourney-art-studio', 1);
    open.onupgradeneeded = () => {
      const db = open.result;
      db.createObjectStore('drawings', { keyPath: ['profile', 'id'] }).createIndex('profile', 'profile');
      db.createObjectStore('documents', { keyPath: ['profile', 'id'] });
      db.createObjectStore('walls', { keyPath: ['profile', 'school'] });
    };
    open.onerror = () => reject(open.error);
    open.onblocked = () => reject(new Error('Art database is blocked'));
    open.onsuccess = () => {
      const db = open.result;
      db.onversionchange = () => { db.close(); connection = undefined; };
      resolve(db);
    };
  }).catch(error => { connection = undefined; throw error; });
  return connection;
}

function read<T>(request: IDBRequest<T>) {
  return new Promise<T>((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function committed(transaction: IDBTransaction) {
  return new Promise<void>((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onabort = () => reject(transaction.error ?? new Error('Art update cancelled'));
  });
}

export async function listDrawings(profile: string) {
  const db = await database();
  const entries = await read<ArtworkEntry[]>(db.transaction('drawings').objectStore('drawings').index('profile').getAll(profile));
  return entries.sort((a, b) => b.updated - a.updated);
}

export async function readDrawing(profile: string, id: string) {
  const db = await database();
  const result = await read<DocumentEntry | undefined>(db.transaction('documents').objectStore('documents').get([profile, id]));
  if (!result) throw new Error('Drawing is unavailable');
  return result.art;
}

export async function storeDrawing(entry: ArtworkEntry, art: Artwork) {
  const db = await database();
  const tx = db.transaction(['drawings', 'documents'], 'readwrite');
  tx.objectStore('drawings').put(entry);
  tx.objectStore('documents').put({ profile: entry.profile, id: entry.id, art } satisfies DocumentEntry);
  await committed(tx);
}

const slotsFrom = (entry?: WallEntry) => Array.from({ length: FRAME_COUNT }, (_, i) => entry?.slots[i] ?? null);

export async function readWall(profile: string, school: string) {
  const db = await database();
  return slotsFrom(await read<WallEntry | undefined>(db.transaction('walls').objectStore('walls').get([profile, school])));
}

export async function setFrame(profile: string, school: string, frame: number, id: string | null) {
  if (frame < 0 || frame >= FRAME_COUNT) throw new RangeError('Invalid frame');
  const db = await database();
  const tx = db.transaction(['walls', 'drawings'], 'readwrite');
  const complete = committed(tx);
  const walls = tx.objectStore('walls');
  const existing = await read<WallEntry | undefined>(walls.get([profile, school]));
  if (id && !await read(tx.objectStore('drawings').get([profile, id]))) {
    await complete;
    throw new Error('Drawing is unavailable');
  }
  const slots = slotsFrom(existing).map(value => id && value === id ? null : value);
  slots[frame] = id;
  walls.put({ profile, school, slots } satisfies WallEntry);
  await complete;
  return slots;
}

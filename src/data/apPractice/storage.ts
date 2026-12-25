import { bankVersion } from './engine.mjs';
import { questionBank } from './bank.mjs';

export const PRACTICE_STORAGE_KEY = 'apjourney_practice_v1';
export type PracticeStore = { version:1; bankVersion:string; active:any|null; history:any[] };

export function loadPractice():PracticeStore {
  try {
    const parsed=JSON.parse(localStorage.getItem(PRACTICE_STORAGE_KEY)??'null');
    if(parsed?.version===1&&parsed.bankVersion===bankVersion&&Array.isArray(parsed.history)) return parsed;
  } catch { /* keep the main save and recover only this optional practice store */ }
  return {version:1,bankVersion,active:null,history:[]};
}
export function savePractice(value:PracticeStore){ localStorage.setItem(PRACTICE_STORAGE_KEY,JSON.stringify(value)); }

export function latestPracticeReview(store: PracticeStore) {
  for (let index = store.history.length - 1; index >= 0; index--) {
    const session = store.history[index];
    if (session?.finished && session.bankVersion === bankVersion &&
        Array.isArray(session.questionIds) && session.questionIds.length &&
        session.responses && session.selfReview &&
        session.questionIds.every((id: string) => Object.prototype.hasOwnProperty.call(session.responses, id) &&
          questionBank.some(question => question.id === id))) return { session, index };
  }
}

import { useLocale } from '../i18n/LocaleContext';

const previous = { en: 'Previous dialogue line', 'zh-CN': '上一句', 'zh-TW': '上一句', ja: '前の台詞', ko: '이전 대사', es: 'Diálogo anterior', fr: 'Réplique précédente', de: 'Vorheriger Dialog', 'pt-BR': 'Fala anterior', hi: 'पिछला संवाद', ar: 'السطر السابق' };

export interface DialogueBeat {
  line: string;
  speaker: string;
  nodeId: string;
  lineIndex: number;
  entrance?: { phase: import('../types/save').EntranceSeasonProgress['phase']; preparationPath: import('../types/save').PreparationPath | null };
  background?: string | null;
}

export default function DialogueArrows({ back, next }: { back?: () => void; next?: () => void }) {
  const { locale, t } = useLocale();
  return <>
    <button type="button" className="story__chevron" aria-label={previous[locale]} disabled={!back} onClick={back}>‹</button>
    <button type="button" className="story__chevron story__advance" aria-label={t.storyAdvanceAriaLabel} disabled={!next} onClick={next}>›</button>
  </>;
}

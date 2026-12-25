import { PARK_CONTINUITY } from '../data/parkContinuityCopy';
import { STORY_ILLUSTRATION_COPY } from '../data/storyIllustrationCopy';
import { STUDY_OUTCOMES } from '../data/childhoodStudyOutcomes';
import SceneFade, { useSceneFade } from '../components/SceneFade';
import { CampusExploreEntry } from '../components/CampusExploration';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSaveContext } from '../hooks/SaveContext';
import { useLocale } from '../i18n/LocaleContext';
import { getStoryNodeById, isChildhoodBedroomNode, isChildhoodClassroomNode, isChildhoodParkNode } from '../data/storyNodes';
import { CLASSROOM_COPY } from '../data/childhoodClassroomCopy';
import { PARK_COPY, PARK_TEACHER, RIVERA_HANDOFF } from '../data/parkLocaleCopy';
import { ASSET_MANIFEST } from '../data/assetManifest';
import type { SaveGame, AppearanceId } from '../types/save';
import { StoryStage, preloadStoryVisual } from '../components/CharacterStage';
import { StoryIllustration } from '../components/StoryIllustrations';
import StoryBackground, { preloadImage } from '../components/StoryBackground';
import DialogueArrows, { type DialogueBeat } from '../components/DialogueArrows';
import DialoguePanel from '../components/DialoguePanel';
import { BEDROOM_COPY } from '../data/bedroomCopy';
import ChoiceButton from '../components/ChoiceButton';
import Button from '../components/Button';
import Layout from '../components/Layout';

import { ENTRANCE_COPY } from '../data/entranceSeason';
import { useAudio } from '../audio/AudioContext';

// ─── Locale key maps ──────────────────────────────────────────────────────────

type SceneLabelKey =
  | 'storySceneLabel_childhoodHome'
  | 'storySceneLabel_childhoodStudied'
  | 'storySceneLabel_childhoodPlayed'
  | 'storySceneLabel_childhoodClassroom'
  | 'storySceneLabel_childhoodMina';

const NODE_SCENE_LABEL_KEYS: Record<string, SceneLabelKey> = {
  'childhood-home':         'storySceneLabel_childhoodHome',
  'childhood-home-played':  'storySceneLabel_childhoodPlayed',
  'childhood-classroom':    'storySceneLabel_childhoodClassroom',
  'childhood-classroom-mina': 'storySceneLabel_childhoodClassroom',
  'childhood-classroom-mina-finished': 'storySceneLabel_childhoodClassroom',
};

type LineKey =
  | 'storyLine_home_1' | 'storyLine_home_2'
  | 'storyLine_studied_1' | 'storyLine_studied_2'
  | 'storyLine_played_1'  | 'storyLine_played_2'
  | 'storyLine_classroom_1' | 'storyLine_classroom_2'
  | 'storyLine_mina_1' | 'storyLine_mina_2' | 'storyLine_mina_finished';


const NODE_LINES_KEYS: Record<string, LineKey[]> = {
  'childhood-home':         ['storyLine_home_1'],
  'childhood-classroom':    ['storyLine_classroom_1'],
  'childhood-classroom-mina': ['storyLine_mina_1', 'storyLine_mina_2'],
  'childhood-classroom-mina-finished': ['storyLine_mina_finished'],
};

type SpeakerKey =
  | 'storySpeaker_mom'
  | 'storySpeaker_you'
  | 'storySpeaker_teacherRivera'
  | 'storySpeaker_friendMina';

const NODE_SPEAKER_KEYS: Record<string, SpeakerKey> = {
  'childhood-home':         'storySpeaker_mom',
  'childhood-classroom':    'storySpeaker_teacherRivera',
  'childhood-classroom-mina': 'storySpeaker_friendMina',
  'childhood-classroom-mina-finished': 'storySpeaker_friendMina',
};

const CHOICE_LABEL_KEYS: Record<string, keyof Pick<import('../i18n/types').TranslationDict,
  'storyChoice_study' | 'storyChoice_play' | 'storyChoice_classmate' |
  'storyChoice_mina_compare' | 'storyChoice_mina_ask' | 'storyChoice_mina_solo'>> = {
  'choice-study-childhood': 'storyChoice_study',
  'choice-play-childhood':  'storyChoice_play',
  'choice-classmate-chat': 'storyChoice_classmate',
  'choice-mina-compare': 'storyChoice_mina_compare',
  'choice-mina-ask': 'storyChoice_mina_ask',
  'choice-mina-solo': 'storyChoice_mina_solo',
};


const PARK_CHOICE_INDEX: Record<string, number> = {
  'choice-park-ask': 0,
  'choice-park-track': 1,
  'choice-park-team-classroom': 0,
  'choice-park-track-classroom': 0,
};

const TALK_TO_MINA = { en: 'Talk to Mina', 'zh-CN': '和米娜聊聊', 'zh-TW': '和米娜聊聊', ja: 'ミナと話す', ko: '미나와 이야기하기', es: 'Hablar con Mina', fr: 'Parler à Mina', de: 'Mit Mina sprechen', 'pt-BR': 'Conversar com Mina', hi: 'मीना से बात करें', ar: 'تحدّث مع مينا' };

const REWARD_STAT_KEYS: Record<string, 'storyReward_knowledge' | 'storyReward_social'> = {
  knowledge: 'storyReward_knowledge',
  social:    'storyReward_social',
};

// Background per node
const NODE_BG: Partial<Record<string, string>> = {
  'childhood-home':         ASSET_MANIFEST.backgroundScenes['childhood-home']!,
};

function storyBackground(nodeId: string) {
  if (isChildhoodParkNode(nodeId)) return ASSET_MANIFEST.backgroundScenes['neighbourhood-park'];
  if (isChildhoodBedroomNode(nodeId)) return '/assets/backgrounds/bg_childhood_bedroom_v001.webp';
  if (isChildhoodClassroomNode(nodeId)) return '/assets/backgrounds/bg_childhood_classroom_v001.webp';
  return NODE_BG[nodeId];
}

// ─── Component ────────────────────────────────────────────────────────────────

function studySceneCopy(locale: ReturnType<typeof useLocale>['locale'], nodeId: string) {
  const c = CLASSROOM_COPY[locale];
  switch (nodeId) {
    case 'childhood-classroom':
      return { lines: [c.morning, c.question], choices: [c.carA, c.carB] };
    case 'childhood-classroom-reconsider':
      return { lines: [c.reconsider, c.recount], choices: [c.revise] };
    case 'childhood-classroom-correct':
      return { lines: [c.correct], choices: [TALK_TO_MINA[locale]] };
    case 'childhood-classroom-mina-compare':
      return { lines: [c.compareNarration, c.compareMina], choices: [c.nextProblem] };
    case 'childhood-classroom-mina-ask':
      return { lines: [c.askNarration, c.askMina], choices: [c.nextProblem] };
    case 'childhood-classroom-mina-solo':
      return { lines: [c.soloMina, c.soloNarration], choices: [c.nextProblem] };
    case 'childhood-classroom-turnaround-hint':
      return { lines: [c.turnHint], choices: [c.trySix, c.countBoth] };
    case 'childhood-classroom-turnaround-end':
      return { lines: [c.turnResult, c.bell], choices: [] };
    case 'childhood-home-studied':
      return locale !== 'en' ? BEDROOM_COPY[locale] : undefined;
    case 'childhood-study-draw': {
      const study = STUDY_OUTCOMES[locale];
      return { lines: [study.drawFirst, study.drawCount, study.drawReply], choices: [study.drawNext] };
    }
    case 'childhood-study-toy': {
      const study = STUDY_OUTCOMES[locale];
      return { lines: [study.toyFirst, study.toyCount, study.toyReply], choices: [study.toyNext] };
    }
    default:
      return undefined;
  }
}

export function resolveChildhoodBeat(nodeId: string, lineIndex: number, {locale, t}: Pick<ReturnType<typeof useLocale>, 'locale' | 't'>, save: SaveGame) {
  const node = getStoryNodeById(nodeId);
  if (!node) return undefined;
  const parkScene = isChildhoodParkNode(nodeId);
  const parkCopy = locale === 'en' ? undefined : PARK_COPY[locale][nodeId];
  const studyCopy = studySceneCopy(locale, nodeId);
  const parkApproach = save.completedChoices.includes('choice-park-ask') ? 'team'
    : save.completedChoices.includes('choice-park-track') ? 'track' : null;
  const lineKeys = nodeId === 'childhood-classroom' ? undefined : NODE_LINES_KEYS[nodeId];
  const lines: string[] = [...(parkCopy?.lines ?? studyCopy?.lines ?? (lineKeys ? lineKeys.map((k) => t[k]) : node.lines))];
  const continuity = PARK_CONTINUITY[locale];
  if (nodeId === 'childhood-home-played') lines.splice(1, 0, continuity.take);
  if (nodeId === 'childhood-park-team') lines.splice(0, 1, continuity.spot, continuity.found);
  if (nodeId === 'childhood-park-team' || nodeId === 'childhood-park-track') {
    lines.push(nodeId === 'childhood-park-team' ? continuity.bridgeTeam : continuity.bridgeTrack);
  }
  if (nodeId === 'childhood-classroom' && parkApproach) {
    lines.unshift(PARK_TEACHER[locale][parkApproach]);
  }
  const classroom = CLASSROOM_COPY[locale];
  const drew = save.completedChoices.includes('choice-study-draw-hops');
  const usedToy = save.completedChoices.includes('choice-study-toy-car');
  if (nodeId === 'childhood-classroom-correct') {
    if (drew) lines.push(classroom.teacherDraw);
    else if (usedToy) lines.push(classroom.teacherToy);
  }
  if (nodeId === 'childhood-classroom-mina-finished') {
    const recall = parkApproach === 'team' ? classroom.teamRecall : parkApproach === 'track' ? classroom.trackRecall
      : drew ? classroom.drawRecall : usedToy ? classroom.toyRecall : classroom.plainRecall;
    lines.push(recall, classroom.turnQuestion);
  }
  if (nodeId === 'childhood-classroom-correct') lines.push(RIVERA_HANDOFF[locale]);
  if (nodeId === 'childhood-home-studied') lines.unshift(STORY_ILLUSTRATION_COPY[locale].open);
  if (nodeId === 'childhood-classroom-turnaround-end') lines[1] = STORY_ILLUSTRATION_COPY[locale].bell;
  const speakerKey    = NODE_SPEAKER_KEYS[nodeId];
  const narration = ((nodeId === 'childhood-study-draw' || nodeId === 'childhood-study-toy') && lineIndex === 2) || (nodeId === 'childhood-home-studied' && (lineIndex === 1 || lineIndex === 2)) || (nodeId === 'childhood-classroom-correct' && lineIndex === lines.length - 1) || (nodeId === 'childhood-classroom' && lineIndex === (parkApproach ? 1 : 0)) || (nodeId === 'childhood-home-played' && (lineIndex === 1 || lineIndex === 2)) || (nodeId === 'childhood-park-team' && lineIndex !== 3) || (nodeId === 'childhood-park-track' && (lineIndex === 1 || lineIndex === 3)) ||
    (['childhood-classroom-mina-compare', 'childhood-classroom-mina-ask'].includes(nodeId) && lineIndex === 0) ||
    (['childhood-classroom-mina-solo', 'childhood-classroom-turnaround-end'].includes(nodeId) && lineIndex === 1) ||
    (nodeId === 'childhood-classroom-mina-finished' && lineIndex === 0);
  const speakerName = narration ? '' : parkScene ? t.storySpeaker_friendMina
    : node.speakerName === 'Mom' ? t.storySpeaker_mom
    : node.speakerName === 'You' ? t.storySpeaker_you
    : node.speakerName === 'Mina' ? t.storySpeaker_friendMina
    : node.speakerName === 'Ms. Rivera' ? t.storySpeaker_teacherRivera
    : speakerKey ? t[speakerKey] : node.speakerName;

  return { lines, speakerName };
}

export default function Story() {
  const navigate    = useNavigate();
  const { save, updateSave } = useSaveContext();
  const { t, locale } = useLocale();
  const { playSfx } = useAudio();

  const nodeId = save.currentStoryNode ?? 'childhood-home';
  const node   = getStoryNodeById(nodeId);

  const fade = useSceneFade();
  const [readHistory, setReadHistory] = useState<DialogueBeat[]>([]);
  const [rewind, setRewind] = useState(0);
  const [lineIndex, setLineIndex] = useState(0);
  const [reward, setReward] = useState<{ key: keyof typeof t; amount?: number }>();
  const rewardMsg = reward ? `${reward.amount ? `+${reward.amount} ` : ''}${t[reward.key]}` : '';
  const [choiceProcessing, setChoiceProcessing] = useState(false);

  useEffect(() => {
    setLineIndex(0);
    setChoiceProcessing(false);
  }, [nodeId]);

  const parkScene = isChildhoodParkNode(nodeId);
  const parkCopy = locale === 'en' ? undefined : PARK_COPY[locale][nodeId];
  const studyCopy = studySceneCopy(locale, nodeId);
  const appearanceId: AppearanceId = save.character?.appearanceId ?? 'childF01';

  useEffect(() => {
    for (const choice of node?.choices ?? []) {
      void preloadStoryVisual(choice.nextNodeId, appearanceId);
      const background = storyBackground(choice.nextNodeId);
      if (background) void preloadImage(background).catch(() => undefined);
    }
  }, [node, appearanceId]);

  // ── Error state ───────────────────────────────────────────────────────────
  if (!node) {
    return (
      <Layout showHomeNav showMenuNav>
        <div className="screen screen--story">
          <p className="story__error">
            {t.storyErrorPrefix}{nodeId}{t.storyErrorSuffix}
          </p>
          <Button onClick={() => navigate('/home')}>{t.storyBackHome}</Button>
        </div>
      </Layout>
    );
  }

  // ── Resolve localized text ────────────────────────────────────────────────
  const sceneLabelKey = NODE_SCENE_LABEL_KEYS[nodeId];
  const sceneLabel    = parkScene ? t.storySceneLabel_childhoodPlayed
    : isChildhoodBedroomNode(nodeId) ? t.storySceneLabel_childhoodStudied
    : isChildhoodClassroomNode(nodeId) ? t.storySceneLabel_childhoodClassroom
    : sceneLabelKey ? t[sceneLabelKey] : node.sceneLabel;

  const { lines, speakerName } = resolveChildhoodBeat(nodeId, lineIndex, {locale, t}, save)!;

  const currentLine  = lines[lineIndex] ?? '';
  const hasMoreLines = lineIndex < lines.length - 1;
  const showChoices  = !hasMoreLines && node.choices.length > 0;
  const isEndNode    = !hasMoreLines && node.choices.length === 0;
  const bgImage      = storyBackground(nodeId);

  // ── Handlers ──────────────────────────────────────────────────────────────
  function rememberBeat() {
    setReadHistory(history => [...history, { line: currentLine, speaker: speakerName, nodeId, lineIndex, background: bgImage }]);
  }
  const previousBeat = readHistory[readHistory.length - rewind];
  const reviewed = previousBeat && resolveChildhoodBeat(previousBeat.nodeId, previousBeat.lineIndex, {locale, t}, save);
  const visualNode = previousBeat?.nodeId ?? nodeId;
  const visualLine = previousBeat?.lineIndex ?? lineIndex;
  const visualBackground = previousBeat?.background ?? bgImage;
  const visualPark = isChildhoodParkNode(visualNode);
  const visualClassroom = isChildhoodClassroomNode(visualNode);
  const sceneClass = visualClassroom ? 'story-scene--classroom' : 'story-scene--home';
  const visualLabel = visualPark ? t.storySceneLabel_childhoodPlayed
    : visualClassroom ? t.storySceneLabel_childhoodClassroom
    : previousBeat && isChildhoodBedroomNode(visualNode) ? t.storySceneLabel_childhoodStudied : sceneLabel;
  const hasParkIntro = save.completedChoices.includes('choice-park-ask') || save.completedChoices.includes('choice-park-track');

  function advanceLine() {
    if (rewind) { setRewind(rewind - 1); return; }
    if (hasMoreLines) rememberBeat();
    if (hasMoreLines) { playSfx('dialogue-advance'); setLineIndex((i) => i + 1); }
  }

  async function handleChoice(choiceIndex: number) {
    const choice       = node!.choices[choiceIndex];
    if (choiceProcessing || fade.busy) return;
    setChoiceProcessing(true);
    const nextBackground = storyBackground(choice.nextNodeId);
    await Promise.all([
      preloadStoryVisual(choice.nextNodeId, appearanceId),
      nextBackground ? preloadImage(nextBackground).catch(() => undefined) : Promise.resolve(),
    ]);
    const alreadyRewarded = save.completedChoices.includes(choice.id);

    const patch: Partial<SaveGame> = {
      currentStoryNode: choice.nextNodeId,
      completedChoices: alreadyRewarded
        ? save.completedChoices
        : [...save.completedChoices, choice.id],
    };

    setReward(undefined);
    if (!alreadyRewarded) {
      if (choice.statKey === 'knowledge') patch.knowledge = (save.knowledge ?? 0) + (choice.statDelta ?? 0);
      else if (choice.statKey === 'social') patch.social = (save.social ?? 0) + (choice.statDelta ?? 0);
      if (choice.relationshipKey) {
        patch.relationships = {
          ...save.relationships,
          [choice.relationshipKey]: (save.relationships?.[choice.relationshipKey] ?? 0) + (choice.relationshipDelta ?? 0),
        };
        if (choice.relationshipDelta) setReward({ amount: choice.relationshipDelta, key: 'storyReward_friendMina' });
      } else if (choice.statDelta) {
        const statKey = choice.statKey ? REWARD_STAT_KEYS[choice.statKey] : undefined;
        if (statKey) setReward({ amount: choice.statDelta, key: statKey });
      }
    } else if (choice.statDelta || choice.relationshipDelta) {
      setReward({ key: 'storyRewardAlready' });
    }

    rememberBeat();
    if (choice.id === 'choice-classmate-chat') await fade.run(() => updateSave(patch));
    else updateSave(patch);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.target === e.currentTarget && (e.key === ' ' || e.key === 'Enter') && (hasMoreLines || rewind > 0)) {
      e.preventDefault();
      advanceLine();
    }
  }

  function enterEntranceSeason() {
    const callback = save.completedChoices.includes('choice-play-childhood') ? 'play' : 'study';
    if (!save.entranceSeason.started) {
      updateSave({
        entranceSeason: { ...save.entranceSeason, started: true, childhoodCallback: callback, phase: 'letter' },
        character: save.character?.ageStage === 'child' ? { ...save.character, ageStage: 'teen' } : save.character,
      });
    }
    navigate('/entrance', { state: { dialogueHistory: [...readHistory, { line: currentLine, speaker: speakerName, nodeId, lineIndex, background: bgImage }] } });
  }

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div
      className={`screen screen--story ${sceneClass}${visualClassroom ? ' story--classroom-reading' : visualPark ? ' story--park-reading' : ''}`}
      role="main"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label={t.storyPageTitle}
    >
      {/* Full-bleed background artwork */}
      {visualBackground && <StoryBackground src={visualBackground} />}

      <SceneFade phase={fade.phase}/>

      {/* Floating nav */}
      <nav className="story__topnav" aria-label={t.storyPageTitle}>
        <button className="story__nav-btn" onClick={() => navigate('/home')} aria-label={t.navHome}>
          {t.navHome}
        </button>
        <span className="story__topnav-title">{t.storyPageTitle}</span><CampusExploreEntry storyBreak/>
        <button className="story__nav-btn" onClick={() => navigate('/')} aria-label={t.navMenu}>
          {t.navMenu}
        </button>
      </nav>

      {/* Scene label */}
      <div className="story__scene-label">{visualLabel}</div>

      {/* Character stage */}
      <div className="story__stage">
        <StoryStage nodeId={visualNode} lineIndex={visualLine} appearanceId={appearanceId} stageLabel={visualLabel} parkIntro={hasParkIntro} />
        <StoryIllustration nodeId={visualNode} lineIndex={visualLine} parkIntro={hasParkIntro}/>
      </div>

      {/* Bottom panel — dialogue, choices, rewards */}
      <div className="story__bottom">
        <DialoguePanel
          speakerName={reviewed?.speakerName ?? speakerName}
          actions={<DialogueArrows
            back={!choiceProcessing && readHistory.length > rewind ? () => setRewind(rewind + 1) : undefined}
            next={hasMoreLines || rewind > 0 ? advanceLine : undefined}
          />}
        >
          <p className="story__line">{(previousBeat && reviewed?.lines[previousBeat.lineIndex]) ?? currentLine}</p>
        </DialoguePanel>

        {!rewind && showChoices && (
          <div className="story__choices" role="group" aria-label={t.storyChoiceAriaLabel}>
            {node.choices.map((choice, choiceIndex) => {
              const labelKey = CHOICE_LABEL_KEYS[choice.id];
              const label = (choice.id === 'choice-classmate-chat' ? TALK_TO_MINA[locale] : nodeId === 'childhood-classroom-mina-finished' ? (choice.id === 'choice-turnaround-total' ? CLASSROOM_COPY[locale].six : CLASSROOM_COPY[locale].two) : parkCopy?.choices[PARK_CHOICE_INDEX[choice.id]] ?? studyCopy?.choices[choiceIndex] ?? (labelKey ? t[labelKey] : choice.label));
              return (
                <ChoiceButton
                  key={choice.id}
                  label={label}
                  onClick={() => handleChoice(choiceIndex)}
                  disabled={choiceProcessing || fade.busy}
                />
              );
            })}
          </div>
        )}

        {rewardMsg && (
          <div className="story__reward" role="status" aria-live="polite">
            {rewardMsg}
          </div>
        )}

        {!rewind && isEndNode && (
          <div className="story__end-nav">
            <ChoiceButton label={ENTRANCE_COPY[locale].title} onClick={enterEntranceSeason} variant="end" />
          </div>
        )}
      </div>
    </div>
  );
}

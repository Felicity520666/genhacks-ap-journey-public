// ─── Story node data ─────────────────────────────────────────────────────────
// Each node has a scene description, speaker, dialogue lines, and choices.
// Choices carry a unique rewardId so each reward is only applied once.

export type StatKey = 'knowledge' | 'social';

export interface StoryChoice {
  id: string;           // unique reward guard ID
  label: string;
  statKey?: StatKey;
  statDelta?: number;
  relationshipKey?: 'friendMina';
  relationshipDelta?: number;
  nextNodeId: string;
}

export interface StoryNode {
  id: string;
  sceneLabel: string;
  speakerName: string;
  lines: string[];
  choices: StoryChoice[];
}

export const STORY_NODES: StoryNode[] = [
  {
    id: 'childhood-home',
    sceneLabel: 'Home — Living Room, After School',
    speakerName: 'Mom',
    lines: [
      'Hey, you\'re back! It\'s still early — the afternoon is all yours.',
      'What do you feel like doing?',
    ],
    choices: [
      {
        id: 'choice-study-childhood',
        label: 'A. Study for a while',
        statKey: 'knowledge',
        statDelta: 1,
        nextNodeId: 'childhood-home-studied',
      },
      {
        id: 'choice-play-childhood',
        label: 'B. Go outside and play',
        statKey: 'social',
        statDelta: 1,
        nextNodeId: 'childhood-home-played',
      },
    ],
  },
  {
    id: 'childhood-home-studied',
    sceneLabel: 'Home — Your Room',
    speakerName: 'Mom',
    lines: [
      'You open your notebook to two drawings of a toy car on numbered floor tiles. One car goes from tile 2 to tile 5. The other goes from tile 4 to tile 7.',
      'You circled 7, thinking it was the longer trip. Mom leans in to take a closer look.',
      'Where did each car start?',
    ],
    choices: [
      { id: 'choice-study-draw-hops', label: 'Draw the hops', nextNodeId: 'childhood-study-draw' },
      { id: 'choice-study-toy-car', label: 'Try it with the toy car', nextNodeId: 'childhood-study-toy' },
    ],
  },
  {
    id: 'childhood-study-draw', sceneLabel: 'Home — Your Room', speakerName: 'You',
    lines: [
      'You draw a number line and mark every move: 2 to 3 to 4 to 5, then 4 to 5 to 6 to 7.',
      'Three hops for the first car. Three hops for the second. The ending number did not tell you the distance after all.',
      'Mom smiles. “You checked the whole trip, not just where it ended.”',
    ],
    choices: [{ id: 'choice-study-draw-pack', label: 'Go to class', nextNodeId: 'childhood-classroom' }],
  },
  {
    id: 'childhood-study-toy', sceneLabel: 'Home — Your Room', speakerName: 'You',
    lines: [
      'You place an eraser beside tile 2 to mark the start, then move the toy car one tile at a time: three moves to tile 5.',
      'You move the eraser to tile 4 and try again. Three moves take the car to tile 7. Both trips cover the same distance.',
      'Mom nods. “The eraser kept the starting point from slipping away.”',
    ],
    choices: [{ id: 'choice-study-toy-pack', label: 'Go to class', nextNodeId: 'childhood-classroom' }],
  },
  {
    id: 'childhood-home-played',
    sceneLabel: 'Outside — Neighbourhood Park',
    speakerName: 'Mina',
    lines: [
      'Hey! Want a turn with my paper glider? I taped a star to one wing so we could see it spin.',
      'You throw it past the bench. The wind catches one wing, and the glider vanishes behind the hedge.',
      'That was the last clean sheet in my notebook. Did anyone see where it went?',
    ],
    choices: [
      { id: 'choice-park-ask', label: 'Ask the kids by the swings', relationshipKey: 'friendMina', relationshipDelta: 1, nextNodeId: 'childhood-park-team' },
      { id: 'choice-park-track', label: 'Follow the wind around the hedge', statKey: 'knowledge', statDelta: 1, nextNodeId: 'childhood-park-track' },
    ],
  },
  {
    id: 'childhood-park-team',
    sceneLabel: 'Outside — Neighbourhood Park',
    speakerName: 'Mina',
    lines: [
      'The kids by the swings say it went over their heads. One of them spots a corner of paper under the slide.',
      'The nose is crumpled, but the star is still there. You flatten the paper against your knee.',
      'We tried three more throws and marked each landing in chalk. I’m going to draw the marks in my notebook before it rains.',
    ],
    choices: [
      { id: 'choice-park-team-classroom', label: 'Go to class the next morning', nextNodeId: 'childhood-classroom' },
    ],
  },
  {
    id: 'childhood-park-track',
    sceneLabel: 'Outside — Neighbourhood Park',
    speakerName: 'Mina',
    lines: [
      'Look at those leaves. They’re blowing past the bench, the same way our glider went.',
      'You follow the leaves around the hedge and find the glider in the grass. We try one more throw from the sheltered side.',
      'It went far enough to cross three paving stones. Want to write that down in my notebook?',
    ],
    choices: [
      { id: 'choice-park-track-classroom', label: 'Go to class the next morning', nextNodeId: 'childhood-classroom' },
    ],
  },
  // ── v003: classroom beat ──────────────────────────────────────────────────
  {
    id: 'childhood-classroom',
    sceneLabel: 'Classroom — Morning Lesson',
    speakerName: 'Ms. Rivera',
    lines: [
      'The next morning, Ms. Rivera sets two toy cars on numbered floor tiles.',
      'Both cars move forward without turning around. Car A goes from tile 1 to tile 5. Car B goes from tile 4 to tile 7. Which car travels a greater distance?',
    ],
    choices: [
      { id: 'choice-class-predict-first', label: 'Car A: tile 1 to tile 5', nextNodeId: 'childhood-classroom-correct' },
      { id: 'choice-class-predict-farther', label: 'Car B: tile 4 to tile 7', nextNodeId: 'childhood-classroom-reconsider' },
    ],
  },
  {
    id: 'childhood-classroom-reconsider', sceneLabel: 'Classroom — Morning Lesson', speakerName: 'Mina',
    lines: [
      'Tile 7 is farther along. Try counting from each start. How many intervals does each car cross?',
      'From 1 to 5 I count four intervals. From 4 to 7 I count three. Want to revise your prediction?',
    ],
    choices: [{ id: 'choice-class-revise-first', label: 'Revise: the car from tile 1 to tile 5', nextNodeId: 'childhood-classroom-correct' }],
  },
  {
    id: 'childhood-classroom-correct', sceneLabel: 'Classroom — Morning Lesson', speakerName: 'Ms. Rivera',
    lines: [
      'An endpoint tells us where a trip finishes. Distance travelled counts the whole path. Neither car turns around, so count from each start: four intervals from 1 to 5 and three from 4 to 7.',
    ],
    choices: [{ id: 'choice-classmate-chat', label: 'Continue to Mina', nextNodeId: 'childhood-classroom-mina' }],
  },
  {
    id: 'childhood-classroom-mina',
    sceneLabel: 'Classroom — Compare Strategies',
    speakerName: 'Mina',
    lines: [
      'Want to compare strategies?',
      'We might notice different patterns—and both can be useful.',
    ],
    choices: [
      {
        id: 'choice-mina-compare',
        label: 'Compare your approaches',
        relationshipKey: 'friendMina',
        relationshipDelta: 2,
        nextNodeId: 'childhood-classroom-mina-compare',
      },
      {
        id: 'choice-mina-ask',
        label: 'Ask Mina what she noticed',
        relationshipKey: 'friendMina',
        relationshipDelta: 1,
        nextNodeId: 'childhood-classroom-mina-ask',
      },
      {
        id: 'choice-mina-solo',
        label: 'Try the next one independently',
        relationshipKey: 'friendMina',
        relationshipDelta: 0,
        nextNodeId: 'childhood-classroom-mina-solo',
      },
    ],
  },
  {
    id: 'childhood-classroom-mina-compare', sceneLabel: 'Classroom — Compare Strategies', speakerName: 'Mina',
    lines: ['You count the spaces between tiles. Mina subtracts each starting tile from its ending tile.', 'Same answer, two ways to see it. Want to trade notebooks?'],
    choices: [{ id: 'choice-mina-compare-finish', label: 'Try the next problem', nextNodeId: 'childhood-classroom-mina-finished' }],
  },
  {
    id: 'childhood-classroom-mina-ask', sceneLabel: 'Classroom — Compare Strategies', speakerName: 'Mina',
    lines: ['Mina shows you how she subtracts the starting tile from the ending tile.', 'Right! The difference counts the ground between them when the car keeps moving in one direction.'],
    choices: [{ id: 'choice-mina-ask-finish', label: 'Try the next problem', nextNodeId: 'childhood-classroom-mina-finished' }],
  },
  {
    id: 'childhood-classroom-mina-solo', sceneLabel: 'Classroom — Independent Practice', speakerName: 'Mina',
    lines: ['Sure. I’ll give you a minute to work it out.', 'A minute later, you show Mina your count. She gives you a quick thumbs-up.'],
    choices: [{ id: 'choice-mina-solo-finish', label: 'Try the next problem', nextNodeId: 'childhood-classroom-mina-finished' }],
  },
  {
    id: 'childhood-classroom-mina-finished',
    sceneLabel: 'Classroom — After the Comparison',
    speakerName: 'Mina',
    lines: ['You both return to the next problem with a clearer plan.'],
    choices: [
      { id: 'choice-turnaround-total', label: '6 intervals', nextNodeId: 'childhood-classroom-turnaround-end' },
      { id: 'choice-turnaround-net', label: '2 intervals', nextNodeId: 'childhood-classroom-turnaround-hint' },
    ],
  },
  {
    id: 'childhood-classroom-turnaround-hint', sceneLabel: 'Classroom', speakerName: 'Mina',
    lines: ['A difference of two intervals tells you how far the finish is from the start. Count the leg back from tile 6 to tile 4 too. How far did the car travel in all?'],
    choices: [
      { id: 'choice-turnaround-revise', label: 'Retry: 6 intervals', nextNodeId: 'childhood-classroom-turnaround-end' },
      { id: 'choice-turnaround-recount', label: 'Count both legs again', nextNodeId: 'childhood-classroom-mina-finished' },
    ],
  },
  {
    id: 'childhood-classroom-turnaround-end', sceneLabel: 'Classroom', speakerName: 'Mina',
    lines: ['Four intervals forward and two back make six intervals travelled. Both legs count.', 'The bell rings. You and Mina close your notebooks and head out.'],
    choices: [],
  },
];

export function getStoryNodeById(id: string): StoryNode | undefined {
  return STORY_NODES.find((n) => n.id === id);
}

export function isChildhoodParkNode(id: string) {
  return id === 'childhood-home-played' || id === 'childhood-park-team' || id === 'childhood-park-track';
}

export function isChildhoodBedroomNode(id: string) {
  return id === 'childhood-home-studied' || id === 'childhood-study-draw' || id === 'childhood-study-toy';
}

export function isChildhoodClassroomNode(id: string) {
  return id.startsWith('childhood-classroom');
}

export const PARK_COPY_ZH_CN: Partial<Record<string, { lines: string[]; choices: string[] }>> = {
  'childhood-home-played': {
    lines: ['嘿！想试试我的纸飞机吗？我在一边机翼贴了颗星星，这样就能看见它怎么转。', '你把飞机扔过长椅。一阵风掀起一边机翼，飞机一下子飞到了树篱后面。', '那可是我本子里最后一张干净的纸。有人看到它飞哪儿了吗？'],
    choices: ['问问秋千旁的孩子', '顺着风绕到树篱后面'],
  },
  'childhood-park-team': {
    lines: ['秋千旁的孩子说它从他们头顶飞了过去。有人在滑梯下面看见了一个纸角。', '机头皱了，星星还在。你把飞机放在膝盖上压平。', '我们又扔了三次，每次都用粉笔标出落点。下雨前，我得把这些记号画到本子里。'],
    choices: ['第二天早上去上课'],
  },
  'childhood-park-track': {
    lines: ['看那些叶子。它们正被吹过长椅，和我们的飞机是同一个方向。', '你跟着叶子绕过树篱，在草丛里找到了飞机。我们换到背风的一边又扔了一次。', '这次飞过了三块地砖。要不要记在我的本子上？'],
    choices: ['第二天早上去上课'],
  },
};

export const PARK_COPY_ZH_TW: typeof PARK_COPY_ZH_CN = {
  'childhood-home-played': {
    lines: ['嘿！要不要試試我的紙滑翔機？我在一邊的機翼上貼了顆星星，這樣它轉起來時我們就看得清楚。', '我把紙滑翔機朝長椅那邊丟出去。一陣風掀起一邊機翼，它一下子就飛到樹籬後面，看不見了。', '那是我筆記本裡最後一張空白紙耶！有人看到它飛去哪裡了嗎？'],
    choices: ['問問鞦韆旁的小朋友', '順著風繞過樹籬找找'],
  },
  'childhood-park-team': {
    lines: ['鞦韆旁的小朋友說，紙滑翔機從他們頭上飛過去了。其中一個看到溜滑梯底下露出一角紙。', '機頭皺了，不過星星還在。我把紙放在膝蓋上壓平。', '我們又試飛了三次，每次都用粉筆標出落點。我想趁下雨前把這些記號畫進筆記本。'],
    choices: ['隔天早上去上課'],
  },
  'childhood-park-track': {
    lines: ['你看那些葉子，風把它們吹過長椅，方向跟紙滑翔機一樣。', '我順著落葉繞過樹籬，在草地上找到了紙滑翔機。我們又從背風的那一側試飛了一次。', '它飛過了三塊地磚。要不要把這個記在我的筆記本裡？'],
    choices: ['隔天早上去上課'],
  },
};
export const PARK_TEACHER_ZH_TW = {
  team: '米娜給我看了你們標出的落點。站在不同的地方，看到的細節也會不一樣。',
  track: '米娜給我看了你們記下的三塊地磚。換個起點，有時就能發現原本忽略的規律。',
};

export const PARK_COPY_AR: typeof PARK_COPY_ZH_CN = {
  'childhood-home-played': {
    lines: ['مرحبًا! هل تريد تجربة طائرتي الورقية؟ ألصقت نجمة على جناحها لنرى كيف تدور.', 'ترميها إلى ما بعد المقعد. ترفع الريح جناحًا فتختفي الطائرة خلف السياج النباتي.', 'كانت هذه آخر ورقة نظيفة في دفتري. هل رأى أحد أين ذهبت؟'],
    choices: ['اسأل الأطفال عند الأراجيح', 'اتبع اتجاه الريح خلف السياج'],
  },
  'childhood-park-team': {
    lines: ['يقول الأطفال عند الأراجيح إن الطائرة مرت فوق رؤوسهم. يلمح أحدهم طرف ورقة تحت الزحليقة.', 'انثنى رأس الطائرة، لكن النجمة ما زالت في مكانها. تفرد الورقة على ركبتك.', 'جربنا ثلاث رميات أخرى وحددنا مكان كل هبوط بالطباشير. سأرسم العلامات في دفتري قبل أن تمطر.'],
    choices: ['اذهب إلى الصف في الصباح التالي'],
  },
  'childhood-park-track': {
    lines: ['انظر إلى الأوراق. تدفعها الريح إلى ما بعد المقعد، في اتجاه طائرتنا نفسه.', 'تتبع الأوراق حول السياج وتجد الطائرة في العشب. تجربان رمية أخرى من الجانب المحمي من الريح.', 'قطعت هذه المرة مسافة ثلاث بلاطات. هل نكتب ذلك في دفتري؟'],
    choices: ['اذهب إلى الصف في الصباح التالي'],
  },
};

export const STUDY_COPY_ZH_CN: Partial<Record<string, { lines: string[]; choices: string[] }>> = {
  'childhood-study-draw': {
    lines: ['你画出数轴，标下每一步：2 到 3、到 4、到 5；再从 4 到 5、到 6、到 7。', '第一辆车跳三格，第二辆也跳三格。原来终点的数字并不能说明路程。', '妈妈笑着说：“你检查了整段路，而不只是终点。”'],
    choices: ['去上课'],
  },
  'childhood-study-toy': {
    lines: ['你把橡皮放在第 2 格旁边标记起点，再让玩具小车一次走一格：走三步到第 5 格。', '你把橡皮移到第 4 格再试一次。走三步到第 7 格。两段路一样长。', '妈妈点点头：“橡皮帮你牢牢记住了起点。”'],
    choices: ['去上课'],
  },
};

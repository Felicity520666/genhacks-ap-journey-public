import type { OrientationActivity } from '../types/save';

export const FIRST_WEEK_ROUTE_COPY = {
  study: {
    title: 'Library — Fundraiser Team',
    intro: ['Mina is lettering a sign for the school fundraiser. The record says 8 tickets were sold by minute 2 and 20 by minute 6.', 'One student suggests writing “20 tickets per minute.” What should the sign say?'],
    choices: ['Average: 3 tickets per minute', '20 tickets per minute'],
    retry: ['Mina points to the two records. “What changed during those four minutes?”', 'Ticket sales rose by 12 over 4 minutes. Try the sign again.'],
    result: ['You write “Average: 3 tickets per minute.” The team checks 12 ÷ 4, then tapes the corrected sign above the table.', 'Visitors can now tell the number describes the rate during that interval—not the total sold.'],
  },
  activity: {
    title: 'Orientation Follow-up',
    choose: 'Which activity will you return to?',
    scenes: {
      'club-fair': {
        intro: ['At the Club Fair, an arrow sign accidentally sends new visitors past the club table.', 'A new student pauses at the doorway. What will you do first?'],
        choices: ['Move the sign now', 'Walk the route with the new visitor first'],
        results: {
          move: ['You turn the arrow toward the table. The next visitors follow it straight to the club, and the empty side of the room begins to fill.'],
          walk: ['You walk beside the visitor and notice the arrow is clear from inside but misleading at the door. You move it to the entrance; the next group reaches the table without help.'],
        },
      },
      'ap-preview': {
        intro: ['Back at the AP Learning Center, the workshop mentor finds a practice card whose graph label is missing.', 'How will you make the card useful for the next group?'],
        choices: ['Sketch and label the changing quantity', 'Explain the graph aloud to the mentor'],
        results: {
          draw: ['You add a clear quantity label and a small sketch. The next student can match the graph to the situation without guessing.'],
          explain: ['As you explain, the mentor writes your key words beside the axes. The next group uses those labels to read the graph correctly.'],
        },
      },
      'campus-help': {
        intro: ['At the campus help desk, the guide finds that the library is still missing from the welcome map.', 'How will you help the next new student find it?'],
        choices: ['Draw the quiet route on the map', 'Ask the desk volunteer to verify a shortcut'],
        results: {
          map: ['You add the courtyard turn and library door to the map. A new student follows your route and arrives without doubling back.'],
          shortcut: ['The volunteer checks the accessible shortcut with you. You mark it clearly, and the next visitor reaches the library with one simple turn.'],
        },
      },
    } satisfies Record<OrientationActivity, unknown>,
  },
  restore: {
    title: 'Home — After a Tiring Day',
    intro: ['Your bag lands beside the chair. A group message asks whether someone can help organize tomorrow’s materials.', 'You want to help, but today has taken everything out of you. What will you send?'],
    choices: ['Ask Mina to cover today', 'Offer to help tomorrow'],
    replies: {
      cover: ['Mina replies, “I can cover today. Get some rest—we can split the next one.”'],
      tomorrow: ['Mina replies, “Tomorrow works. I’ll leave the labels for you and handle tonight’s list.”'],
    },
    mornings: {
      cover: ['The next morning, Mina shows you the finished materials. “You look more like yourself. We’ll split the next job.”'],
      tomorrow: ['The next morning, Mina passes you the labels she saved. You finish them while she checks the list, exactly as planned.'],
    },
  },
  continue: 'Continue to Friday reflection',
} as const;

export const AR_FOLLOW_UP = {
  study: {
    title: 'في المكتبة — فريق جمع التبرعات',
    intro: ['تكتب مينا لافتة لحملة المدرسة. يشير السجل إلى بيع 8 تذاكر عند الدقيقة الثانية و20 تذكرة عند الدقيقة السادسة.', 'يقترح أحد الطلاب كتابة «20 تذكرة في الدقيقة». ماذا تكتب على اللافتة؟'],
    choices: ['المتوسط: 3 تذاكر في الدقيقة', '20 تذكرة في الدقيقة'],
    retry: ['تشير مينا إلى القراءتين: «ما الذي تغيّر خلال الدقائق الأربع؟»', 'زادت المبيعات بمقدار 12 تذكرة خلال 4 دقائق. حاول مرة أخرى.'],
    result: ['تكتب «المتوسط: 3 تذاكر في الدقيقة». يراجع الفريق قسمة 12 على 4 ويعلّق اللافتة المصححة.', 'يفهم الزوار الآن أن العدد يصف معدّل البيع خلال تلك الفترة.'],
  },
  activity: {
    title: 'العودة إلى أنشطة التعريف',
    choose: 'إلى أي نشاط ستعود؟',
    scenes: {
      'club-fair': {
        intro: ['في معرض الأندية، يوجّه سهمٌ الزوار إلى ما بعد طاولة النادي.', 'يتوقف طالب جديد عند الباب. ماذا تفعل أولًا؟'],
        choices: ['حرّك اللافتة الآن', 'اسلك الطريق مع الزائر أولًا'],
        results: {
          move: ['توجّه السهم نحو الطاولة. يصل الزوار الجدد مباشرة إلى النادي.'],
          walk: ['تسير مع الزائر وتلاحظ أن السهم مربك عند الباب. تنقله إلى المدخل، فتصل المجموعة التالية دون مساعدة.'],
        },
      },
      'ap-preview': {
        intro: ['يجد المشرف في مركز التعلّم بطاقة تدريب ينقصها عنوان الرسم.', 'كيف تجعل البطاقة مفيدة للمجموعة التالية؟'],
        choices: ['ارسم الكمية المتغيّرة وضع تسمية لها', 'اشرح الرسم للمشرف بصوت مسموع'],
        results: {
          draw: ['تضيف رسمًا صغيرًا وتسمية واضحة للكمية. يربط الطالب التالي الرسم بالموقف بسهولة.'],
          explain: ['يكتب المشرف كلماتك بجانب المحاور. وتستخدم المجموعة التالية هذه التسميات لقراءة الرسم.'],
        },
      },
      'campus-help': {
        intro: ['يلاحظ المرشد عند مكتب الاستعلامات أن المكتبة غير مبيّنة على خريطة الترحيب.', 'كيف تساعد الطالب الجديد التالي على الوصول إليها؟'],
        choices: ['ارسم المسار الهادئ على الخريطة', 'اطلب من المتطوع التحقق من الطريق المختصر'],
        results: {
          map: ['ترسم انعطافة الساحة وباب المكتبة. يتبع طالب جديد المسار ويصل دون أن يضطر للعودة.'],
          shortcut: ['يتحقق المتطوع معك من الطريق المختصر الميسّر. تبيّنه على الخريطة، فيصل الزائر التالي بانعطافة واحدة.'],
        },
      },
    },
  },
} satisfies {
  study: Record<keyof typeof FIRST_WEEK_ROUTE_COPY.study, string[] | string>;
  activity: { title: string; choose: string; scenes: Record<OrientationActivity, unknown> };
};

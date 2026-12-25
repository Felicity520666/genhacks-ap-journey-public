import { COLLEGE_BOARD_RESOURCES } from '../apCurriculum';

export const RESOURCE_CATEGORIES = ['exam', 'lessons', 'tools', 'tutoring'] as const;

export const RESOURCES = [
  { id: 'frq', category: 'exam', publisher: 'AP Central', access: 'free', url: COLLEGE_BOARD_RESOURCES.releasedQuestions, tags: 'FRQ rubric scoring' },
  { id: 'examFormat', category: 'exam', publisher: 'College Board', access: 'free', url: 'https://apstudents.collegeboard.org/courses/ap-calculus-ab/assessment', tags: 'AP Calculus AB timing' },
  { id: 'course', category: 'exam', publisher: 'AP Central', access: 'free', url: 'https://apcentral.collegeboard.org/courses/ap-calculus-ab', tags: 'CED AP Calculus AB' },
  { id: 'classroom', category: 'exam', publisher: 'College Board', access: 'schoolAccess', url: 'https://myap.collegeboard.org/', tags: 'My AP AP Classroom AP Daily' },
  { id: 'bluebook', category: 'exam', publisher: 'Bluebook', access: 'appAccess', url: 'https://bluebook.collegeboard.org/students/practice', tags: 'test preview digital' },
  { id: 'khan', category: 'lessons', publisher: 'Khan Academy', access: 'free', url: 'https://www.khanacademy.org/math/ap-calculus-ab', tags: 'AP Calculus AB limits derivatives integrals' },
  { id: 'openstax', category: 'lessons', publisher: 'OpenStax', access: 'free', url: 'https://openstax.org/details/books/calculus-volume-1', tags: 'textbook volume 1' },
  { id: 'desmos', category: 'tools', publisher: 'Desmos', access: 'free', url: 'https://www.desmos.com/calculator', tags: 'graph calculator' },
  { id: 'calculator', category: 'tools', publisher: 'AP Central', access: 'free', url: 'https://apcentral.collegeboard.org/exam-administration-ordering-scores/administering-exams/exam-policies/calculator-policy', tags: 'calculator Desmos AP rules' },
  { id: 'schoolhouse', category: 'tutoring', publisher: 'Schoolhouse.world', access: 'freeAccount', url: 'https://schoolhouse.world/course/calculus', tags: 'calculus Sal Khan' },
  { id: 'schoolhouseAp', category: 'tutoring', publisher: 'Schoolhouse.world', access: 'freeAccount', url: 'https://schoolhouse.world/course/ap', tags: 'AP test review' },
] as const;

export type ResourceCategory = typeof RESOURCE_CATEGORIES[number];
export type StudyResource = typeof RESOURCES[number];

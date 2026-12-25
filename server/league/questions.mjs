// Original exercises. Keep this module on the server.
const item = (prompt, choices, key, explanation, table) => ({
  prompt, choices: choices.map((text, index) => ({ id: String(index + 1), text })),
  key: String(key), explanation, table,
});

export const duel = [
  item('A function is defined by f(x) = (x² − 16)/(x − 4) for x ≠ 4, and f(4) = 6. What is the limit of f(x) as x approaches 4?',
    ['4', '6', '8', 'The limit does not exist'], 3,
    'For x ≠ 4 the quotient is x + 4. The limit is 8 even though the point value is 6.'),
  item('Let g(x) = 5 cos(x²). What is g′(x)?',
    ['−10x sin(x²)', '−5 sin(x²)', '−10x sin(2x)', '10x sin(x²)'], 1,
    'The outer derivative contributes −5 sin(x²). The inner derivative contributes 2x.'),
  item('On [0, 4], let f(x) = x³ − 6x² + 9x. Which x gives the absolute minimum?',
    ['0 only', '3 only', '4 only', 'Both 0 and 3'], 4,
    'Check endpoints and the critical points at 1 and 3. The values at 0, 1, 3, and 4 are 0, 4, 0, and 4, respectively.'),
  item('Use a midpoint sum with subintervals [0, 2], [2, 4], and [4, 8] to approximate the integral of r(t) from 0 to 8.',
    ['16', '18', '20', '22'], 2,
    'The widths are 2, 2, and 4. Multiply by the values at t = 1, 3, and 6: 2(2) + 2(5) + 4(1) = 18.',
    { headings: ['t', 'r(t)'], rows: [[1, 2], [3, 5], [6, 1]] }),
  item('A particle has velocity v(t) = 2t − 4 metres per second for 0 ≤ t ≤ 3. What total distance does it travel?',
    ['3 metres', '4 metres', '5 metres', '7 metres'], 3,
    'The particle changes direction at t = 2. Its signed displacements on [0, 2] and [2, 3] are −4 and +1 metres. The total distance is 4 + 1 = 5 metres.'),
];

export const relay = [
  {
    title: 'Water tank · Net change',
    table: item('The table records net inflow r(t) at two times. The rate is linear between them. What is the signed change in the volume from t = 2 to 3?',
      ['−1 L', '−0.5 L', '0 L', '+0.5 L'], 2,
      'The signed area is a triangle below the horizontal axis with width 1 minute and height 1 L/min. Its contribution is −0.5 L.',
      { headings: ['t (minutes)', 'r(t) (L/min)'], rows: [[2, 0], [3, -1]] }),
    equation: item('A tank starts with 10 L. Its net inflow is r(t) = 2 − t litres per minute on [0, 3]. What volume is present at t = 3?',
      ['8.5 L', '10 L', '11.5 L', '12.5 L'], 3,
      'Add the net integral [2t − t²/2] from 0 to 3, which equals 1.5 L, to the initial 10 L.'),
    synthesis: item('How can the water level fall during the final minute while ending above its initial level?',
      ['The negative contribution is smaller than the earlier positive contribution.',
       'An integral of a rate always ignores its negative parts.',
       'The final rate is negative, so the net change must be negative.',
       'The earlier positive rate changes the starting volume but has no effect on the integral.'], 1,
      'The first two minutes contribute +2 L. The final minute contributes −0.5 L. Net change is +1.5 L.'),
  },
  {
    title: 'Rehearsal cart · Motion',
    table: item('The table gives signed velocity. The velocity is linear between these times. When is the cart at rest?',
      ['t = 0', 't = 1', 't = 2', 't = 3'], 3,
      'The cart is at rest when the velocity reaches zero. −2 and +2 are opposite values at equally spaced times around t = 2.',
      { headings: ['t (seconds)', 'v(t) (m/s)'], rows: [[1, -2], [3, 2]] }),
    equation: item('The velocity of a cart is v(t) = 2t − 4 metres per second. How is speed changing at t = 1?',
      ['Increasing at 2 m/s²', 'Decreasing at 2 m/s²', 'Constant', 'Increasing at 4 m/s²'], 2,
      'At t = 1, v(t) < 0, so speed is −v(t) near this instant. Its derivative is −2 m/s².'),
    synthesis: item('Which statement describes the cart immediately after t = 2?',
      ['It moves in the negative direction and slows down.',
       'It remains stopped because its velocity was zero.',
       'It moves in the positive direction and slows down.',
       'It moves in the positive direction and speeds up.'], 4,
      'Immediately after 2, velocity is positive and continues to increase. Its magnitude increases.'),
  },
  {
    title: 'School garden · Optimization',
    table: item('The derivative of the garden area is positive on (0, 3) and negative on (3, 6). Where is the largest area on [0, 6], assuming continuity?',
      ['x = 0', 'x = 3', 'x = 6', 'Cannot be determined'], 2,
      'The area increases until x = 3 and decreases thereafter, so x = 3 gives the absolute maximum.',
      { headings: ['Interval', 'Sign of A′(x)'], rows: [['(0, 3)', '+'], ['(3, 6)', '−']] }),
    equation: item('A rectangular garden has width x metres and length 12 − 2x metres, where 0 ≤ x ≤ 6. Find its maximum area.',
      ['12 m²', '18 m²', '24 m²', '36 m²'], 2,
      'A(x) = 12x − 2x². The derivative 12 − 4x vanishes at x = 3. The endpoints have zero area and A(3) = 18 m².'),
    synthesis: item('What observation proves that the candidate x = 3 is a maximum over the entire feasible interval?',
      ['The derivative is zero at x = 3 and every zero of a derivative is a maximum.',
       'The area is positive at some point.',
       'The area increases on the interval to the left of 3 and decreases on the interval to its right.',
       'The dimensions happen to be integers.'], 3,
      'Continuity and the derivative signs show that no other value on the interval gives a larger area.'),
  },
];

export function publicQuestion({ prompt, choices, table }) {
  return { prompt, choices, table, calculator: 'No calculator' };
}

export const LOCAL_DUEL_EDITION='local-duel-v1';
export const LOCAL_DUEL_ROUNDS=[
 {id:'relay-change',calculator:'No calculator',prompt:'A quantity has values Q(0)=12, Q(2)=7. What is the signed change on [0,2]?',options:['−5','5','19','−19'],key:0,explanation:'Signed change is final minus initial: 7−12=−5.'},
 {id:'relay-derivative',calculator:'No calculator',prompt:'If f(x)=x³−2x, what is f′(2)?',options:['8','10','12','14'],key:1,explanation:'f′(x)=3x²−2, so f′(2)=10.'},
 {id:'relay-accumulation',calculator:'No calculator',prompt:'A rate is −3 units/hour for 2 hours. What is its contribution to accumulation?',options:['−6 units','−1 unit','1 unit','6 units'],key:0,explanation:'Rate × duration gives (−3)(2)=−6 units.'},
 {id:'relay-area',calculator:'No calculator',prompt:'On 0≤x≤1, which integral gives the area between y=x and y=x²?',options:['∫(x²−x)dx','∫(x−x²)dx','∫(x+x²)dx','∫x² dx'],key:1,explanation:'The upper curve is x and the lower curve is x².'},
 {id:'relay-ivp',calculator:'Graphing calculator permitted (not required)',prompt:'If y′=2x and y(0)=3, what is y(2)?',options:['4','5','7','9'],key:2,explanation:'Integrate to y=x²+C; y(0)=3 gives C=3 and y(2)=7.'},
] as const;

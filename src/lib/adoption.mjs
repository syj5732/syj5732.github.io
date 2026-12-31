// A single in-memory application. A second submit or a stale decision is a no-op.
export const pets = [
 {name:'团子', species:'猫', breed:'中华田园猫', age:'2 岁', sex:'母', vaccine:'已接种', text:'喜欢晒太阳，轻轻挠下巴就会眯起眼睛。', left:91},
 {name:'奶糖', species:'狗', breed:'小型混血犬', age:'5 个月', sex:'公', vaccine:'接种中', text:'爱追小球，也喜欢窝在脚边打盹。', left:397},
 {name:'橘子', species:'猫', breed:'橘猫', age:'1 岁 3 个月', sex:'母', vaccine:'已接种', text:'正在学着和人亲近，最喜欢午后的窗台。', left:704},
 {name:'雪糕', species:'猫', breed:'白底狸花猫', age:'1 岁', sex:'公', vaccine:'已接种', text:'安静好奇，会跟着逗猫棒满屋跑。', left:1010}
];
export const profiles = [
 {name:'小林', home:'自有住房，已封窗', experience:'有三年照顾猫狗的经验，附近有宠物医院。'},
 {name:'小周', home:'整租，已获房东同意', experience:'第一次领养，已经准备好食物、窝和玩具。'}
];
export function start() {
 return { step:'pick', pet:null, applicant:null, decision:null, visit:null };
}
export function transition(s, action, value, now=new Date()) {
 if(action==='reset') return start();
 if(action==='select' && s.step==='pick' && Number.isInteger(value) && pets[value])
   return {...s, step:'apply', pet:value};
 if(action==='back' && s.step==='apply') return start();
 if(action==='submit' && s.step==='apply' && Number.isInteger(value) && profiles[value])
   return {...s, step:'pending', applicant:value};
 if(action==='review' && s.step==='pending') return {...s, step:'review'};
 if(action==='return' && s.step==='review') return {...s, step:'pending'};
 if(action==='reject' && s.step==='review') return {...s, step:'result',decision:'rejected'};
 if(action==='approve' && s.step==='review') {
   const due = new Date(now);
   due.setDate(due.getDate()+7);
   return {...s, step:'result', decision:'approved', visit:due};
 }
 return s;
}

// 天干地支
const GAN  = ["甲","乙","丙","丁","戊","己","庚","辛","壬","癸"];
const ZHI  = ["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];

// 二十四节气（节 / 气）
const JIE = ["立春","惊蛰","清明","立夏","芒种","小暑","立秋","白露","寒露","立冬","大雪","小寒"];
const QI  = ["雨水","春分","谷雨","小满","夏至","大暑","处暑","秋分","霜降","小雪","冬至","大寒"];
const ALL_TERM = [...JIE, ...QI];
const M_ZHI = ["寅","卯","辰","巳","午","未","申","酉","戌","亥","子","丑"];

// 节气缓存
const termCache = new Map();
function getTermMap(y) {
  if (termCache.has(y)) return termCache.get(y);
  const map = {};
  const C = {
    "立春":3.87,"雨水":18.73,"惊蛰":5.63,"春分":20.64,
    "清明":4.81,"谷雨":20.1,"立夏":5.52,"小满":21.04,
    "芒种":5.678,"夏至":21.37,"小暑":6.509,"大暑":22.83,
    "立秋":7.5,"处暑":23.43,"白露":7.646,"秋分":23.04,
    "寒露":8.318,"霜降":23.43,"立冬":7.438,"小雪":22.36,
    "大雪":7.18,"冬至":21.94,"小寒":5.88,"大寒":20.14
  };
  const monthMap = {
    "立春":2,"雨水":2,"惊蛰":3,"春分":3,"清明":4,"谷雨":4,
    "立夏":5,"小满":5,"芒种":6,"夏至":6,"小暑":7,"大暑":7,
    "立秋":8,"处暑":8,"白露":9,"秋分":9,"寒露":10,"霜降":10,
    "立冬":11,"小雪":11,"大雪":12,"冬至":12,"小寒":1,"大寒":1
  };
  const Y = y % 100;
  for (const n of ALL_TERM) {
    const m = monthMap[n];
    const lp = Math.floor((["小寒","大寒","立春","雨水"].includes(n) ? Y - 1 : Y) / 4);
    let d = Math.floor(Y * 0.2422 + C[n]) - lp;
    if (y === 2027 && n === "小寒") d = 5;
    map[`${y}-${m}-${d}`] = n;
  }
  termCache.set(y, map);
  return map;
}

function getTerm(date) {
  const y = date.getFullYear(), m = date.getMonth() + 1, d = date.getDate();
  const k = `${y}-${m}-${d}`;
  const t = {...getTermMap(y-1), ...getTermMap(y), ...getTermMap(y+1)};
  return t[k] || "";
}

// 年干支（以春节为界）
function getYearGZ(date) {
  const lunar = getLunarDate(date);
  const ly = lunar.year;
  return GAN[(ly - 4) % 10] + ZHI[(ly - 4) % 12];
}
// =========================
// ✅ 干支历年干（以【立春】为界，仅用于推算月干）
// =========================
function getYearGZForMonth(date) {
  const y = date.getFullYear();
  // 找到当年立春
  const termMap = getTermMap(y);
  const lcKeys = Object.keys(termMap).filter(k => termMap[k] === '立春');
  const lc = lcKeys.length ? new Date(lcKeys[0]) : new Date(y, 1, 4); // 默认2月4日
  
  // 立春前：用上一年干支
  if (date < lc) {
    return GAN[(y - 1 - 4) % 10] + ZHI[(y - 1 - 4) % 12];
  } else {
    return GAN[(y - 4) % 10] + ZHI[(y - 4) % 12];
  }
}
// =========================
// ✅ 月干支（按节气，用干支历年干推算）
// =========================
function getMonthGZ(date) {
  // 关键修复：月干必须用【立春为界】的年干
  const yearGZ = getYearGZForMonth(date);
  const yearGan = yearGZ[0];
  const y = date.getFullYear();
  const termMap = { ...getTermMap(y-1), ...getTermMap(y), ...getTermMap(y+1) };
  
  // 只取【节】用于月份划分
  const jieKeys = Object.keys(termMap)
    .filter(k => JIE.includes(termMap[k]))
    .sort((a,b) => new Date(a)-new Date(b));

  let idx = 0;
  for (const k of jieKeys) {
    const n = termMap[k];
    const i = JIE.indexOf(n);
    const [ty, tt, td] = k.split("-").map(Number);
    if (date >= new Date(ty, tt-1, td)) idx = i;
  }

  const hu = {
    "甲":2, "乙":4, "丙":6, "丁":8, "戊":0,
    "己":2, "庚":4, "辛":6, "壬":8, "癸":0
  };
  const g = (hu[yearGan] + idx) % 10;
  return GAN[g] + M_ZHI[idx % 12];
}
// 日干支
function getDayGZ(date) {
  const base = new Date(Date.UTC(1900, 0, 1));
  const target = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const days = Math.floor((target - base) / 86400000);
  const idx = (days + 10) % 60;
  return GAN[idx % 10] + ZHI[idx % 12];
}

// 农历转换
function getLunarDate(date){
  const lunarInfo=[0x04bd8,0x04ae0,0x0a570,0x054d5,0x0d260,0x0d950,0x16554,0x056a0,0x09ad0,0x055d2,0x04ae0,0x0a5b6,0x0a4d0,0x0d250,0x1d255,0x0b540,0x0d6a0,0x0ada2,0x095b0,0x14977,0x04970,0x0a4b0,0x0b4b5,0x06a50,0x06d40,0x1ab54,0x02b60,0x09570,0x052f2,0x04970,0x06566,0x0d4a0,0x0ea50,0x06e95,0x05ad0,0x02b60,0x186e3,0x092e0,0x1c8d7,0x0c950,0x0d4a0,0x1d8a6,0x0b550,0x056a0,0x1a5b4,0x025d0,0x092d0,0x0d2b2,0x0a950,0x0b557,0x06ca0,0x0b550,0x15355,0x04da0,0x0a5b0,0x14573,0x052b0,0x0a9a8,0x0e950,0x06aa0,0x0aea6,0x0ab50,0x04b60,0x0aae4,0x0a570,0x05260,0x0f263,0x0d950,0x05b57,0x056a0,0x096d0,0x04dd5,0x04ad0,0x0a4d0,0x0d4d4,0x0d250,0x0d558,0x0b540,0x0b6a0,0x195a6,0x095b0,0x049b0,0x0a974,0x0a4b0,0x0b27a,0x06a50,0x06d40,0x0af46,0x0ab60,0x09570,0x04af5,0x04970,0x064b0,0x074a3,0x0ea50,0x06b58,0x055c0,0x0ab60,0x096d5,0x092e0,0x0c960,0x0d954,0x0d4a0,0x0da50,0x07552,0x056a0,0x0abb7,0x025d0,0x092d0,0x0cab5,0x0a950,0x0b4a0,0x0baa4,0x0ad50,0x055d9,0x04ba0,0x0a5b0,0x15176,0x052b0,0x0a930,0x07954,0x06aa0,0x0ad50,0x05b52,0x04b60,0x0a6e6,0x0a4e0,0x0d260,0x0ea65,0x0d530,0x05aa0,0x076a3,0x096d0,0x04bd7,0x04ad0,0x0a4d0,0x1d0b6,0x0d250,0x0d520,0x0dd45,0x0b5a0,0x056d0,0x055b2,0x049b0,0x0a577,0x0a4b0,0x0aa50,0x1b255,0x06d20,0x0ada0];
  const n1=['日','一','二','三','四','五','六','七','八','九','十'];
  const n2=['初','十','廿','卅'];
  const n3=['正','二','三','四','五','六','七','八','九','十','冬','腊'];
  let y=date.getFullYear(),m=date.getMonth()+1,d=date.getDate();
  
  function getLunarYearDays(year){
    let sum=348;
    for(let i=0x8000;i>0x8;i>>=1) sum+=(lunarInfo[year-1900]&i)?1:0;
    return sum+getLeapMonthDays(year);
  }
  function getLeapMonth(year){ return lunarInfo[year-1900]&0xf; }
  function getLeapMonthDays(year){
    let lm=getLeapMonth(year);
    return lm ? (lunarInfo[year-1900]&0x10000 ? 30 : 29) : 0;
  }
  function getLunarMonthDays(year,month){
    return lunarInfo[year-1900]&(0x10000>>month) ? 30 : 29;
  }

  let offset=(Date.UTC(y,m-1,d)-Date.UTC(1900,0,31))/86400000;
  let i,temp,ly,lm,ld,leap=0;
  for(i=1900;i<2100&&offset>0;i++){ temp=getLunarYearDays(i); offset-=temp; }
  if(offset<0){ offset+=temp; i--; }
  ly=i; leap=getLeapMonth(ly); let isLeap=false;
  for(i=1;i<13&&offset>0;i++){
    if(leap>0&&i==leap+1&&!isLeap){ i--; isLeap=true; temp=getLeapMonthDays(ly); }
    else temp=getLunarMonthDays(ly,i);
    offset-=temp;
    if(isLeap&&i==leap+1) isLeap=false;
  }
  if(offset<0){ offset+=temp; i--; }
  lm=i; ld=offset+1;
  
  let ms=n3[lm-1]+'月';
  let ds;
  if(ld==10)ds='初十';
  else if(ld==20)ds='二十';
  else if(ld==30)ds='三十';
  else ds=n2[~~(ld/10)]+n1[ld%10];
  return {year:ly,month:lm,day:ld,text:ms+ds};
}
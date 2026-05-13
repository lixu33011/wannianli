// 公历 + 农历节日
function getFestival(date) {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const lunar = getLunarDate(date);
  const lm = lunar.month;
  const ld = lunar.day;

  // 公历节日
  if (m === 1 && d === 1) return "元旦";
  if (m === 3 && d === 8) return "妇女节";
  if (m === 3 && d === 12) return "植树节";
  if (m === 5 && d === 1) return "劳动节";
  if (m === 5 && d === 4) return "青年节";
  if (m === 6 && d === 1) return "儿童节";
  if (m === 7 && d === 1) return "建党节";
  if (m === 8 && d === 1) return "建军节";
  if (m === 9 && d === 10) return "教师节";
  if (m === 10 && d === 1) return "国庆节";

  // 农历节日
  if (lm === 1 && ld === 1) return "春节";
  if (lm === 1 && ld === 15) return "元宵节";
  if (lm === 2 && ld === 2) return "龙抬头";
  if (lm === 5 && ld === 5) return "端午节";
  if (lm === 7 && ld === 7) return "七夕节";
  if (lm === 7 && ld === 15) return "中元节";
  if (lm === 8 && ld === 15) return "中秋节";
  if (lm === 9 && ld === 9) return "重阳节";
  if (lm === 12 && ld === 8) return "腊八节";
  if (lm === 12 && ld === 23) return "小年";
  if (lm === 12 && ld === new Date(y, m - 1, 0).getDate()) return "除夕";

  return "";
}
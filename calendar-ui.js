// 全局状态
let view = 'month';
let cur = new Date();
let sel = new Date();

// DOM元素
const $ym = document.getElementById('ym');
const $days = document.getElementById('days');
const $yearView = document.getElementById('yearView');
const $dayDetail = document.getElementById('dayDetail');
const $backBtn = document.getElementById('backBtn');
const $prev = document.getElementById('prev');
const $next = document.getElementById('next');
const $monthWeek = document.getElementById('monthWeek');
const $hlBox = document.getElementById('hlBox');

// ===================== 修复 1：补充你缺失的 2 个核心函数 =====================
// 显示月视图
function showMonth() {
  view = 'month';
  $yearView.style.display = 'none';
  $monthWeek.style.display = 'grid';
  $days.style.display = 'grid';
  $dayDetail.style.display = 'none';
  $backBtn.style.display = 'inline-block'; // 显示返回
  renderMonthWeek(); // 渲染星期头部
  renderMonth();
}

// 渲染月视图
function renderMonth() {
  $days.innerHTML = '';
  $ym.textContent = cur.getFullYear() + '年' + (cur.getMonth() + 1) + '月';

  const firstDay = new Date(cur.getFullYear(), cur.getMonth(), 1);
  const lastDay = new Date(cur.getFullYear(), cur.getMonth() + 1, 0);
  const firstWeekDay = firstDay.getDay();

  // 上月空白填充
  for (let i = 0; i < firstWeekDay; i++) {
    $days.appendChild(addDay(null, true));
  }

  // 当月日期
  for (let d = 1; d <= lastDay.getDate(); d++) {
    const day = new Date(cur.getFullYear(), cur.getMonth(), d);
    $days.appendChild(addDay(day, false));
  }

  // 下月空白填充到 6*7=42 格
  const total = $days.children.length;
  for (let i = total; i < 42; i++) {
    $days.appendChild(addDay(null, true));
  }
}

// 渲染星期头部（日一二三四五六）
function renderMonthWeek() {
  const week = ['日', '一', '二', '三', '四', '五', '六'];
  $monthWeek.innerHTML = '';
  week.forEach((name, i) => {
    const el = document.createElement('div');
    el.textContent = name;
    el.className = i === 0 ? 'sun' : i === 6 ? 'sat' : '';
    $monthWeek.appendChild(el);
  });
}
// ==========================================================================

// 按钮事件
$backBtn.onclick = () => view === 'day' ? showMonth() : showYear();
$prev.onclick = () => {
  if (view === 'year') { cur.setFullYear(cur.getFullYear() - 1); showYear(); }
  else if (view === 'month') { cur.setMonth(cur.getMonth() - 1); renderMonth(); }
  else { sel.setDate(sel.getDate() - 1); showDay(); }
};
$next.onclick = () => {
  if (view === 'year') { cur.setFullYear(cur.getFullYear() + 1); showYear(); }
  else if (view === 'month') { cur.setMonth(cur.getMonth() + 1); renderMonth(); }
  else { sel.setDate(sel.getDate() + 1); showDay(); }
};

// 日期单元格渲染
function addDay(date, other) {
  // 修复 2：空日期安全处理
  if (!date || !(date instanceof Date) || isNaN(date.getTime())) {
    const el = document.createElement('div');
    el.className = 'day other';
    return el;
  }

  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const w = date.getDay();

  let lunar = { text: '' };
  try { lunar = getLunarDate(date); } catch (e) {}

  let term = '';
  try { term = getTerm(date); } catch (e) {}

  let fest = '';
  try { fest = getFestival(date); } catch (e) {}

  let yearGZ = '', monthGZ = '', dayGZ = '';
  try {
    yearGZ = getYearGZ(date);
    monthGZ = getMonthGZ(date);
    dayGZ = getDayGZ(date);
  } catch (e) {}

  const el = document.createElement('div');
  el.className = 'day';
  if (other) el.classList.add('other');
  if (w === 0) el.classList.add('sun');
  if (w === 6) el.classList.add('sat');

  const today = new Date();
  if (date.toDateString() === today.toDateString()) {
    el.classList.add('today');
  }

  el.innerHTML = `
    <div class="greg">${d}</div>
    <div class="lun">${lunar.text || ''}</div>
    <div class="gz">${yearGZ} ${monthGZ} ${dayGZ}</div>
    ${fest ? `<div class="festival">${fest}</div>` : ''}
    ${term ? `<div class="term">${term}</div>` : ''}
  `;

  el.onclick = () => { sel = new Date(date); showDay(); };
  return el;
}

// 年视图
function showYear() {
  view = 'year';
  $yearView.style.display = 'grid';
  $monthWeek.style.display = 'none';
  $days.style.display = 'none';
  $dayDetail.style.display = 'none';
  $backBtn.style.display = 'none'; // 年视图必须隐藏
  $ym.textContent = cur.getFullYear() + '年';
  renderYear();
}

function renderYear() {
  $yearView.innerHTML = '';
  const wk = ['日', '一', '二', '三', '四', '五', '六'];
  const y = cur.getFullYear();
  for (let m = 0; m < 12; m++) {
    const b = document.createElement('div');
    b.className = 'year-month';
    const t = document.createElement('div');
    t.className = 'year-month-title';
    t.textContent = (m + 1) + '月';
    b.appendChild(t);
    const wb = document.createElement('div');
    wb.className = 'year-month-week';
    wk.forEach((s, i) => {
      const d = document.createElement('div');
      d.textContent = s;
      if (i === 0) d.className = 'sun';
      if (i === 6) d.className = 'sat';
      wb.appendChild(d);
    });
    b.appendChild(wb);
    const db = document.createElement('div');
    db.className = 'year-month-days';
    const f = new Date(y, m, 1);
    const wd = f.getDay();
    for (let i = 0; i < wd; i++) db.appendChild(document.createElement('div'));
    const l = new Date(y, m + 1, 0).getDate();
    for (let d = 1; d <= l; d++) {
      const c = document.createElement('div');
      c.textContent = d;
      const w = new Date(y, m, d).getDay();
      if (w === 0) c.className = 'sun';
      if (w === 6) c.className = 'sat';
      c.onclick = () => { cur = new Date(y, m, d); showMonth(); };
      db.appendChild(c);
    }
    b.appendChild(db);
    $yearView.appendChild(b);
  }
}

// 日详情视图
// 日详情视图 — 农历居中，节日节气居右
function showDay() {
  view = 'day';
  $yearView.style.display = 'none';
  $monthWeek.style.display = 'none';
  $days.style.display = 'none';
  $dayDetail.style.display = 'block';
  $backBtn.style.display = 'inline-block';

  const y = sel.getFullYear();
  const m = sel.getMonth() + 1;
  const d = sel.getDate();
  const w = ['日', '一', '二', '三', '四', '五', '六'][sel.getDay()];
  const lunar = getLunarDate(sel);
  const term = getTerm(sel) || '';
  const fest = (typeof getFestival === 'function' ? getFestival(sel) : '') || '';

  const yearGZ = getYearGZ(sel);
  const monthGZ = getMonthGZ(sel);
  const dayGZ = getDayGZ(sel);

  // 公历 + 星期
  const $g = document.getElementById('g');
  if ($g) {
    $g.textContent = `${y}年${m}月${d}日 星期${w}`;
  }

  // 节日 + 节气 居右显示
  const $festival = document.getElementById('festivalTip');
  if ($festival) {
    let tip = '';
    if (fest) tip += fest;
    if (term) tip += (tip ? ' ' : '') + term;
    $festival.textContent = tip;
  }

  // 农历（带干支年）居中显示
  const $l = document.getElementById('l');
  if ($l) {
  $l.textContent = `农历 ${getChineseYear(lunar.year)}年${lunar.text}`;
  }
// 公历年份 → 中文大写（如 2026 → 二零二六）

  // 黄历
  $hlBox.innerHTML = `
    <div class="hl-title">干支</div>
    <div class="hl-line"><span class="hl-label">年</span><span class="hl-content">${yearGZ}</span></div>
    <div class="hl-line"><span class="hl-label">月</span><span class="hl-content">${monthGZ}</span></div>
    <div class="hl-line"><span class="hl-label">日</span><span class="hl-content">${dayGZ}</span></div>
  `;
}

function getChineseYear(year) {
  const map = ['零','一','二','三','四','五','六','七','八','九'];
  return String(year).split('').map(n => map[n]).join('');
}
// 初始化（现在不会报错了）
showMonth();
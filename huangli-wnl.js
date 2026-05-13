// ==============================================
// 最终版：五行统一用纳音表达
// ==============================================
const wnlHuangLi = (function () {

const GAN  = ["甲","乙","丙","丁","戊","己","庚","辛","壬","癸"];
const ZHI  = ["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];
const JGX  = ["建","除","满","平","定","执","破","危","成","收","开","闭"];

const XIU_FULL = [
  "",
  "角木蛟","亢金龙","氐土貉","房日兔","心月狐","尾火虎","箕水豹",
  "斗木獬","牛金牛","女土蝠","虚日鼠","危月燕","室火猪","壁水貐",
  "奎木狼","娄金狗","胃土雉","昴日鸡","毕月乌","觜火猴","参水猿",
  "井木犴","鬼金羊","柳土獐","星日马","张月鹿","翼火蛇","轸水蚓"
];

// 六十甲子纳音（核心：统一用纳音代五行）
const NAYIN = {
  "甲子":"海中金","乙丑":"海中金","丙寅":"炉中火","丁卯":"炉中火","戊辰":"大林木","己巳":"大林木",
  "庚午":"路旁土","辛未":"路旁土","壬申":"剑锋金","癸酉":"剑锋金","甲戌":"山头火","乙亥":"山头火",
  "丙子":"涧下水","丁丑":"涧下水","戊寅":"城墙土","己卯":"城墙土","庚辰":"白蜡金","辛巳":"白蜡金",
  "壬午":"杨柳木","癸未":"杨柳木","甲申":"泉中水","乙酉":"泉中水","丙戌":"屋上土","丁亥":"屋上土",
  "戊子":"霹雳火","己丑":"霹雳火","庚寅":"松柏木","辛卯":"松柏木","壬辰":"长流水","癸巳":"长流水",
  "甲午":"沙中金","乙未":"沙中金","丙申":"山下火","丁酉":"山下火","戊戌":"平地木","己亥":"平地木",
  "庚子":"壁上土","辛丑":"壁上土","壬寅":"金箔金","癸卯":"金箔金","甲辰":"覆灯火","乙巳":"覆灯火",
  "丙午":"天河水","丁未":"天河水","戊申":"大驿土","己酉":"大驿土","庚戌":"钗钏金","辛亥":"钗钏金",
  "壬子":"桑柘木","癸丑":"桑柘木","甲寅":"大溪水","乙卯":"大溪水","丙辰":"沙中土","丁巳":"沙中土",
  "戊午":"天上火","己未":"天上火","庚申":"石榴木","辛酉":"石榴木","壬戌":"大海水","癸亥":"大海水"
};

// ==============================================
// 日级喜财福（保留正确逻辑）
// ==============================================
function getDayGod(riGan) {
  const XI  = {"甲":"东北","乙":"西北","丙":"西南","丁":"正南","戊":"东南","己":"东北","庚":"西北","辛":"西南","壬":"正南","癸":"东南"};
  const CAI = {"甲":"东北","乙":"西南","丙":"正西","丁":"正西","戊":"正北","己":"正北","庚":"正东","辛":"正东","壬":"正南","癸":"正南"};
  const FU  = {"甲":"正北","乙":"西南","丙":"西北","丁":"东南","戊":"东北","己":"正北","庚":"西南","辛":"西北","壬":"东南","癸":"东北"};
  return { xi: XI[riGan], cai: CAI[riGan], fu: FU[riGan] };
}

// ==============================================
// 十二时辰（仅保留纳音，删除原五行表述）
// ==============================================
function getShiChen(riGan, riZhi) {
  const SHI    = ["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];
  const GODS   = ["青龙","明堂","天刑","朱雀","金匮","天德","白虎","玉堂","天牢","玄武","司命","勾陈"];
  const GOOD   = new Set(["青龙","明堂","金匮","天德","玉堂","司命"]);
  const CHONG  = ["马","羊","猴","鸡","狗","猪","鼠","牛","虎","兔","龙","蛇"];
  const SHA    = ["南","东","北","西","南","东","北","西","南","东","北","西"];
  const TIME   = ["23:00-00:59","01:00-02:59","03:00-04:59","05:00-06:59","07:00-08:59","09:00-10:59","11:00-12:59","13:00-14:59","15:00-16:59","17:00-18:59","19:00-20:59","21:00-22:59"];

  const START_GAN = {"甲":0,"乙":2,"丙":4,"丁":6,"戊":8,"己":0,"庚":2,"辛":4,"壬":6,"癸":8};
  const sg = START_GAN[riGan];

  const qinLongStartZhi = {
    "子":"申","午":"申","卯":"寅","酉":"寅","寅":"子","申":"子",
    "巳":"午","亥":"午","辰":"辰","戌":"辰","丑":"戌","未":"戌"
  };
  const startIdx = SHI.indexOf(qinLongStartZhi[riZhi]);

  const list = [];
  for (let i=0; i<12; i++) {
    const gan    = GAN[(sg + i) % 10];
    const zhi    = SHI[i];
    const gz     = gan + zhi;
    const godIdx = (i - startIdx + 12) % 12;
    const god    = GODS[godIdx];
    const luck   = GOOD.has(god) ? "吉" : "凶";
    const chong  = "冲" + CHONG[i] + " 煞" + SHA[i];
    const time   = TIME[i];

    // 仅保留时辰纳音（用纳音代五行）
    list.push({
      gz, time, chong, god, luck,
      nayin: NAYIN[gz] || "" // 时辰五行=时辰纳音
    });
  }
  return list;
}

// ==============================================
// 其他核心模块（保留正确逻辑）
// ==============================================
function getXingXiuCorrect(year, month, day) {
  const baseDate = new Date(2026, 3, 9);
  const currDate = new Date(year, month-1, day);
  const D = Math.round((currDate - baseDate) / 86400000);
  let idx = (8 + D - 1) % 28;
  if (idx < 0) idx += 28;
  return XIU_FULL[idx + 1];
}

function getJianXingFull(riZhi, yueZhi) {
  const r = ZHI.indexOf(riZhi);
  const m = ZHI.indexOf(yueZhi);
  return JGX[(r - m + 12) % 12] + "日";
}

const TAI_SHEN = {
  "甲子":"占门碓外东南","乙丑":"碓磨厕外东南","丙寅":"厨灶炉外正南","丁卯":"仓库门外正南",
  "戊辰":"房床栖外正南","己巳":"占门床外正南","庚午":"占碓磨外正南","辛未":"厨灶厕外西南",
  "壬申":"仓库炉外西南","癸酉":"房床门外西南","甲戌":"门鸡栖外西南","乙亥":"碓磨床外西南",
  "丙子":"厨灶碓外西南","丁丑":"仓库厕外正西","戊寅":"房床炉外正西","己卯":"占大门外正西",
  "庚辰":"碓磨栖外正西","辛巳":"厨灶床外正西","壬午":"仓库碓外西北","癸未":"房床厕外西北",
  "甲申":"占门炉外西北","乙酉":"门碓磨外西北","丙戌":"厨灶栖外西北","丁亥":"仓库床外西北",
  "戊子":"房床碓外正北","己丑":"占门厕外正北","庚寅":"碓磨炉外正北","辛卯":"厨灶门外正北",
  "壬辰":"仓库栖外正北","癸巳":"占房床房内北","甲午":"占门碓房内北","乙未":"碓磨厕房内北",
  "丙申":"厨灶炉房内北","丁酉":"门仓库房内北","戊戌":"房床栖房内中","己亥":"占门床房内中",
  "庚子":"占碓磨房内南","辛丑":"厨灶厕房内南","壬寅":"仓库炉房内南","癸卯":"房床门房内西",
  "甲辰":"门鸡栖房内东","乙巳":"碓磨床房内东","丙午":"厨灶碓房内东","丁未":"仓库厕房内东",
  "戊申":"房床炉房内中","己酉":"占大门外东北","庚戌":"碓磨栖外东北","辛亥":"厨灶床外东北",
  "壬子":"仓库碓外东北","癸丑":"房床厕外东北","甲寅":"占门炉外东北","乙卯":"门碓磨外正东",
  "丙辰":"厨灶栖外正东","丁巳":"仓库床外正东","戊午":"房床碓外正东","己未":"占门厕外正东",
  "庚申":"碓磨炉外东南","辛酉":"厨灶门外东南","壬戌":"仓库栖外东南","癸亥":"占房床外东南"
};
function getTaiShen(gz) { return TAI_SHEN[gz] || ""; }

function getZhiShen(jx) {
  const m = {
    "建":"青龙","除":"明堂","满":"天刑","平":"朱雀",
    "定":"金匮","执":"天德","破":"白虎","危":"玉堂",
    "成":"天牢","收":"玄武","开":"司命","闭":"勾陈"
  };
  return m[jx.replace("日","")] || "";
}

function getPengZu(riGan, riZhi) {
  const g = {
    "甲":"甲不开仓财物耗散","乙":"乙不栽植千株不长","丙":"丙不修灶必见灾殃","丁":"丁不剃头头必生疮",
    "戊":"戊不受田田主不祥","己":"己不破券二主并亡","庚":"庚不经络织机虚张","辛":"辛不合酱主人不尝",
    "壬":"壬不泱水更难提防","癸":"癸不词讼理弱气强"
  };
  const z = {
    "子":"子不问卜自惹祸殃","丑":"丑不冠带主不还乡","寅":"寅不祭祀神鬼不尝","卯":"卯不穿井水泉不香",
    "辰":"辰不哭泣必主重丧","巳":"巳不远行财物伏藏","午":"午不苫盖屋主更张","未":"未不服药毒气入肠",
    "申":"申不安床鬼祟入房","酉":"酉不会客醉坐颠狂","戌":"戌不吃犬作怪上床","亥":"亥不嫁娶不利新郎"
  };
  return g[riGan] + "　" + z[riZhi];
}

function getChongSha(rz) {
  const c = {"子":"冲马","丑":"冲羊","寅":"冲猴","卯":"冲鸡","辰":"冲狗","巳":"冲猪",
             "午":"冲鼠","未":"冲牛","申":"冲虎","酉":"冲兔","戌":"冲龙","亥":"冲蛇"};
  const s = {"子":"煞南","丑":"煞东","寅":"煞北","卯":"煞西","辰":"煞南","巳":"煞东",
             "午":"煞北","未":"煞西","申":"煞南","酉":"煞东","戌":"煞北","亥":"煞西"};
  return c[rz] + "　" + s[rz];
}

function getYiJi(jxFull) {
  const jx = jxFull.replace("日","");
  const d = {
    "建":{yi:"祭祀、沐浴、扫舍、求医、治病",ji:"开市、出行、嫁娶、入宅、安葬"},
    "除":{yi:"祭祀、祈福、求嗣、开光、解除",ji:"安葬、动土、破土、开市、交易"},
    "满":{yi:"祭祀、祈福、修造、动土、安门",ji:"开市、交易、出行、嫁娶、安葬"},
    "平":{yi:"祭祀、沐浴、扫舍、平治道涂",ji:"开市、动土、破土、安葬、嫁娶"},
    "定":{yi:"嫁娶、纳采、出行、入宅、开市",ji:"动土、破土、安葬、行丧"},
    "执":{yi:"祭祀、祈福、求嗣、开光、安床",ji:"开市、入宅、出行、安葬、嫁娶"},
    "破":{yi:"求医、治病、破屋、坏垣、解除",ji:"嫁娶、开市、交易、入宅、安葬"},
    "危":{yi:"祭祀、祈福、求嗣、开光、安床",ji:"嫁娶、开市、入宅、安葬、出行"},
    "成":{yi:"嫁娶、纳采、开市、交易、安床",ji:"动土、破土、行丧、安葬"},
    "收":{yi:"祭祀、祈福、纳采、嫁娶、安床",ji:"开市、动土、破土、安葬、行丧"},
    "开":{yi:"嫁娶、纳采、开市、交易、开光",ji:"安葬、行丧、动土、破土"},
    "闭":{yi:"祭祀、祈福、修造、动土、安床",ji:"开市、出行、嫁娶、入宅"}
  };
  return d[jx] || {yi:"",ji:""};
}

// ==============================================
// 主入口（年月日五行统一用纳音）
// ==============================================
function get(date) {
  const y = date.getFullYear(), m = date.getMonth()+1, d = date.getDate();
  const yearGZ  = getYearGZ(date);  // 依赖外部正确函数
  const monthGZ = getMonthGZ(date); // 依赖外部正确函数
  const dayGZ   = getDayGZ(date);   // 依赖外部正确函数
  const rg = dayGZ[0], rz = dayGZ[1];
  const mz = monthGZ[1];
  const jx = getJianXingFull(rz, mz);
  const yj = getYiJi(jx);
  const dayGod = getDayGod(rg);

  return {
    // 年月日干支+纳音（纳音代五行）
    year: { gz: yearGZ,  nayin: NAYIN[yearGZ] || "" },  // 年五行=年纳音
    month: { gz: monthGZ, nayin: NAYIN[monthGZ] || "" }, // 月五行=月纳音
    day: { gz: dayGZ,   nayin: NAYIN[dayGZ] || "" },   // 日五行=日纳音
    
    // 其他核心信息
    jianxing: jx,
    xingxiu: getXingXiuCorrect(y, m, d),
    chongsha: getChongSha(rz),
    zhishen: getZhiShen(jx),
    taishen: getTaiShen(dayGZ),
    pengzu: getPengZu(rg, rz),
    yi: yj.yi, ji: yj.ji,
    dayGod: dayGod,
    
    // 时辰（纳音代五行）
    shichen: getShiChen(rg, rz)
  };
}

return { get };
})();

// ==============================================
// 渲染模块
// ==============================================
(function () {
const originalShowDay = window.showDay;
window.showDay = function () {
  originalShowDay.apply(this, arguments);
  setTimeout(() => {
    const box = document.getElementById('hlBox');
    if (!box || !sel) return;
    const hl = wnlHuangLi.get(sel);

    // 1. 时辰渲染：纳音前置，格式改为「甲子　23:00-00:59　海中金　冲马 煞南　青龙（吉）」
    let shiHtml = `<div style="text-align: center;font-weight:bold;margin:20px 0 6px">十二时辰</div>`;
    hl.shichen.forEach(s => {
      const color = s.luck === "吉" ? "#d81b1b" : "#c72323";
      shiHtml += `
<div style="padding:6px 0;border-bottom:1px solid #f0f0f0">
  <div style="font-weight:bold;color:${color}">${s.gz}　${s.time}　${s.nayin}　${s.chong}　${s.god}（${s.luck}）</div>
</div>`;
    });

    // 2. 主体渲染：年月日纳音单行显示，格式改为「年：天河水　月：长流水　日：大溪水」
    box.innerHTML = `
<!-- <div style="font-weight:bold;font-size:20px;text-align: center;margin-bottom:8px">
 ${hl.year.gz}年 ${hl.month.gz}月 ${hl.day.gz}日
</div> -->
<!-- 年月日纳音单行显示 -->
<!-- <div  style="font-size:20px;text-align: center;color: #c72323;">年:${hl.year.nayin}  月:${hl.month.nayin}  日:${hl.day.nayin}</div> -->

<!-- 原有核心信息 -->
<div >
    <table  width="560" height="120"  style="
  
  border-radius:15px;
border-spacing: 0px 0px;
padding-top:35px;
  overflow:hidden;
  padding:0;
  margin:0;">
<tr>
<td  colspan="3" class="td" style="text-align:center;">甲子历 / 六十甲子历 / 天干地支历</td>
</tr>
 <tr>
<td  class="td" style="font-size:20px;text-align: center;color: #c72323;"> ${hl.year.gz}年</td>
<td  class="td" style="font-size:20px;text-align: center;color: #c72323;"> ${hl.month.gz}月</td>
<td  class="td" style="font-size:20px;text-align: center;color: #c72323;"> ${hl.day.gz}日</td>
</tr>
</table>

    <table  width="560" height="120"  style="
  
  border-radius:15px;
border-spacing: 0px 0px;
  overflow:hidden;
  padding:0;
  margin:0;">

<tr>
<td  colspan="3" class="td" style="text-align:center;">纳音五行 / 年命纳音</td>
</tr>
<tr>
<td   class="td" style="font-size:20px;text-align: center;">年:<span style="text-align:center;color: #c72323;">${hl.year.nayin}</span></td>
<td  class="td" style="font-size:20px;text-align: center;">月:<span style="text-align:center;color: #c72323;">${hl.month.nayin} </span></td>
<td  class="td" style="font-size:20px;text-align: center;"> 日:<span style="text-align:center;color: #c72323;">${hl.day.nayin}</span></td>
</tr>
</table>
    <table  width="560" height="300"  style="
  
  border-radius:15px;
border-spacing: 0px 0px;
  overflow:hidden;
  padding:0;
  margin:0;">
<tr>
<td  class="td" style="text-align:center;><span  style="text-align:center;color: #057a55;">星宿:</span><span style="text-align:center;color: #c72323;">${hl.xingxiu}</span></td>
<td   class="td" style="text-align:center;><span  style="text-align:center;color: #057a55;">建星:</span><span style="text-align:center;color: #c72323;">${hl.jianxing}</span></td>
  <td  class="td" style="text-align:center;><span  style="text-align:center;color: #057a55;">值神:</span><span style="text-align:center;color: #c72323;">${hl.zhishen}</span></td>
 </tr>
<tr>
<td  class="td" style="text-align:center;><span  style="text-align:center;color: #057a55;">喜神:</span><span style="text-align:center;color: #c72323;">${hl.dayGod.xi}</span></td>
<td  class="td" style="text-align:center;><span  style="text-align:center;color: #057a55;">财神:</span><span style="text-align:center;color: #c72323;">${hl.dayGod.cai}</span></td>
  <td  class="td" style="text-align:center;><span  style="text-align:center;color: #057a55;">值神:</span><span style="text-align:center;color: #c72323;">${hl.dayGod.fu}</span></td>
 </tr>

      <tr>

<td colspan="3">
<table width="100%" height="100%"  border="0" style="border-spacing:0;border-spacing: 0px 0px;">
            <td   class="td" style="text-align:center;><span  style="text-align:center;color: #057a55;">冲煞:</span><span style="text-align:center;color: #c72323;">${hl.chongsha}</td>
            <td  class="td" style="text-align:center; ><span  style="text-align:center;color: #057a55;">胎神:</span><span style="text-align:center;color: #c72323;">${hl.taishen}</td>
</table>
      </td>      
        </tr>
      <tr>
            <td colspan="3" class="td" style="text-align:center; ><span  style="text-align:center;color: #057a55;">宜：</span><span style="text-align:center;color: #c72323;">${hl.yi}</td>
</tr>
<tr>
            <td colspan="3" class="td" style="text-align:center; ><span  style="text-align:center;color: #057a55;">忌：</span><span style="text-align:center;color: #c72323;">${hl.ji}</span></td>
            
        </tr>
<tr>
            <td colspan="3" class="td" style="text-align:center; ><span  style="text-align:center;color: #057a55;">彭祖：</span><span style="text-align:center;color: #c72323;">${hl.pengzu}</span></td>
            
        </tr>
 </table>
</div >

<!-- <div style="font-size:20px; text-align:center; color:#c72323; white-space:nowrap; display:flex; justify-content:center; gap:20px;"> -->
  <!-- <span  style="text-align:center;color: #057a55;">星宿:</span><span>${hl.xingxiu}</span> -->
 <!-- <span  style="text-align:center;color: #057a55;">建星:</span><span>${hl.jianxing}</span> -->
   <!-- <span  style="text-align:center;color: #057a55;">福神:</span><span>${hl.zhishen}</span> -->
<!-- </div> -->
<!-- <div style="font-size:20px; text-align:center; color:#c72323; white-space:nowrap; display:flex; justify-content:center; gap:20px;"> -->
 <!--  <div  style="color: #057a55;">冲煞：</div> -->
<!-- <div>${hl.chongsha}</div>　  -->
<!-- <div style="color: #057a55;">胎神：</div> -->
<!-- <div>${hl.taishen}</div> -->
<!-- </div> -->
<!--   <div style="font-size:20px; text-align:center; color:#c72323; white-space:nowrap; display:flex; justify-content:center; gap:20px;"> -->
<!--   <div  style="color: #057a55;">  喜神：</div> -->
<!-- <div>${hl.dayGod.xi}</div>　 -->
<!-- <div  style="color: #057a55;">财神：</div> -->
<!-- <div >${hl.dayGod.cai}　</div> -->
<!-- <div  style="color: #057a55;">福神：</div> -->
<!-- <div  >${hl.dayGod.fu}</div> -->
 <!--  </div> -->
<!--  <div style="font-size:20px; text-align:center; color:#c72323; white-space:nowrap; display:flex; justify-content:center; gap:20px;"> -->
<!--   <div  style="color: #057a55;">宜：</div><div >${hl.yi}</div> -->
<!-- </div> -->
 <!-- <div style="font-size:20px; text-align:center; color:#c72323; white-space:nowrap; display:flex; justify-content:center; gap:20px;"> -->
<!--   <div  style="color: #057a55;">忌：</div><div >${hl.ji}</div> -->
<!-- </div> -->
 <!-- <div style="font-size:20px; text-align:center; color:#c72323; white-space:nowrap; display:flex; justify-content:center; gap:20px;"> -->
 <!--  <div  style="color: #057a55;">彭祖：</div><div >${hl.pengzu}</div> -->
</div> 
</div> 
${shiHtml}`;
  }, 0);
};
})();
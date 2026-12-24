// Location

 let ipLocation; // 确保 ipLocation 在全局范围内定义
const locationNamesInPinyin = {
  "北京": "Beijing", "北京市": "Beijing", "beijing": "Beijing",
  "上海": "Shanghai", "上海市": "Shanghai", "shanghai": "Shanghai",
  "天津": "Tianjin", "天津市": "Tianjin", "tianjin": "Tianjin",
  "重庆": "Chongqing", "重庆市": "Chongqing", "chongqing": "Chongqing",
  "广东": "Guangdong", "广东省": "Guangdong", "guangdong": "Guangdong",
  "浙江": "Zhejiang", "浙江省": "Zhejiang", "zhejiang": "Zhejiang",
  "四川": "Sichuan", "四川省": "Sichuan", "sichuan": "Sichuan",
  "福建": "Fujian", "福建省": "Fujian", "fujian": "Fujian",
  "山东": "Shandong", "山东省": "Shandong", "shandong": "Shandong",
  "江苏": "Jiangsu", "江苏省": "Jiangsu", "jiangsu": "Jiangsu",
  "河北": "Hebei", "河北省": "Hebei", "hebei": "Hebei",
  "河南": "Henan", "河南省": "Henan", "henan": "Henan",
  "湖南": "Hunan", "湖南省": "Hunan", "hunan": "Hunan",
  "湖北": "Hubei", "湖北省": "Hubei", "hubei": "Hubei",
  "安徽": "Anhui", "安徽省": "Anhui", "anhui": "Anhui",
  "广西": "Guangxi", "广西壮族自治区": "Guangxi", "guangxi": "Guangxi",
  "贵州": "Guizhou", "贵州省": "Guizhou", "guizhou": "Guizhou",
  "云南": "Yunnan", "云南省": "Yunnan", "yunnan": "Yunnan",
  "西藏": "Xizang", "西藏自治区": "Xizang", "xizang": "Xizang", "tibet": "Xizang",
  "新疆": "Xinjiang", "新疆维吾尔自治区": "Xinjiang", "xinjiang": "Xinjiang",
  "内蒙古": "Neimenggu", "内蒙古自治区": "Neimenggu", "neimenggu": "Neimenggu", "inner mongolia": "Neimenggu",
  "宁夏": "Ningxia", "宁夏回族自治区": "Ningxia", "ningxia": "Ningxia",
  "海南": "Hainan", "海南省": "Hainan", "hainan": "Hainan",
  "辽宁": "Liaoning", "辽宁省": "Liaoning", "liaoning": "Liaoning",
  "吉林": "Jilin", "吉林省": "Jilin", "jilin": "Jilin",
  "黑龙江": "Heilongjiang", "黑龙江省": "Heilongjiang", "heilongjiang": "Heilongjiang",
  "江西": "Jiangxi", "江西省": "Jiangxi", "jiangxi": "Jiangxi",
  "山西": "Shanxi", "山西省": "Shanxi", "shanxi": "Shanxi",
  "陕西": "Shaanxi", "陕西省": "Shaanxi", "shaanxi": "Shaanxi",
  "青海": "Qinghai", "青海省": "Qinghai", "qinghai": "Qinghai",
  "甘肃": "Gansu", "甘肃省": "Gansu", "gansu": "Gansu",
  "台湾": "Taiwan", "台湾省": "Taiwan", "taiwan": "Taiwan",
  "香港": "Xianggang", "香港特别行政区": "Xianggang", "xianggang": "Xianggang", "hong kong": "Xianggang",
  "澳门": "Aomen", "澳门特别行政区": "Aomen", "aomen": "Aomen", "macau": "Aomen",
  "广州": "Guangzhou", "广州市": "Guangzhou", "guangzhou": "Guangzhou",
  "深圳": "Shenzhen", "深圳市": "Shenzhen", "shenzhen": "Shenzhen",
  "杭州": "Hangzhou", "杭州市": "Hangzhou", "hangzhou": "Hangzhou",
  "宁波": "Ningbo", "宁波市": "Ningbo", "ningbo": "Ningbo",
  "成都": "Chengdu", "成都市": "Chengdu", "chengdu": "Chengdu",
  "绵阳": "Mianyang", "绵阳市": "Mianyang", "mianyang": "Mianyang",
  "厦门": "Xiamen", "厦门市": "Xiamen", "xiamen": "Xiamen",
  "福州": "Fuzhou", "福州市": "Fuzhou", "fuzhou": "Fuzhou",
  "青岛": "Qingdao", "青岛市": "Qingdao", "qingdao": "Qingdao",
  "济南": "Jinan", "济南市": "Jinan", "jinan": "Jinan",
  "南京": "Nanjing", "南京市": "Nanjing", "nanjing": "Nanjing",
  "苏州": "Suzhou", "苏州市": "Suzhou", "suzhou": "Suzhou",
  "郑州": "Zhengzhou", "郑州市": "Zhengzhou", "zhengzhou": "Zhengzhou",
  "洛阳": "Luoyang", "洛阳市": "Luoyang", "luoyang": "Luoyang",
  "长沙": "Changsha", "长沙市": "Changsha", "changsha": "Changsha",
  "武汉": "Wuhan", "武汉市": "Wuhan", "wuhan": "Wuhan",
  "合肥": "Hefei", "合肥市": "Hefei", "hefei": "Hefei",
  "桂林": "Guilin", "桂林市": "Guilin", "guilin": "Guilin",
  "南宁": "Nanning", "南宁市": "Nanning", "nanning": "Nanning",
  "昆明": "Kunming", "昆明市": "Kunming", "kunming": "Kunming",
  "大理": "Dali", "大理市": "Dali", "dali": "Dali",
};

function toPinyinLocationName(name) {
  if (typeof name !== "string") return name ?? "";
  const trimmedName = name.trim();
  return locationNamesInPinyin[trimmedName] || locationNamesInPinyin[trimmedName.toLowerCase()] || trimmedName;
}

// 进行 fetch 请求
fetch('https://api.ip.sb/geoip')
.then(response => {
if (!response.ok) {
throw new Error('Network response was not ok');
}
return response.json();
})
.then(data => {
ipLocation = {
ip: data.ip,
data: {
  country: data.country,
  region: data.region,
  city: data.city,
  district: data.district,
  lng: data.longitude,
  lat: data.latitude,
},
};
if (isHomePage()) {
showWelcome();
}
})
.catch(error => console.error('Error:', error));

function getDistance(e1, n1, e2, n2) {
const R = 6371;
const { sin, cos, asin, PI, hypot } = Math;
let getPoint = (e, n) => {
e *= PI / 180;
n *= PI / 180;
return { x: cos(n) * cos(e), y: cos(n) * sin(e), z: sin(n) };
};

    let a = getPoint(e1, n1);
    let b = getPoint(e2, n2);
    let c = hypot(a.x - b.x, a.y - b.y, a.z - b.z);
    let r = asin(c / 2) * 2 * R;
    return Math.round(r);
}

function showWelcome() {
if (!ipLocation || !ipLocation.data) {
console.error('ipLocation data is not available.');
return;
}

 let dist = getDistance(121.367957,31.136833, ipLocation.data.lng, ipLocation.data.lat); // 修改自己的经度（121.413921）纬度（31.089290）
 let pos = ipLocation.data.country;
 let ip = ipLocation.ip;
 let posdesc;

 switch (ipLocation.data.country) {
     case "Japan":
         posdesc = "あのね、桜を見に行ってくれない？";
         break;
     case "United States":
         posdesc = "Let us live in peace!";
         break;
     case "United Kingdom":
         posdesc = "I whanna ride the London Eye with you.";
         break;
     case "Russia":
         posdesc = "Давайте вместе выпьем водки!";
         break;
     case "France":
         posdesc = "C'est La Vie";
         break;
     case "Germany":
         posdesc = "Die Zeit verging im Fluge.";
         break;
     case "Australia":
         posdesc = "Let's go to the Great Barrier Reef together!";
         break;
     case "Canada":
         posdesc = "I'll pick up a maple leaf for you as a gift";
         break;
     case "China":
         const region = toPinyinLocationName(ipLocation.data.region);
         const city = toPinyinLocationName(ipLocation.data.city);
         const district = toPinyinLocationName(ipLocation.data.district);
         switch (region) {
             case "Beijing":
                 pos = "北京";
                 posdesc = "北——京——欢迎你~~~";
                 break;
             case "Shanghai":
                 pos = "上海";
                 posdesc = "走在外滩，感受历史与现代的交融。";
                 break;
             case "Guangdong":
                 pos = "广东";
                 switch (city) {
                     case "Guangzhou":
                         pos = "广州";
                         posdesc = "看小蛮腰，喝早茶了嘛~";
                         break;
                     case "Shenzhen":
                         pos = "深圳";
                         posdesc = "今天你逛商场了嘛~";
                         break;
                     default:
                         posdesc = "带你感受广东的热情与美食！";
                         break;
                 }
                 break;
             case "Zhejiang":
                 pos = "浙江";
                 switch (city) {
                     case "Hangzhou":
                         pos = "杭州";
                         posdesc = "西湖美景，三月天~";
                         break;
                     case "Ningbo":
                         pos = "宁波";
                         posdesc = "来宁波，感受大海的气息。";
                         break;
                     default:
                         posdesc = "这里是浙江，充满江南的韵味！";
                         break;
                 }
                 break;
             case "Sichuan":
                 pos = "四川";
                 switch (city) {
                     case "Chengdu":
                         pos = "成都";
                         posdesc = "宽窄巷子，成都慢生活。";
                         break;
                     case "Mianyang":
                         pos = "绵阳";
                         posdesc = "享受科技城的宁静与创新。";
                         break;
                     default:
                         posdesc = "来四川，品麻辣火锅，赏壮丽山河。";
                         break;
                 }
                 break;
             case "Fujian":
                 pos = "福建";
                 switch (city) {
                     case "Xiamen":
                         pos = "厦门";
                         posdesc = "鼓浪屿听海，厦门美食让人流连忘返。";
                         break;
                     case "Fuzhou":
                         pos = "福州";
                         posdesc = "有福之州，来此感受千年古城。";
                         break;
                     default:
                         posdesc = "福建山水如画，美景无处不在。";
                         break;
                 }
                 break;
             case "Shandong":
                 pos = "山东";
                 switch (city) {
                     case "Qingdao":
                         pos = "青岛";
                         posdesc = "来青岛喝啤酒，看大海吧！";
                         break;
                     case "Jinan":
                         pos = "济南";
                         posdesc = "泉城济南，四面荷花三面柳。";
                         break;
                     default:
                         posdesc = "山东好客，欢迎来感受齐鲁文化！";
                         break;
                 }
                 break;
             case "Jiangsu":
                 pos = "江苏";
                 switch (city) {
                     case "Nanjing":
                         pos = "南京";
                         posdesc = "六朝古都南京，历史与现代的碰撞。";
                         break;
                     case "Suzhou":
                         pos = "苏州";
                         posdesc = "来苏州，感受园林之美。";
                         break;
                     default:
                         posdesc = "水乡泽国，江南佳丽地。";
                         break;
                 }
                 break;
             case "Hebei":
                 pos = "河北";
                 posdesc = "燕赵大地，英雄辈出的河北，等你探索！";
                 break;
             case "Henan":
                 pos = "河南";
                 switch (city) {
                     case "Zhengzhou":
                         pos = "郑州";
                         posdesc = "中原大地，郑州是交通枢纽与历史重镇。";
                         break;
                     case "Luoyang":
                         pos = "洛阳";
                         posdesc = "千年古都洛阳，牡丹花开的城市。";
                         break;
                     default:
                         posdesc = "这里是河南，历史悠久文化灿烂。";
                         break;
                 }
                 break;
             case "Hunan":
                 pos = "湖南";
                 switch (city) {
                     case "Changsha":
                         pos = "长沙";
                         posdesc = "热辣长沙，吃小龙虾逛黄兴路步行街。";
                         break;
                     default:
                         posdesc = "湖南，烟雨迷蒙的湘江流过这片土地。";
                         break;
                 }
                 break;
             case "Hubei":
                 pos = "湖北";
                 switch (city) {
                     case "Wuhan":
                         pos = "武汉";
                         posdesc = "来大武汉，过长江大桥，吃热干面！";
                         break;
                     default:
                         posdesc = "湖北，长江中游的明珠，风景秀丽。";
                         break;
                 }
                 break;
             case "Anhui":
                 pos = "安徽";
                 switch (city) {
                     case "Hefei":
                         pos = "合肥";
                         posdesc = "创新之城合肥，科教文化汇聚地。";
                         break;
                     default:
                         posdesc = "安徽山水，黄山、九华山欢迎你。";
                         break;
                 }
                 break;
             case "Guangxi":
                 pos = "广西";
                 switch (city) {
                     case "Guilin":
                         pos = "桂林";
                         posdesc = "桂林山水甲天下，风景如画。";
                         break;
                     case "Nanning":
                         pos = "南宁";
                         posdesc = "绿城南宁，宜居宜游。";
                         break;
                     default:
                         posdesc = "广西山清水秀，民俗风情浓郁。";
                         break;
                 }
                 break;
             case "Guizhou":
                 pos = "贵州";
                 posdesc = "来贵州，品茅台，赏黄果树瀑布。";
                 break;
             case "Yunnan":
                 pos = "云南";
                 switch (city) {
                     case "Kunming":
                         pos = "昆明";
                         posdesc = "春城昆明，四季如春，风景秀丽。";
                         break;
                     case "Dali":
                         pos = "大理";
                         posdesc = "苍山洱海，大理古城，你来了就不想走。";
                         break;
                     default:
                         posdesc = "云南风景独特，风情万种。";
                         break;
                 }
                 break;
             case "Xizang":
                 pos = "西藏";
                 posdesc = "世界屋脊西藏，神秘而纯净。";
                 break;
             case "Xinjiang":
                 pos = "新疆";
                 posdesc = "辽阔新疆，民族风情与壮丽景观并存。";
                 break;
             case "Neimenggu":
                 pos = "内蒙古";
                 posdesc = "草原辽阔的内蒙古，等你来策马奔腾。";
                 break;
             case "Ningxia":
                 pos = "宁夏";
                 posdesc = "宁夏，塞上江南，黄河流经的美丽地方。";
                 break;
             case "Hainan":
                 pos = "海南";
                 posdesc = "阳光、沙滩、椰风海韵，欢迎来海南度假。";
                 break;
             default:
                 posdesc = "带我去你的城市逛逛吧！";
                 break;
         }
         break;
     default:
         posdesc = "Show me around your country~";
         break;
 }

 // 根据本地时间切换欢迎语
 let timeChange;
 let date = new Date();
 if (date.getHours() >= 5 && date.getHours() < 11) timeChange = "<span>🌤️ 早上好~ 祝你拥有美好的一天！</span>";
 else if (date.getHours() >= 11 && date.getHours() < 13) timeChange = "<span>☀️ 小小午休一下~ </span>";
 else if (date.getHours() >= 13 && date.getHours() < 17) timeChange = "<span>🕞 下午啦，要咖啡还是茶？</span>";
 else if (date.getHours() >= 17 && date.getHours() < 19) timeChange = "<span>🚶‍♂️ 去看日落吗？</span>";
 else if (date.getHours() >= 19 && date.getHours() < 24) timeChange = "<span>🌙 晚上好~ 今晚干点什么呢？</span>";
 else timeChange = "夜深了，记得早点休息哦！";

 let welcomeInfoElement = document.getElementById("welcome-info");

 if (welcomeInfoElement) {
     welcomeInfoElement.innerHTML =
         `欢迎来自 <b><span style="color: var(--efu-main)">${pos}</span></b> 的小友💖<br>当前位置距博主约 <b><span style="color: var(--efu-main)">${dist.toFixed(2)}</span></b> 公里！<br>${timeChange}<br>Tip：<b><span style="font-size: 15px;">${posdesc}</span></b>`;
 }
}

   function handlePjaxComplete() {
   if (isHomePage()) {
   showWelcome();
   }
   }
   
   function isHomePage() {
   return window.location.pathname === '/' || window.location.pathname === '/index.html';
   }
   
   window.onload = function () {
   if (isHomePage()) {
   showWelcome();
   }
   document.addEventListener("pjax:complete", handlePjaxComplete);
   }
// Calender
document.addEventListener("DOMContentLoaded", () => {
  initializeCard();
});

document.addEventListener("pjax:complete", () => {
  initializeCard();
});

function initializeCard() {
  cardTimes();
  cardRefreshTimes();
}

let year,
  month,
  week,
  date,
  dates,
  weekStr,
  monthStr,
  asideTime,
  asideDay,
  asideDayNum;
const now = new Date();

function cardRefreshTimes() {
  const e = document.getElementById("card-widget-schedule");
  if (e) {
    asideDay = (now - asideTime) / 1e3 / 60 / 60 / 24;
    e.querySelector("#pBar_year").value = asideDay;
    e.querySelector("#p_span_year").innerHTML =
      ((asideDay / 365) * 100).toFixed(1) + "%";
    e.querySelector(
      ".schedule-r0 .schedule-d1 .aside-span2"
    ).innerHTML = `还剩<a> ${(365 - asideDay).toFixed(0)} </a>天`;
    e.querySelector("#pBar_month").value = date;
    e.querySelector("#pBar_month").max = dates;
    e.querySelector("#p_span_month").innerHTML =
      ((date / dates) * 100).toFixed(1) + "%";
    e.querySelector(
      ".schedule-r1 .schedule-d1 .aside-span2"
    ).innerHTML = `还剩<a> ${dates - date} </a>天`;
    e.querySelector("#pBar_week").value = week === 0 ? 7 : week;
    e.querySelector("#p_span_week").innerHTML =
      (((week === 0 ? 7 : week) / 7) * 100).toFixed(1) + "%";
    e.querySelector(
      ".schedule-r2 .schedule-d1 .aside-span2"
    ).innerHTML = `还剩<a> ${7 - (week === 0 ? 7 : week)} </a>天`;
  }
}

function cardTimes() {
  year = now.getFullYear();
  month = now.getMonth();
  week = now.getDay();
  date = now.getDate();

  const e = document.getElementById("card-widget-calendar");
  if (e) {
    const isLeapYear =
      (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    weekStr = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][week];
    const monthData = [
      { month: "1月", days: 31 },
      { month: "2月", days: isLeapYear ? 29 : 28 },
      { month: "3月", days: 31 },
      { month: "4月", days: 30 },
      { month: "5月", days: 31 },
      { month: "6月", days: 30 },
      { month: "7月", days: 31 },
      { month: "8月", days: 31 },
      { month: "9月", days: 30 },
      { month: "10月", days: 31 },
      { month: "11月", days: 30 },
      { month: "12月", days: 31 },
    ];
    monthStr = monthData[month].month;
    dates = monthData[month].days;

    const t = (week + 8 - (date % 7)) % 7;
    let n = "",
      d = false,
      s = 7 - t;
    const o =
      (dates - s) % 7 === 0
        ? Math.floor((dates - s) / 7) + 1
        : Math.floor((dates - s) / 7) + 2;
    const c = e.querySelector("#calendar-main");
    const l = e.querySelector("#calendar-date");

    l.style.fontSize = ["64px", "48px", "36px"][Math.min(o - 3, 2)];

    for (let i = 0; i < o; i++) {
      if (!c.querySelector(`.calendar-r${i}`)) {
        c.innerHTML += `<div class='calendar-r${i}'></div>`;
      }
      for (let j = 0; j < 7; j++) {
        if (i === 0 && j === t) {
          n = 1;
          d = true;
        }
        const r = n === date ? " class='now'" : "";
        if (!c.querySelector(`.calendar-r${i} .calendar-d${j} a`)) {
          c.querySelector(
            `.calendar-r${i}`
          ).innerHTML += `<div class='calendar-d${j}'><a${r}>${n}</a></div>`;
        }
        if (n >= dates) {
          n = "";
          d = false;
        }
        if (d) {
          n += 1;
        }
      }
    }

    const next_year = year +1 
    const newYearDate = new Date(`${next_year}/08/07 00:00:00`);
    const daysUntilNewYear = Math.floor(
      (newYearDate - now) / 1e3 / 60 / 60 / 24
    );
    asideTime = new Date(`${new Date().getFullYear()}/01/01 00:00:00`);
    asideDay = (now - asideTime) / 1e3 / 60 / 60 / 24;
    asideDayNum = Math.floor(asideDay);
    const weekNum =
      week - (asideDayNum % 7) >= 0
        ? Math.ceil(asideDayNum / 7)
        : Math.ceil(asideDayNum / 7) + 1;

    e.querySelector(
      "#calendar-week"
    ).innerHTML = `第${weekNum}周&nbsp;${weekStr}`;
    e.querySelector("#calendar-date").innerHTML = date
      .toString()
      .padStart(2, "0");
    e.querySelector(
      "#calendar-solar"
    ).innerHTML = `${year}年${monthStr}&nbsp;第${asideDay.toFixed(0)}天`;
    document.getElementById("schedule-days").innerHTML = daysUntilNewYear;
  }
}

// History
document.addEventListener("DOMContentLoaded", function () {
  async function cardHistory() {
    const historyContainer = document.getElementById("history-container");
    if (!historyContainer) return;

    const data = await fetchHistoryData();
    const html = data
      .map(
        (item) => `
         <div class="swiper-slide history_slide">
             <span class="history_slide_time">A.D.${item.year}</span>
             <span class="history_slide_link">${item.title}</span>
         </div>
     `
      )
      .join("");

    const swiperContainer = document.querySelector(".history_swiper-container");
    document.getElementById("history_container_wrapper").innerHTML = html;

    const swiperHistory = new Swiper(swiperContainer, {
      loop: true,
      direction: "vertical",
      autoplay: { disableOnInteraction: true, delay: 5000 },
      mousewheel: false,
    });

    historyContainer.onmouseenter = () => swiperHistory.autoplay.stop();
    historyContainer.onmouseleave = () => swiperHistory.autoplay.start();
  }

  cardHistory();
  document.addEventListener("pjax:complete", cardHistory);

  async function fetchHistoryData() {
    const historyDataUrl = `https://v2.xxapi.cn/api/history`; //请到:https://api.76.al申请

    try {
      const response = await fetch(historyDataUrl);
      if (!response.ok) {
        throw new Error(`History API returned HTTP ${response.status}`);
      }
      const result = await response.json();

      if (result.code === 200 && Array.isArray(result.data)) {
        return result.data
          .map((event) => {
            const match = event.match(/^(\d{1,4})年\d{1,2}月\d{1,2}日\s*(.*)$/);
            return match ? { year: match[1], title: match[2] } : null;
          })
          .filter(Boolean);
      } else {
        console.error("Invalid history API response:", result.msg);
        return [];
      }
    } catch (error) {
      console.error("Fetch error:", error);
      return [];
    }
  }

  cardHistory();
  document.addEventListener("pjax:complete", cardHistory);
});
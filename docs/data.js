window.META = {
 "updated": "2026-12-15",
 "passes": {
  "Ikon": {
   "name": "Ikon",
   "short": "Ikon",
   "color": "#e0a100",
   "url": "https://www.ikonpass.com"
  },
  "Epic": {
   "name": "Epic",
   "short": "Epic",
   "color": "#1f6feb",
   "url": "https://www.epicpass.com"
  },
  "Indy": {
   "name": "Indy",
   "short": "Indy",
   "color": "#d6336c",
   "url": "https://www.indyskipass.com"
  },
  "Snow": {
   "name": "Snow Pass",
   "short": "Snow",
   "color": "#0f9d76",
   "url": "https://www.mysnowpass.com"
  },
  "MC": {
   "name": "Mountain Collective",
   "short": "MC",
   "color": "#7048e8",
   "url": "https://mountaincollective.com"
  },
  "SKI3": {
   "name": "SKI3",
   "short": "SKI3",
   "color": "#111111",
   "url": "https://www.whiteface.com"
  },
  "Boyne": {
   "name": "Boyne New England",
   "short": "Boyne",
   "color": "#a0522d",
   "url": "https://www.boynerewards.com"
  },
  "WMSP": {
   "name": "White Mountain Super Pass",
   "short": "White Mtn",
   "color": "#15aabf",
   "url": "https://www.brettonwoods.com/experiences/alpine-ski/pass-benefits/"
  },
  "WR": {
   "name": "Wisconsin Resorts Pass",
   "short": "WR",
   "color": "#3f7d20",
   "url": "https://www.skialpinevalley.com"
  },
  "Perfect": {
   "name": "Perfect Season Pass",
   "short": "Perfect",
   "color": "#9c3f9c",
   "url": "https://www.perfectnorth.com"
  }
 },
 "regions": {
  "us-northeast": "美国东北",
  "us-midatlantic": "美国中大西洋",
  "us-southeast": "美国东南",
  "us-midwest": "美国中西部",
  "us-rockies": "落基山",
  "us-west": "美国西部",
  "ca-east": "加拿大东部"
 },
 "defaultRegions": [
  "us-northeast",
  "us-midatlantic",
  "us-southeast",
  "us-midwest",
  "us-west",
  "us-rockies"
 ]
};
window.RESORTS = [
 {
  "id": "mohawk|CT",
  "name": "Mohawk Mountain",
  "state": "CT",
  "lat": 41.839,
  "lng": -73.315,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+：无；Indy Base：2026-27 未公布（Indy 官方 26-27 名单尚未列入本场；2025-26 为 MLK 周末 1/17-19、Presidents 周末 2/14-16）。需预约：否（到场在客服台兑换，无每日名额上限）",
   "hours": "周一 12:00-20:00；周二至周四 10:00-20:00；周五 10:00-21:30；周六 8:30-21:30；周日 8:30-16:00（官网雪季时刻表，2025-26）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "周一至周四 16:00-20:00；周五、周六 16:00-21:30（周日无夜场），16 条雪道"
   },
   "crowd": {
    "peak": "高 — 距 NYC 约 2 小时，康州最大雪场，假期与周六排队明显",
    "offpeak": "低 — 平日白天和夜场人少",
    "tip": "周六 9 点前到或下午 4 点后夜场；避开 12/22-1/2 圣诞假期（12/25 闭园）"
   },
   "size": {
    "vertical_ft": 650,
    "acres": 112,
    "trails": 27,
    "lifts": 8,
    "summit_ft": 1600,
    "label": "小",
    "score": 26.4
   },
   "website": "https://www.mohawkmtn.com"
  },
  "rank": 105
 },
 {
  "id": "mountsouthington|CT",
  "name": "Mount Southington",
  "state": "CT",
  "lat": 41.579,
  "lng": -72.93,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Snow",
    "access": "limited",
    "note": "Snow Pass 2 天 + Triple Play",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Snow Pass（2026-27 新产品，每个合作雪场 2 天 + 加购 7 折）：官方未公布本场限制日（媒体称部分雪场有限制日）；本场也在 Snow Triple Play 名单（限制日同样未公布）。需预约：未说明",
   "hours": "平日约 10:00-21:00；周末约 9:00-22:00（第三方资料）；节假日（12/23-1/2、MLK、Presidents 周末）8:30-22:00（官网，2025-26）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "周一至周四 17:00-21:00；周五、周六 17:00-22:00；周日 16:00-20:00（假期周日至 22:00），全山灯光"
   },
   "crowd": {
    "peak": "高 — 位于 I-84 旁，Hartford/New Haven 半小时内，周末与假期本地家庭和学生多",
    "offpeak": "中 — 平日晚上有本地上班族和学校社团",
    "tip": "周末上午早到或选平日白天；避开假期周"
   },
   "size": {
    "vertical_ft": 425,
    "acres": 51,
    "trails": 14,
    "lifts": 8,
    "summit_ft": 525,
    "label": "迷你",
    "score": 14.4
   },
   "website": "https://www.mountsouthington.com"
  },
  "rank": 140
 },
 {
  "id": "powderridge|CT",
  "name": "Powder Ridge",
  "state": "CT",
  "lat": 41.5023,
  "lng": -72.7385,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; 26/27 新增",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+：无；Indy Base：Indy 官网本场页显示无限制日（26-27）。需预约：否（缆车票按日期售卖，假期可能售罄）",
   "hours": "平日约 15:00-21:00；周末/节假日约 10:00-22:00（第三方资料；官网未公布冬季缆车时间）",
   "days_open": "每天（早季周一、周二可能因造雪关闭）",
   "night": {
    "has": true,
    "detail": "每晚开放，约 80% 雪道有灯光，营业至约 21:00-22:00"
   },
   "crowd": {
    "peak": "高 — 距 Hartford/New Haven 25 分钟，假期家庭和雪圈客多",
    "offpeak": "低 — 平日下午至夜间人少",
    "tip": "周末提前网上购票；避开圣诞假期周"
   },
   "size": {
    "vertical_ft": 550,
    "acres": 80,
    "trails": 22,
    "lifts": 6,
    "summit_ft": 720,
    "label": "小",
    "score": 21.3
   },
   "website": "https://www.powderridgepark.com"
  },
  "rank": 128
 },
 {
  "id": "berkshireeast|MA",
  "name": "Berkshire East Mountain Resort",
  "state": "MA",
  "lat": 42.623,
  "lng": -72.873,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; 需预约",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+：无；Indy Base：Indy 资源页标注“No限制日Dates”，2026-27 Base 封锁表（仍在更新）未列入。需预约：是（Indy 须提前预约）",
   "hours": "白天约 9:00-16:00/16:30；夜场日延长至 20:00-21:00（官网冬季时刻表未找到，据第三方 2024-25 信息）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "周三-周六（高峰季）傍晚开放，约至 20:00-21:00；具体以官网为准"
   },
   "crowd": {
    "peak": "中 — 距波士顿约 2 小时、NYC 约 3.5 小时，Indy 需预约限流，假期周六人多",
    "offpeak": "低 — 平日白天人少",
    "tip": "提前预约 Indy 名额；周六上午早到或改滑夜场"
   },
   "size": {
    "vertical_ft": 1180,
    "acres": 180,
    "trails": 45,
    "lifts": 6,
    "summit_ft": 1840,
    "label": "中",
    "score": 44.9
   },
   "website": "https://www.berkshireeast.com"
  },
  "rank": 91
 },
 {
  "id": "bluehills|MA",
  "name": "Blue Hills Ski Area",
  "state": "MA",
  "lat": 42.2161,
  "lng": -71.1127,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Snow",
    "access": "limited",
    "note": "Snow Pass 2 天 + Triple Play",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Snow Pass（2 次免费访问）：12/26-27/2026、1/2/2027、1/16-17/2027、2/13-14/2027 不可用。需预约：否（凭确认码到售票处换票）",
   "hours": "周一至周三 13:00-21:00；周四至周五 10:00-21:00；周六 8:30-20:00；周日 8:30-18:00；节假日 8:30-20:00（2026-27 假期：12/26-1/1、1/16-18、2/13-19）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "每天：周一-周五至 21:00，周六/节假日至 20:00，周日至 18:00（夜场票 16:30/17:00 起）"
   },
   "crowd": {
    "peak": "高 — 距波士顿市区约 20 分钟，山小、主缆车仅一条双人椅，周末和假期儿童课程人满",
    "offpeak": "中 — 平日白天人少，但放学后和晚上学校滑雪队/课程较多",
    "tip": "平日白天（周四、周五上午）最空；周末尽量 8:30 开门即到"
   },
   "size": {
    "vertical_ft": 309,
    "acres": 60,
    "trails": 12,
    "lifts": 4,
    "summit_ft": 635,
    "label": "迷你",
    "score": 12.5
   },
   "website": "https://www.bluehillsboston.com"
  },
  "rank": 134
 },
 {
  "id": "bousquet|MA",
  "name": "Bousquet Mountain",
  "state": "MA",
  "lat": 42.414,
  "lng": -73.2802,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+：无；Indy Base：2026-27 Base 封锁表（仍在更新）未列入该雪场。需预约：Indy 资源页未列需预约（Learn to Turn 产品需提前至少 1 天预约）",
   "hours": "周一至周四 12:00-20:00；周五、周六、节假日 9:00-20:00；2/14-2/21 假期周平日 9:00 开（官网最新冬季时刻表，周日时间未列）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "周一-周六，至 20:00（多数雪道有灯光）"
   },
   "crowd": {
    "peak": "中 — Pittsfield 城边小山，本地家庭和学校项目为主，假期周六较忙",
    "offpeak": "低 — 平日下午/夜场人少",
    "tip": "假期周可选平日上午；平日 12:00 才开缆，别早到"
   },
   "size": {
    "vertical_ft": 750,
    "acres": 200,
    "trails": 23,
    "lifts": 4,
    "summit_ft": 1818,
    "label": "小",
    "score": 29.6
   },
   "website": "https://www.bousquetmountain.com"
  },
  "rank": 88
 },
 {
  "id": "catamount|MA",
  "name": "Catamount Mountain Resort",
  "state": "MA",
  "lat": 42.17,
  "lng": -73.4744,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; 需预约",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+：无；Indy Base：Indy 资源页标注“No限制日Dates”，2026-27 Base 封锁表（仍在更新）未列入。需预约：是（Indy 须在 catamountski.com 提前预约）",
   "hours": "周一至周五 9:00-16:00；周末/节假日 8:30-16:00；夜场日延长（白天时刻据 2023-24 官网，夜场为 2026-27 票价页）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "周三、周四 15:00-20:00；周五、周六 15:00-21:00；通常 1 月初开始至 3 月中"
   },
   "crowd": {
    "peak": "高 — 距 NYC 约 2.5 小时，纽约客和 Indy 用户集中，周六与假期需预约且停车场易满",
    "offpeak": "低 — 平日（尤其周一、周二）人少",
    "tip": "提前预约 Indy；周六 8:30 开缆前到，或改滑周五夜场"
   },
   "size": {
    "vertical_ft": 1000,
    "acres": 150,
    "trails": 44,
    "lifts": 8,
    "summit_ft": 2000,
    "label": "中",
    "score": 40.9
   },
   "website": "https://www.catamountski.com"
  },
  "rank": 93
 },
 {
  "id": "jiminypeak|MA",
  "name": "Jiminy Peak",
  "state": "MA",
  "lat": 42.5561,
  "lng": -73.2918,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "bonus",
    "note": "Bonus Mountain：完整 Ikon 免费 2 天，窗口取票；同上限制日",
    "base_excluded": true
   },
   {
    "pass": "Snow",
    "access": "bonus",
    "note": "仅 Snow Triple Play（2026-27 新增）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon（Bonus Mountain，2 天）：12/26-12/30/2026、1/16-1/17/2027、2/13-2/14/2027 不可用；Ikon Base/Session：不含本场。Snow：本场仅在 Snow Triple Play（3 天通用票）名单，不在 Snow Pass 名单；Triple Play限制日未公布。需预约：否（Ikon 窗口取票）",
   "hours": "周一至周五 9:00-22:00；周末/节假日 8:30-22:00（含夜场；平安夜 8:30-16:00，圣诞 9:30-22:00）（官网 2025-26 时刻表）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "每晚开放至 22:00（末班 21:30），25 条雪道、3 个地形公园有灯光"
   },
   "crowd": {
    "peak": "高 — 南新英格兰最大雪场之一，距 NYC 约 3 小时、Boston 约 2.5 小时、Albany 1 小时，周六与假期周人多",
    "offpeak": "低 — 平日白天及夜场人少，六人高速吊椅运力足",
    "tip": "周六 9 点前到；Ikon 两天用在平日，避开 12/26-30、MLK、Presidents 周末及 2 月学校假期"
   },
   "size": {
    "vertical_ft": 1150,
    "acres": 167,
    "trails": 45,
    "lifts": 9,
    "summit_ft": 2380,
    "label": "中",
    "score": 43.9
   },
   "website": "https://www.jiminypeak.com"
  },
  "rank": 25
 },
 {
  "id": "butternut|MA",
  "name": "Ski Butternut",
  "state": "MA",
  "lat": 42.183,
  "lng": -73.3207,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "bonus",
    "note": "Bonus Mountain：完整 Ikon 免费 2 天，窗口取票；同上限制日",
    "base_excluded": true
   },
   {
    "pass": "Snow",
    "access": "limited",
    "note": "Snow Pass 2 天 + Triple Play",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon（Bonus Mountain，2 天）：12/26-12/30/2026、1/16-1/17/2027、2/13-2/14/2027 不可用；Ikon Base/Session：不含本场。Snow Pass（2026-27 新产品，每个合作雪场 2 天 + 加购 7 折）：官方未公布本场限制日（媒体称部分雪场有限制日）。需预约：Ikon 否（窗口取票）；Snow Pass 未说明",
   "hours": "周一至周五 9:00-16:00；周末/节假日 8:15-16:00（第三方资料，官网未列缆车时间；圣诞节 10:30-16:00）",
   "days_open": "每天（雪季）",
   "night": {
    "has": false,
    "detail": "无夜场"
   },
   "crowd": {
    "peak": "中 — 距 NYC 约 2.5 小时，假期和周六家庭客多，但 5 条四人吊椅分流尚可",
    "offpeak": "低 — 平日人很少",
    "tip": "周六 10 点前到；避开 12/24-1/3、MLK 与 Presidents 周（2/13-21）"
   },
   "size": {
    "vertical_ft": 1000,
    "acres": 100,
    "trails": 22,
    "lifts": 5,
    "summit_ft": 1800,
    "label": "小",
    "score": 27.6
   },
   "website": "https://www.skibutternut.com"
  },
  "rank": 112
 },
 {
  "id": "bethelvillagetrails|ME",
  "name": "Bethel Village Trails",
  "state": "ME",
  "lat": 44.4064,
  "lng": -70.7911,
  "region": "us-northeast",
  "kind": "xc",
  "passes": [
   {
    "pass": "Indy",
    "access": "bonus",
    "note": "越野滑雪（XC）合作点：Indy XC Pass 可用，Base/Indy+ 含有限 XC 天数; 26/27 新增",
    "base_excluded": false
   }
  ]
 },
 {
  "id": "bigmoose|ME",
  "name": "Big Moose",
  "state": "ME",
  "lat": 45.471,
  "lng": -69.695,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy（Base）：无黑名单日（Indy 页面标注 No限制日Dates）；Indy+：无。需预约：否",
   "hours": "约 9:00-16:00（官方未公布 26/27 具体时刻表）",
   "days_open": "未公布；非营利社区雪场，通常以周末及缅因州学校假期为主（预计 12/26 左右开季）",
   "night": {
    "has": false,
    "detail": "无夜场"
   },
   "crowd": {
    "peak": "低 — 位于 Moosehead Lake 偏远地区，距 Boston 约 4.5 小时；周日停车场和基地小屋可能较满",
    "offpeak": "低 — 人极少",
    "tip": "出发前查 skibigmoose.com 或电话确认是否开放；上半山需雪猫（约 $50）或徒步"
   },
   "size": {
    "vertical_ft": 600,
    "acres": null,
    "trails": 29,
    "lifts": 2,
    "summit_ft": 3200,
    "label": "小",
    "score": 27.1
   },
   "website": "https://www.skibigmoose.com"
  },
  "rank": 162
 },
 {
  "id": "bigrock|ME",
  "name": "Big Rock Mountain",
  "state": "ME",
  "lat": 46.5227,
  "lng": -67.824,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy（Base）：无黑名单日（Indy 页面标注 No限制日Dates）；Indy+：无。需预约：否",
   "hours": "周三至周五 14:00-20:00；周六日 9:00-16:00；假期加开日 9:00-16:00（12/12-13、12/19-20、12/26-1/3、1/18、2/13-21）（2026-27 时刻表）",
   "days_open": "周三至周日（周一、周二休息，假期除外）",
   "night": {
    "has": true,
    "detail": "周三至周五 14:00-20:00（Summit Quad、Apollo Triple、魔毯）"
   },
   "crowd": {
    "peak": "低 — 位于缅因州最北部 Aroostook 县，远离各大城市，主要是本地家庭",
    "offpeak": "低 — 人极少",
    "tip": "高中/青少年比赛日部分雪道（如 Comet）关闭，26/27 赛程待公布"
   },
   "size": {
    "vertical_ft": 980,
    "acres": 90,
    "trails": 29,
    "lifts": 4,
    "summit_ft": 1590,
    "label": "小",
    "score": 30.4
   },
   "website": "https://www.bigrockmaine.com"
  },
  "rank": 124
 },
 {
  "id": "blackofmaine|ME",
  "name": "Black Mountain of Maine",
  "state": "ME",
  "lat": 44.5803,
  "lng": -70.623,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; 高山 + 越野",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy（Base）：无黑名单日（Indy 页面标注 No限制日Dates）；Indy+：无。需预约：否",
   "hours": "周四至周日 9:00-16:00；假期/学校假期周每日开放（官网冬季时刻表，最近一季）",
   "days_open": "周四至周日 + 选定周三晚 + 假期周（周一至周三通常不开）",
   "night": {
    "has": true,
    "detail": "选定周三 17:00-21:00"
   },
   "crowd": {
    "peak": "低 — 位于 Rumford 偏远地区，距 Boston 约 3.5 小时，非营利雪场人少",
    "offpeak": "低 — 人极少",
    "tip": "600 英亩边界内皆可滑，粉雪日去林间；只开周四至周日，注意营业日"
   },
   "size": {
    "vertical_ft": 1380,
    "acres": 600,
    "trails": 31,
    "lifts": 3,
    "summit_ft": 2280,
    "label": "中",
    "score": 59.5
   },
   "website": "https://www.skiblackmountain.org"
  },
  "rank": 72
 },
 {
  "id": "camdensnow|ME",
  "name": "Camden Snow Bowl",
  "state": "ME",
  "lat": 44.2134,
  "lng": -69.141,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+：无；Indy Base：Indy 官网资源页标注“No限制日Dates”，2026-27 Base 封锁表（仍在更新）未列入该雪场。需预约：未要求（官方未列）",
   "hours": "周三至周五全天（日票全天，夜场 15:00-19:00）；周末/节假日/学校假期周 约 9:00-16:00（半日票 12:00-16:00）；官网未公布确切开缆时间（2025-26 票价页）",
   "days_open": "周三至周日（周一、周二仅学校假期周开放）",
   "night": {
    "has": true,
    "detail": "周三-周五 15:00-19:00（学校假期周除外）"
   },
   "crowd": {
    "peak": "中 — 缅因中部海边镇营小山，客源以本地家庭为主，假期周与周末较热闹但规模有限",
    "offpeak": "低 — 平日几乎只有本地学生和夜场常客",
    "tip": "假期周上午早到；平日夜场票便宜，适合顺路去 Camden 海港小镇"
   },
   "size": {
    "vertical_ft": 850,
    "acres": 105,
    "trails": 15,
    "lifts": 3,
    "summit_ft": 1070,
    "label": "小",
    "score": 22.5
   },
   "website": "https://www.camdensnowbowl.com"
  },
  "rank": 108
 },
 {
  "id": "cartersxc|ME",
  "name": "Carters XC Ski Center",
  "state": "ME",
  "lat": 44.41,
  "lng": -70.774,
  "region": "us-northeast",
  "kind": "xc",
  "passes": [
   {
    "pass": "Indy",
    "access": "bonus",
    "note": "越野滑雪（XC）合作点：Indy XC Pass 可用，Base/Indy+ 含有限 XC 天数; 26/27 新增",
    "base_excluded": false
   }
  ]
 },
 {
  "id": "fortkentoutdoor|ME",
  "name": "Fort Kent Outdoor Center",
  "state": "ME",
  "lat": 47.2387,
  "lng": -68.5895,
  "region": "us-northeast",
  "kind": "xc",
  "passes": [
   {
    "pass": "Indy",
    "access": "bonus",
    "note": "越野滑雪（XC）合作点：Indy XC Pass 可用，Base/Indy+ 含有限 XC 天数; 26/27 新增",
    "base_excluded": false
   }
  ]
 },
 {
  "id": "lostvalley|ME",
  "name": "Lost Valley",
  "state": "ME",
  "lat": 44.1397,
  "lng": -70.2842,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+：无；Indy Base：Indy 资源页标注“No限制日Dates”，2026-27 Base 封锁表（仍在更新）未列入。需预约：未要求（官方未列）",
   "hours": "周一至周四 14:00-20:30；周五 10:00-21:00；周六/节假日/学校假期 9:00 起（据 Down East 报道，年份较旧，官网未找到最新时刻表）",
   "days_open": "每天（平日仅下午+夜场）",
   "night": {
    "has": true,
    "detail": "周一-周五 约至 20:30-21:00（时间以官网为准）"
   },
   "crowd": {
    "peak": "中 — Lewiston-Auburn 城郊小山，周末和假期有大量儿童课程和本地家庭",
    "offpeak": "低 — 平日下午/晚间以学校滑雪队和夜场常客为主",
    "tip": "周末上午 10 点前到；平日傍晚夜场人少，适合练技术"
   },
   "size": {
    "vertical_ft": 240,
    "acres": 45,
    "trails": 22,
    "lifts": 3,
    "summit_ft": 495,
    "label": "小",
    "score": 15.9
   },
   "website": "https://www.lostvalleyski.com"
  },
  "rank": 148
 },
 {
  "id": "abram|ME",
  "name": "Mt. Abram",
  "state": "ME",
  "lat": 44.3815,
  "lng": -70.708,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+：无；Indy Base：Indy 资源页标注“No限制日Dates”，2026-27 Base 封锁表（仍在更新）未列入。需预约：未要求（官方未列）",
   "hours": "周四至周日 9:00-16:00；圣诞/新年假期（12/26-1/4）、MLK 当天、2 月假期周每天开放（12/24-25 休息）（2025-26 时刻表）",
   "days_open": "周四至周日（假期周每天）",
   "night": {
    "has": false,
    "detail": "无夜场"
   },
   "crowd": {
    "peak": "中 — 位于 Sunday River 附近，以本地家庭和 Indy 用户为主，假期周人多但缆车排队一般不长",
    "offpeak": "低 — 仅周四/周五营业日人很少",
    "tip": "选周四、周五去；可与 Sunday River 组合行程"
   },
   "size": {
    "vertical_ft": 1150,
    "acres": 450,
    "trails": 42,
    "lifts": 4,
    "summit_ft": 1990,
    "label": "中",
    "score": 55.4
   },
   "website": "https://www.mtabram.com"
  },
  "rank": 73
 },
 {
  "id": "northernmainecommunitytrails|ME",
  "name": "Northern Maine Community Trails",
  "state": "ME",
  "lat": 46.7299,
  "lng": -67.9297,
  "region": "us-northeast",
  "kind": "xc",
  "passes": [
   {
    "pass": "Indy",
    "access": "bonus",
    "note": "越野滑雪（XC）合作点：Indy XC Pass 可用，Base/Indy+ 含有限 XC 天数; 26/27 新增",
    "base_excluded": false
   }
  ]
 },
 {
  "id": "pleasant|ME",
  "name": "Pleasant Mountain",
  "state": "ME",
  "lat": 44.0281,
  "lng": -70.8213,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Snow",
    "access": "limited",
    "note": "Snow Pass 2 天 + Triple Play",
    "base_excluded": false
   },
   {
    "pass": "Boyne",
    "access": "unlimited",
    "note": "Boyne New England Gold Pass：四家无限次，无限制日（$1,569）；Boyne Passport 另含全部 10 家 Boyne 雪场；Freestyle 3-7 天、Ticket Pack 2-5 天可选",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Snow Pass（2 次免费访问）：mysnowpass.com 2026-27 未列 Pleasant Mountain 封锁日。需预约：否（凭确认码到售票处换票）",
   "hours": "白天约 9:00 起（周末 8:30 起）；夜场周一至 21:00、周二至周六至 20:00；周日约 16:00 收缆（官网白天时刻未明示，夜场为最新官网信息）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "周一-周六 15:30 起，周一至 21:00，周二-周六至 20:00；节假日周日也开（约 20 条夜场雪道，新英格兰夜场最多之一）"
   },
   "crowd": {
    "peak": "中 — 距波士顿约 2.5-3 小时、Portland 1 小时，假期周和周六较忙，Summit Express 高速四人椅提升了运力",
    "offpeak": "低 — 平日白天人少，周一 Night Madness 晚上较热闹",
    "tip": "周六上午 10 点前到；平日白天或周二-周四夜场最清静"
   },
   "size": {
    "vertical_ft": 1300,
    "acres": 245,
    "trails": 44,
    "lifts": 6,
    "summit_ft": 1900,
    "label": "中",
    "score": 48.8
   },
   "website": "https://www.pleasantmountain.com"
  },
  "rank": 84
 },
 {
  "id": "quarryroadtrails|ME",
  "name": "Quarry Road Trails",
  "state": "ME",
  "lat": 44.582,
  "lng": -69.6562,
  "region": "us-northeast",
  "kind": "xc",
  "passes": [
   {
    "pass": "Indy",
    "access": "bonus",
    "note": "越野滑雪（XC）合作点：Indy XC Pass 可用，Base/Indy+ 含有限 XC 天数",
    "base_excluded": false
   }
  ]
 },
 {
  "id": "rangeleylakestrail|ME",
  "name": "Rangeley Lakes Trail Center",
  "state": "ME",
  "lat": 44.9378,
  "lng": -70.5725,
  "region": "us-northeast",
  "kind": "xc",
  "passes": [
   {
    "pass": "Indy",
    "access": "bonus",
    "note": "越野滑雪（XC）合作点：Indy XC Pass 可用，Base/Indy+ 含有限 XC 天数",
    "base_excluded": false
   }
  ]
 },
 {
  "id": "saddleback|ME",
  "name": "Saddleback Mountain",
  "state": "ME",
  "lat": 44.9457,
  "lng": -70.527,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; 建议预约",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+：无；Indy Base：Indy 资源页标注“No限制日Dates”，2026-27 Base 封锁表（仍在更新）未列入。需预约：自愿（可提前预约以跳过售票窗口，须在当天 7:00 前预约）",
   "hours": "周一至周五 9:00-16:00；周末/节假日 8:30-16:00；春季（3 月下旬起）整体推后 1 小时（据 2024-25 雪道图与春季时刻表推算，2025-26 未单独公布）",
   "days_open": "每天",
   "night": {
    "has": false,
    "detail": "无夜场"
   },
   "crowd": {
    "peak": "中 — 位置偏远（距波士顿约 4 小时），2025 年被 SKI 杂志评为东部第一后人气上升，但假期周排队仍有限",
    "offpeak": "低 — 平日人很少，雪道空旷",
    "tip": "安排平日连滑；节假日周六早上 8:30 开缆即上 Rangeley Quad"
   },
   "size": {
    "vertical_ft": 2000,
    "acres": 600,
    "trails": 68,
    "lifts": 6,
    "summit_ft": 4120,
    "label": "大",
    "score": 85.4
   },
   "website": "https://www.saddlebackmaine.com"
  },
  "rank": 26
 },
 {
  "id": "sugarloaf|ME",
  "name": "Sugarloaf",
  "state": "ME",
  "lat": 45.0314,
  "lng": -70.3131,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天 / Base 5 天",
    "base_excluded": false
   },
   {
    "pass": "MC",
    "access": "limited",
    "note": "2 天免费 + 额外天数 5 折；限制日：无；无需预约，激活实体卡后直接上缆车（无卡到 Base Lodge 售票窗口换票）；度假村住宿 85 折",
    "base_excluded": false
   },
   {
    "pass": "Boyne",
    "access": "unlimited",
    "note": "Boyne New England Gold Pass：四家无限次，无限制日（$1,569）；Boyne Passport 另含全部 10 家 Boyne 雪场；Freestyle 3-7 天、Ticket Pack 2-5 天可选",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon：无（最多 7 天）；Ikon Base：12/26-12/30/2026、1/16-17/2027、2/13-14/2027（最多 5 天）。需预约：Ikon 官网 FAQ 2026-27 仅列 Jackson Hole/Deer Valley/Loon 需预约，Sugarloaf 无需预约（但购票页该组标注 Lift Reservations Required，出行前再确认）\nMountain Collective：2 天，无限制日，额外天数 5 折；无需预约，激活实体卡可直接上缆车；度假村住宿 85 折",
   "hours": "每天约 8:30-15:45（下部缆车 8:00 开）（据 OnTheSnow/skiresort.info，官网未公布具体时刻）",
   "days_open": "每天",
   "night": {
    "has": false,
    "detail": "无夜场"
   },
   "crowd": {
    "peak": "中 — 距波士顿约 4 小时、偏远，面积大（1,360 英亩）可分散人流；假期周 SuperQuad 等主力缆车会排队",
    "offpeak": "低 — 平日空旷，几乎无排队",
    "tip": "避开 2 月新英格兰学校假期周；周末早上先去山顶区域（King Pine、Timberline）"
   },
   "size": {
    "vertical_ft": 2820,
    "acres": 1360,
    "trails": 176,
    "lifts": 15,
    "summit_ft": 4237,
    "label": "超大",
    "score": 184.0
   },
   "website": "https://www.sugarloaf.com"
  },
  "rank": 4
 },
 {
  "id": "sundayriver|ME",
  "name": "Sunday River",
  "state": "ME",
  "lat": 44.4734,
  "lng": -70.8564,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天 / Base 5 天",
    "base_excluded": false
   },
   {
    "pass": "MC",
    "access": "limited",
    "note": "2 天免费 + 额外天数 5 折；限制日：无；无需预约，激活实体卡后直接上缆车（无卡到 South Ridge Welcome Center 换票）；住宿 9 折",
    "base_excluded": false
   },
   {
    "pass": "Boyne",
    "access": "unlimited",
    "note": "Boyne New England Gold Pass：四家无限次，无限制日（$1,569）；Boyne Passport 另含全部 10 家 Boyne 雪场；Freestyle 3-7 天、Ticket Pack 2-5 天可选",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon：无（最多 7 天）；Ikon Base：12/26-12/30/2026、1/16-17/2027、2/13-14/2027（最多 5 天）。需预约：Ikon 官网 FAQ 2026-27 仅列 Jackson Hole/Deer Valley/Loon 需预约，Sunday River 无需预约（购票页该组标注 Lift Reservations Required，出行前再确认）\nMountain Collective：2 天，无限制日，额外天数 5 折；无需预约，激活实体卡可直接上缆车；住宿 9 折",
   "hours": "周一至周五 9:00-16:00；周末/节假日 8:00-16:00；10 月至 1 月中旬因日落提前至 15:15-15:45 收缆；季初季末仅周末营业（2025-26 时刻表）",
   "days_open": "每天（季初/季末仅周末）",
   "night": {
    "has": true,
    "detail": "黄昏场 Twilight 15:00-18:00：假期期间及 1-3 月中旬的指定周五、周六；跨年夜开到 20:00"
   },
   "crowd": {
    "peak": "高 — 缅因离波士顿最近的大型雪场（约 3 小时），Ikon 持卡人密集，假期周和周六主缆车排队明显",
    "offpeak": "低 — 平日人流少，8 座山峰分散客流",
    "tip": "周六上午 9 点前到并直奔 Jordan/Oz 区域；避开 2 月学校假期周"
   },
   "size": {
    "vertical_ft": 2340,
    "acres": 870,
    "trails": 135,
    "lifts": 15,
    "summit_ft": 3140,
    "label": "超大",
    "score": 135.4
   },
   "website": "https://www.sundayriver.com"
  },
  "rank": 3
 },
 {
  "id": "attitash|NH",
  "name": "Attitash",
  "state": "NH",
  "lat": 44.0829,
  "lng": -71.2297,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic / Epic Local 无限次",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Epic：无；Epic Local：Attitash 不限次，官方受限日期 11/27-28/2026、12/26-31/2026、1/16/2027、2/13-14/2027 仅列出针对 Vail/Stowe 等受限雪场，Attitash 不在受限名单（建议出行前确认）；Northeast Value/Midweek 也未将 Attitash 列为受限。需预约：否",
   "hours": "早季（1/17 前）：周一至周五 9:00-15:30，周末/节假日 8:30-15:30；旺季（1/17 起）：周一至周五 9:00-16:00，周末/节假日 8:30-16:00（2025-26 时刻表）",
   "days_open": "每天",
   "night": {
    "has": false,
    "detail": "无夜滑"
   },
   "crowd": {
    "peak": "中 — Mount Washington Valley 的 Epic 雪场，距波士顿约 2.5 小时，假期与周六较忙，但 Bear Peak 可分流",
    "offpeak": "低 — 平日人少",
    "tip": "周六上午 9 点前到；人多时去 Bear Peak 一侧；避开 2 月 Presidents 周"
   },
   "size": {
    "vertical_ft": 1750,
    "acres": 311,
    "trails": 68,
    "lifts": 8,
    "summit_ft": 2350,
    "label": "中",
    "score": 69.2
   },
   "website": "https://www.attitash.com"
  },
  "rank": 24
 },
 {
  "id": "black|NH",
  "name": "Black Mountain Ski Area",
  "state": "NH",
  "lat": 44.1683,
  "lng": -71.1631,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy（限次，每季 2 天）：Indy Base 与 Indy+ 均无禁用日期（2026-27 Indy 禁用日期表未列 Black Mountain）。需预约：否",
   "hours": "周四至周一 9:00-16:00，周二、周三通常不开（官网冬季时刻，未注明年份，按 2025-26 参考）",
   "days_open": "周四至周一（假期周可能每天）",
   "night": {
    "has": false,
    "detail": "无夜滑"
   },
   "crowd": {
    "peak": "低 — Jackson 的小型老牌雪场，客流小，仅假期周末偶有排队",
    "offpeak": "低 — 平日几乎无人",
    "tip": "注意周二、周三不开；2026 年 3 月起由 GM Erik Mogensen 收购改为私营（Indy 母公司 Entabeni 总部迁至 Jackson），2026-27 运营细节出行前确认"
   },
   "size": {
    "vertical_ft": 1100,
    "acres": 143,
    "trails": 45,
    "lifts": 5,
    "summit_ft": 3303,
    "label": "中",
    "score": 42.2
   },
   "website": "https://www.blackmt.com"
  },
  "rank": 96
 },
 {
  "id": "brettonwoods|NH",
  "name": "Bretton Woods",
  "state": "NH",
  "lat": 44.2582,
  "lng": -71.4413,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "WMSP",
    "access": "unlimited",
    "note": "White Mountain Super Pass：四家无限次，无限制日（$825 起，10/31 后涨价）；另有 Bold & Beautiful（Bretton Woods + Cannon，平日）和 Sun N' Snow（Bretton Woods + Cranmore，周日至周五），均有限制日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "White Mountain Super Pass：无限制日；Bold & Beautiful（Bretton Woods + Cannon）：仅限周一至周五非节假日（开季至 2026/12/11 及 2027/3/15 至闭季每天可用），限制日 2026/12/25-2027/1/1、2027/1/18、2027/2/15-2/19；Sun N' Snow（Bretton Woods + Cranmore）：周日至周五非节假日可用（周六不可用），限制日 2026/12/25-2027/1/1、2027/1/17、2027/2/14-2/19",
   "hours": "平日 9:00-16:00（早晚季约 9:00-15:30）；周末/节假日 8:00-16:00（T-Bar 9:00 开）（2025-26 时刻表）",
   "days_open": "每天",
   "night": {
    "has": false,
    "detail": "官方 FAQ 明确不提供夜滑"
   },
   "crowd": {
    "peak": "中 — 新罕州面积最大的雪场，地形宽、缆车运力足（Skyway 八人缆车 + 多条高速四人椅），周末及圣诞/MLK/总统周假期家庭客多，但很少排长队",
    "offpeak": "低 — 平日人少，雪道几乎可独享",
    "tip": "假期周末尽量 8:00 开门即到；Bethlehem Express 与西侧 West Mountain 区域人更少；风大时山顶缆车可能停运，注意查看雪道报告"
   },
   "size": {
    "vertical_ft": 1500,
    "acres": 464,
    "trails": 63,
    "lifts": 10,
    "summit_ft": 3100,
    "score": 70.7,
    "label": "中"
   },
   "base_lat": 44.2582,
   "base_lng": -71.4413,
   "other_passes": "不在 Ikon、Epic、Indy、Mountain Collective、Snow Pass、Freedom Pass 之列；仅有自家季票及 White Mountain Super Pass、Bold & Beautiful、Sun N' Snow 等合作季票",
   "website": "https://www.brettonwoods.com"
  },
  "rank": 22
 },
 {
  "id": "cannon|NH",
  "name": "Cannon Mountain",
  "state": "NH",
  "lat": 44.1729,
  "lng": -71.6833,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; 需预约; Base 节假日及旺季周末全部限制日",
    "base_excluded": false
   },
   {
    "pass": "WMSP",
    "access": "unlimited",
    "note": "White Mountain Super Pass：四家无限次，无限制日（$825 起，10/31 后涨价）；另有 Bold & Beautiful（Bretton Woods + Cannon，平日，限制日 12/25-1/1、1/18、2/15-19）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy（限次，每季 2 天）：Indy Base 禁用 12/19/2026-1/3/2027、1/16-18/2027、2/13-15/2027，以及 1/9-3/7/2027 期间所有周六、周日；Indy+：无禁用日期。需预约：是（所有 Indy 持卡人须在 cannonmt.com 提前预约，未到场也计次）",
   "hours": "周一至周五 9:00-16:00；周末/节假日 8:30-16:00（历年惯例；2025-26 雪季结束后官网时刻页已不显示，未逐条核实）",
   "days_open": "每天（感恩节、圣诞节关闭）",
   "night": {
    "has": false,
    "detail": "无夜滑"
   },
   "crowd": {
    "peak": "中 — 州立雪场，紧邻 I-93 Franconia Notch，周末与假期 Tram 和 Peabody 排队明显",
    "offpeak": "低 — 平日人少，风大天冷时更空",
    "tip": "Indy Base 在 1-3 月周末全部禁用，基本只能平日来；务必提前预约"
   },
   "size": {
    "vertical_ft": 2180,
    "acres": 285,
    "trails": 97,
    "lifts": 10,
    "summit_ft": 4080,
    "label": "大",
    "score": 87.7
   },
   "website": "https://www.cannonmt.com"
  },
  "rank": 21
 },
 {
  "id": "cranmore|NH",
  "name": "Cranmore Mountain Resort",
  "state": "NH",
  "lat": 44.0561,
  "lng": -71.1131,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "bonus",
    "note": "Bonus Mountain：完整 Ikon 免费 2 天，窗口取票；限制日12/26-30、1/16-17、2/13-14",
    "base_excluded": true
   },
   {
    "pass": "Snow",
    "access": "bonus",
    "note": "仅 Snow Triple Play（2026-27 新增）",
    "base_excluded": false
   },
   {
    "pass": "WMSP",
    "access": "unlimited",
    "note": "White Mountain Super Pass：四家无限次，无限制日（$825 起，10/31 后涨价）；另有 Sun N' Snow（Bretton Woods + Cranmore，$799，周日至周五，有限制日）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon（bonus，每季 2 天，仅完整 Ikon Pass）：禁用 12/26/2026-12/30/2026、1/16-17/2027、2/13-14/2027；Ikon Base / Session：不含 Cranmore。需预约：否（需到 Resort Services 兑换，不能直接刷卡上缆）。Snow：Cranmore 列在 2026-27 Snow Triple Play（3 张通用票）名单，不在 Snow Pass 14 家合作雪场内；禁用日期未公布",
   "hours": "日间约 9:00-16:00，每天开放；2026-27 冬季时刻表尚未发布（官网目前仅显示秋季时刻）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "Twilight 夜滑：周三、周六及节假日 14:00-20:00（2025-26 票务页，仅部分初级道开放）"
   },
   "crowd": {
    "peak": "中 — North Conway 镇边家庭雪场，假期周和周六本地家庭多，缆车运力一般",
    "offpeak": "低 — 平日人少",
    "tip": "假期周 9 点前到；周三/周六可利用 Twilight 场"
   },
   "size": {
    "vertical_ft": 1200,
    "acres": 170,
    "trails": 56,
    "lifts": 7,
    "summit_ft": 2000,
    "label": "中",
    "score": 50.2
   },
   "website": "https://www.cranmore.com"
  },
  "rank": 38
 },
 {
  "id": "crotched|NH",
  "name": "Crotched Mountain",
  "state": "NH",
  "lat": 42.9984,
  "lng": -71.8742,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；有夜滑",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Epic：无；Epic Local：Crotched 不限次，官方受限日期 11/27-28/2026、12/26-31/2026、1/16/2027、2/13-14/2027 仅列出针对 Vail/Stowe 等受限雪场，Crotched 不在受限名单（建议出行前确认）。需预约：否",
   "hours": "周日、周一 9:00-16:00；周二至周六 9:00-21:00；12/24-25 及 3 月中旬后每天 9:00-16:00（2025-26 时刻表）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "周二至周六 至 21:00；另有数晚 Midnight Madness 开到 24:00（具体日期每季公布）"
   },
   "crowd": {
    "peak": "高 — 距波士顿约 1.5 小时，离波士顿最近的 Epic 雪场，周六、假期和夜场人多，雪场小缆车少",
    "offpeak": "中 — 平日白天较空，但平日夜场有学生和本地团体",
    "tip": "周六 9 点开缆前到或改平日白天；Midnight Madness 夜很挤"
   },
   "size": {
    "vertical_ft": 1000,
    "acres": 100,
    "trails": 25,
    "lifts": 5,
    "summit_ft": 2066,
    "label": "小",
    "score": 29.1
   },
   "website": "https://www.crotchedmtn.com"
  },
  "rank": 113
 },
 {
  "id": "dartmouthskiway|NH",
  "name": "Dartmouth Skiway",
  "state": "NH",
  "lat": 43.7879,
  "lng": -72.0943,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy（限次，每季 2 天）：Indy Base 与 Indy+ 均无禁用日期（Indy 页面注明 No限制日Dates，2026-27 禁用表亦未列）。需预约：否",
   "hours": "每天 9:00-16:00，平日与周末相同（官网时刻，未注明年份）",
   "days_open": "每天",
   "night": {
    "has": false,
    "detail": "无夜滑"
   },
   "crowd": {
    "peak": "低 — 达特茅斯学院自营的小雪场，位置偏，假期周末也少有排队",
    "offpeak": "低 — 平日很空，主要是学生和本地人",
    "tip": "周六稍多但仍轻松；可与附近 Whaleback 等 Indy 雪场串联"
   },
   "size": {
    "vertical_ft": 986,
    "acres": 100,
    "trails": 28,
    "lifts": 4,
    "summit_ft": 1680,
    "label": "小",
    "score": 30.4
   },
   "website": "https://dartmouthskiway.com"
  },
  "rank": 114
 },
 {
  "id": "eastmancrosscountry|NH",
  "name": "Eastman Cross Country",
  "state": "NH",
  "lat": 43.5067,
  "lng": -72.118,
  "region": "us-northeast",
  "kind": "xc",
  "passes": [
   {
    "pass": "Indy",
    "access": "bonus",
    "note": "越野滑雪（XC）合作点：Indy XC Pass 可用，Base/Indy+ 含有限 XC 天数; 26/27 新增",
    "base_excluded": false
   }
  ]
 },
 {
  "id": "franconiavillagexc|NH",
  "name": "Franconia Village XC Ski Area",
  "state": "NH",
  "lat": 44.1961,
  "lng": -71.753,
  "region": "us-northeast",
  "kind": "xc",
  "passes": [
   {
    "pass": "Indy",
    "access": "bonus",
    "note": "越野滑雪（XC）合作点：Indy XC Pass 可用，Base/Indy+ 含有限 XC 天数; 26/27 新增",
    "base_excluded": false
   }
  ]
 },
 {
  "id": "greatglentrailsoutdoor|NH",
  "name": "Great Glen Trails Outdoor Center",
  "state": "NH",
  "lat": 44.2882,
  "lng": -71.2225,
  "region": "us-northeast",
  "kind": "xc",
  "passes": [
   {
    "pass": "Indy",
    "access": "bonus",
    "note": "越野滑雪（XC）合作点：Indy XC Pass 可用，Base/Indy+ 含有限 XC 天数; 26/27 新增",
    "base_excluded": false
   }
  ]
 },
 {
  "id": "jacksonxc|NH",
  "name": "Jackson XC",
  "state": "NH",
  "lat": 44.1466,
  "lng": -71.1845,
  "region": "us-northeast",
  "kind": "xc",
  "passes": [
   {
    "pass": "Indy",
    "access": "bonus",
    "note": "越野滑雪（XC）合作点：Indy XC Pass 可用，Base/Indy+ 含有限 XC 天数",
    "base_excluded": false
   }
  ]
 },
 {
  "id": "kingpine|NH",
  "name": "King Pine",
  "state": "NH",
  "lat": 43.866,
  "lng": -71.0865,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; 26/27 升级为正式合作; Base限制日：MLK, 总统日周末, 2/16-2/20/27",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy（限次，每季 2 天）：Indy Base 禁用 1/16-18/2027（MLK）、2/13-15/2027（Presidents 周末）及 2/16-20/2027；Indy+：无禁用日期。需预约：否",
   "hours": "旺季（12/26-3/1）：周末/节假日 9:00-18:00，平日 10:00-18:00（周二至 20:00）；晚季（3/2 起）：平日 10:00-16:00，周末 9:00-16:00（2025-26 时刻表）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "Twilight 每天 15:30-18:00；周二夜滑至 20:00（2025-26）"
   },
   "crowd": {
    "peak": "低 — 小型家庭雪场，位置偏（Madison, NH），假期也不太挤",
    "offpeak": "低 — 平日几乎无人",
    "tip": "适合初学者/家庭；2 月假期周 Indy Base 不可用"
   },
   "size": {
    "vertical_ft": 350,
    "acres": 48,
    "trails": 17,
    "lifts": 6,
    "summit_ft": 850,
    "label": "迷你",
    "score": 14.9
   },
   "website": "https://www.kingpine.com"
  },
  "rank": 146
 },
 {
  "id": "loon|NH",
  "name": "Loon Mountain",
  "state": "NH",
  "lat": 44.0364,
  "lng": -71.6214,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天 / Base 5 天",
    "base_excluded": false
   },
   {
    "pass": "Boyne",
    "access": "unlimited",
    "note": "Boyne New England Gold Pass：四家无限次，无限制日（$1,569）；Boyne Passport 另含全部 10 家 Boyne 雪场；Freestyle 3-7 天、Ticket Pack 2-5 天可选",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon（限次，7 天）：无禁用日期；Ikon Base：5 天，禁用 12/26/2026-12/30/2026、1/16-17/2027、2/13-14/2027。需预约：否（未见要求）",
   "hours": "周一至周五 9:00-16:00；周末/节假日 8:00-16:00（2025-26 时刻表，节假日含 12/26-1/2、MLK 周末、2 月假期周）",
   "days_open": "每天",
   "night": {
    "has": false,
    "detail": "无夜滑"
   },
   "crowd": {
    "peak": "高 — 紧邻 I-93，距波士顿约 2 小时，NH 最热门雪场之一，周六与假期缆车和停车场都很挤",
    "offpeak": "中 — 平日较好，但仍有团体和本地客",
    "tip": "周末 8:00 开缆前到；避开 2 月学校假期；人多时去 South Peak"
   },
   "size": {
    "vertical_ft": 2190,
    "acres": 403,
    "trails": 73,
    "lifts": 13,
    "summit_ft": 3050,
    "label": "大",
    "score": 81.2
   },
   "website": "https://www.loonmtn.com"
  },
  "rank": 11
 },
 {
  "id": "mcintyre|NH",
  "name": "McIntyre Ski Area",
  "state": "NH",
  "lat": 43.0056,
  "lng": -71.4402,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; Base限制日：MLK 周末",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy（限次，每季 2 天）：Indy Base 禁用 1/16-18/2027（MLK 周末，据 Indy 2026-27 禁用表；Indy 雪场页面仍写 No限制日Dates，以禁用表为准）；Indy+：无禁用日期。需预约：否",
   "hours": "周日至周二 营业至约 18:00；周三至周六 营业至约 21:00（开门时间依天气；历年时刻，2026-27 未公布）",
   "days_open": "每天（雪季约 12 月下旬圣诞假期至 3 月中旬）",
   "night": {
    "has": true,
    "detail": "周三至周六 至 21:00；周日至周二 至 18:00"
   },
   "crowd": {
    "peak": "中 — 位于 Manchester 市区，学校团体和滑雪课程多，周末和假期初级道较挤",
    "offpeak": "低 — 平日白天人少，傍晚课程时段稍多",
    "tip": "适合下班夜滑或初学者；避开周末下午课程高峰"
   },
   "size": {
    "vertical_ft": 200,
    "acres": 26,
    "trails": 11,
    "lifts": 5,
    "summit_ft": 510,
    "label": "迷你",
    "score": 9.1
   },
   "website": "https://www.mcintyreskiarea.com"
  },
  "rank": 157
 },
 {
  "id": "mountsunapee|NH",
  "name": "Mount Sunapee",
  "state": "NH",
  "lat": 43.3317,
  "lng": -72.0806,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic / Epic Local 无限次",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Epic：无；Epic Local：无（Mount Sunapee 为无限次、无节假日限制）；Northeast Value Pass 在此也无限制日（26/27 限制日仅适用于 Stowe/Okemo/Hunter/Mount Snow）。需预约：否（Epic 直接刷卡上缆）",
   "hours": "周一至周五 9:00-16:00；周末/节假日 8:00-16:00（Sunbowl Express 15:45 停）（2025-26 时刻表，26-27 未公布）",
   "days_open": "每天",
   "night": {
    "has": false,
    "detail": "无夜场"
   },
   "crowd": {
    "peak": "高 — 距 Boston 约 1.5-2 小时，Epic 持卡人密集，周六与 2 月学校假期缆车排队明显",
    "offpeak": "低 — 平日非假期人少，Sunapee Express 基本无需排队",
    "tip": "周六 8:00 开缆前到；避开 2 月 MA/NH 学校假期（Presidents 周）；人多时转去 North Peak 一侧"
   },
   "size": {
    "vertical_ft": 1510,
    "acres": 233,
    "trails": 67,
    "lifts": 8,
    "summit_ft": 2743,
    "label": "中",
    "score": 62.3
   },
   "website": "https://www.mountsunapee.com"
  },
  "rank": 32
 },
 {
  "id": "patspeak|NH",
  "name": "Pats Peak",
  "state": "NH",
  "lat": 43.1568,
  "lng": -71.7945,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; 需预约; Base限制日：圣诞/新年, MLK, 总统日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy（Base）：12/19/2026-1/3/2027、1/16-18、2/13-15 不可用；Indy+：无。需预约：是（Indy 持卡人必须提前预约，未到场也计为一次使用）",
   "hours": "日场：周一至周五 9:00-16:00；周六日 8:30-16:00（2025-26 时刻表）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "周一至周四 16:00-21:00，周五、周六 16:00-22:00；周日无夜场（12 月下旬起，2025-26），主山 100% 有灯光"
   },
   "crowd": {
    "peak": "高 — 距 Boston 约 1.5 小时、Manchester/Concord 很近，周六及夜场学校团体多，雪道短排队集中",
    "offpeak": "中 — 平日白天较空，但平日晚间有学校/俱乐部项目",
    "tip": "周六上午 10 点前到或选平日白天；周六晚 POP 票人多"
   },
   "size": {
    "vertical_ft": 770,
    "acres": 115,
    "trails": 28,
    "lifts": 11,
    "summit_ft": 1460,
    "label": "小",
    "score": 28.5
   },
   "website": "https://www.patspeak.com"
  },
  "rank": 104
 },
 {
  "id": "ragged|NH",
  "name": "Ragged Mountain",
  "state": "NH",
  "lat": 43.48,
  "lng": -71.8448,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy（Base）：26/27 官方黑名单中未列出 = 目前无黑名单日（Indy 称清单仍在更新）；Indy+：无。需预约：否",
   "hours": "周一至周五 9:00-16:00；周末/节假日 8:30-16:00（2025-26 时刻表）",
   "days_open": "每天",
   "night": {
    "has": false,
    "detail": "无夜场"
   },
   "crowd": {
    "peak": "中 — 距 Boston 约 2 小时，Summit Six 高速六人吊椅运力大，周末比 Sunapee/Loon 安静",
    "offpeak": "低 — 平日人很少",
    "tip": "假期周末仍建议 9 点前到；Spear Mountain 一侧通常更空"
   },
   "size": {
    "vertical_ft": 1250,
    "acres": 250,
    "trails": 57,
    "lifts": 5,
    "summit_ft": 2286,
    "label": "中",
    "score": 54.9
   },
   "website": "https://www.raggedmountainresort.com"
  },
  "rank": 81
 },
 {
  "id": "tenney|NH",
  "name": "Tenney Mountain",
  "state": "NH",
  "lat": 43.7451,
  "lng": -71.7687,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy（Base）：26/27 官方黑名单中未列出 = 目前无黑名单日（Indy 称清单仍在更新）；Indy+：无。需预约：否",
   "hours": "开放日 9:00-16:00（2025-26 时刻表，视雪况调整）",
   "days_open": "每天（2025-26 计划每日开放，视雪况）",
   "night": {
    "has": true,
    "detail": "仅地形公园有灯光（拖牵），可夜间滑公园；具体夜场日期/时间未公布"
   },
   "crowd": {
    "peak": "中 — 距 Boston 约 2 小时，复业后人气上升但规模小、缆车少，假期周末有排队",
    "offpeak": "低 — 平日非常空",
    "tip": "假期周末早到；雪况依赖造雪，出发前看 Snow Report"
   },
   "size": {
    "vertical_ft": 1500,
    "acres": 130,
    "trails": 53,
    "lifts": 4,
    "summit_ft": 2149,
    "label": "中",
    "score": 50.4
   },
   "website": "https://www.skitenney.com"
  },
  "rank": 99
 },
 {
  "id": "veteransmemorialrecreation|NH",
  "name": "Veterans Memorial Recreation Area",
  "state": "NH",
  "lat": 43.4452,
  "lng": -71.6913,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; 26/27 新增",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy（Base）：无黑名单日（Indy 页面标注 No限制日Dates）；Indy+：无。需预约：否",
   "hours": "周四 17:00-20:00；周六 13:00-19:00；周日 10:00-16:00（2025-26 时刻表）",
   "days_open": "仅周四晚 + 周六日（无人工造雪，视天然雪况）",
   "night": {
    "has": true,
    "detail": "周四 17:00-20:00；周六开到 19:00"
   },
   "crowd": {
    "peak": "低 — 志愿者运营的社区小山，主要服务 Franklin 本地家庭",
    "offpeak": "低 — 仅周四晚开放，人很少",
    "tip": "无雪具租赁需自带；无造雪，出发前确认是否开放；部分周末为社区免费滑雪日，人会稍多"
   },
   "size": {
    "vertical_ft": 230,
    "acres": 50,
    "trails": 54,
    "lifts": 3,
    "summit_ft": 1004,
    "label": "小",
    "score": 32.0
   }
  },
  "rank": 141
 },
 {
  "id": "watervillevalley|NH",
  "name": "Waterville Valley Resort",
  "state": "NH",
  "lat": 43.9653,
  "lng": -71.527,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; 高山 + 越野",
    "base_excluded": false
   },
   {
    "pass": "WMSP",
    "access": "unlimited",
    "note": "White Mountain Super Pass：四家无限次，无限制日（$825 起，10/31 后涨价）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy（Base）：无黑名单日（Indy 页面标注 No限制日Dates，26/27 清单未列出）；Indy+：无。需预约：否",
   "hours": "周日至周五 9:00-16:00；周六 9:00-17:00（官网冬季时刻表，最近一季）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "选定周五、周六晚及 2 月假期 16:00-20:00（仅 Exhibition/Lower White Caps/Lower Pasture 区）；周四 College Night 16:00-20:00（2025-26）"
   },
   "crowd": {
    "peak": "高 — 距 Boston 约 2 小时（I-93），家庭客多，假期周和周六主吊椅排队明显",
    "offpeak": "低 — 平日非假期人少，雪道宽",
    "tip": "周六上午 10 点前到；避开 2 月 MA 学校假期；Indy 持卡人选平日最划算"
   },
   "size": {
    "vertical_ft": 2020,
    "acres": 265,
    "trails": 62,
    "lifts": 10,
    "summit_ft": 3840,
    "label": "中",
    "score": 67.4
   },
   "website": "https://www.waterville.com"
  },
  "rank": 20
 },
 {
  "id": "whaleback|NH",
  "name": "Whaleback Mountain",
  "state": "NH",
  "lat": 43.5988,
  "lng": -72.1821,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy（Base）：无黑名单日（Indy 页面标注 No限制日Dates）；Indy+：无。需预约：否",
   "hours": "周二至周四 14:00-19:00；周五 13:00-20:00；周六日 9:00-16:00；周一休息（官网最近一季时刻表）",
   "days_open": "周二至周日（周一休息）",
   "night": {
    "has": true,
    "detail": "周二至周四开到 19:00，周五开到 20:00"
   },
   "crowd": {
    "peak": "低 — 非营利社区雪场，主要服务 Upper Valley（Lebanon/Hanover）本地",
    "offpeak": "低 — 平日下午/晚间人很少",
    "tip": "山顶吊椅 2025 年损坏、2026 年 3 月才修复，且雪场 2026 年 4 月起募资 35 万美元以维持 26/27 运营，出发前务必确认开放情况"
   },
   "size": {
    "vertical_ft": 700,
    "acres": 86,
    "trails": 31,
    "lifts": 4,
    "summit_ft": 1800,
    "label": "小",
    "score": 27.8
   },
   "website": "https://www.whaleback.com"
  },
  "rank": 126
 },
 {
  "id": "wildcat|NH",
  "name": "Wildcat Mountain",
  "state": "NH",
  "lat": 44.264,
  "lng": -71.2391,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic / Epic Local 无限次",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Epic：无；Epic Local：无（Wildcat 为无限次、无节假日限制）；Northeast Value Pass 在此也无限制日。需预约：否（Epic 直接刷卡上缆）",
   "hours": "开季至 1/16：周一至周五 9:00-15:30，周末及圣诞假期 8:30-15:30；1/17 至闭季：周一至周五 9:00-16:00，周末/节假日/Presidents 周 8:30-16:00（2025-26 时刻表）",
   "days_open": "每天",
   "night": {
    "has": false,
    "detail": "无夜场"
   },
   "crowd": {
    "peak": "中 — 距 Boston 约 3 小时、位置偏远，Wildcat Express 运力足，假期周末有排队但少于南部雪场",
    "offpeak": "低 — 平日很空，主要难题是风大易停缆",
    "tip": "大风天 Wildcat Express 常停运，出发前看缆车状态；周六 8:30 开缆前到"
   },
   "size": {
    "vertical_ft": 2112,
    "acres": 225,
    "trails": 48,
    "lifts": 5,
    "summit_ft": 4062,
    "label": "中",
    "score": 59.6
   },
   "website": "https://www.skiwildcat.com"
  },
  "rank": 23
 },
 {
  "id": "belleayre|NY",
  "name": "Belleayre Mountain",
  "state": "NY",
  "lat": 42.1393,
  "lng": -74.506,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Snow",
    "access": "limited",
    "note": "Snow Pass 2 天 + Triple Play",
    "base_excluded": false
   },
   {
    "pass": "SKI3",
    "access": "unlimited",
    "note": "SKI3（ORDA 三山通票）：Full 全季卡无限次，无限制日；Adult Limited 限制日 12/25/2026-1/1/2027、1/16-18、2/13-21；Midweek Limited 另加所有周六周日；Full 卡另享 Mountain Collective 窗口票 5 折",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Snow Pass（2026-27 新产品，每个合作雪场 2 天 + 加购 7 折）：官方未公布本场限制日（媒体称部分雪场有限制日）；本场也在 Snow Triple Play 名单（限制日同样未公布）。需预约：未说明",
   "hours": "每天 9:00-16:00（官网冬季缆车时间，不分平日/周末）",
   "days_open": "每天",
   "night": {
    "has": false,
    "detail": "无夜场"
   },
   "crowd": {
    "peak": "中 — 距 NYC 约 2.5 小时，周六/假期人多，但吊椅（含缆车厢）运力足，比 Hunter 人少",
    "offpeak": "低 — 平日空旷",
    "tip": "周六 9 点前到；避开 Presidents 周与圣诞周"
   },
   "size": {
    "vertical_ft": 1404,
    "acres": 171,
    "trails": 62,
    "lifts": 8,
    "summit_ft": 3429,
    "label": "中",
    "score": 55.7
   },
   "website": "https://www.belleayre.com"
  },
  "rank": 34
 },
 {
  "id": "buffalo|NY",
  "name": "Buffalo Ski Club",
  "state": "NY",
  "lat": 42.6776,
  "lng": -78.6971,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+：无；Indy Base：2026-27 未公布（Indy 官方 26-27 名单尚未列入本场）。需预约：未说明（会员制俱乐部，建议提前致电 716-941-5654）",
   "hours": "周三至周五约 14:00-21:00；周六约 8:00-20:00；周日约 8:00-17:00（较旧第三方报道；平日仅部分区域开放）",
   "days_open": "周三至周日（周一、周二关闭）",
   "night": {
    "has": true,
    "detail": "周三至周五晚间（约至 21:00），周六约至 20:00"
   },
   "crowd": {
    "peak": "中 — 会员制俱乐部，距 Buffalo 约 40 分钟，周末会员家庭多",
    "offpeak": "低 — 平日下午至夜间人少",
    "tip": "选周三至周五夜场；出发前查看 Trail Conditions 页面"
   },
   "size": {
    "vertical_ft": 464,
    "acres": 175,
    "trails": 38,
    "lifts": 7,
    "summit_ft": null,
    "label": "小",
    "score": 32.6
   },
   "website": "https://www.buffaloskicenter.com"
  },
  "rank": 92
 },
 {
  "id": "cazenovia|NY",
  "name": "Cazenovia Ski Club",
  "state": "NY",
  "lat": 42.9776,
  "lng": -75.8528,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+：无；Indy Base：无（Indy 官网显示 No限制日Dates）。需预约：否（私人志愿者俱乐部，Indy 持有人按规则到场；可带 1 名付费客人）",
   "hours": "周六、周日 9:00-16:00（另有雪天/活动日临时开放，2025-26 共开放 33 天）",
   "days_open": "仅周末（视雪况）",
   "night": {
    "has": false,
    "detail": "无夜场"
   },
   "crowd": {
    "peak": "低 — 小型会员俱乐部，距 Syracuse 约 30 分钟，人流很少",
    "offpeak": "低 — 平日通常不开放",
    "tip": "出发前查看官网/Facebook 当周开放时间；自带食物和水（无餐饮、无租赁）"
   },
   "size": {
    "vertical_ft": 500,
    "acres": 98,
    "trails": 14,
    "lifts": 2,
    "summit_ft": 1460,
    "label": "小",
    "score": 17.5
   },
   "website": "https://www.skicaz.com"
  },
  "rank": 122
 },
 {
  "id": "dryhill|NY",
  "name": "Dry Hill Ski Area",
  "state": "NY",
  "lat": 43.931,
  "lng": -75.9016,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+：无；Indy Base：无（Indy 官网显示 No限制日Dates）。需预约：未说明",
   "hours": "白天约 10:00-17:00，平日开放时间有限（第三方资料，官网未公布）",
   "days_open": "未明确（平日开放时间有限）",
   "night": {
    "has": true,
    "detail": "平日晚间与周六晚间，平日约至 21:00、周末约至 22:00（第三方资料）"
   },
   "crowd": {
    "peak": "低 — 偏远北部（Watertown，近 Fort Drum），以本地客为主",
    "offpeak": "低 — 平日人很少",
    "tip": "出发前致电 315-782-8584 确认开放；周五晚上有现场音乐"
   },
   "size": {
    "vertical_ft": 300,
    "acres": 42,
    "trails": 13,
    "lifts": 3,
    "summit_ft": null,
    "label": "迷你",
    "score": 12.0
   },
   "website": "https://www.skidryhill.com"
  },
  "rank": 150
 },
 {
  "id": "garnethillxc|NY",
  "name": "Garnet Hill XC",
  "state": "NY",
  "lat": 43.7416,
  "lng": -74.0848,
  "region": "us-northeast",
  "kind": "xc",
  "passes": [
   {
    "pass": "Indy",
    "access": "bonus",
    "note": "越野滑雪（XC）合作点：Indy XC Pass 可用，Base/Indy+ 含有限 XC 天数",
    "base_excluded": false
   }
  ]
 },
 {
  "id": "gore|NY",
  "name": "Gore Mountain",
  "state": "NY",
  "lat": 43.6726,
  "lng": -74.0062,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Snow",
    "access": "limited",
    "note": "Snow Pass 2 天 + Triple Play",
    "base_excluded": false
   },
   {
    "pass": "SKI3",
    "access": "unlimited",
    "note": "SKI3（ORDA 三山通票）：Full 全季卡无限次，无限制日；Adult Limited 限制日 12/25/2026-1/1/2027、1/16-18、2/13-21；Midweek Limited 另加所有周六周日；Full 卡另享 Mountain Collective 窗口票 5 折",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Snow Pass（2026-27 新产品，每个合作雪场 2 天 + 加购 7 折）：官方未公布本场限制日（媒体称部分雪场有限制日）；本场也在 Snow Triple Play 名单（限制日同样未公布）。需预约：未说明",
   "hours": "每天 8:30-16:00（官网，不分平日/周末）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "Ski Bowl 村落雪道 Twilight 夜场，通常周四至周六 15:00-20:00（视雪况调整）"
   },
   "crowd": {
    "peak": "中 — 距 NYC 约 4 小时、Albany 1.5 小时，周六与假期周人多，但面积大、分流好",
    "offpeak": "低 — 平日非常空",
    "tip": "周六 9 点前到；避开 Presidents 周与圣诞周，平日最佳"
   },
   "size": {
    "vertical_ft": 2537,
    "acres": 453,
    "trails": 108,
    "lifts": 14,
    "summit_ft": 3600,
    "label": "大",
    "score": 105.2
   },
   "website": "https://www.goremountain.com"
  },
  "rank": 18
 },
 {
  "id": "greekpeak|NY",
  "name": "Greek Peak Mountain Resort",
  "state": "NY",
  "lat": 42.5026,
  "lng": -76.1474,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; 需预约",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+：无；Indy Base：无（Indy 官网显示 No限制日Dates）。需预约：是（建议至少提前 48 小时通过邮件 GPRedemptions@greekpeakmtnresort.com 预约；未预约到场视名额兑换；取消需提前 48 小时，No-show 计为已用）",
   "hours": "周一至周五约 9:30-16:00；周末 8:30-16:00（2025-26 开幕时刻）；多数日子延长至夜场",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "夜场票 15:30 至关门（约 21:00-22:00，具体以官网为准）；周一有优惠夜场票"
   },
   "crowd": {
    "peak": "中 — 距 Syracuse/Ithaca 约 40 分钟，Cornell 等学生和本地家庭多，周六较挤",
    "offpeak": "低 — 平日白天人少",
    "tip": "提前 48 小时预约 Indy；周六上午早到，避开 2 月学校假期"
   },
   "size": {
    "vertical_ft": 952,
    "acres": 220,
    "trails": 55,
    "lifts": 8,
    "summit_ft": 2100,
    "label": "中",
    "score": 49.0
   },
   "website": "https://www.greekpeak.net"
  },
  "rank": 37
 },
 {
  "id": "holimont|NY",
  "name": "HoliMont",
  "state": "NY",
  "lat": 42.2735,
  "lng": -78.6925,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Snow",
    "access": "limited",
    "note": "Snow Pass 2 天 + Triple Play；私人俱乐部，周末可能受限",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Snow Pass（2026-27）：仅限周一至周五非节假日使用；黑名单 12/25/2026-1/1/2027、1/16-18/2027、2/13-21/2027。周末仅限会员及其嘉宾，公众无法入场。需预约：否（在 Main Chalet 售票处兑换）",
   "hours": "公众：周一至周五 9:30-16:30；周末（仅会员）8:00/9:00-16:30；圣诞周、MLK、Presidents' Day 不对公众开放（官网 2026-27 页面）",
   "days_open": "对公众仅周一至周五（非节假日）；周末为会员专属",
   "night": {
    "has": false,
    "detail": "无夜场"
   },
   "crowd": {
    "peak": "低 — 公众只能在平日非节假日入场，节假日与周末对外关闭，私人俱乐部人少",
    "offpeak": "低 — 平日只有少量公众与会员，8 条缆车运力充足，几乎不用排队",
    "tip": "只能工作日去；可与隔壁 Holiday Valley 搭配安排行程"
   },
   "size": {
    "vertical_ft": 700,
    "acres": 135,
    "trails": 55,
    "lifts": 8,
    "summit_ft": 2260,
    "label": "中",
    "score": 42.1
   },
   "website": "https://www.holimont.com"
  },
  "rank": 98
 },
 {
  "id": "holiday|NY",
  "name": "Holiday Mountain",
  "state": "NY",
  "lat": 41.6296,
  "lng": -74.6276,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Snow",
    "access": "bonus",
    "note": "仅 Snow Triple Play",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Snow Triple Play（2026-27，非 Snow Pass 正式合作方）：黑名单 12/26-27/2026、1/2/2027、1/16-17/2027、2/13-14/2027。需预约：未注明",
   "hours": "官方 2026-27 时刻表未公布；第三方资料约 9:00-17:00，夜场至 21:00；2025 年合作酒店称周二至周日营业（低可信度）",
   "days_open": "通常周二至周日（周一休息，待官方确认）",
   "night": {
    "has": true,
    "detail": "全部雪道有照明，夜场约至 21:00（具体日期未公布）"
   },
   "crowd": {
    "peak": "中 — 距 NYC 约 1.5 小时，Kartrite 度假村客人多，雪道少容易拥挤",
    "offpeak": "低 — 平日为本地小雪场，人很少",
    "tip": "节假日周末下午或夜场人较少；适合初学者与亲子"
   },
   "size": {
    "vertical_ft": 400,
    "acres": 37,
    "trails": 20,
    "lifts": 5,
    "summit_ft": 1550,
    "label": "小",
    "score": 16.5
   },
   "website": "https://www.skiholidaymtn.com"
  },
  "rank": 153
 },
 {
  "id": "hunthollow|NY",
  "name": "Hunt Hollow Ski Club",
  "state": "NY",
  "lat": 42.6428,
  "lng": -77.4832,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy：无；Indy Base：2026-27 黑名单列表中无此雪场（Indy 称列表仍在完善）。半私人俱乐部，周末仅限会员，公众/Indy 仅平日可用。需预约：未注明（建议提前联系）",
   "hours": "约 8:30-16:00（第三方资料，官网未公布具体时刻）；公众开放日为平日（iLoveNY 称周三至周五）",
   "days_open": "对公众仅平日（约周三至周五）；周末会员专属",
   "night": {
    "has": true,
    "detail": "有夜场（Indy/iLoveNY 标注），具体日期与时间未公布"
   },
   "crowd": {
    "peak": "低 — 节假日与周末不对公众开放",
    "offpeak": "低 — 平日只有少量会员与访客，位于 Rochester 南部远离大都市",
    "tip": "出发前打电话确认公众开放日；2026-27 预计 12/5 开业"
   },
   "size": {
    "vertical_ft": 875,
    "acres": 100,
    "trails": 21,
    "lifts": 4,
    "summit_ft": 2030,
    "label": "小",
    "score": 25.6
   },
   "website": "https://www.hunthollow.com"
  },
  "rank": 115
 },
 {
  "id": "hunter|NY",
  "name": "Hunter Mountain",
  "state": "NY",
  "lat": 42.2029,
  "lng": -74.2251,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic / Epic Local 无限次",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Epic：无；Epic Local：无（Hunter 不在 Epic Local 受限雪场名单内）；Northeast Value：11/27-28/2026、12/26-31/2026、1/16-17/2027、2/13-14/2027；Northeast Midweek：所有周末及 11/27、12/25、12/28-31。需预约：否",
   "hours": "周一至周五 9:00-16:00；周末/节假日 8:30-16:00（部分缆车 15:30 停）（2025-26 时刻表）",
   "days_open": "每天",
   "night": {
    "has": false,
    "detail": "无夜场"
   },
   "crowd": {
    "peak": "高 — 距 NYC 约 2.5 小时，是离纽约最近的 Epic 大雪场，周六与节假日缆车排队严重",
    "offpeak": "中 — 平日人少很多，但仍有大量 Epic 持卡人与团体",
    "tip": "周六 8:30 开门前到；避开 MLK/Presidents 周末和 2 月学校假期，优先平日"
   },
   "size": {
    "vertical_ft": 1600,
    "acres": 320,
    "trails": 67,
    "lifts": 13,
    "summit_ft": 3200,
    "label": "中",
    "score": 67.3
   },
   "website": "https://www.huntermtn.com"
  },
  "rank": 9
 },
 {
  "id": "kissingbridge|NY",
  "name": "Kissing Bridge",
  "state": "NY",
  "lat": 42.6008,
  "lng": -78.6525,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Snow",
    "access": "bonus",
    "note": "仅 Snow Triple Play",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Snow Triple Play（2026-27，非 Snow Pass 正式合作方）：无黑名单，任何时间有效。需预约：否",
   "hours": "周一至周四 10:00-21:00；周五 10:00-22:00；周六 8:00-22:00；周日 8:00-20:00（2025-26 时刻表）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "每晚夜场：周一至周四至 21:00，周五/周六至 22:00，周日至 20:00"
   },
   "crowd": {
    "peak": "中 — Buffalo 本地最近的雪场，周末和夜场有大量学生与学校团体",
    "offpeak": "低 — 平日白天人很少",
    "tip": "周末上午早到或平日夜场；2026-27 预计 12/26 左右开业"
   },
   "size": {
    "vertical_ft": 550,
    "acres": null,
    "trails": 39,
    "lifts": 9,
    "summit_ft": 1700,
    "label": "小",
    "score": 32.6
   },
   "website": "https://www.kissingbridge.com"
  },
  "rank": 163
 },
 {
  "id": "mapleridge|NY",
  "name": "Maple Ski Ridge",
  "state": "NY",
  "lat": 42.8158,
  "lng": -74.034,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy：无；Indy Base：无（Indy 列为 No限制日Dates）。需预约：否",
   "hours": "周三至周五 15:00-20:00；周六日 9:00-18:00；圣诞/2 月假期周大多 9:00-18:00；2 月底后仅周五 15:00-20:00 和周末（官网最新时刻表）",
   "days_open": "周三至周日（周一、周二仅 Nordic 夜间活动）",
   "night": {
    "has": true,
    "detail": "周三至周五至 20:00，周末至 18:00（7 条夜场雪道）"
   },
   "crowd": {
    "peak": "中 — Schenectady/Albany 本地家庭小山，周末与假期有不少儿童课程",
    "offpeak": "低 — 平日傍晚人很少",
    "tip": "适合初学者练习；周末上午人最多，下午或傍晚更空"
   },
   "size": {
    "vertical_ft": 270,
    "acres": 60,
    "trails": 8,
    "lifts": 4,
    "summit_ft": 720,
    "label": "迷你",
    "score": 10.0
   },
   "website": "https://www.mapleskiridge.com"
  },
  "rank": 135
 },
 {
  "id": "vanhoevenberg|NY",
  "name": "Mt Van Hoevenberg",
  "state": "NY",
  "lat": 44.2203,
  "lng": -73.9226,
  "region": "us-northeast",
  "kind": "xc",
  "passes": [
   {
    "pass": "SKI3",
    "access": "bonus",
    "note": "SKI3 高山卡可加购 Nordic 越野滑雪（44+ km 雪道，Lake Placid）",
    "base_excluded": false
   }
  ]
 },
 {
  "id": "pisgah|NY",
  "name": "Mt. Pisgah",
  "state": "NY",
  "lat": 44.3439,
  "lng": -74.1268,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; 26/27 新增",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy：无；Indy Base：无（Indy 列为 No限制日Dates）。需预约：否",
   "hours": "周二至周五 15:00-20:00；周六日 10:00-16:00；周一休息；节假日时间可能调整（2025-26 时刻表）",
   "days_open": "周二至周日（周一休息）",
   "night": {
    "has": true,
    "detail": "周二至周五 15:00-20:00"
   },
   "crowd": {
    "peak": "低 — Saranac Lake 镇营小山，仅 1 条 T-bar",
    "offpeak": "低 — 平日傍晚主要为本地居民",
    "tip": "可与 Whiteface/Lake Placid 行程搭配，作为傍晚夜场补充"
   },
   "size": {
    "vertical_ft": 325,
    "acres": 15,
    "trails": 7,
    "lifts": 1,
    "summit_ft": 2090,
    "label": "迷你",
    "score": 8.1
   },
   "website": "https://saranaclakeny.gov/mt-pisgah"
  },
  "rank": 160
 },
 {
  "id": "oak|NY",
  "name": "Oak Mountain",
  "state": "NY",
  "lat": 43.5096,
  "lng": -74.3618,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Snow",
    "access": "limited",
    "note": "Snow Pass 2 天 + Triple Play",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Snow Pass（2026-27）：非节假日任意日期可用；黑名单 12/26/2026、12/31/2026、1/16/2027、2/13/2027。需预约：是（发邮件至 Info@oakmountainski.com 提供购买信息和日期）",
   "hours": "周四夜场 16:00-19:00；周五至周日 9:00-16:00；节假日周每天 9:00-16:00（近季资料，2026-27 未公布）",
   "days_open": "周四（夜场）至周日 + 节假日周每天",
   "night": {
    "has": true,
    "detail": "周四 16:00-19:00（约 12 英亩）；节假日周取消"
   },
   "crowd": {
    "peak": "中 — 位于 Adirondacks 南部偏远处，单台四人椅，假期周末排队适中",
    "offpeak": "低 — 周五/周日人很少",
    "tip": "需提前邮件预约；避开 MLK 与 Presidents 周末的周六"
   },
   "size": {
    "vertical_ft": 650,
    "acres": 46,
    "trails": 22,
    "lifts": 4,
    "summit_ft": 2400,
    "label": "小",
    "score": 20.9
   },
   "website": "https://www.oakmountainski.com"
  },
  "rank": 147
 },
 {
  "id": "osceolatughillxc|NY",
  "name": "Osceola Tug Hill XC Ski Center",
  "state": "NY",
  "lat": 43.4893,
  "lng": -75.7135,
  "region": "us-northeast",
  "kind": "xc",
  "passes": [
   {
    "pass": "Indy",
    "access": "bonus",
    "note": "越野滑雪（XC）合作点：Indy XC Pass 可用，Base/Indy+ 含有限 XC 天数; 26/27 新增",
    "base_excluded": false
   }
  ]
 },
 {
  "id": "peeknpeak|NY",
  "name": "Peek 'n Peak",
  "state": "NY",
  "lat": 42.0644,
  "lng": -79.737,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy：无；Indy Base：2026-27 黑名单列表中无此雪场（Indy 称列表仍在完善）。需预约：否",
   "hours": "平日 9:30-22:00；周末/节假日 8:30-22:00（周日约至 21:00）；夜场票 16:00 起；早季与晚季会减少营业日（2025-26 时刻表）",
   "days_open": "旺季基本每天；早季/春季常仅周四/周五至周日",
   "night": {
    "has": true,
    "detail": "16:00 起至 21:00-22:00，27 条雪道有照明"
   },
   "crowd": {
    "peak": "中 — Erie/Buffalo/Cleveland 客群，度假村住客多，周六与假期较挤",
    "offpeak": "低 — 平日人少",
    "tip": "周六上午 9 点前到或选择夜场；避开圣诞周"
   },
   "size": {
    "vertical_ft": 400,
    "acres": 105,
    "trails": 27,
    "lifts": 9,
    "summit_ft": 1800,
    "label": "小",
    "score": 23.1
   },
   "website": "https://www.pknpk.com"
  },
  "rank": 109
 },
 {
  "id": "plattekill|NY",
  "name": "Plattekill Mountain",
  "state": "NY",
  "lat": 42.2905,
  "lng": -74.6495,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Snow",
    "access": "bonus",
    "note": "仅 Snow Triple Play",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Snow Triple Play（2026-27，非 Snow Pass 正式合作方）：仅限周五至周日非节假日；黑名单 12/26/2026-1/2/2027、1/16-18/2027、2/13-15/2027。需预约：是（直接联系 Plattekill）",
   "hours": "8:45-16:15，仅周五、周六、周日及节假日营业（2025-26 时刻表）",
   "days_open": "周五至周日 + 节假日",
   "night": {
    "has": false,
    "detail": "无夜场"
   },
   "crowd": {
    "peak": "中 — 距 NYC 约 3 小时，家族经营小雪场，周六粉雪日会挤",
    "offpeak": "低 — 周五人很少",
    "tip": "选周五去（Snow Triple Play 周五还有门票折扣）；大雪后周六早到"
   },
   "size": {
    "vertical_ft": 1100,
    "acres": 110,
    "trails": 38,
    "lifts": 4,
    "summit_ft": 3500,
    "label": "小",
    "score": 37.2
   },
   "website": "https://www.plattekill.com"
  },
  "rank": 106
 },
 {
  "id": "scottscobblenordic|NY",
  "name": "Scotts Cobble Nordic Center",
  "state": "NY",
  "lat": 44.2465,
  "lng": -73.945,
  "region": "us-northeast",
  "kind": "xc",
  "passes": [
   {
    "pass": "Indy",
    "access": "bonus",
    "note": "越野滑雪（XC）合作点：Indy XC Pass 可用，Base/Indy+ 含有限 XC 天数; 26/27 新增",
    "base_excluded": false
   }
  ]
 },
 {
  "id": "skaneateles|NY",
  "name": "Skaneateles Ski Club",
  "state": "NY",
  "lat": 42.885,
  "lng": -76.397,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy：无；Indy Base：无（Indy 列为 No限制日Dates）。需预约：否（需查官网开放日）",
   "hours": "未公布最新时刻；旧资料为周五 18:00-21:00、周六 9:00-17:00、周日 10:00-16:00（2020 年资料），需关注官网/邮件通知",
   "days_open": "主要周五晚 + 周末（视雪况，非营利俱乐部）",
   "night": {
    "has": true,
    "detail": "周五 18:00-21:00（旧资料）"
   },
   "crowd": {
    "peak": "低 — 志愿者经营的小俱乐部，仅拖牵",
    "offpeak": "低 — 多数时间人很少",
    "tip": "出发前务必查官网/Facebook 确认当天是否开放"
   },
   "size": {
    "vertical_ft": 330,
    "acres": 33,
    "trails": 7,
    "lifts": 3,
    "summit_ft": 1200,
    "label": "迷你",
    "score": 9.0
   },
   "website": "https://www.skiskan.com"
  },
  "rank": 155
 },
 {
  "id": "snowridge|NY",
  "name": "Snow Ridge",
  "state": "NY",
  "lat": 43.6395,
  "lng": -75.421,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+：无；Indy Base：无（2026-27 官方停用表未列 Snow Ridge）。Indy 每季限 2 天。需预约：否",
   "hours": "周三至周日开放，约 9:00/10:00-16:00；周四、周五夜场至 21:00；节假日周一周二也开（据 2024-25 资料，2025-26/2026-27 官方时刻表未查到）",
   "days_open": "周三至周日（非假日周一、周二关闭）",
   "night": {
    "has": true,
    "detail": "周四、周五 16:00-21:00（2024-25 资料）"
   },
   "crowd": {
    "peak": "中 — 位于 Tug Hill 高原，距 NYC 约 5 小时，主要是 Syracuse/Utica 本地客；大雪后周六人会明显增多",
    "offpeak": "低 — 地处偏远、周中只开部分日子，几乎不排队",
    "tip": "盯湖效应降雪预报，雪后第一天去；周一周二不开放，出发前查官网当周时刻"
   },
   "size": {
    "vertical_ft": 500,
    "acres": 150,
    "trails": 33,
    "lifts": 5,
    "summit_ft": 1850,
    "label": "小",
    "score": 29.4
   },
   "website": "https://www.snowridge.com"
  },
  "rank": 94
 },
 {
  "id": "swain|NY",
  "name": "Swain Resort",
  "state": "NY",
  "lat": 42.4761,
  "lng": -77.8554,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+：无；Indy Base：无（Indy 页面注明 No限制日Dates，2026-27 停用表未列）。Indy 每季限 2 天。需预约：否",
   "hours": "周一至周四 13:00-21:00（部分缆车）；周五 9:00-21:00；周末 9:00-21:00（2025-26 雪道报告所列时刻表）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "每晚 16:00-21:00，标注 Day & Night 的雪道开放"
   },
   "crowd": {
    "peak": "中 — 纽约州西部，距 Rochester 约 1.5 小时、距 NYC 约 5 小时；周六有本地家庭和雪团",
    "offpeak": "低 — 周中白天只开少量缆车，人很少",
    "tip": "周中晚上或周日下午去最清静；周中白天 13:00 后才开"
   },
   "size": {
    "vertical_ft": 650,
    "acres": 120,
    "trails": 35,
    "lifts": 5,
    "summit_ft": 1970,
    "label": "小",
    "score": 30.8
   },
   "website": "https://www.swain.com"
  },
  "rank": 102
 },
 {
  "id": "titus|NY",
  "name": "Titus Mountain",
  "state": "NY",
  "lat": 44.7543,
  "lng": -74.2413,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+：无；Indy Base：无（Indy 页面注明 No限制日Dates，2026-27 停用表未列）。Indy 每季限 2 天。需预约：否",
   "hours": "周一至周四 10:00-16:30；周五 10:00-21:00；周六 9:00-21:00；周日 9:00-16:30；圣诞日关闭（最近一季公布时刻表，约 2025-26）",
   "days_open": "每天（圣诞日除外）",
   "night": {
    "has": true,
    "detail": "周五、周六 16:30-21:00（2024-25 夜场时刻）"
   },
   "crowd": {
    "peak": "中 — 位于 Malone 近加拿大边境，距 NYC 约 6 小时；假日周和周六主要是本地及魁北克客",
    "offpeak": "低 — 偏远且三座山峰分流，周中几乎无排队",
    "tip": "适合周中或 Presidents 周外的周末；可与 Whiteface 同行程顺路"
   },
   "size": {
    "vertical_ft": 1200,
    "acres": 380,
    "trails": 53,
    "lifts": 9,
    "summit_ft": 2025,
    "label": "中",
    "score": 58.3
   },
   "website": "https://www.titusmountain.com"
  },
  "rank": 77
 },
 {
  "id": "west|NY",
  "name": "West Mountain",
  "state": "NY",
  "lat": 43.2893,
  "lng": -73.7384,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+：无；Indy Base：无（Indy 页面注明 No限制日Dates，2026-27 停用表未列）。Indy 每季限 2 天。需预约：否",
   "hours": "周二至周五 10:00-21:00；周末 8:30-18:00；非假日周一通常关闭；假日期间加开（第三方转载的官方时刻，年份未注明，2026-27 未公布）",
   "days_open": "周二至周日（非假日周一关闭）",
   "night": {
    "has": true,
    "detail": "周二至周五 至 21:00"
   },
   "crowd": {
    "peak": "中 — 近 Glens Falls，距 Albany 约 1 小时、NYC 约 3.5 小时；周末本地家庭和雪团多",
    "offpeak": "低 — 周中白天人少；周中晚上有学校课程/联赛，稍热闹",
    "tip": "周中白天去最空；周末上午 10 点前到"
   },
   "size": {
    "vertical_ft": 1000,
    "acres": 130,
    "trails": 35,
    "lifts": 6,
    "summit_ft": 1470,
    "label": "小",
    "score": 35.4
   },
   "website": "https://www.westmountain.com"
  },
  "rank": 100
 },
 {
  "id": "whiteface|NY",
  "name": "Whiteface Mountain",
  "state": "NY",
  "lat": 44.3586,
  "lng": -73.8592,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Snow",
    "access": "limited",
    "note": "Snow Pass 2 天 + Triple Play",
    "base_excluded": false
   },
   {
    "pass": "MC",
    "access": "limited",
    "note": "2 天免费 + 额外天数 5 折；限制日：无（2026-27 新加入）；无需预约，实体卡暂不能直刷，首日前到售票处凭确认邮件 + 证件换票",
    "base_excluded": false
   },
   {
    "pass": "SKI3",
    "access": "unlimited",
    "note": "SKI3（ORDA 三山通票）：Full 全季卡无限次，无限制日；Adult Limited 限制日 12/25/2026-1/1/2027、1/16-18、2/13-21；Midweek Limited 另加所有周六周日；Full 卡另享 Mountain Collective 窗口票 5 折",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Snow Pass（每座山限 2 天）：12/25/2026-1/1/2027、1/16-18/2027、2/13-21/2027 不可用。（Whiteface 自家受限季卡停用日相同，正式季卡无停用日）需预约：Snow Pass 资料页称需预约/按指引兑换，请查 mysnowpass.com/whiteface\nMountain Collective：2026-27 新加入，2 天，无限制日，额外天数 5 折；无需预约，首日前到 Whiteface 售票处凭确认邮件 + 证件换票",
   "hours": "每天 8:30-16:00（2025-26 常规季时刻；开季初期较晚开放）",
   "days_open": "每天",
   "night": {
    "has": false,
    "detail": "无夜场"
   },
   "crowd": {
    "peak": "高 — 美东最大落差之一，Presidents 周与圣诞周 Lake Placid 游客多，缆车（尤其 Gondola、Summit Quad）排队明显",
    "offpeak": "低 — 距 NYC 约 5 小时、偏远，周中非假日基本无排队",
    "tip": "避开 2 月学校假期（Presidents 周）；周末 8:30 开缆前到，先坐 Gondola 再转上山"
   },
   "size": {
    "vertical_ft": 3430,
    "acres": 299,
    "trails": 94,
    "lifts": 11,
    "summit_ft": 4650,
    "label": "大",
    "score": 101.8
   },
   "website": "https://www.whiteface.com"
  },
  "rank": 12
 },
 {
  "id": "boltonvalley|VT",
  "name": "Bolton Valley Resort",
  "state": "VT",
  "lat": 44.4215,
  "lng": -72.8495,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy（Base / Indy+）：无限制日（Indy 官网 Bolton 页面写明标准 Indy 通行证无限制日；仅 Learn to Turn 通行证有限制日）；Indy+ 本身全季无限制日。需预约：否（仅 Learn to Turn 需预约）。Indy 称 26/27限制日可能在开季前调整，出行前再确认",
   "hours": "日间约 9:00-16:00；夜场日（通常周二-周六）缆车 9:00-22:00 连续运营（官网“全日票含 13 小时”，2025-26 及当前官网描述）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "通常周二-周六 16:00-22:00（约 12 条雪道+地形公园，圣诞前夜/当天时间调整）"
   },
   "crowd": {
    "peak": "中 — 距 Burlington 仅 30 分钟，周末本地客多，但离 Boston 约 3.5 小时、NYC 5+ 小时，缆车少（6 条）周六主吊椅会排队",
    "offpeak": "低 — 平日人很少，夜场以本地学生为主",
    "tip": "周六 9 点前到；平日下午买夜场票性价比最高"
   },
   "size": {
    "vertical_ft": 1704,
    "acres": 300,
    "trails": 71,
    "lifts": 6,
    "summit_ft": 3150,
    "label": "中",
    "score": 69.7
   },
   "website": "https://www.boltonvalley.com"
  },
  "rank": 27
 },
 {
  "id": "burke|VT",
  "name": "Burke Mountain",
  "state": "VT",
  "lat": 44.5801,
  "lng": -71.8967,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy（Base / Indy+）：无限制日（Indy 官网 Burke 页面“No限制日Dates”）。需预约：否",
   "hours": "约 9:00-16:00（第三方资料，官网未查到 2025-26 缆车时刻表；部分资料为 10:00 开）",
   "days_open": "每天（雪季约 12 月初至 4 月初）",
   "night": {
    "has": false,
    "detail": "无夜场"
   },
   "crowd": {
    "peak": "中 — 位于 Vermont 东北角（Boston 约 3 小时、NYC 6 小时），游客量不大，但假期周和 Burke Academy 比赛日上山快速吊椅会排队",
    "offpeak": "低 — 平日几乎无人排队",
    "tip": "避开 12/26-1/1 和 2 月学校假期周末；平日来几乎包场"
   },
   "size": {
    "vertical_ft": 2011,
    "acres": 178,
    "trails": 55,
    "lifts": 5,
    "summit_ft": 3267,
    "label": "中",
    "score": 59.8
   },
   "website": "https://skiburke.com"
  },
  "rank": 33
 },
 {
  "id": "catamountoutdoorfamily|VT",
  "name": "Catamount Outdoor Family Center",
  "state": "VT",
  "lat": 44.448,
  "lng": -73.0487,
  "region": "us-northeast",
  "kind": "xc",
  "passes": [
   {
    "pass": "Indy",
    "access": "bonus",
    "note": "越野滑雪（XC）合作点：Indy XC Pass 可用，Base/Indy+ 含有限 XC 天数",
    "base_excluded": false
   }
  ]
 },
 {
  "id": "jaypeak|VT",
  "name": "Jay Peak Resort",
  "state": "VT",
  "lat": 44.937,
  "lng": -72.505,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy（Base / Indy+）：无限制日（Indy 官网 Jay Peak 页面“No限制日Dates”）。需预约：否（Indy 页面仅对 Learn to Turn 通行证要求电话预约）",
   "hours": "平日 9:00-16:00（下山区吊椅 8:30 开）；周末/节假日 8:30-16:00（下山区 8:00 开）（较早公布时刻表，2026-27 冬季时刻尚未发布）",
   "days_open": "每天（雪季通常 11 月下旬至 5 月初）",
   "night": {
    "has": false,
    "detail": "无夜场"
   },
   "crowd": {
    "peak": "中 — 离美国大城市远（Boston 约 4 小时、NYC 6.5 小时），但距 Montreal 仅约 1.5 小时，周末和魁北克假期（2 月底-3 月初 Quebec 春假）人多；有 Tram 和室内水上乐园吸引家庭",
    "offpeak": "低 — 平日人少，大雪后林间道依然有粉",
    "tip": "避开 Quebec 春假周（2 月底-3 月初）及圣诞周；大雪后平日来"
   },
   "size": {
    "vertical_ft": 2153,
    "acres": 385,
    "trails": 81,
    "lifts": 9,
    "summit_ft": 3968,
    "label": "大",
    "score": 83.9
   },
   "website": "https://www.jaypeakresort.com"
  },
  "rank": 10
 },
 {
  "id": "killingtonpico|VT",
  "name": "Killington-Pico",
  "state": "VT",
  "lat": 43.6262,
  "lng": -72.7964,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天 / Base 5 天（Base 有限制日）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon Pass：7 天，无限制日；Ikon Base：5 天，限制日12/26/2026-12/30/2026、1/16-1/17/2027、2/13-2/14/2027。需预约：否（零售商/第三方列表，ikonpass.com 目的地页面未能直接读取）",
   "hours": "Killington：平日 9:00-16:00，周末/节假日 8:00-16:00；Pico：平日 9:00-16:00，周末/高峰日 8:30-16:00（2025-26 时刻表）",
   "days_open": "Killington 每天；Pico 非节假日周二、周三关闭",
   "night": {
    "has": false,
    "detail": "无夜场"
   },
   "crowd": {
    "peak": "高 — 美东最大雪场，Boston 约 2.75 小时、NYC 约 4.5 小时，Ikon/Beast 季卡持有者密集，假期周和周六 K-1 Gondola、Superstar 排长队、雪道拥挤",
    "offpeak": "中 — 平日面积大能分流，但 Ikon 用户多，主缆车仍有人；Pico 平日人少",
    "tip": "周六 8 点前到 Skyeship/Ramshead 等次要基地；Ikon Base 用户避开限制日，想清静可去 Pico"
   },
   "size": {
    "vertical_ft": 3050,
    "acres": 1509,
    "trails": 155,
    "lifts": 21,
    "summit_ft": 4241,
    "label": "超大",
    "score": 183.1
   },
   "website": "https://www.killington.com"
  },
  "rank": 1
 },
 {
  "id": "magic|VT",
  "name": "Magic Mountain",
  "state": "VT",
  "lat": 43.2015,
  "lng": -72.7723,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; 需预约",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy（Base / Indy+）：无限制日（Indy 官网 Magic 页面“No限制日Dates”）。需预约：是（必须提前在 Magic 官网预约 Indy 日；未到也算使用一次）",
   "hours": "周四/周五 9:00-16:00；周六/周日 8:30-16:00（官网最新时刻，部分页面称周六延长至 17:00）",
   "days_open": "周四-周日；周一-周三关闭（假期周 12/26-1/1、MLK、Presidents 周开放；6 英寸以上大雪可开“Powder Day”）",
   "night": {
    "has": false,
    "detail": "无夜场（Black Line Tavern 夜间营业但缆车不开）"
   },
   "crowd": {
    "peak": "中 — NYC 约 4 小时、Boston 约 2.5 小时，Indy 用户多，但雪场限量售票，假期周六较忙",
    "offpeak": "低 — 周四/周五人很少",
    "tip": "周四/周五来；周末务必提前在官网预约 Indy 名额"
   },
   "size": {
    "vertical_ft": 1500,
    "acres": 205,
    "trails": 50,
    "lifts": 5,
    "summit_ft": 2850,
    "label": "中",
    "score": 52.4
   },
   "website": "https://www.magicmtn.com"
  },
  "rank": 35
 },
 {
  "id": "middleburysnowbowl|VT",
  "name": "Middlebury Snowbowl",
  "state": "VT",
  "lat": 43.9345,
  "lng": -72.9569,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy（Base / Indy+）：无限制日（Indy 官网“No限制日Dates”）。需预约：否",
   "hours": "周三-周五 9:00-20:45（末班吊椅，含夜场）；周六/周日 9:00-16:00（2025-26 时刻表）",
   "days_open": "周三-周日；非节假日周一、周二关闭",
   "night": {
    "has": true,
    "detail": "周三-周五 16:00-20:45（末班吊椅），魔毯至 20:00"
   },
   "crowd": {
    "peak": "低 — 大学自营小雪场，离 Boston 约 3.5 小时、NYC 5 小时，周末以本地家庭和学生为主",
    "offpeak": "低 — 平日和夜场几乎无排队",
    "tip": "周三-周五夜场是亮点；周一周二别跑空"
   },
   "size": {
    "vertical_ft": 1020,
    "acres": 200,
    "trails": 17,
    "lifts": 4,
    "summit_ft": 2720,
    "label": "小",
    "score": 29.9
   },
   "website": "https://www.middleburysnowbowl.com"
  },
  "rank": 89
 },
 {
  "id": "mountsnow|VT",
  "name": "Mount Snow",
  "state": "VT",
  "lat": 42.9602,
  "lng": -72.9204,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic / Epic Local 无限次无限制日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Epic Pass：无限次，无限制日；Epic Local：无限次，无限制（Mount Snow 不在 Local 受限名单）；Northeast Value 则受 11/27-28、12/26-31、1/16-17、2/13-14 限制。需预约：否",
   "hours": "平日 9:00-16:00；周末/节假日 8:00-16:00（2025-26）",
   "days_open": "每天",
   "night": {
    "has": false,
    "detail": "无夜场"
   },
   "crowd": {
    "peak": "高 — 离 NYC 约 3.5-4 小时、Boston 约 2.5 小时，是纽约人最近的 Vermont 大雪场，Epic 用户密集，周六 Bluebird Express 及基地拥挤",
    "offpeak": "中 — 平日较空，但周五和学校假期仍不少人",
    "tip": "周六 8 点开缆前到，或去 Carinthia/North Face 区；避开 Presidents 周"
   },
   "size": {
    "vertical_ft": 1700,
    "acres": 601,
    "trails": 86,
    "lifts": 19,
    "summit_ft": 3600,
    "label": "大",
    "score": 90.9
   },
   "website": "https://www.mountsnow.com"
  },
  "rank": 6
 },
 {
  "id": "okemo|VT",
  "name": "Okemo",
  "state": "VT",
  "lat": 43.4017,
  "lng": -72.717,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic / Epic Local 无限次无限制日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Epic Pass：无限次，无限制日；Epic Local：无限次，无限制（Okemo 不在 Local 受限名单）；Northeast Value 则受 11/27-28、12/26-31、1/16-17、2/13-14 限制。需预约：否",
   "hours": "平日 9:00-16:00；周末/节假日 8:00-16:00（2025-26 时刻表，节假日含 12/25-1/4、1/19、2/16-20）",
   "days_open": "每天",
   "night": {
    "has": false,
    "detail": "无夜场"
   },
   "crowd": {
    "peak": "高 — Boston 约 2.5 小时、NYC 约 4.5 小时，家庭客和 Epic 用户集中，假期周六主吊椅与 Jackson Gore 停车场爆满",
    "offpeak": "中 — 平日雪道宽、缆车多（含 2 条六人吊椅），基本不排队",
    "tip": "周六从 Jackson Gore 上山并 8 点前到；避开 2 月学校假期周"
   },
   "size": {
    "vertical_ft": 2200,
    "acres": 632,
    "trails": 121,
    "lifts": 20,
    "summit_ft": 3344,
    "label": "大",
    "score": 115.8
   },
   "website": "https://www.okemo.com"
  },
  "rank": 5
 },
 {
  "id": "rikertnordic|VT",
  "name": "Rikert Nordic Center",
  "state": "VT",
  "lat": 43.9549,
  "lng": -72.9913,
  "region": "us-northeast",
  "kind": "xc",
  "passes": [
   {
    "pass": "Indy",
    "access": "bonus",
    "note": "越野滑雪（XC）合作点：Indy XC Pass 可用，Base/Indy+ 含有限 XC 天数",
    "base_excluded": false
   }
  ]
 },
 {
  "id": "saskadenasix|VT",
  "name": "Saskadena Six Ski Area",
  "state": "VT",
  "lat": 43.6627,
  "lng": -72.5474,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy（Base / Indy+）：无限制日（Indy 官网“No限制日Dates”）。需预约：否",
   "hours": "周三-周日 9:00-16:00（2025-26 时刻表）",
   "days_open": "周三-周日；非节假日周一、周二关闭（预计 12 月中旬开季）",
   "night": {
    "has": false,
    "detail": "无夜场"
   },
   "crowd": {
    "peak": "低 — Woodstock 附近的小型老牌雪场，Boston 约 2.5 小时，周末多为本地家庭和比赛队",
    "offpeak": "低 — 平日几乎无人",
    "tip": "适合与 Woodstock 小镇游搭配；只开周三-周日"
   },
   "size": {
    "vertical_ft": 650,
    "acres": 100,
    "trails": 28,
    "lifts": 3,
    "summit_ft": 1200,
    "label": "小",
    "score": 26.4
   },
   "website": "https://www.saskadenasix.com"
  },
  "rank": 116
 },
 {
  "id": "sleepyhollow|VT",
  "name": "Sleepy Hollow",
  "state": "VT",
  "lat": 44.3516,
  "lng": -73.0292,
  "region": "us-northeast",
  "kind": "xc",
  "passes": [
   {
    "pass": "Indy",
    "access": "bonus",
    "note": "越野滑雪（XC）合作点：Indy XC Pass 可用，Base/Indy+ 含有限 XC 天数; 26/27 新增",
    "base_excluded": false
   }
  ]
 },
 {
  "id": "smugglersnotch|VT",
  "name": "Smugglers' Notch Resort",
  "state": "VT",
  "lat": 44.5883,
  "lng": -72.7868,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; 26/27 新增; 需预约，无限制日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy（Base / Indy+）：无限制日（2026-27 新加入 Indy，官方称全季无限制日）。需预约：是（非 Smuggs 季卡持有者须提前预约，预约细节待公布；配合“舒适承载量”限流）",
   "hours": "平日 8:30-16:00；周末 8:00-16:00（2024-25 度假村公告，2025-26 未查到更新）",
   "days_open": "每天",
   "night": {
    "has": false,
    "detail": "无缆车夜场（仅有夜间上坡徒步 uphill）"
   },
   "crowd": {
    "peak": "中 — 家庭度假村，Boston 约 3.5 小时、NYC 6 小时；假期周住宿客多，但实行限流，老式双人吊椅慢会排队",
    "offpeak": "低 — 平日人少，Madonna 有挑战性地形",
    "tip": "避开圣诞周和 2 月学校假期；Indy 用户提前预约"
   },
   "size": {
    "vertical_ft": 2610,
    "acres": 311,
    "trails": 78,
    "lifts": 8,
    "summit_ft": 3640,
    "label": "大",
    "score": 84.5
   },
   "website": "https://www.smuggs.com"
  },
  "rank": 17
 },
 {
  "id": "stowe|VT",
  "name": "Stowe Mountain Resort",
  "state": "VT",
  "lat": 44.5303,
  "lng": -72.7814,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic Local 高峰日不可用（11/27-28、12/26-31、1/16、2/13-14），当天半价票",
    "base_excluded": true
   }
  ],
  "info": {
   "blackout": "Epic Pass：无限次，无限制日；Epic Local：受限 11/27-11/28/2026、12/26-12/31/2026、1/16/2027、2/13-2/14/2027（可买半价持卡人票）；Northeast Value 另受 1/17 等限制。需预约：否",
   "hours": "每天约 8:00-16:00（FourRunner Quad；Mansfield Gondola 约 8:00/9:00-16:00；2024-25 官网时刻，2025-26 未单独公布）",
   "days_open": "每天",
   "night": {
    "has": false,
    "detail": "无夜场"
   },
   "crowd": {
    "peak": "高 — 美东名气最大的度假雪场之一，Boston 约 3.5 小时、NYC 约 6 小时，Epic 用户和度假客集中，假期周和周六 Gondola/FourRunner 排队长、停车场早满",
    "offpeak": "中 — 平日较好，但 Gondola 仍可能排队",
    "tip": "周六 8 点前到；Epic Local 用户注意受限日期；可从 Spruce Peak 一侧上山分流"
   },
   "size": {
    "vertical_ft": 2360,
    "acres": 485,
    "trails": 116,
    "lifts": 12,
    "summit_ft": 3625,
    "label": "大",
    "score": 108.5
   },
   "website": "https://www.stowe.com"
  },
  "rank": 2
 },
 {
  "id": "stratton|VT",
  "name": "Stratton",
  "state": "VT",
  "lat": 43.1134,
  "lng": -72.9081,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "unlimited",
    "note": "Ikon 无限次；Base 无限次但有限制日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon：无（不限次）；Ikon Base：不限次但禁用 12/26/2026-12/30/2026、1/16-17/2027、2/13-14/2027。需预约：否",
   "hours": "周一至周五 9:00-16:00；周末/节假日 8:30-16:00；1/16 前山顶缆车（Gondola、Ursa、Shooting Star、Snow Bowl）15:30 关闭（2025-26 时刻表）",
   "days_open": "每天",
   "night": {
    "has": false,
    "detail": "无夜滑"
   },
   "crowd": {
    "peak": "高 — 距纽约约 4 小时、波士顿约 2.5 小时，南 VT 的 Ikon 主力雪场，周六与节假日缆车排队明显",
    "offpeak": "低 — 平日人少，高速六人椅运力大，基本无需排队",
    "tip": "周六 8:30 开缆前到；避开圣诞周、MLK 与 2 月 Presidents 周；平日最佳"
   },
   "size": {
    "vertical_ft": 2003,
    "acres": 670,
    "trails": 99,
    "lifts": 11,
    "summit_ft": 3875,
    "label": "大",
    "score": 104.2
   },
   "website": "https://www.stratton.com"
  },
  "rank": 7
 },
 {
  "id": "sugarbush|VT",
  "name": "Sugarbush Resort",
  "state": "VT",
  "lat": 44.1357,
  "lng": -72.9045,
  "region": "us-northeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "unlimited",
    "note": "Ikon 无限次；Base 无限次但有限制日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon：无（不限次）；Ikon Base：不限次但禁用 12/26/2026-12/30/2026、1/16-17/2027、2/13-14/2027。需预约：否",
   "hours": "Lincoln Peak：周一至周五 9:00-16:00，周末/节假日 8:00-16:00；Mt. Ellen 的 Green Mountain Express 每日 8:00 开；连接两山的 Slide Brook Express 仅部分日子 10:00-15:00（最近公布时刻，约 2025-26）",
   "days_open": "每天（Mt. Ellen 早季/晚季可能仅周末开放）",
   "night": {
    "has": false,
    "detail": "无夜滑"
   },
   "crowd": {
    "peak": "中 — 位于 VT 中部 Mad River Valley，距波士顿约 3 小时、纽约约 5 小时，周末与假期 Lincoln Peak 主缆车较挤，Mt. Ellen 相对空",
    "offpeak": "低 — 平日人很少，尤其 Mt. Ellen",
    "tip": "周末优先去 Mt. Ellen，或 8 点开缆前到 Lincoln Peak；避开 2 月学校假期"
   },
   "size": {
    "vertical_ft": 2600,
    "acres": 484,
    "trails": 111,
    "lifts": 16,
    "summit_ft": 4083,
    "label": "大",
    "score": 108.8
   },
   "website": "https://www.sugarbush.com"
  },
  "rank": 8
 },
 {
  "id": "trappfamilylodge|VT",
  "name": "Trapp Family Lodge",
  "state": "VT",
  "lat": 44.4654,
  "lng": -72.7451,
  "region": "us-northeast",
  "kind": "xc",
  "passes": [
   {
    "pass": "Indy",
    "access": "bonus",
    "note": "越野滑雪（XC）合作点：Indy XC Pass 可用，Base/Indy+ 含有限 XC 天数",
    "base_excluded": false
   }
  ]
 },
 {
  "id": "woodstocknordic|VT",
  "name": "Woodstock Nordic Center",
  "state": "VT",
  "lat": 43.633,
  "lng": -72.5333,
  "region": "us-northeast",
  "kind": "xc",
  "passes": [
   {
    "pass": "Indy",
    "access": "bonus",
    "note": "越野滑雪（XC）合作点：Indy XC Pass 可用，Base/Indy+ 含有限 XC 天数",
    "base_excluded": false
   }
  ]
 },
 {
  "id": "wisp|MD",
  "name": "Wisp",
  "state": "MD",
  "lat": 39.5505,
  "lng": -79.3669,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+（全价）：无；Indy Base：无（2026-27 官方限制日表未列该雪场）。需预约：否（但须提前在线购买缆车票）",
   "hours": "每天约 9:00-16:00（2025-26 开季公布时间，官网称随天气与时段调整）；2026-27 节假日：12/26-1/3、1/15-18、2/12-15",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "2026-27 预计 2027 年 1 月起：周三、周四 16:30-20:30；周五、周六 17:00-21:00"
   },
   "crowd": {
    "peak": "中 — 距 DC/Baltimore/Pittsburgh 约 3 小时，周末和节假日有度假客但分散在 30+ 条雪道",
    "offpeak": "低 — 平日白天很空",
    "tip": "住 Deep Creek Lake 选平日滑；周末夜场人更少"
   },
   "size": {
    "vertical_ft": 700,
    "acres": 172,
    "trails": 33,
    "lifts": 13,
    "summit_ft": 3115,
    "label": "小",
    "score": 32.8
   },
   "website": "https://www.wispresort.com"
  },
  "rank": 36
 },
 {
  "id": "bigsnowamericandream|NJ",
  "name": "Big SNOW American Dream",
  "state": "NJ",
  "lat": 40.8094,
  "lng": -74.0695,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Snow",
    "access": "limited",
    "note": "Snow Pass 2 天 + Triple Play；室内雪场，Snow Partners 自家",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Snow Pass/Snow Triple Play：12/25/2026-1/1/2027 不可用；可用期 11/1/2026-4/30/2027；每次兑换为一张 2 小时 Slope Access 票。需预约：未明确（室内按时段售票，建议提前在线订时段）",
   "hours": "周一至周四 13:00-20:00；周五 13:00-21:00；周六 10:00-21:00；周日 10:00-20:00（官网当前公布时刻）",
   "days_open": "每天（室内全年运营）",
   "night": {
    "has": true,
    "detail": "室内雪场，每天营业至 20:00-21:00（周五、周六至 21:00）"
   },
   "crowd": {
    "peak": "高 — 室内场距曼哈顿约 10 英里，周末/假日家庭和初学者多，限流约 500 人",
    "offpeak": "低 — 周中下午时段人少",
    "tip": "选周中下午时段；2 小时票按时段计时，提前到场换装"
   },
   "size": {
    "vertical_ft": 160,
    "acres": 4,
    "trails": 4,
    "lifts": 4,
    "summit_ft": null,
    "label": "迷你",
    "score": 4.1
   },
   "website": "https://www.bigsnowamericandream.com"
  },
  "rank": 161
 },
 {
  "id": "highpointxc|NJ",
  "name": "High Point XC Ski Center",
  "state": "NJ",
  "lat": 41.3201,
  "lng": -74.6678,
  "region": "us-midatlantic",
  "kind": "xc",
  "passes": [
   {
    "pass": "Indy",
    "access": "bonus",
    "note": "越野滑雪（XC）合作点：Indy XC Pass 可用，Base/Indy+ 含有限 XC 天数",
    "base_excluded": false
   }
  ]
 },
 {
  "id": "creek|NJ",
  "name": "Mountain Creek",
  "state": "NJ",
  "lat": 41.1906,
  "lng": -74.5048,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Snow",
    "access": "limited",
    "note": "Snow Pass 2 天 + Triple Play；Snow Partners 自家雪场",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Snow Pass（限 2 天）：无停用日（Valid anytime）；Snow Pass 持有者周末可 8:00 提前乘 Cabriolet 和 South Peak Express。需预约：Snow Pass 未要求（2025-26 开季初期一般门票曾要求网上预约）",
   "hours": "每天 9:00-21:00（2025-26 开季公布；具体日程以官网 Mountain Report 为准）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "46 条雪道中 45 条有灯光，通常开放至 21:00（夜场具体日期以官网为准）"
   },
   "crowd": {
    "peak": "高 — 距 NYC 仅 47 英里，周六/假日缆车和停车场都很挤",
    "offpeak": "中 — 周中白天较空，但下班后夜场有本地客和学生",
    "tip": "周六 9 点前到或改周中白天；Snow Pass 周末用 8:00 早缆优势"
   },
   "size": {
    "vertical_ft": 1040,
    "acres": 167,
    "trails": 46,
    "lifts": 9,
    "summit_ft": 1480,
    "label": "中",
    "score": 43.1
   },
   "website": "https://www.mountaincreek.com"
  },
  "rank": 19
 },
 {
  "id": "winter4kids|NJ",
  "name": "Winter4Kids",
  "state": "NJ",
  "lat": 41.1842,
  "lng": -74.4803,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天; 仅限青少年的雪场（原 Hidden Valley NJ）; Indy 仅开放 12/20/26 & 3/7/27; 需预约; 26/27 新增",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+ 与 Indy Base：本季仅 12/20/2026 与 3/7/2027 两天对 Indy 持卡者开放（其余日期全部停用）。需预约：是（按 Indy 页面邮件预约，主题写 \"Indy Pass Day\"）",
   "hours": "未公布具体缆车时刻；以周末运营为主（2026-27）",
   "days_open": "主要周末",
   "night": {
    "has": true,
    "detail": "Indy 页面标注有夜场，具体时间未公布"
   },
   "crowd": {
    "peak": "低 — 仅限青少年的非营利雪场，Indy 仅 2 个预约日且名额有限",
    "offpeak": "低 — 规模小、对外开放极少",
    "tip": "注意：仅限青少年（youth-only）；须提前邮件预约那两天"
   },
   "size": {
    "vertical_ft": 620,
    "acres": 36,
    "trails": 7,
    "lifts": 4,
    "summit_ft": 1434,
    "label": "迷你",
    "score": 12.6
   },
   "website": "https://www.winter4kids.org"
  },
  "rank": 154
 },
 {
  "id": "bearcreek|PA",
  "name": "Bear Creek",
  "state": "PA",
  "lat": 40.4811,
  "lng": -75.6281,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+：无；Indy Base：无（Indy 页面注明 No限制日Dates，2026-27 停用表未列）。Indy 每季限 2 天。需预约：否",
   "hours": "每天 9:00-21:00（2025-26 官网 Open Daily 9AM-9PM）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "全山灯光，每天至 21:00"
   },
   "crowd": {
    "peak": "高 — Lehigh Valley，距 NYC/Philly 约 1.5 小时，雪道少，周末和假日很挤",
    "offpeak": "中 — 周中白天较空，晚上有本地联赛/学生",
    "tip": "周六 10 点前到，或周中白天去；避开假日周"
   },
   "size": {
    "vertical_ft": 510,
    "acres": 86,
    "trails": 23,
    "lifts": 6,
    "summit_ft": 1100,
    "label": "小",
    "score": 21.6
   },
   "website": "https://www.bcmountainresort.com"
  },
  "rank": 127
 },
 {
  "id": "bigboulder|PA",
  "name": "Big Boulder",
  "state": "PA",
  "lat": 41.0441,
  "lng": -75.6064,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Epic Pass：无；Epic Local：无（不限次、无假日限制）。（限制型 Epic Day Pass 在 11/27-28/2026、12/26-31/2026、1/16/2027、2/13-14/2027 不可用）需预约：否",
   "hours": "未查到 Big Boulder 单独时刻表；近年以夜场/周末为主，2025-26 官网仅称\"skiing and riding under the lights\"（姊妹场 Jack Frost：周一至周五 9:00-16:00，周末 8:30-16:00）",
   "days_open": "未明确（近年非每天开放，出发前查 jfbb.com）",
   "night": {
    "has": true,
    "detail": "有夜场（2025-26 有灯光夜滑），具体日期和时段未查到"
   },
   "crowd": {
    "peak": "高 — Poconos，距 NYC/Philly 约 2 小时，Epic 持卡者密集，雪道少",
    "offpeak": "低 — 周中人少（但可能不开放）",
    "tip": "以公园地形为主；周末去前确认是否开放，可与 Jack Frost 搭配"
   },
   "size": {
    "vertical_ft": 475,
    "acres": 55,
    "trails": 15,
    "lifts": 8,
    "summit_ft": 2175,
    "label": "小",
    "score": 15.7
   },
   "website": "https://www.jfbb.com"
  },
  "rank": 138
 },
 {
  "id": "blueknoballseason|PA",
  "name": "Blue Knob All Season Resort",
  "state": "PA",
  "lat": 40.2888,
  "lng": -78.5629,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+：无；Indy Base：无（Indy 页面注明 No限制日Dates，2026-27 停用表未列）。Indy 每季限 2 天。需预约：否",
   "hours": "周一至周三 10:00-20:00；周四 10:00-21:00；周五 10:00-21:30；周六 9:00-21:30；周日 9:00-20:00；假日 9:00-21:30（官网 2025-26 时刻）",
   "days_open": "每天（视天气，官网称 open most days）",
   "night": {
    "has": true,
    "detail": "每晚开放至 20:00-21:30（周五、周六至 21:30），约 40% 雪道有灯光"
   },
   "crowd": {
    "peak": "中 — 宾州中部偏远，距 DC 约 3.5 小时、Pittsburgh 约 2 小时，假日周六较忙",
    "offpeak": "低 — 周中几乎无人",
    "tip": "宾州最高海拔、雪况较好时去；夜间易结冰，白天滑更好"
   },
   "size": {
    "vertical_ft": 1072,
    "acres": 100,
    "trails": 34,
    "lifts": 6,
    "summit_ft": 3172,
    "label": "小",
    "score": 34.4
   },
   "website": "https://www.blueknob.com"
  },
  "rank": 117
 },
 {
  "id": "blue|PA",
  "name": "Blue Mountain Resort",
  "state": "PA",
  "lat": 40.8217,
  "lng": -75.5136,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天 / Base 5 天",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon：每季最多 7 天，无限制日；Ikon Base：每季最多 5 天，限制日12/26-12/30/2026、1/16-17/2027、2/13-14/2027（据 2026-27 Ikon 目的地分组列表，建议以 ikonpass.com 为准）。需预约：否",
   "hours": "周一至周五 9:00-21:00；周六日/节假日 8:00-21:00（2025-26 时刻表，2026-27 未公布）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "每晚开放至 21:00，全山 100% 照明（2025-26 已升级 LED 灯）"
   },
   "crowd": {
    "peak": "高 — 宾州落差最大的雪场，距费城约 1.5 小时、纽约约 2 小时，Ikon 持卡人与 Lehigh Valley 客流集中，周六和假期缆车排队明显",
    "offpeak": "低 — 平日非假期人少，两条高速六人椅运力充足",
    "tip": "周六 8 点开门即到或改滑夜场；避开圣诞周、MLK 和 Presidents 周末"
   },
   "size": {
    "vertical_ft": 1082,
    "acres": 164,
    "trails": 40,
    "lifts": 12,
    "summit_ft": 1540,
    "label": "中",
    "score": 40.5
   },
   "website": "https://www.skibluemt.com"
  },
  "rank": 16
 },
 {
  "id": "camelback|PA",
  "name": "Camelback Resort",
  "state": "PA",
  "lat": 41.0507,
  "lng": -75.3557,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天 / Base 5 天",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon：每季最多 7 天，无限制日；Ikon Base：每季最多 5 天，限制日12/26-12/30/2026、1/16-17/2027、2/13-14/2027（据 2026-27 Ikon 目的地分组列表）。需预约：否",
   "hours": "周一至周五 9:00-21:00；周六日 8:30-21:00，季卡持有者 7:30 First Tracks（官网 2025-26 时刻表；开季初期为 9:00-17:00）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "每晚开放至 21:00，100% 照明；15:00 起可购 Twilight 票"
   },
   "crowd": {
    "peak": "高 — 距纽约约 1.5 小时、费城约 1.5 小时，Poconos 最热门雪场之一，带水上乐园度假村，周末和假期人满为患",
    "offpeak": "中 — 平日有学校团和夜场客，但总体可接受",
    "tip": "周末尽量开门即到或滑平日夜场；避开 2 月学校假期和 Presidents 周"
   },
   "size": {
    "vertical_ft": 800,
    "acres": 166,
    "trails": 39,
    "lifts": 14,
    "summit_ft": 2133,
    "label": "小",
    "score": 36.7
   },
   "website": "https://www.camelbackresort.com"
  },
  "rank": 13
 },
 {
  "id": "hiddenvalley|PA",
  "name": "Hidden Valley",
  "state": "PA",
  "lat": 40.0517,
  "lng": -79.2591,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Epic：无限次，无限制日；Epic Local：无限次，无限制日（Epic Local 2026-27 假日限制日 11/27-28、12/26-31、1/16、2/13-14 仅适用于 Vail、Park City、Stowe 等指定雪场，不含宾州雪场）。需预约：否",
   "hours": "周日 9:00-19:00；周一 10:00-19:00（部分周一 10:00-16:00）；周二、周三 10:00-16:00；周四、周五 10:00-21:00；周六 9:00-21:00；假期多为 9:00/10:00-21:00（2025-26 时刻表）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "周四至周六 至 21:00，周日/周一 至 19:00；约 80% 地形有照明；2025-26 周四有 $39 夜场促销"
   },
   "crowd": {
    "peak": "中 — 距匹兹堡约 1.2 小时，规模小且以家庭和初学者为主，周六假期会排队但不及 Seven Springs",
    "offpeak": "低 — 平日（尤其周二、三白天）非常清静",
    "tip": "周六上午 10 点前到；想要人少选周二、三白天"
   },
   "size": {
    "vertical_ft": 470,
    "acres": 110,
    "trails": 26,
    "lifts": 8,
    "summit_ft": 2875,
    "label": "小",
    "score": 23.7
   },
   "website": "https://www.hiddenvalleyresort.com"
  },
  "rank": 107
 },
 {
  "id": "jackfrost|PA",
  "name": "Jack Frost",
  "state": "PA",
  "lat": 41.1083,
  "lng": -75.6553,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Epic：无限次，无限制日；Epic Local：无限次，无限制日（Epic Local 假日限制日仅适用于 Vail、Park City、Stowe 等指定雪场）。需预约：否",
   "hours": "周一至周五 9:00-16:00；周六日 8:30-16:00（2025-26 时刻表）",
   "days_open": "每天",
   "night": {
    "has": false,
    "detail": "Jack Frost 无夜滑；姐妹雪场 Big Boulder（同一张票/卡）提供夜滑，2024-25 约 15:00 至 20:00-22:00"
   },
   "crowd": {
    "peak": "高 — 距费城约 1.75 小时、纽约约 2 小时，是离两地最近的 Epic 雪场之一，周六假期 Epic 持卡人集中",
    "offpeak": "低 — 平日非假期人少",
    "tip": "周六上午 9 点前到；想夜滑去 Big Boulder；避开 MLK 和 Presidents 周末"
   },
   "size": {
    "vertical_ft": 600,
    "acres": 100,
    "trails": 20,
    "lifts": 9,
    "summit_ft": 2000,
    "label": "小",
    "score": 21.8
   },
   "website": "https://www.jfbb.com"
  },
  "rank": 118
 },
 {
  "id": "laurel|PA",
  "name": "Laurel Mountain",
  "state": "PA",
  "lat": 40.158,
  "lng": -79.1643,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；规模小、开放有限",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Epic：无限次，无限制日；Epic Local：无限次，无限制日（Epic Local 假日限制日仅适用于 Vail、Park City、Stowe 等指定雪场）。需预约：否",
   "hours": "周日 9:00-19:00；周一 10:00-19:00（部分周一关闭）；周二至周四 12:00-20:00；周五 10:00-21:00；周六 9:00-21:00（2025-26 时刻表，12/19 起）",
   "days_open": "每天（部分周一关闭）",
   "night": {
    "has": true,
    "detail": "周二至周四 至 20:00，周五、周六 至 21:00，周日 至 19:00；部分雪道有照明"
   },
   "crowd": {
    "peak": "中 — 距匹兹堡约 1 小时，仅一条四人椅，周六假期排队会变长，但雪场偏陡、客群较少",
    "offpeak": "低 — 平日下午才开，人很少",
    "tip": "周六尽早到；平日注意中午 12 点才开"
   },
   "size": {
    "vertical_ft": 761,
    "acres": 70,
    "trails": 20,
    "lifts": 2,
    "summit_ft": 2766,
    "label": "小",
    "score": 22.3
   },
   "website": "https://www.laurelmountainski.com"
  },
  "rank": 131
 },
 {
  "id": "liberty|PA",
  "name": "Liberty Mountain",
  "state": "PA",
  "lat": 39.7637,
  "lng": -77.3753,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Epic：无限次，无限制日；Epic Local：无限次，无限制日（Epic Local 假日限制日仅适用于 Vail、Park City、Stowe 等指定雪场）。需预约：否",
   "hours": "周一至周三 9:00-20:00；周四 9:00-21:00；周五 9:00-22:00；周六 8:00-22:00；周日 8:00-20:00；圣诞周与 MLK/Presidents 假期 8:00-22:00（2025-26 时刻表）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "每晚：周一至周三、周日至 20:00，周四至 21:00，周五、周六至 22:00；全山照明"
   },
   "crowd": {
    "peak": "高 — 距华盛顿/巴尔的摩约 1.5 小时，DC 地区最近的大雪场之一，周六和假期人多",
    "offpeak": "低 — 平日白天清静，傍晚有学生团和下班客",
    "tip": "周六 8 点开门即到；平日白天最空"
   },
   "size": {
    "vertical_ft": 620,
    "acres": 100,
    "trails": 22,
    "lifts": 8,
    "summit_ft": 1190,
    "label": "小",
    "score": 23.0
   },
   "website": "https://www.libertymountainresort.com"
  },
  "rank": 30
 },
 {
  "id": "montage|PA",
  "name": "Montage Mountain",
  "state": "PA",
  "lat": 41.3563,
  "lng": -75.6631,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; Base限制日：圣诞/新年, MLK, 总统日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+：每季 2 天，无限制日；Indy Base：每季 2 天，限制日12/19/2026-1/3/2027、1/16-18/2027、2/13-15/2027。需预约：否",
   "hours": "每天 9:00-21:00；季卡周末/节假日 8:00 First Tracks（官网时刻表，适用 2024-25/2025-26；开季初和季末可能缩短，部分版本平日为 11:00-19:00）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "每晚开放至 21:00，100% 照明"
   },
   "crowd": {
    "peak": "中 — 位于 Scranton、I-81 旁，距纽约/费城约 2 小时，宾州东北落差最大之一，周末本地客多但运力尚可",
    "offpeak": "低 — 平日人少",
    "tip": "周末上午早到或滑夜场；避开 Indy Base限制日日"
   },
   "size": {
    "vertical_ft": 1000,
    "acres": 140,
    "trails": 27,
    "lifts": 7,
    "summit_ft": 1960,
    "label": "小",
    "score": 31.9
   },
   "website": "https://www.montagemountainresorts.com"
  },
  "rank": 97
 },
 {
  "id": "roundtop|PA",
  "name": "Roundtop Mountain Resort",
  "state": "PA",
  "lat": 40.1104,
  "lng": -76.9277,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Epic：无限次，无限制日；Epic Local：无限次，无限制日（Epic Local 假日限制日仅适用于 Vail、Park City、Stowe 等指定雪场）。需预约：否",
   "hours": "周一、周二 9:00-18:00；周三至周五 9:00-21:00；周六日 8:00-21:00（2025-26 时刻表）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "周三至周日 至 21:00（周一、周二 18:00 关）；约 95% 地形照明"
   },
   "crowd": {
    "peak": "高 — 距哈里斯堡/约克 30 分钟、巴尔的摩约 1 小时，雪场小，周六和假期排队明显",
    "offpeak": "低 — 平日白天人少",
    "tip": "周六 8 点开门即到；平日白天最空"
   },
   "size": {
    "vertical_ft": 600,
    "acres": 103,
    "trails": 22,
    "lifts": 9,
    "summit_ft": 1340,
    "label": "小",
    "score": 22.9
   },
   "website": "https://www.skiroundtop.com"
  },
  "rank": 110
 },
 {
  "id": "sevensprings|PA",
  "name": "Seven Springs",
  "state": "PA",
  "lat": 40.0228,
  "lng": -79.2973,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Epic：无限次，无限制日；Epic Local：无限次，无限制日（Epic Local 假日限制日仅适用于 Vail、Park City、Stowe 等指定雪场）。需预约：否",
   "hours": "周一至周五 9:00-21:00；周六日 8:00-21:00（2025-26 时刻表）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "每晚开放至 21:00，约 75% 地形照明"
   },
   "crowd": {
    "peak": "高 — 宾州西部最大度假村，距匹兹堡约 1 小时，周六和假期人非常多",
    "offpeak": "低 — 平日运力充足，人少",
    "tip": "周六上午 9 点前到；避开圣诞周与 Presidents 周"
   },
   "size": {
    "vertical_ft": 750,
    "acres": 285,
    "trails": 40,
    "lifts": 14,
    "summit_ft": 2994,
    "label": "中",
    "score": 42.0
   },
   "website": "https://www.7springs.com"
  },
  "rank": 15
 },
 {
  "id": "shawnee|PA",
  "name": "Shawnee Mountain Ski Area",
  "state": "PA",
  "lat": 41.0381,
  "lng": -75.0795,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; Base限制日：节假日 + 旺季周六（至 3/1/27）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+：每季 2 天，无限制日；Indy Base：每季 2 天，限制日12/19/2026-1/3/2027、1/16-18/2027、2/13-15/2027，以及 1/9-3/6 期间的周六（所有限制日于 3/1/2027 后结束）。需预约：否",
   "hours": "周一、周二 9:00-16:00；周三至周日 9:00-21:00（无夜滑时 16:00 关）；圣诞周、MLK、Presidents 周 9:00-21:00（官网 2026-27 时刻表）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "周三至周日 至 21:00；夜滑暂定 12/18/2026 开始"
   },
   "crowd": {
    "peak": "高 — 紧邻 I-80，距纽约约 1.5 小时，以家庭和教学为主，周六假期很拥挤",
    "offpeak": "低 — 平日白天人少",
    "tip": "周六尽早到或改周日夜场；Indy Base 周六基本不可用"
   },
   "size": {
    "vertical_ft": 700,
    "acres": null,
    "trails": 23,
    "lifts": 10,
    "summit_ft": 1350,
    "label": "小",
    "score": 24.9
   },
   "website": "https://www.shawneemt.com"
  },
  "rank": 164
 },
 {
  "id": "bigbear|PA",
  "name": "Ski Big Bear (Masthope)",
  "state": "PA",
  "lat": 41.5275,
  "lng": -75.0368,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; Base限制日：12/26-1/2, MLK, 总统日, 2/16-2/20/27",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+：每季 2 天，无限制日；Indy Base：每季 2 天，限制日12/26/2026-1/2/2027、1/16-18/2027、2/13-15/2027、2/16-20/2027。需预约：否（2026-27 Indy 已售罄，候补制）",
   "hours": "未公布具体时段：12 月中旬开季仅周末营业，圣诞-新年假期每天开放，1 月初至 3 月第一周为常规时刻表，之后恢复仅周末（官网 2026-27 说明；第三方显示约 9:00-16:30）",
   "days_open": "12 月中旬与 3 月仅周末；假期与 1 月-3 月初按常规时刻表（部分平日可能不开）",
   "night": {
    "has": true,
    "detail": "每周部分日子有夜滑，具体日期与时间未公布"
   },
   "crowd": {
    "peak": "中 — 位置偏僻（Lackawaxen），雪场小，以 Masthope 社区居民为主，假期周末会有排队",
    "offpeak": "低 — 平日极少人",
    "tip": "假期周末早到；出发前确认当天是否营业"
   },
   "size": {
    "vertical_ft": 650,
    "acres": 26,
    "trails": 18,
    "lifts": 7,
    "summit_ft": 1250,
    "label": "小",
    "score": 18.0
   },
   "website": "https://www.ski-bigbear.com"
  },
  "rank": 158
 },
 {
  "id": "sawmill|PA",
  "name": "Ski Sawmill",
  "state": "PA",
  "lat": 41.5233,
  "lng": -77.2906,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+（全价）：无；Indy Base：无（2026-27 官方限制日表未列该雪场）。需预约：否（不在 Indy 预约名单内，雪场容量政策仍适用）",
   "hours": "周二、周四、周五 13:00-21:00；周六 9:00-21:00；周日 9:00-17:00；周一、周三不开（2024-25 时刻表，2026-27 待开业前公布；淡日可能仅开 T-Bar）",
   "days_open": "周二、周四至周日（周一、周三关闭，节假日周一除外）",
   "night": {
    "has": true,
    "detail": "周二、周四、周五、周六至 21:00（2024-25 时刻表）"
   },
   "crowd": {
    "peak": "低 — 位于宾州北部偏远山区（Wellsboro 附近），距纽约/费城均约 4 小时，客源以本地家庭为主",
    "offpeak": "低 — 平日几乎无人，但部分缆车可能不开",
    "tip": "出发前打电话确认当天营业及开放缆车；适合顺路过夜的小型家庭滑雪"
   },
   "size": {
    "vertical_ft": 515,
    "acres": 40,
    "trails": 13,
    "lifts": 3,
    "summit_ft": 2215,
    "label": "迷你",
    "score": 14.5
   },
   "website": "https://www.skisawmill.com"
  },
  "rank": 151
 },
 {
  "id": "springadventures|PA",
  "name": "Spring Mountain Adventures",
  "state": "PA",
  "lat": 40.2658,
  "lng": -75.4567,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; 26/27 新增",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+（全价）：无；Indy Base：无（2026-27 官方限制日表未列该雪场）。需预约：否（不在 Indy 预约名单内，雪场容量政策仍适用）",
   "hours": "周一、周四、周五 10:00-21:00；周二、周三 16:00-21:00；周六及节假日 9:00-21:00；周日 9:00-20:00（2025-26 时刻表）",
   "days_open": "每天（周二、周三仅夜场）",
   "night": {
    "has": true,
    "detail": "每晚开放，周一至周六至 21:00，周日至 20:00"
   },
   "crowd": {
    "peak": "高 — 距费城仅约 1 小时，雪道少、面积小，周末和节假日学生团/教学课程密集",
    "offpeak": "中 — 平日白天较空，但傍晚常有学校俱乐部和课程",
    "tip": "周末选上午 9 点开门即到，或平日白天去；避开圣诞-元旦假期"
   },
   "size": {
    "vertical_ft": 450,
    "acres": 45,
    "trails": 9,
    "lifts": 6,
    "summit_ft": 528,
    "label": "迷你",
    "score": 12.0
   },
   "website": "https://www.springmountainadventures.com"
  },
  "rank": 149
 },
 {
  "id": "tussey|PA",
  "name": "Tussey Mountain",
  "state": "PA",
  "lat": 40.7685,
  "lng": -77.7506,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; Base限制日：MLK 周末",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+（全价）：无；Indy Base：1/16-1/18/2027（MLK 周末）。需预约：否",
   "hours": "周一至周五 12:00-21:00；周六、周日 9:00-17:00（官网 Mountain Info 常规季时刻，年份未注明；第三方另列周一至周三 12:00-17:00、周四周五 12:00-20:00）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "工作日夜场至约 20:00-21:00（周末一般不开夜场），约 30 英亩照明"
   },
   "crowd": {
    "peak": "中 — 紧邻 State College，Penn State 学生和本地家庭为主；雪场很小，周末排队明显",
    "offpeak": "低 — 平日下午至夜场人少",
    "tip": "选平日夜场；Penn State 寒假（12 月中-1 月中）学生较少"
   },
   "size": {
    "vertical_ft": 500,
    "acres": 50,
    "trails": 16,
    "lifts": 3,
    "summit_ft": 1819,
    "label": "小",
    "score": 16.3
   },
   "website": "https://www.tusseymountain.com"
  },
  "rank": 142
 },
 {
  "id": "whitetail|PA",
  "name": "Whitetail",
  "state": "PA",
  "lat": 39.7414,
  "lng": -77.9332,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Epic：无；Epic Local：无（Whitetail 不在 2026-27 Epic Local 限制雪场名单内，限制日 11/27-28、12/26-31、1/16、2/13-14 仅适用于 Vail/Stowe 等）。需预约：否",
   "hours": "周一至周三 9:00-17:00；周四至周日 9:00-21:00；节假日 9:00-21:00（2024-25 官方时刻表；2025-26 雪具租赁时间与之一致，2026-27 未公布）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "周四至周日及节假日至 21:00，100% 雪道有照明"
   },
   "crowd": {
    "peak": "高 — 距 DC/Baltimore 约 1.5 小时，是离华府最近的 Epic 雪场，周六和节假日停车、缆车排队严重",
    "offpeak": "低 — 平日（尤其周一至周三）人少，高速四人缆车运力充足",
    "tip": "周六上午 9 点前到或选周日下午/夜场；避开 MLK 和 Presidents 周末"
   },
   "size": {
    "vertical_ft": 935,
    "acres": 120,
    "trails": 23,
    "lifts": 9,
    "summit_ft": 1800,
    "label": "小",
    "score": 28.2
   },
   "website": "https://www.skiwhitetail.com"
  },
  "rank": 31
 },
 {
  "id": "bryce|VA",
  "name": "Bryce Resort",
  "state": "VA",
  "lat": 38.8137,
  "lng": -78.7662,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+（全价）：无；Indy Base：无（2026-27 官方限制日表未列该雪场）。需预约：否（不在 Indy 预约名单内，雪场容量政策仍适用）",
   "hours": "周日至周四 9:00-16:30；周五、周六 9:00-20:30；节假日：12/25 11:00-19:00，12/26-30、1/1、1/17、2/14 至 20:30（2026-27 时刻表，开季日期未定）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "周五、周六及部分节假日至 20:30"
   },
   "crowd": {
    "peak": "中 — 距 DC 约 2 小时，规模很小（8 条雪道），周六和节假日缆车排队明显",
    "offpeak": "低 — 平日非常安静",
    "tip": "周六上午 9 点开门即到或选周五夜场；避开 MLK 和 Presidents 周末"
   },
   "size": {
    "vertical_ft": 500,
    "acres": 32,
    "trails": 8,
    "lifts": 4,
    "summit_ft": 1750,
    "label": "迷你",
    "score": 11.5
   },
   "website": "https://www.bryceresort.com"
  },
  "rank": 156
 },
 {
  "id": "massanutten|VA",
  "name": "Massanutten Resort",
  "state": "VA",
  "lat": 38.3988,
  "lng": -78.7597,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; Base限制日：MLK, 总统日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+（全价）：无；Indy Base：1/16-1/18/2027（MLK 周末）、2/13-2/15/2027（Presidents 周末）。需预约：否（但周末/节假日线上容量可能售罄，窗口现场票有限）",
   "hours": "周二至周四 9:00-17:00；周一、周五、周六、周日 9:00-21:00；节假日延长（2024-25 官方时刻表，2025-26/2026-27 未单独公布）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "周五至周一 16:00-21:00（周二至周四无夜场，3/8 后停）"
   },
   "crowd": {
    "peak": "高 — 距 DC 约 2-2.5 小时，分时度假村住客多，周末与节假日常售罄",
    "offpeak": "低 — 周二至周四白天人少",
    "tip": "选周二至周四；周末提前在线购票并早到"
   },
   "size": {
    "vertical_ft": 1110,
    "acres": 83,
    "trails": 23,
    "lifts": 7,
    "summit_ft": 2880,
    "label": "小",
    "score": 28.6
   },
   "website": "https://www.massresort.com"
  },
  "rank": 29
 },
 {
  "id": "wintergreen|VA",
  "name": "Wintergreen",
  "state": "VA",
  "lat": 37.9176,
  "lng": -78.9395,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+（全价）：无；Indy Base：无（2026-27 官方限制日表未列该雪场）。需预约：否（不在 Indy 预约名单内，雪场容量政策仍适用）",
   "hours": "周日至周三 9:00-17:00；周四至周六 9:00-21:00；节假日（12/26-1/2、1/15-17、2/12-14）9:00-21:00（2026-27 时刻表）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "周四至周六及节假日 16:00-21:00"
   },
   "crowd": {
    "peak": "高 — 距 DC 约 3 小时、Richmond/Charlottesville 1-1.5 小时，节假日和周六度假客集中",
    "offpeak": "低 — 平日人少，两条高速六人缆车运力足",
    "tip": "周六上午 9 点前到；Highlands 区高级道人更少"
   },
   "size": {
    "vertical_ft": 1003,
    "acres": 129,
    "trails": 27,
    "lifts": 5,
    "summit_ft": 3515,
    "label": "小",
    "score": 31.4
   },
   "website": "https://www.wintergreenresort.com"
  },
  "rank": 28
 },
 {
  "id": "canaanvalley|WV",
  "name": "Canaan Valley",
  "state": "WV",
  "lat": 39.0089,
  "lng": -79.4636,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+（全价）：无；Indy Base：无（2026-27 官方限制日表未列该雪场）。需预约：否（不在 Indy 预约名单内，雪场容量政策仍适用）",
   "hours": "每天 9:00-16:30（2025-26 节假日与旺季时刻表，平日/周末相同）",
   "days_open": "每天",
   "night": {
    "has": false,
    "detail": "无夜场"
   },
   "crowd": {
    "peak": "中 — 距 DC 约 3.5-4 小时的州立公园度假村，节假日住客多但规模有限",
    "offpeak": "低 — 平日人很少",
    "tip": "可与附近 Timberline 组合；避开圣诞-元旦周"
   },
   "size": {
    "vertical_ft": 850,
    "acres": 91,
    "trails": 47,
    "lifts": 6,
    "summit_ft": 4280,
    "label": "小",
    "score": 37.9
   },
   "website": "https://www.canaanresort.com"
  },
  "rank": 123
 },
 {
  "id": "snowshoe|WV",
  "name": "Snowshoe Mountain",
  "state": "WV",
  "lat": 38.4105,
  "lng": -79.9939,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "unlimited",
    "note": "Ikon 无限次；Base 无限次但有限制日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon：无；Ikon Base：12/26-12/30/2026、1/16-1/17/2027、2/13-2/14/2027（官网将 Snowshoe 列入 Base 无限次组，适用该组限制日）。需预约：否",
   "hours": "每天约 9:00-16:30（往季惯例，官网时刻页无法抓取，2026-27 待确认）；Silver Creek 区季节较短（2025-26 为 12/19-3/8）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "Silver Creek 区夜场，往季通常每天开放至 21:00（工作日 12:00-21:00、周末 9:00-21:00），日票/季卡通用"
   },
   "crowd": {
    "peak": "高 — 中大西洋最大的目的地雪场，圣诞-元旦、MLK、Presidents 周住宿爆满，主缆车排队长",
    "offpeak": "低 — 距 DC 约 5 小时、位置偏远，平日非假期人很少",
    "tip": "选 1 月下旬至 3 月平日；周末住山顶村赶第一班缆车"
   },
   "size": {
    "vertical_ft": 1500,
    "acres": 257,
    "trails": 61,
    "lifts": 14,
    "summit_ft": 4848,
    "label": "中",
    "score": 60.2
   },
   "website": "https://www.snowshoemtn.com"
  },
  "rank": 14
 },
 {
  "id": "timberline|WV",
  "name": "Timberline Mountain",
  "state": "WV",
  "lat": 39.0758,
  "lng": -79.4819,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Perfect",
    "access": "unlimited",
    "note": "Perfect Season Pass：三山（Perfect North Slopes / Swiss Valley / Timberline Mountain）通用年卡",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "无限制日（Perfect Season Pass 自家年卡）",
   "size": {
    "score": null,
    "label": null
   },
   "website": "https://www.timberlinewv.com"
  },
  "rank": 165
 },
 {
  "id": "whitegrasstouring|WV",
  "name": "White Grass Ski Touring",
  "state": "WV",
  "lat": 39.019,
  "lng": -79.4217,
  "region": "us-midatlantic",
  "kind": "xc",
  "passes": [
   {
    "pass": "Indy",
    "access": "bonus",
    "note": "越野滑雪（XC）合作点：Indy XC Pass 可用，Base/Indy+ 含有限 XC 天数",
    "base_excluded": false
   }
  ]
 },
 {
  "id": "winterplace|WV",
  "name": "Winterplace Ski Resort",
  "state": "WV",
  "lat": 37.5976,
  "lng": -81.1212,
  "region": "us-midatlantic",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy+（全价）：无；Indy Base：无（2026-27 官方限制日表未列该雪场）。需预约：否（不在 Indy 预约名单内，雪场容量政策仍适用）",
   "hours": "每天 9:00-21:00（2025-26 正式开季后常规时刻；开季首周 11:00-19:00，圣诞节 13:00-21:00）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "每晚至 21:00，约 74 英亩照明"
   },
   "crowd": {
    "peak": "高 — 位于西弗吉尼亚南部，吸引 NC/VA/OH 家庭和学校团，初学者多，周六与节假日拥挤",
    "offpeak": "低 — 平日白天人少",
    "tip": "周六上午 10 点前到或平日夜场；避开圣诞-元旦周和 2 月学校假期"
   },
   "size": {
    "vertical_ft": 603,
    "acres": 90,
    "trails": 27,
    "lifts": 10,
    "summit_ft": 3600,
    "label": "小",
    "score": 24.9
   },
   "website": "https://www.winterplace.com"
  },
  "rank": 125
 },
 {
  "id": "cataloochee|NC",
  "name": "Cataloochee Ski Area",
  "state": "NC",
  "lat": 35.5598,
  "lng": -83.0904,
  "region": "us-southeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy：Indy 官网度假村页面标注“No限制日Dates”（Indy+ 全季无黑名单）；Indy Base：度假村页面同样标注无黑名单，但 Indy 官方称 26/27 黑名单仍在汇总、开季前可能变动。需预约：否（不在 Indy 预约名单中）",
   "hours": "早季（开业-12/10）与晚季（3/7-闭园）9:00-16:30；高峰季（12/11-3/6）9:00-22:00；周末及节假日（感恩节、12/14-1/1、MLK 周末、总统日周末）8:30 开门；平安夜 8:30-16:30，圣诞节 13:00-22:00（2025-26 时刻表）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "高峰季（约 12 月中旬至 3 月初）每天营业至 22:00；早季/晚季 16:30 关门（2025-26）"
   },
   "crowd": {
    "peak": "高 — 东南部少数高海拔雪场之一，离 Asheville/Atlanta 方向客源近，圣诞-新年周、MLK、总统日及周六人满且停车紧张",
    "offpeak": "低 — 非假期工作日以本地学校团和夜场为主，排队通常很短",
    "tip": "尽量选非假期工作日；高峰季可利用夜场避开白天人潮，周末 8:30 开门即上山"
   },
   "size": {
    "vertical_ft": 740,
    "acres": 50,
    "trails": 18,
    "lifts": 5,
    "summit_ft": 5400,
    "label": "小",
    "score": 20.2
   },
   "website": "https://www.cataloochee.com"
  },
  "rank": 143
 },
 {
  "id": "hatleypointe|NC",
  "name": "Hatley Pointe",
  "state": "NC",
  "lat": 35.9547,
  "lng": -82.5089,
  "region": "us-southeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy：Indy 官网度假村页面标注“No限制日Dates”；Indy Base：页面同样标注无黑名单，但 26/27 官方黑名单尚在汇总、可能变动（参考：雪场自家 Select/After Hours 季卡 2025-26 黑名单为 12/19-1/4、1/16-19、2/13-16）。需预约：Indy 无强制预约，但雪场门票仅线上销售并设每日容量上限，建议提前确认",
   "hours": "早季（12/5-12/12）每天 9:00-16:00；高峰季（12/13-3/8）每天 9:00-21:00（16:00-17:30 压雪休息）；晚季（3/9-闭园）9:00-16:00；平安夜 9:00-14:00，圣诞节 13:00-21:00（2025-26 时刻表）",
   "days_open": "每天",
   "night": {
    "has": true,
    "detail": "高峰季每天 17:30-21:00（After-Hours 时段），仅限照明雪道"
   },
   "crowd": {
    "peak": "中 — 节假日和周六游客多，但线上限量售票控制了上山人数，售罄后现场不卖票",
    "offpeak": "低 — 非假期工作日人少，雪场规模小但排队很短",
    "tip": "节假日务必提前线上锁定名额；注意 16:00-17:30 压雪暂停"
   },
   "size": {
    "vertical_ft": 700,
    "acres": 54,
    "trails": 21,
    "lifts": 4,
    "summit_ft": 4700,
    "label": "小",
    "score": 21.4
   },
   "website": "https://www.hatleypointe.com"
  },
  "rank": 139
 },
 {
  "id": "ober|TN",
  "name": "Ober Mountain",
  "state": "TN",
  "lat": 35.7014,
  "lng": -83.5615,
  "region": "us-southeast",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy：Indy+ 无黑名单；Indy Base：Indy 度假村页面显示该雪场有黑名单（“View Full List”），但具体 2026-27 日期未公布（参考：雪场自家季卡 buddy pass 2025-26 黑名单为 12/19-1/4、1/16-18、2/13-15）。需预约：否（不在 Indy 预约名单中）",
   "hours": "官网未公布具体时刻；以往常规时刻为周一至周四 12:00-22:00，周五/周六及节假日 9:00-22:00，周日 9:00-19:00（年份不明，第三方资料）；2025-26 官网称夜场仅周一至周四提供，夜票覆盖每日最后 4 小时",
   "days_open": "每天（雪季约感恩节至 3 月中，视天气）",
   "night": {
    "has": true,
    "detail": "2025-26 夜场仅周一至周四，约 17:00/18:00 起至 21:00-22:00（具体时间未公布）"
   },
   "crowd": {
    "peak": "高 — 地处 Gatlinburg/大烟山旅游区，假期大量游客乘缆车上山，初学者多、雪道少，圣诞-新年周和周六非常拥挤",
    "offpeak": "中 — 工作日人流明显下降，但游客和团体仍不少，雪道仅约 10 条容易显得拥挤",
    "tip": "避开圣诞-新年周和周六；工作日夜场（周一至周四）人较少；上山可开车走 Ski Mountain Rd 而非排缆车"
   },
   "size": {
    "vertical_ft": 500,
    "acres": 38,
    "trails": 10,
    "lifts": 3,
    "summit_ft": 3200,
    "label": "迷你",
    "score": 12.7
   },
   "website": "https://www.obergatlinburg.com"
  },
  "rank": 152
 },
 {
  "id": "paolipeaks|IN",
  "name": "Paoli Peaks",
  "state": "IN",
  "lat": 38.5551,
  "lng": -86.5122,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic / Epic Local 无限次无限制日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "无（Epic / Epic Local 中西部雪场均无限制日，也无需预约）",
   "days_open": "每天",
   "hours": "周一至周四 14:30-21:00；周五 14:30-22:00；周六 9:30-22:00；周日 9:30-20:00",
   "night": {
    "has": true,
    "detail": "平日夜滑至 21:00-22:00；周末部分场次 'Midnight Madness' 延长至次日 03:00"
   },
   "crowd": {
    "peak": "中 — 距路易维尔约 1 小时、印第安纳波利斯约 1.5 小时，同时覆盖两州两个都会区但本身地处乡村",
    "offpeak": "低",
    "tip": "两个方向都会区车程都不算短，错峰空间比纯都市型雪场更大"
   },
   "size": {
    "vertical_ft": 300,
    "acres": 65,
    "trails": 15,
    "lifts": 8,
    "summit_ft": 900,
    "score": 14.1,
    "label": "迷你"
   },
   "website": "https://www.paolipeaks.com"
  },
  "rank": 132
 },
 {
  "id": "perfectnorthslopes|IN",
  "name": "Perfect North Slopes",
  "state": "IN",
  "lat": 39.1072,
  "lng": -84.8914,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Perfect",
    "access": "unlimited",
    "note": "Perfect Season Pass：三山（Perfect North Slopes / Swiss Valley / Timberline Mountain）通用年卡",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "无限制日（Perfect Season Pass 自家年卡）",
   "size": {
    "score": null,
    "label": null
   },
   "website": "https://www.perfectnorth.com"
  },
  "rank": 166
 },
 {
  "id": "alpinevalley|MI",
  "name": "Alpine Valley Resort",
  "state": "MI",
  "lat": 42.649,
  "lng": -83.523,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "WR",
    "access": "unlimited",
    "note": "Wisconsin Resorts 旗下雪场通用年卡（非传统多雪场联票，同集团各雪场通用）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "无限制日（自家年卡，非传统多雪场联票）；与俄亥俄州/威斯康星州同名雪场为不同雪场",
   "size": {
    "vertical_ft": 300,
    "acres": 100,
    "trails": 25,
    "lifts": 11,
    "summit_ft": 1210,
    "score": 20.7,
    "label": "小"
   },
   "website": "https://www.skialpinevalley.com"
  },
  "rank": 119
 },
 {
  "id": "boyne|MI",
  "name": "Boyne Mountain",
  "state": "MI",
  "lat": 45.1639,
  "lng": -84.9328,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天 / Base 5 天；Base限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 无；Ikon Base：12/26-30、1/16-17、2/13-14",
   "days_open": "每天",
   "hours": "周日至周二 9:00-16:30；周三至周六 9:00-21:00",
   "night": {
    "has": true,
    "detail": "周三至周六 17:00-21:00，约 90% 雪道开灯，是密歇根最大夜场之一；部分日期另有 'Mountain 'til Midnight' 特别场"
   },
   "crowd": {
    "peak": "中 — 密歇根北部度假型雪场，距底特律约 4 小时、大急流城约 3 小时，周末和假期以外出度假客为主，日常通勤客少",
    "offpeak": "低 — 平日人少，适合错峰",
    "tip": "尽量避开圣诞-新年、总统日周末；26-27 雪季以外已是 Ikon 常驻雪场，人流相对稳定"
   },
   "size": {
    "vertical_ft": 500,
    "acres": 415,
    "trails": 65,
    "lifts": 10,
    "summit_ft": 1152,
    "score": 57.5,
    "label": "中"
   },
   "website": "https://www.boynemountain.com"
  },
  "rank": 75
 },
 {
  "id": "caberfaepeaks|MI",
  "name": "Caberfae Peaks",
  "state": "MI",
  "lat": 44.2497,
  "lng": -85.725,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "bonus",
    "note": "Bonus Mountain：完整 Ikon 免费 2 天，窗口取票；限制日12/26-30、1/16-17、2/13-14",
    "base_excluded": true
   }
  ],
  "info": {
   "blackout": "Bonus Mountain 仅限完整 Ikon；限制日12/26-30、1/16-17、2/13-14",
   "days_open": "常规季（1/3 起）每天；早/晚季时段更短",
   "hours": "周六 9:00-21:00；周日/周一/周二 10:00-17:00；周三/周四 10:00-20:00；周五 10:00-21:00（圣诞假期 10:00-20:00）",
   "night": {
    "has": true,
    "detail": "周三至周六开放夜场，最晚至 21:00（周五周六）；周日至周二 17:00 收班，无夜场"
   },
   "crowd": {
    "peak": "中 — 距大急流城约 1.5 小时，西密歇根区域型雪场",
    "offpeak": "低",
    "tip": "Bonus Mountain 仅 2 天免费额度，用完后与 Ikon 无关，需查当地票价"
   },
   "size": {
    "acres": 225,
    "trails": 27,
    "lifts": 5,
    "score": 34.0,
    "label": "小"
   },
   "website": "https://www.caberfaepeaks.com"
  },
  "rank": 86
 },
 {
  "id": "crystal|MI",
  "name": "Crystal Mountain",
  "state": "MI",
  "lat": 44.52,
  "lng": -85.992,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折，Indy+ 无限制日）；与华盛顿州同名雪场无关",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy 2 天（第 3 天 75 折），Indy+ 无限制日；与华盛顿州同名雪场为不同雪场",
   "size": {
    "vertical_ft": 314,
    "acres": 103,
    "trails": 58,
    "lifts": 8,
    "summit_ft": 1132,
    "score": 37.5,
    "label": "小"
   },
   "website": "https://www.crystalmountain.com"
  },
  "rank": 111
 },
 {
  "id": "brighton|MI",
  "name": "Mt. Brighton",
  "state": "MI",
  "lat": 42.5411,
  "lng": -83.813,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic / Epic Local 无限次无限制日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "无（Epic / Epic Local 中西部雪场均无限制日，也无需预约）",
   "days_open": "每天（26-27 具体开季日期官网待公布）",
   "hours": "以往季节周一至周五 10:00-21:00，周六 9:00-21:00，周日 9:00-20:00；26-27 时刻表官网标注待公布",
   "night": {
    "has": true,
    "detail": "通常 15:00 起夜滑至打烊；26-27 具体时刻表官网待公布"
   },
   "crowd": {
    "peak": "高 — 距底特律约 45 分钟，邻近安娜堡/兰辛/弗林特，东南密歇根经典日滑雪场",
    "offpeak": "中",
    "tip": "26-27 雪季具体开业日期和时刻表官网尚未公布，出行前请复核"
   },
   "size": {
    "vertical_ft": 230,
    "acres": 130,
    "trails": 25,
    "lifts": 12,
    "summit_ft": 1330,
    "score": 21.2,
    "label": "小"
   },
   "website": "https://www.mtbrighton.com"
  },
  "rank": 101
 },
 {
  "id": "holly|MI",
  "name": "Mt. Holly",
  "state": "MI",
  "lat": 42.831,
  "lng": -83.565,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "WR",
    "access": "unlimited",
    "note": "Wisconsin Resorts 旗下雪场通用年卡（非传统多雪场联票，同集团各雪场通用）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "无限制日（自家年卡）",
   "size": {
    "vertical_ft": 350,
    "acres": 100,
    "trails": 20,
    "lifts": 13,
    "summit_ft": 1115,
    "score": 18.8,
    "label": "小"
   },
   "website": "https://www.skimtholly.com"
  },
  "rank": 120
 },
 {
  "id": "nubsnob|MI",
  "name": "Nub's Nob",
  "state": "MI",
  "lat": 45.47,
  "lng": -84.903,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy 2 天（第 3 天 75 折）；具体限制日未逐一核实，以 Indy 官网当季为准",
   "size": {
    "vertical_ft": 427,
    "acres": 248,
    "trails": 53,
    "lifts": 9,
    "score": 43.0,
    "label": "中"
   },
   "website": "https://www.nubsnob.com"
  },
  "rank": 83
 },
 {
  "id": "pineknob|MI",
  "name": "Pine Knob Ski Resort",
  "state": "MI",
  "lat": 42.742,
  "lng": -83.367,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "WR",
    "access": "unlimited",
    "note": "Wisconsin Resorts 旗下雪场通用年卡（非传统多雪场联票，同集团各雪场通用）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "无限制日（自家年卡）",
   "size": {
    "vertical_ft": 300,
    "trails": 17,
    "lifts": 12,
    "summit_ft": 1201,
    "score": 15.1,
    "label": "小"
   },
   "website": "https://www.skipineknob.com"
  },
  "rank": 167
 },
 {
  "id": "schussatshantycreek|MI",
  "name": "Schuss Mountain at Shanty Creek",
  "state": "MI",
  "lat": 44.92,
  "lng": -85.18,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）；官方名独立雪场为 Schuss Mountain，隶属 Shanty Creek Resorts",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy 2 天（第 3 天 75 折）",
   "size": {
    "vertical_ft": 450,
    "trails": 42,
    "lifts": 8,
    "summit_ft": 1125,
    "score": 33.0,
    "label": "小"
   },
   "website": "https://www.shantycreek.com/venue/schuss-mountain/"
  },
  "rank": 168
 },
 {
  "id": "snowriver|MI",
  "name": "Snowriver Mountain Resort",
  "state": "MI",
  "lat": 46.5,
  "lng": -89.9708,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天 / Base 5 天；Base限制日：12/26-30、1/16-17、2/13-14（26-27 新加入 Ikon）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 无；Ikon Base：12/26-30、1/16-17、2/13-14（26-27 新加入 Ikon）",
   "days_open": "Jackson Creek Summit 每天（12/5-4/11）；Black River Basin 仅周五至周一（假日期间及三月每天）",
   "hours": "两区均约 9:00-16:00（部分缆车收得更早）",
   "night": {
    "has": false,
    "detail": "官网时刻表两区收盘时间一致为 16:00，未见夜场说明；第三方信息与此冲突，未独立核实"
   },
   "crowd": {
    "peak": "低 — 密歇根上半岛偏远位置（距明尼阿波利斯约 200 英里、德卢斯约 110 英里），以周末/度假客为主，非通勤型雪场",
    "offpeak": "低",
    "tip": "26-27 雪季新加入 Ikon 的全量雪场，首年可能吸引更多 Ikon 持卡人，建议提前确认两个分区（原 Indianhead / Blackjack）各自开放情况"
   },
   "size": {
    "vertical_ft": 538,
    "acres": 370,
    "trails": 73,
    "lifts": 7,
    "summit_ft": 1750,
    "score": 59.9,
    "label": "中"
   },
   "website": "https://www.snowriver.com"
  },
  "rank": 78
 },
 {
  "id": "swissvalley|MI",
  "name": "Swiss Valley",
  "state": "MI",
  "lat": 41.954,
  "lng": -85.827,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Perfect",
    "access": "unlimited",
    "note": "Perfect Season Pass：三山（Perfect North Slopes / Swiss Valley / Timberline Mountain）通用年卡；2025-26 起由 Perfect North Slopes 运营",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "无限制日（Perfect Season Pass 自家年卡）；2025-26 起由 Perfect North Slopes 运营",
   "size": {
    "vertical_ft": 225,
    "acres": 60,
    "trails": 12,
    "lifts": 7,
    "summit_ft": 1200,
    "score": 11.4,
    "label": "迷你"
   },
   "website": "https://www.skiswissvalley.com"
  },
  "rank": 136
 },
 {
  "id": "highlands|MI",
  "name": "The Highlands",
  "state": "MI",
  "lat": 45.4693,
  "lng": -84.932,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天 / Base 5 天；Base限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 无；Ikon Base：12/26-30、1/16-17、2/13-14",
   "days_open": "每天",
   "hours": "周日至周二 9:00-16:30；周三至周六 9:00-21:00",
   "night": {
    "has": true,
    "detail": "周三至周六部分时段 17:00-21:00（含加热缆车）"
   },
   "crowd": {
    "peak": "中 — 与 Boyne Mountain 同属 Boyne 度假村群（相距约 1.5 小时），度假客为主",
    "offpeak": "低",
    "tip": "官网曾用名 Boyne Highlands，现用 highlandsharborsprings.com；出行前确认最新营业时间"
   },
   "size": {
    "vertical_ft": 552,
    "acres": 435,
    "trails": 55,
    "lifts": 8,
    "summit_ft": 1325,
    "score": 54.0,
    "label": "中"
   },
   "website": "https://www.highlandsharborsprings.com"
  },
  "rank": 74
 },
 {
  "id": "treetops|MI",
  "name": "Treetops Resort",
  "state": "MI",
  "lat": 45.033,
  "lng": -84.589,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Indy 2 天（第 3 天 75 折）",
   "size": {
    "vertical_ft": 225,
    "acres": 80,
    "trails": 25,
    "lifts": 4,
    "summit_ft": 1345,
    "score": 18.9,
    "label": "小"
   },
   "website": "https://www.treetops.com"
  },
  "rank": 129
 },
 {
  "id": "aftonalps|MN",
  "name": "Afton Alps",
  "state": "MN",
  "lat": 44.8545,
  "lng": -92.7907,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic / Epic Local 无限次无限制日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "无（Epic / Epic Local 中西部雪场均无限制日，也无需预约）",
   "days_open": "每天",
   "hours": "周一至周五 10:00-21:00；周六 9:30-21:00；周日 9:30-20:00（开季初期时刻可能不同）",
   "night": {
    "has": true,
    "detail": "夜滑票单独销售，另有 'Dew After Dark' 主题夜场；具体熄灯时间未在官网公开"
   },
   "crowd": {
    "peak": "高 — 距双子城（明尼阿波利斯-圣保罗）约 25 英里，是该都会区经典日滑雪场",
    "offpeak": "中",
    "tip": "周末上午最挤，平日傍晚相对宽松"
   },
   "size": {
    "vertical_ft": 350,
    "acres": 300,
    "trails": 50,
    "lifts": 17,
    "summit_ft": 700,
    "score": 42.9,
    "label": "中"
   },
   "website": "https://www.aftonalps.com"
  },
  "rank": 79
 },
 {
  "id": "buckhill|MN",
  "name": "Buck Hill",
  "state": "MN",
  "lat": 44.7239,
  "lng": -93.2831,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "bonus",
    "note": "Bonus Mountain：完整 Ikon 免费 2 天，窗口取票；限制日12/26-30、1/16-17、2/13-14",
    "base_excluded": true
   }
  ],
  "info": {
   "blackout": "Bonus Mountain 仅限完整 Ikon；限制日12/26-30、1/16-17、2/13-14",
   "days_open": "每天",
   "hours": "周一至周五 10:00-21:00；周六周日 9:00-21:00",
   "night": {
    "has": true,
    "detail": "每天开放至 21:00，相当于每晚都有夜滑"
   },
   "crowd": {
    "peak": "高 — 明尼阿波利斯市区型雪场，车程约 20 英里/25-30 分钟，无住宿，纯日滑/夜滑通勤客",
    "offpeak": "中",
    "tip": "典型下班后夜滑雪场，工作日傍晚和周末白天最挤"
   },
   "size": {
    "vertical_ft": 262,
    "trails": 15,
    "summit_ft": 1211,
    "score": 13.3,
    "label": "迷你"
   },
   "website": "https://www.buckhill.com"
  },
  "rank": 169
 },
 {
  "id": "giantsridgerecreation|MN",
  "name": "Giants Ridge Recreation Area",
  "state": "MN",
  "lat": 47.5757,
  "lng": -92.3033,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "bonus",
    "note": "Bonus Mountain：完整 Ikon 免费 2 天，直接刷卡上缆车；限制日12/26-30、1/16-17、2/13-14",
    "base_excluded": true
   }
  ],
  "info": {
   "blackout": "Bonus Mountain 仅限完整 Ikon；限制日12/26-30、1/16-17、2/13-14",
   "days_open": "约 12/4-4/3，每天",
   "hours": "旺季（1/4-3/22）：周一至周三及周日 9:00-16:00，周四至周六 9:00-20:00；假日周（12/26-1/3）每天 9:00-20:00（官网直接抓取受阻，数据来自搜索快照，出行前建议复核）",
   "night": {
    "has": true,
    "detail": "旺季周四至周六及假日周 16:00-20:00 有夜场，约 121 英亩雪道有灯光"
   },
   "crowd": {
    "peak": "中 — 明尼苏达 Iron Range 度假型雪场，距明尼阿波利斯约 3-3.5 小时，自带住宿，以周末/假期客为主",
    "offpeak": "低",
    "tip": "官网有反爬保护，本记录基于搜索引擎快照而非直接抓取，建议出行前致电或查官网确认时刻表"
   },
   "size": {
    "vertical_ft": 500,
    "acres": 202,
    "trails": 35,
    "lifts": 9,
    "summit_ft": 1972,
    "score": 32.7,
    "label": "小"
   },
   "website": "https://www.giantsridge.com"
  },
  "rank": 87
 },
 {
  "id": "lutsenmountains|MN",
  "name": "Lutsen Mountains",
  "state": "MN",
  "lat": 47.664,
  "lng": -90.7151,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天 / Base 5 天；Base限制日：12/26-30、1/16-17、2/13-14（26-27 新加入 Ikon，原为 Epic）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 无；Ikon Base：12/26-30、1/16-17、2/13-14",
   "days_open": "每天（12/11-4/4）；4/9-5/2 仅周五至周日",
   "hours": "9:00-16:00；缆车（含观光缆车）9:30-15:30，15:30-16:00 仅下行",
   "night": {
    "has": true,
    "detail": "仅 'Family Fest' 场次在 Ullr 缆车开放，非每日夜场：12/21、1/15、2/26、3/12，09:00-19:00"
   },
   "crowd": {
    "peak": "中 — 苏必利尔湖北岸度假型雪场，距明尼阿波利斯约 5 小时车程，以周末/假期度假客为主",
    "offpeak": "低",
    "tip": "26-27 新加入 Ikon（此前在 Epic）；官网雪道/缆车数据近期因扩建更新，出行前以官网为准"
   },
   "size": {
    "vertical_ft": 1088,
    "acres": 1000,
    "trails": 84,
    "lifts": 7,
    "score": 100.8,
    "label": "大"
   },
   "website": "https://www.lutsen.com"
  },
  "rank": 70
 },
 {
  "id": "wild|MN",
  "name": "Wild Mountain",
  "state": "MN",
  "lat": 45.4889,
  "lng": -92.7056,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "bonus",
    "note": "Bonus Mountain：完整 Ikon 免费 2 天，窗口取票；限制日12/26-30、1/16-17、2/13-14",
    "base_excluded": true
   }
  ],
  "info": {
   "blackout": "Bonus Mountain 仅限完整 Ikon；限制日12/26-30、1/16-17、2/13-14",
   "days_open": "每天",
   "hours": "早季：周六至周四 10:00-21:00，周五 10:00-22:00；常规季时刻表官网与第三方信息不一致，出行前建议复核",
   "night": {
    "has": true,
    "detail": "全周均有夜场，以开季早、营业至晚著称"
   },
   "crowd": {
    "peak": "高 — 距明尼阿波利斯约 1 小时，适合下班/周末直达的日滑客",
    "offpeak": "中",
    "tip": "夏季另有水上乐园，是双季节目的地；滑雪季仍以日滑为主"
   },
   "size": {
    "vertical_ft": 300,
    "acres": 100,
    "trails": 26,
    "score": 21.2,
    "label": "小"
   },
   "website": "https://www.wildmountain.com"
  },
  "rank": 121
 },
 {
  "id": "hiddenvalley|MO",
  "name": "Hidden Valley",
  "state": "MO",
  "lat": 38.5354,
  "lng": -90.6508,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic / Epic Local 无限次无限制日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "无（Epic / Epic Local 中西部雪场均无限制日，也无需预约）",
   "days_open": "每天",
   "hours": "周一至周四 13:00-21:00；周五 13:00-22:00；周六 9:00-22:00；周日 9:00-20:00",
   "night": {
    "has": true,
    "detail": "全场有灯光，每天 15:00 起夜滑；12 月底后周五周六另设 'Midnight Skiing'"
   },
   "crowd": {
    "peak": "高 — 距圣路易斯市区约 30 分钟，是本次新增中西部雪场里离都会区最近的一个",
    "offpeak": "中",
    "tip": "三座山头地形分散，旺季周末建议错峰或优先选人少的山头"
   },
   "size": {
    "vertical_ft": 320,
    "acres": 65,
    "trails": 13,
    "lifts": 10,
    "summit_ft": 860,
    "score": 13.3,
    "label": "迷你"
   },
   "website": "https://www.hiddenvalleyski.com"
  },
  "rank": 133
 },
 {
  "id": "snowcreek|MO",
  "name": "Snow Creek",
  "state": "MO",
  "lat": 39.4673,
  "lng": -94.9708,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic / Epic Local 无限次无限制日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "无（Epic / Epic Local 中西部雪场均无限制日，也无需预约）",
   "days_open": "每天",
   "hours": "周一至周三 16:00-21:00；周四周五 12:00-21:00；周六周日 9:00-21:00",
   "night": {
    "has": true,
    "detail": "平日傍晚起夜场较多（周一至周三 16:00 起）；另有不定期 'Midnight Madness'（中午至午夜）"
   },
   "crowd": {
    "peak": "高 — 距堪萨斯城约 35-40 分钟，是本批最小的雪场（仅 25 英亩），小面积+近都会区意味着容易拥挤",
    "offpeak": "中",
    "tip": "面积小，旺季周末建议尽量早到"
   },
   "size": {
    "vertical_ft": 300,
    "acres": 25,
    "trails": 14,
    "lifts": 5,
    "summit_ft": 1100,
    "score": 11.7,
    "label": "迷你"
   },
   "website": "https://www.skisnowcreek.com"
  },
  "rank": 159
 },
 {
  "id": "alpinevalley|OH",
  "name": "Alpine Valley",
  "state": "OH",
  "lat": 41.5303,
  "lng": -81.2662,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic / Epic Local 无限次无限制日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "无（Epic / Epic Local 中西部雪场均无限制日，也无需预约）",
   "days_open": "每天（周一周二具体营业时段官网未公开）",
   "hours": "周三至周五 15:30-21:00；周六 9:00-21:00；周日 9:00-19:00",
   "night": {
    "has": true,
    "detail": "'Adventure After Dark' 夜场每周开放，平日 15:30 起至打烊"
   },
   "crowd": {
    "peak": "高 — 距克利夫兰约 30-40 分钟，俄亥俄降雪量最高的雪场之一（约 120 英寸/季）",
    "offpeak": "中",
    "tip": "周一周二营业时段官网未列明，出行前建议致电确认"
   },
   "size": {
    "vertical_ft": 240,
    "acres": 72,
    "trails": 9,
    "lifts": 5,
    "summit_ft": 1500,
    "score": 10.7,
    "label": "迷你"
   },
   "website": "https://www.alpinevalleyohio.com"
  },
  "rank": 130
 },
 {
  "id": "bostonmills|OH",
  "name": "Boston Mills",
  "state": "OH",
  "lat": 41.2647,
  "lng": -81.5644,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic / Epic Local 无限次无限制日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "无（Epic / Epic Local 中西部雪场均无限制日，也无需预约）",
   "days_open": "每天",
   "hours": "平日约 15:30-21:00；周末约 9:00-21:00（与姐妹雪场 Brandywine 共用统一时刻表，运营方官网不按单一山头分别公布）",
   "night": {
    "has": true,
    "detail": "全场有灯光，与 Brandywine 共用夜滑时段：平日至 22:30，周五周六至次日 01:00；一张票两山通用"
   },
   "crowd": {
    "peak": "高 — 位于国家公园内（Cuyahoga Valley NP），距阿克伦约 20-25 分钟、克利夫兰约 30 分钟",
    "offpeak": "中",
    "tip": "官网公布的面积/雪道/缆车数为 Boston Mills + Brandywine 合并统计，并非单山头独立数据"
   },
   "size": {
    "vertical_ft": 264,
    "trails": 18,
    "lifts": 15,
    "summit_ft": 871,
    "score": 15.2,
    "label": "小"
   },
   "website": "https://www.bmbw.com"
  },
  "rank": 170
 },
 {
  "id": "brandywine|OH",
  "name": "Brandywine",
  "state": "OH",
  "lat": 41.285,
  "lng": -81.5517,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic / Epic Local 无限次无限制日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "无（Epic / Epic Local 中西部雪场均无限制日，也无需预约）",
   "days_open": "每天",
   "hours": "与 Boston Mills 共用统一时刻表：平日约 15:30-21:00；周末约 9:00-21:00",
   "night": {
    "has": true,
    "detail": "与 Boston Mills 共用夜滑时段（平日至 22:30，周五周六至次日 01:00）；另设 Polar Blast 夜间雪圈乐园"
   },
   "crowd": {
    "peak": "高 — 距克利夫兰约 20 分钟，与 Boston Mills 相距约 2 英里，同属一个运营实体",
    "offpeak": "中",
    "tip": "运营方官网（bmbw.com）只公布 Boston Mills + Brandywine 的合并面积/雪道/缆车数，未见单独拆分数字，此条雪道/缆车/面积暂缺，仅保留落差与山顶海拔"
   },
   "size": {
    "vertical_ft": 240,
    "summit_ft": 871,
    "score": 9.6,
    "label": "迷你"
   },
   "website": "https://www.bmbw.com"
  },
  "rank": 171
 },
 {
  "id": "madriver|OH",
  "name": "Mad River Mountain",
  "state": "OH",
  "lat": 40.3181,
  "lng": -83.6778,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic / Epic Local 无限次无限制日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "无（Epic / Epic Local 中西部雪场均无限制日，也无需预约）",
   "days_open": "每天",
   "hours": "周一/周二/周四 10:00-21:30；周三 11:00-21:30；周五 10:00-次日 02:00；周六 9:00-次日 02:00；周日 9:00-21:30",
   "night": {
    "has": true,
    "detail": "每周 7 天均有夜滑，约 15:00 起；周五周六延长至次日 02:00（'Midnight Madness' 式场次）"
   },
   "crowd": {
    "peak": "高 — 距哥伦布、代顿均约 45 分钟，俄亥俄州面积最大的雪场，覆盖两大都会区",
    "offpeak": "中",
    "tip": "周五周六深夜场是本地特色，适合错峰夜滑"
   },
   "size": {
    "vertical_ft": 300,
    "acres": 144,
    "trails": 16,
    "lifts": 9,
    "summit_ft": 1460,
    "score": 18.2,
    "label": "小"
   },
   "website": "https://www.skimadriver.com"
  },
  "rank": 95
 },
 {
  "id": "crystalridge|WI",
  "name": "Crystal Ridge Ski Area",
  "state": "WI",
  "lat": 42.9159,
  "lng": -88.0177,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "bonus",
    "note": "Bonus Mountain：完整 Ikon 免费 2 天，窗口取票；限制日12/26-30、1/16-17、2/13-14（26-27 新加入）",
    "base_excluded": true
   }
  ],
  "info": {
   "blackout": "Bonus Mountain 仅限完整 Ikon；限制日12/26-30、1/16-17、2/13-14（26-27 新加入）",
   "days_open": "每天",
   "hours": "周一至周四 16:00-21:00；周五 13:00-21:00；周六 10:00-21:00；周日 10:00-20:00（圣诞/跨年及总统日等假期 10:00-21:00 每天，圣诞节休息）",
   "night": {
    "has": true,
    "detail": "平日 16:00 才开门，营业时段本身即为夜滑，至 21:00（周日 20:00）"
   },
   "crowd": {
    "peak": "高 — 位于密尔沃基市区内 Franklin（Ballpark Commons），车程约 15-19 分钟，雪场很小（仅 6 条雪道），加上 26-27 新加入 Ikon，旺季极易拥挤",
    "offpeak": "中",
    "tip": "建议平日傍晚去，周末尽量避开刚开门时段"
   },
   "size": {
    "vertical_ft": 230,
    "acres": 50,
    "trails": 6,
    "lifts": 5,
    "score": 8.0,
    "label": "迷你"
   },
   "website": "https://crystalridge.com"
  },
  "rank": 144
 },
 {
  "id": "devilshead|WI",
  "name": "Devil's Head Resort",
  "state": "WI",
  "lat": 43.418,
  "lng": -89.6269,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "bonus",
    "note": "Bonus Mountain：完整 Ikon 免费 2 天，窗口取票；限制日12/26-30、1/16-17、2/13-14（26-27 新加入）",
    "base_excluded": true
   }
  ],
  "info": {
   "blackout": "Bonus Mountain 仅限完整 Ikon；限制日12/26-30、1/16-17、2/13-14（26-27 新加入）",
   "days_open": "季节性开放（约 11 月-4 月）每天",
   "hours": "周一至周三 10:00-21:00；周四周五 10:00-22:00；周六 9:00-22:00；周日 9:00-21:00；假日 9:00-22:00",
   "night": {
    "has": true,
    "detail": "约 80% 雪道有灯光；周日至周三至 21:00，周四至周六/假日至 22:00"
   },
   "crowd": {
    "peak": "中 — 距麦迪逊约 1 小时，威斯康星第三大雪场，自带住宿可吸引芝加哥周末客（约 3 小时）",
    "offpeak": "低",
    "tip": "26-27 新加入 Ikon Bonus Mountain，首年旺季/周四特别场可能较挤"
   },
   "size": {
    "vertical_ft": 500,
    "acres": 300,
    "trails": 30,
    "lifts": 8,
    "score": 34.7,
    "label": "小"
   },
   "website": "https://www.devilsheadresort.com"
  },
  "rank": 80
 },
 {
  "id": "granitepeak|WI",
  "name": "Granite Peak",
  "state": "WI",
  "lat": 44.9286,
  "lng": -89.6825,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天 / Base 5 天；Base限制日：12/26-30、1/16-17、2/13-14（26-27 新加入 Ikon，原为 Epic）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 无；Ikon Base：12/26-30、1/16-17、2/13-14",
   "days_open": "每天（12/11-4/4 核心季）",
   "hours": "周一周二 10:00-20:00；周三周四 10:00-21:00；周五 9:00-21:00；周六/假日 9:00-21:00；周日/假日次日周一 9:00-20:00",
   "night": {
    "has": true,
    "detail": "几乎每个营业日均开放至 20:00-21:00，约 73% 雪道有灯光"
   },
   "crowd": {
    "peak": "高 — 经州际公路可直达密尔沃基（约 3 小时）、麦迪逊（约 2.3 小时）、明尼阿波利斯（约 3 小时），是威斯康星州最大雪场，26-27 新加入 Ikon 首年客流可能明显增加",
    "offpeak": "中",
    "tip": "26-27 新加入 Ikon（此前在 Epic），建议周末尽量早到或改走平日"
   },
   "size": {
    "vertical_ft": 700,
    "acres": 400,
    "trails": 67,
    "lifts": 7,
    "summit_ft": 1942,
    "score": 60.2,
    "label": "中"
   },
   "website": "https://www.skigranitepeak.com"
  },
  "rank": 76
 },
 {
  "id": "littleswitzerland|WI",
  "name": "Little Switzerland",
  "state": "WI",
  "lat": 43.338,
  "lng": -88.2789,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "bonus",
    "note": "Bonus Mountain：完整 Ikon 免费 2 天，窗口取票；限制日12/26-30、1/16-17、2/13-14（26-27 新加入）",
    "base_excluded": true
   }
  ],
  "info": {
   "blackout": "Bonus Mountain 仅限完整 Ikon；限制日12/26-30、1/16-17、2/13-14（26-27 新加入）",
   "days_open": "每天",
   "hours": "周一至周四 16:00-21:30；周五 10:00-21:30；周六 9:00-21:30；周日 9:00-20:30（假期 9:00-21:30，平安夜 9:00-14:00，圣诞节休息）",
   "night": {
    "has": true,
    "detail": "平日 16:00 起即为夜滑时段，至 21:30（周日 20:30）"
   },
   "crowd": {
    "peak": "高 — 距密尔沃基约 30 英里，雪场不大，26-27 新加入 Ikon 且正更换两条新缆车，容量/人流可能有变化",
    "offpeak": "中",
    "tip": "2026-27 雪季在更换 1、2 号缆车（新 Skytrac 四人高速缆车），实际运力请以官网公告为准"
   },
   "size": {
    "vertical_ft": 200,
    "acres": 50,
    "trails": 16,
    "summit_ft": 1269,
    "score": 12.7,
    "label": "迷你"
   },
   "website": "https://littleswitz.com"
  },
  "rank": 145
 },
 {
  "id": "nordic|WI",
  "name": "Nordic Mountain",
  "state": "WI",
  "lat": 44.1214,
  "lng": -89.1812,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "bonus",
    "note": "Bonus Mountain：完整 Ikon 免费 2 天，窗口取票；限制日12/26-30、1/16-17、2/13-14（26-27 新加入）",
    "base_excluded": true
   }
  ],
  "info": {
   "blackout": "Bonus Mountain 仅限完整 Ikon；限制日12/26-30、1/16-17、2/13-14（26-27 新加入）",
   "days_open": "每天",
   "hours": "周一至周四 16:30-21:30；周五 10:00-21:30；周六 9:00-21:30；周日 9:00-20:30（假期 9:00-21:30）",
   "night": {
    "has": true,
    "detail": "平日 16:30 起、周末全天均至 21:30（周日 20:30）；另有周三周四不限次夜间雪圈"
   },
   "crowd": {
    "peak": "低 — 位置较偏（Wild Rose, WI），距密尔沃基/麦迪逊均 2 小时以上，以本地家庭客为主",
    "offpeak": "低",
    "tip": "雪道/缆车数量官网未公布具体数字，出行前可致电确认容量"
   },
   "size": {
    "vertical_ft": 265,
    "acres": 60,
    "summit_ft": 1137,
    "score": 11.8,
    "label": "迷你"
   },
   "website": "https://www.nordicmountain.com"
  },
  "rank": 137
 },
 {
  "id": "wilmot|WI",
  "name": "Wilmot Mountain",
  "state": "WI",
  "lat": 42.5,
  "lng": -88.1889,
  "region": "us-midwest",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic / Epic Local 无限次无限制日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "无（Epic / Epic Local 中西部雪场均无限制日，也无需预约）",
   "days_open": "每天",
   "hours": "周一至周五 10:00-21:00；周六周日 9:00-21:00",
   "night": {
    "has": true,
    "detail": "100% 雪道有灯光，是中西部最大全场夜滑雪场之一，至 21:00"
   },
   "crowd": {
    "peak": "高 — 地处威斯康星/伊利诺伊州界，距芝加哥约 1 小时、密尔沃基约 40 分钟，同时覆盖两大都会区",
    "offpeak": "中",
    "tip": "横跨两大都会区客源，周末与芝加哥假期出行高峰尤其拥挤"
   },
   "size": {
    "vertical_ft": 190,
    "acres": 120,
    "trails": 25,
    "lifts": 10,
    "summit_ft": 960,
    "score": 20.3,
    "label": "小"
   },
   "website": "https://www.wilmotmountain.com"
  },
  "rank": 103
 },
 {
  "id": "arapahoebasin|CO",
  "name": "Arapahoe Basin",
  "state": "CO",
  "lat": 39.6417,
  "lng": -105.8717,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "unlimited",
    "note": "Ikon 无限次；Base 无限次但有限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 完整票无限制日；Base/Session 若包含该雪场则有限制日：12/26-30、1/16-17、2/13-14",
   "size": {
    "vertical_ft": 2530,
    "acres": 1428,
    "trails": 145,
    "lifts": 9,
    "summit_ft": 13050,
    "score": 168.1,
    "label": "超大"
   },
   "website": "https://www.arapahoebasin.com"
  },
  "rank": 66
 },
 {
  "id": "aspensnowmass|CO",
  "name": "Aspen Snowmass",
  "state": "CO",
  "lat": 39.1956,
  "lng": -106.9513,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天（Aspen Mountain / Aspen Highlands / Buttermilk / Snowmass 四山通用）；Base 仅 Snowmass 可用 5 天，另三山 Base 不含；限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   },
   {
    "pass": "MC",
    "access": "limited",
    "note": "2 天免费 + 额外天数 5 折；限制日：无；无需预约",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 完整票无限制日；Base/Session 若包含该雪场则有限制日：12/26-30、1/16-17、2/13-14；Base 仅含 Snowmass 一山，另三山（Aspen Mountain / Aspen Highlands / Buttermilk）Base 不含；以下规模数字为 Snowmass 本身，非四山合计",
   "size": {
    "vertical_ft": 4406,
    "acres": 3362,
    "trails": 94,
    "lifts": 16,
    "summit_ft": 12510,
    "score": 253.6,
    "label": "超大"
   },
   "website": "https://www.aspensnowmass.com"
  },
  "rank": 48
 },
 {
  "id": "beavercreek|CO",
  "name": "Beaver Creek",
  "state": "CO",
  "lat": 39.604,
  "lng": -106.517,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic 无限次无限制日；Epic Local 高峰日不可用（11/27-28、12/26-31、1/16、2/13-14）",
    "base_excluded": true
   }
  ],
  "info": {
   "blackout": "Epic 无限制日；Epic Local 若包含该雪场则高峰日不可用（11/27-28、12/26-31、1/16、2/13-14）",
   "size": {
    "vertical_ft": 3340,
    "acres": 2082,
    "trails": 150,
    "lifts": 25,
    "summit_ft": 11440,
    "score": 210.3,
    "label": "超大"
   },
   "website": "https://www.beavercreek.com"
  },
  "rank": 61
 },
 {
  "id": "breckenridge|CO",
  "name": "Breckenridge",
  "state": "CO",
  "lat": 39.48,
  "lng": -106.067,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic / Epic Local 均无限次，无限制日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Epic / Epic Local 均无限制日",
   "size": {
    "vertical_ft": 3398,
    "acres": 2908,
    "trails": 187,
    "lifts": 34,
    "summit_ft": 12998,
    "score": 267.2,
    "label": "超大"
   },
   "website": "https://www.breckenridge.com"
  },
  "rank": 53
 },
 {
  "id": "copper|CO",
  "name": "Copper Mountain",
  "state": "CO",
  "lat": 39.5017,
  "lng": -106.1564,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "unlimited",
    "note": "Ikon 无限次；Base 无限次但有限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 完整票无限制日；Base/Session 若包含该雪场则有限制日：12/26-30、1/16-17、2/13-14",
   "size": {
    "vertical_ft": 2738,
    "acres": 2490,
    "trails": 140,
    "lifts": 24,
    "summit_ft": 12441,
    "score": 216.7,
    "label": "超大"
   },
   "website": "https://www.coppercolorado.com"
  },
  "rank": 59
 },
 {
  "id": "crestedbutte|CO",
  "name": "Crested Butte",
  "state": "CO",
  "lat": 38.8997,
  "lng": -106.9652,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic / Epic Local 均无限次，无限制日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Epic / Epic Local 均无限制日",
   "size": {
    "vertical_ft": 2812,
    "acres": 1547,
    "trails": 121,
    "lifts": 12,
    "summit_ft": 12162,
    "score": 165.0,
    "label": "超大"
   },
   "website": "https://www.skicb.com"
  },
  "rank": 64
 },
 {
  "id": "eldora|CO",
  "name": "Eldora Mountain Resort",
  "state": "CO",
  "lat": 39.9375,
  "lng": -105.5836,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "unlimited",
    "note": "Ikon 无限次；Base 无限次但有限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 完整票无限制日；Base/Session 若包含该雪场则有限制日：12/26-30、1/16-17、2/13-14",
   "size": {
    "vertical_ft": 1240,
    "acres": 680,
    "trails": 53,
    "lifts": 9,
    "summit_ft": 10600,
    "score": 72.5,
    "label": "中"
   },
   "website": "https://www.eldora.com"
  },
  "rank": 71
 },
 {
  "id": "keystone|CO",
  "name": "Keystone",
  "state": "CO",
  "lat": 39.605,
  "lng": -105.954,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic / Epic Local 均无限次，无限制日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Epic / Epic Local 均无限制日",
   "size": {
    "vertical_ft": 3128,
    "acres": 3148,
    "trails": 128,
    "lifts": 20,
    "summit_ft": 12408,
    "score": 245.4,
    "label": "超大"
   },
   "website": "https://www.keystoneresort.com"
  },
  "rank": 50
 },
 {
  "id": "monarch|CO",
  "name": "Monarch Mountain",
  "state": "CO",
  "lat": 38.5124,
  "lng": -106.332,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Snow",
    "access": "limited",
    "note": "仅 Snow Pass 2 天（不在 Triple Play）",
    "base_excluded": false
   }
  ],
  "rank": 172
 },
 {
  "id": "steamboat|CO",
  "name": "Steamboat",
  "state": "CO",
  "lat": 40.459,
  "lng": -106.803,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "unlimited",
    "note": "Ikon 无限次；Base 仅 5 天，且有限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 完整票无限制日；Base/Session 若包含该雪场则有限制日：12/26-30、1/16-17、2/13-14",
   "size": {
    "vertical_ft": 3668,
    "acres": 3741,
    "trails": 170,
    "lifts": 24,
    "summit_ft": 10568,
    "score": 300.0,
    "label": "超大"
   },
   "website": "https://www.steamboat.com"
  },
  "rank": 46
 },
 {
  "id": "telluride|CO",
  "name": "Telluride",
  "state": "CO",
  "lat": 37.9375,
  "lng": -107.8123,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "limited",
    "note": "独立雪场，Epic 合作伙伴（非 Vail 自营）；完整 Epic 最多 7 天，高峰日限制日（11/27-28、12/26-31、1/16、2/13-14）；Epic Local / Epic 1-3 日票完全不含",
    "base_excluded": true
   }
  ],
  "info": {
   "blackout": "独立雪场（非 Vail 自营）；完整 Epic 最多 7 天，高峰日限制日：11/27-28、12/26-31、1/16、2/13-14；Epic Local 完全不含",
   "size": {
    "vertical_ft": 4425,
    "acres": 2000,
    "trails": 148,
    "lifts": 17,
    "summit_ft": 13150,
    "score": 218.5,
    "label": "超大"
   },
   "website": "https://www.tellurideskiresort.com"
  },
  "rank": 62
 },
 {
  "id": "vail|CO",
  "name": "Vail",
  "state": "CO",
  "lat": 39.639,
  "lng": -106.374,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic 无限次无限制日；Epic Local 高峰日不可用（11/27-28、12/26-31、1/16、2/13-14）",
    "base_excluded": true
   }
  ],
  "info": {
   "blackout": "Epic 无限制日；Epic Local 若包含该雪场则高峰日不可用（11/27-28、12/26-31、1/16、2/13-14）",
   "size": {
    "vertical_ft": 3450,
    "acres": 5317,
    "trails": 195,
    "lifts": 31,
    "summit_ft": 11570,
    "score": 382.0,
    "label": "超大"
   },
   "website": "https://www.vail.com"
  },
  "rank": 42
 },
 {
  "id": "winterpark|CO",
  "name": "Winter Park Resort",
  "state": "CO",
  "lat": 39.8869,
  "lng": -105.7625,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "unlimited",
    "note": "Ikon 无限次；Base 无限次但有限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 完整票无限制日；Base/Session 若包含该雪场则有限制日：12/26-30、1/16-17、2/13-14",
   "size": {
    "vertical_ft": 3060,
    "acres": 3081,
    "trails": 167,
    "lifts": 23,
    "summit_ft": 12060,
    "score": 261.1,
    "label": "超大"
   },
   "website": "https://www.winterparkresort.com"
  },
  "rank": 51
 },
 {
  "id": "schweitzer|ID",
  "name": "Schweitzer",
  "state": "ID",
  "lat": 48.3665,
  "lng": -116.6226,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "unlimited",
    "note": "Ikon 无限次；Base 仅 5 天，且有限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 完整票无限制日；Base/Session 若包含该雪场则有限制日：12/26-30、1/16-17、2/13-14",
   "size": {
    "vertical_ft": 2400,
    "acres": 2900,
    "trails": 92,
    "lifts": 7,
    "summit_ft": 6400,
    "score": 207.4,
    "label": "超大"
   },
   "website": "https://www.schweitzer.com"
  },
  "rank": 54
 },
 {
  "id": "sunvalley|ID",
  "name": "Sun Valley",
  "state": "ID",
  "lat": 43.6806,
  "lng": -114.3428,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天；仅限完整 Ikon，Base 不含",
    "base_excluded": true
   },
   {
    "pass": "MC",
    "access": "limited",
    "note": "2 天免费 + 额外天数 5 折；限制日：无；无需预约",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "完整 Ikon 7 天无限制日；Base 不含；MC 无限制日",
   "size": {
    "vertical_ft": 3400,
    "acres": 2563,
    "trails": 121,
    "lifts": 18,
    "summit_ft": 9150,
    "score": 218.5,
    "label": "超大"
   },
   "website": "https://www.sunvalley.com"
  },
  "rank": 56
 },
 {
  "id": "tamarack|ID",
  "name": "Tamarack Resort",
  "state": "ID",
  "lat": 44.6711,
  "lng": -116.1231,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "bonus",
    "note": "Bonus Mountain：完整 Ikon 免费 2 天；限制日12/26-30、1/16-17、2/13-14",
    "base_excluded": true
   }
  ],
  "info": {
   "blackout": "Bonus Mountain 仅限完整 Ikon；限制日12/26-30、1/16-17、2/13-14",
   "size": {
    "vertical_ft": 2760,
    "acres": 1610,
    "trails": 58,
    "lifts": 7,
    "summit_ft": 7660,
    "score": 135.7,
    "label": "超大"
   },
   "website": "https://www.tamarackidaho.com"
  },
  "rank": 63
 },
 {
  "id": "bigsky|MT",
  "name": "Big Sky Resort",
  "state": "MT",
  "lat": 45.2784,
  "lng": -111.421,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天 / Base 5 天；缆车（Lone Peak Tram）任何级别均不含；限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   },
   {
    "pass": "MC",
    "access": "limited",
    "note": "2 天免费 + 额外天数 5 折；限制日：无；无需预约",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 完整票无限制日；Base/Session 若包含该雪场则有限制日：12/26-30、1/16-17、2/13-14；Lone Peak Tram 任何级别均不含",
   "size": {
    "vertical_ft": 4350,
    "acres": 5850,
    "trails": 300,
    "lifts": 38,
    "summit_ft": 11166,
    "score": 469.6,
    "label": "超大"
   },
   "website": "https://www.bigskyresort.com"
  },
  "rank": 41
 },
 {
  "id": "taosvalley|NM",
  "name": "Taos Ski Valley",
  "state": "NM",
  "lat": 36.5947,
  "lng": -105.4495,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天 / Base 5 天；Base限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   },
   {
    "pass": "MC",
    "access": "limited",
    "note": "2 天免费 + 额外天数 5 折；限制日：无；需预约",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 完整票无限制日；Base/Session 若包含该雪场则有限制日：12/26-30、1/16-17、2/13-14；MC 无限制日",
   "size": {
    "vertical_ft": 3281,
    "acres": 1294,
    "trails": 110,
    "lifts": 14,
    "summit_ft": 12481,
    "score": 153.5,
    "label": "超大"
   },
   "website": "https://www.skitaos.com"
  },
  "rank": 67
 },
 {
  "id": "alta|UT",
  "name": "Alta Ski Area",
  "state": "UT",
  "lat": 40.5893,
  "lng": -111.6388,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天（与 Snowbird 共用）；仅限完整 Ikon，Base 不含",
    "base_excluded": true
   },
   {
    "pass": "MC",
    "access": "limited",
    "note": "2 天免费 + 额外天数 5 折；限制日：无；无需预约",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "完整 Ikon 7 天（与 Snowbird 共用），无限制日；Base 不含；MC 无限制日",
   "size": {
    "vertical_ft": 2538,
    "acres": 2614,
    "trails": 118,
    "lifts": 8,
    "summit_ft": 11068,
    "score": 209.0,
    "label": "超大"
   },
   "website": "https://www.alta.com"
  },
  "rank": 55
 },
 {
  "id": "brighton|UT",
  "name": "Brighton",
  "state": "UT",
  "lat": 40.6,
  "lng": -111.5833,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天 / Base 5 天；Base限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 完整票无限制日；Base/Session 若包含该雪场则有限制日：12/26-30、1/16-17、2/13-14",
   "size": {
    "vertical_ft": 1750,
    "acres": 1050,
    "trails": 66,
    "summit_ft": 10750,
    "score": 102.0,
    "label": "大"
   },
   "website": "https://www.brightonresort.com"
  },
  "rank": 69
 },
 {
  "id": "deervalley|UT",
  "name": "Deer Valley Resort",
  "state": "UT",
  "lat": 40.6374,
  "lng": -111.4783,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天；仅限完整 Ikon，Base 不含；官网注明 Ikon 持卡人在 Deer Valley 无限制日；需预约",
    "base_excluded": true
   }
  ],
  "info": {
   "blackout": "完整 Ikon 7 天无限制日；Base 不含；需预约",
   "size": {
    "vertical_ft": 3040,
    "acres": 4000,
    "trails": 200,
    "score": 319.3,
    "label": "超大"
   },
   "website": "https://www.deervalley.com"
  },
  "rank": 45
 },
 {
  "id": "parkcity|UT",
  "name": "Park City",
  "state": "UT",
  "lat": 40.6539,
  "lng": -111.5094,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic 无限次无限制日；Epic Local 高峰日不可用（11/27-28、12/26-31、1/16、2/13-14）",
    "base_excluded": true
   }
  ],
  "info": {
   "blackout": "Epic 无限制日；Epic Local 若包含该雪场则高峰日不可用（11/27-28、12/26-31、1/16、2/13-14）",
   "size": {
    "vertical_ft": 3226,
    "acres": 7300,
    "trails": 341,
    "lifts": 41,
    "summit_ft": 10023,
    "score": 542.9,
    "label": "超大"
   },
   "website": "https://www.parkcitymountain.com"
  },
  "rank": 39
 },
 {
  "id": "snowbasin|UT",
  "name": "Snowbasin",
  "state": "UT",
  "lat": 41.2161,
  "lng": -111.8575,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天；仅限完整 Ikon，Base 不含",
    "base_excluded": true
   },
   {
    "pass": "MC",
    "access": "limited",
    "note": "2 天免费 + 额外天数 5 折；限制日：无；无需预约",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "完整 Ikon 7 天无限制日；Base 不含；MC 无限制日",
   "size": {
    "vertical_ft": 3000,
    "acres": 3000,
    "trails": 114,
    "lifts": 13,
    "score": 230.1,
    "label": "超大"
   },
   "website": "https://www.snowbasin.com"
  },
  "rank": 52
 },
 {
  "id": "snowbird|UT",
  "name": "Snowbird",
  "state": "UT",
  "lat": 40.5811,
  "lng": -111.6564,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天（与 Alta 共用）；Base 5 天（仅 Snowbird，不含 Alta）；限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   },
   {
    "pass": "MC",
    "access": "limited",
    "note": "2 天免费 + 额外天数 5 折；限制日：无；无需预约",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "完整 Ikon 7 天（与 Alta 共用）无限制日；Base 5 天（仅 Snowbird）有限制日：12/26-30、1/16-17、2/13-14；MC 无限制日",
   "size": {
    "vertical_ft": 3240,
    "acres": 2500,
    "trails": 169,
    "summit_ft": 11000,
    "score": 237.7,
    "label": "超大"
   },
   "website": "https://www.snowbird.com"
  },
  "rank": 57
 },
 {
  "id": "solitude|UT",
  "name": "Solitude Mountain Resort",
  "state": "UT",
  "lat": 40.6199,
  "lng": -111.5917,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "unlimited",
    "note": "Ikon 无限次；Base 无限次但有限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 完整票无限制日；Base/Session 若包含该雪场则有限制日：12/26-30、1/16-17、2/13-14",
   "size": {
    "vertical_ft": 2047,
    "trails": 65,
    "lifts": 8,
    "summit_ft": 10035,
    "score": 71.3,
    "label": "中"
   },
   "website": "https://www.solitudemountain.com"
  },
  "rank": 173
 },
 {
  "id": "grandtarghee|WY",
  "name": "Grand Targhee Resort",
  "state": "WY",
  "lat": 43.7904,
  "lng": -110.9597,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "MC",
    "access": "limited",
    "note": "2 天免费 + 额外天数 5 折；限制日：无；无需预约",
    "base_excluded": false
   }
  ],
  "rank": 174
 },
 {
  "id": "jacksonhole|WY",
  "name": "Jackson Hole Mountain Resort",
  "state": "WY",
  "lat": 43.5875,
  "lng": -110.8275,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天；仅限完整 Ikon，Base 不含；需预约",
    "base_excluded": true
   },
   {
    "pass": "MC",
    "access": "limited",
    "note": "2 天免费 + 额外天数 5 折；限制日：无；需预约",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "完整 Ikon 7 天无限制日；Base 不含；需预约；MC 无限制日但同样需预约",
   "size": {
    "vertical_ft": 4139,
    "acres": 2500,
    "trails": 133,
    "lifts": 15,
    "summit_ft": 10450,
    "score": 230.5,
    "label": "超大"
   },
   "website": "https://www.jacksonhole.com"
  },
  "rank": 58
 },
 {
  "id": "snowking|WY",
  "name": "Snow King Mountain",
  "state": "WY",
  "lat": 43.4752,
  "lng": -110.7609,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Snow",
    "access": "limited",
    "note": "仅 Snow Pass 2 天（不在 Triple Play）",
    "base_excluded": false
   }
  ],
  "rank": 175
 },
 {
  "id": "snowyrange|WY",
  "name": "Snowy Range Ski Area",
  "state": "WY",
  "lat": 41.3411,
  "lng": -106.1833,
  "region": "us-rockies",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "bonus",
    "note": "Bonus Mountain：完整 Ikon 免费 2 天；限制日12/26-30、1/16-17、2/13-14",
    "base_excluded": true
   }
  ],
  "info": {
   "blackout": "Bonus Mountain 仅限完整 Ikon；限制日12/26-30、1/16-17、2/13-14",
   "size": {
    "vertical_ft": 865,
    "acres": 250,
    "trails": 27,
    "lifts": 5,
    "summit_ft": 9663,
    "score": 35.3,
    "label": "小"
   },
   "website": "https://www.snowyrangeski.com"
  },
  "rank": 82
 },
 {
  "id": "alyeska|AK",
  "name": "Alyeska Resort",
  "state": "AK",
  "lat": 60.9706,
  "lng": -149.0983,
  "region": "us-west",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天 / Base 5 天；Base限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 完整票无限制日；Base/Session 若包含该雪场则有限制日：12/26-30、1/16-17、2/13-14",
   "size": {
    "vertical_ft": 2500,
    "trails": 73,
    "lifts": 8,
    "summit_ft": 2750,
    "score": 83.1,
    "label": "大"
   },
   "website": "https://www.alyeskaresort.com"
  },
  "rank": 176
 },
 {
  "id": "bigbear|CA",
  "name": "Big Bear Mountain Resort",
  "state": "CA",
  "lat": 34.2277,
  "lng": -116.8608,
  "region": "us-west",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "unlimited",
    "note": "Ikon 无限次；Base 无限次但有限制日：12/26-30、1/16-17、2/13-14（含 Bear Mountain + Snow Summit 两区）",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 完整票无限制日；Base/Session 若包含该雪场则有限制日：12/26-30、1/16-17、2/13-14（Bear Mountain + Snow Summit 两区合称；以下数字可能只反映其中一区，待核实）",
   "size": {
    "vertical_ft": 1665,
    "acres": 198,
    "trails": 24,
    "lifts": 12,
    "summit_ft": 8805,
    "score": 41.0,
    "label": "中"
   },
   "website": "https://www.bigbearmountainresort.com"
  },
  "rank": 90
 },
 {
  "id": "heavenly|CA",
  "name": "Heavenly",
  "state": "CA",
  "lat": 38.9353,
  "lng": -119.94,
  "region": "us-west",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic 无限次无限制日；Epic Local 高峰日不可用（11/27-28、12/26-31、1/16、2/13-14）；雪场跨加州/内华达州，主要门户在加州南湖塔霍一侧",
    "base_excluded": true
   }
  ],
  "info": {
   "blackout": "Epic 无限制日；Epic Local 若包含该雪场则高峰日不可用（11/27-28、12/26-31、1/16、2/13-14）；雪场跨加州/内华达州，主门户在加州南湖塔霍一侧",
   "size": {
    "vertical_ft": 3500,
    "acres": 4800,
    "trails": 97,
    "lifts": 28,
    "summit_ft": 10067,
    "score": 309.9,
    "label": "超大"
   },
   "website": "https://www.skiheavenly.com"
  },
  "rank": 43
 },
 {
  "id": "june|CA",
  "name": "June Mountain",
  "state": "CA",
  "lat": 37.7683,
  "lng": -119.0906,
  "region": "us-west",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "unlimited",
    "note": "Ikon 无限次；Base 无限次但有限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 完整票无限制日；Base/Session 若包含该雪场则有限制日：12/26-30、1/16-17、2/13-14",
   "size": {
    "vertical_ft": 2545,
    "acres": 1500,
    "trails": 41,
    "lifts": 7,
    "summit_ft": 10090,
    "score": 119.6,
    "label": "大"
   },
   "website": "https://www.junemountain.com"
  },
  "rank": 65
 },
 {
  "id": "kirkwood|CA",
  "name": "Kirkwood",
  "state": "CA",
  "lat": 38.676,
  "lng": -120.065,
  "region": "us-west",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic 无限次无限制日；Epic Local 高峰日不可用（11/27-28、12/26-31、1/16、2/13-14）",
    "base_excluded": true
   }
  ],
  "info": {
   "blackout": "Epic 无限制日；Epic Local 若包含该雪场则高峰日不可用（11/27-28、12/26-31、1/16、2/13-14）",
   "size": {
    "vertical_ft": 2000,
    "acres": 2300,
    "trails": 86,
    "lifts": 13,
    "summit_ft": 9805,
    "score": 172.1,
    "label": "超大"
   },
   "website": "https://www.kirkwood.com"
  },
  "rank": 60
 },
 {
  "id": "mammoth|CA",
  "name": "Mammoth Mountain",
  "state": "CA",
  "lat": 37.6306,
  "lng": -119.0325,
  "region": "us-west",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "unlimited",
    "note": "Ikon 无限次；Base 无限次但有限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 完整票无限制日；Base/Session 若包含该雪场则有限制日：12/26-30、1/16-17、2/13-14",
   "size": {
    "vertical_ft": 3100,
    "acres": 3500,
    "summit_ft": 11059,
    "score": 394.4,
    "label": "超大"
   },
   "website": "https://www.mammothmountain.com"
  },
  "rank": 47
 },
 {
  "id": "northstar|CA",
  "name": "Northstar",
  "state": "CA",
  "lat": 39.264,
  "lng": -120.125,
  "region": "us-west",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic 无限次无限制日；Epic Local 高峰日不可用（11/27-28、12/26-31、1/16、2/13-14）",
    "base_excluded": true
   }
  ],
  "info": {
   "blackout": "Epic 无限制日；Epic Local 若包含该雪场则高峰日不可用（11/27-28、12/26-31、1/16、2/13-14）",
   "size": {
    "vertical_ft": 2280,
    "acres": 3170,
    "trails": 100,
    "lifts": 19,
    "summit_ft": 8610,
    "score": 222.3,
    "label": "超大"
   },
   "website": "https://www.northstarcalifornia.com"
  },
  "rank": 49
 },
 {
  "id": "palisadestahoe|CA",
  "name": "Palisades Tahoe",
  "state": "CA",
  "lat": 39.1969,
  "lng": -120.2358,
  "region": "us-west",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "unlimited",
    "note": "Ikon 无限次；Base 无限次但有限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 完整票无限制日；Base/Session 若包含该雪场则有限制日：12/26-30、1/16-17、2/13-14",
   "size": {
    "vertical_ft": 2850,
    "acres": 6000,
    "trails": 270,
    "lifts": 44,
    "summit_ft": 9050,
    "score": 443.5,
    "label": "超大"
   },
   "website": "https://www.palisadestahoe.com"
  },
  "rank": 40
 },
 {
  "id": "sierraattahoe|CA",
  "name": "Sierra-at-Tahoe",
  "state": "CA",
  "lat": 38.8002,
  "lng": -120.0806,
  "region": "us-west",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天 / Base 5 天；Base限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 完整票无限制日；Base/Session 若包含该雪场则有限制日：12/26-30、1/16-17、2/13-14",
   "size": {
    "vertical_ft": 2212,
    "trails": 46,
    "lifts": 12,
    "summit_ft": 8852,
    "score": 61.9,
    "label": "中"
   },
   "website": "https://www.sierraattahoe.com"
  },
  "rank": 177
 },
 {
  "id": "snowvalley|CA",
  "name": "Snow Valley",
  "state": "CA",
  "lat": 34.2234,
  "lng": -117.0374,
  "region": "us-west",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "unlimited",
    "note": "Ikon 无限次；Base 无限次但有限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 完整票无限制日；Base/Session 若包含该雪场则有限制日：12/26-30、1/16-17、2/13-14",
   "size": {
    "vertical_ft": 1041,
    "acres": 240,
    "trails": 29,
    "lifts": 12,
    "summit_ft": 7841,
    "score": 38.0,
    "label": "小"
   },
   "website": "https://www.snow-valley.com"
  },
  "rank": 85
 },
 {
  "id": "sugar|CA",
  "name": "Sugar Bowl",
  "state": "CA",
  "lat": 39.3028,
  "lng": -120.3347,
  "region": "us-west",
  "kind": "alpine",
  "passes": [
   {
    "pass": "MC",
    "access": "limited",
    "note": "2 天免费 + 额外天数 5 折；限制日：无；无需预约",
    "base_excluded": false
   }
  ],
  "rank": 178
 },
 {
  "id": "bachelor|OR",
  "name": "Mt. Bachelor",
  "state": "OR",
  "lat": 44.003,
  "lng": -121.677,
  "region": "us-west",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天 / Base 5 天；Base限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 完整票无限制日；Base/Session 若包含该雪场则有限制日：12/26-30、1/16-17、2/13-14",
   "size": {
    "vertical_ft": 3365,
    "acres": 4323,
    "trails": 101,
    "lifts": 12,
    "summit_ft": 9065,
    "score": 288.5,
    "label": "超大"
   },
   "website": "https://www.mtbachelor.com"
  },
  "rank": 44
 },
 {
  "id": "crystal|WA",
  "name": "Crystal Mountain",
  "state": "WA",
  "lat": 46.9333,
  "lng": -121.4833,
  "region": "us-west",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "unlimited",
    "note": "Ikon 无限次；Base 仅 5 天，且有限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 完整票无限制日；Base/Session 若包含该雪场则有限制日：12/26-30、1/16-17、2/13-14",
   "size": {
    "vertical_ft": 3100,
    "trails": 57,
    "lifts": 11,
    "summit_ft": 7012,
    "score": 82.1,
    "label": "大"
   },
   "website": "https://www.crystalmountainresort.com"
  },
  "rank": 179
 },
 {
  "id": "stevenspass|WA",
  "name": "Stevens Pass",
  "state": "WA",
  "lat": 47.7447,
  "lng": -121.089,
  "region": "us-west",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "unlimited",
    "note": "Vail 自营；Epic / Epic Local 均无限次，无限制日",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Epic / Epic Local 均无限制日",
   "size": {
    "vertical_ft": 1784,
    "acres": 1125,
    "trails": 37,
    "lifts": 10,
    "summit_ft": 5845,
    "score": 91.3,
    "label": "大"
   },
   "website": "https://www.stevenspass.com"
  },
  "rank": 68
 },
 {
  "id": "summitatsnoqualmie|WA",
  "name": "The Summit at Snoqualmie",
  "state": "WA",
  "lat": 47.4239,
  "lng": -121.4161,
  "region": "us-west",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天 / Base 5 天；Base限制日：12/26-30、1/16-17、2/13-14",
    "base_excluded": false
   }
  ],
  "info": {
   "blackout": "Ikon 完整票无限制日；Base/Session 若包含该雪场则有限制日：12/26-30、1/16-17、2/13-14；由 4 个相连分区组成（Summit West/Central/East、Alpental），规模数字为合并估算，未按分区拆分",
   "size": {
    "trails": 62,
    "score": 62.0,
    "label": "中"
   },
   "website": "https://www.summitatsnoqualmie.com"
  },
  "rank": 180
 },
 {
  "id": "marble|NL",
  "name": "Marble Mountain",
  "state": "NL",
  "lat": 48.9489,
  "lng": -57.8298,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "rank": 181
 },
 {
  "id": "smokey|NL",
  "name": "Smokey Mountain Ski Club",
  "state": "NL",
  "lat": 52.9785,
  "lng": -66.9213,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "rank": 182
 },
 {
  "id": "martock|NS",
  "name": "Ski Martock",
  "state": "NS",
  "lat": 44.9346,
  "lng": -64.165,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Snow",
    "access": "limited",
    "note": "Snow Pass 2 天 + Triple Play",
    "base_excluded": false
   }
  ],
  "rank": 183
 },
 {
  "id": "blue|ON",
  "name": "Blue Mountain",
  "state": "ON",
  "lat": 44.5017,
  "lng": -80.3164,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "unlimited",
    "note": "Ikon 无限次；Base 无限次但有限制日",
    "base_excluded": false
   }
  ],
  "rank": 184
 },
 {
  "id": "calabogiepeaks|ON",
  "name": "Calabogie Peaks Resort",
  "state": "ON",
  "lat": 45.269,
  "lng": -76.7869,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "rank": 185
 },
 {
  "id": "hardwoodbike|ON",
  "name": "Hardwood Ski and Bike",
  "state": "ON",
  "lat": 44.5234,
  "lng": -79.6063,
  "region": "ca-east",
  "kind": "xc",
  "passes": [
   {
    "pass": "Indy",
    "access": "bonus",
    "note": "越野滑雪（XC）合作点：Indy XC Pass 可用，Base/Indy+ 含有限 XC 天数; 需预约",
    "base_excluded": false
   }
  ]
 },
 {
  "id": "hockleyvalley|ON",
  "name": "Hockley Valley Resort",
  "state": "ON",
  "lat": 43.9777,
  "lng": -80.0471,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "rank": 186
 },
 {
  "id": "lochlomond|ON",
  "name": "Loch Lomond",
  "state": "ON",
  "lat": 48.2938,
  "lng": -89.3469,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "rank": 187
 },
 {
  "id": "mountbaldy|ON",
  "name": "Mount Baldy Ski Area",
  "state": "ON",
  "lat": 48.526,
  "lng": -89.128,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "rank": 188
 },
 {
  "id": "bromont|QC",
  "name": "Bromont",
  "state": "QC",
  "lat": 45.3034,
  "lng": -72.638,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Snow",
    "access": "bonus",
    "note": "仅 Snow Triple Play（2026-27 新增）",
    "base_excluded": false
   },
   {
    "pass": "MC",
    "access": "limited",
    "note": "2 天免费 + 额外天数 5 折；限制日：无；无需预约，实体卡不能直刷，须到售票处凭确认邮件 + 证件办理可充值卡（押金 5 加元）；有夜场",
    "base_excluded": false
   }
  ],
  "rank": 189
 },
 {
  "id": "campfortune|QC",
  "name": "Camp Fortune",
  "state": "QC",
  "lat": 45.5108,
  "lng": -75.8435,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "rank": 190
 },
 {
  "id": "vorlage|QC",
  "name": "Centre Vorlage",
  "state": "QC",
  "lat": 45.6456,
  "lng": -75.9382,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "rank": 191
 },
 {
  "id": "destinationowlshead|QC",
  "name": "Destination Owl's Head",
  "state": "QC",
  "lat": 45.0587,
  "lng": -72.311,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; Base限制日：圣诞/新年",
    "base_excluded": false
   }
  ],
  "rank": 192
 },
 {
  "id": "lemassifdecharlevoix|QC",
  "name": "Le Massif de Charlevoix",
  "state": "QC",
  "lat": 47.286,
  "lng": -70.57,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "limited",
    "note": "Ikon 7 天 / Base 5 天",
    "base_excluded": false
   },
   {
    "pass": "MC",
    "access": "limited",
    "note": "2 天免费 + 额外天数 5 折；限制日：无；预约可选（提前 72 小时邮件 mountaincollective@lemassif.com），须到山顶售票处凭卡/确认邮件 + 证件领取可充值卡",
    "base_excluded": false
   }
  ],
  "rank": 193
 },
 {
  "id": "massifdusud|QC",
  "name": "Massif du Sud",
  "state": "QC",
  "lat": 46.6215,
  "lng": -70.4897,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "rank": 194
 },
 {
  "id": "montrigaud|QC",
  "name": "Mont Rigaud",
  "state": "QC",
  "lat": 45.4635,
  "lng": -74.3352,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "rank": 195
 },
 {
  "id": "montsutton|QC",
  "name": "Mont Sutton",
  "state": "QC",
  "lat": 45.1046,
  "lng": -72.5613,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; Base 部分限制日(12/27-28, 2 月多数周末, 3/1-3/7/27)",
    "base_excluded": false
   }
  ],
  "rank": 196
 },
 {
  "id": "montedouard|QC",
  "name": "Mont-Edouard",
  "state": "QC",
  "lat": 48.2025,
  "lng": -70.2683,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "rank": 197
 },
 {
  "id": "montkanasuta|QC",
  "name": "Mont-Kanasuta",
  "state": "QC",
  "lat": 48.1866,
  "lng": -79.399,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; 26/27 新增",
    "base_excluded": false
   }
  ],
  "rank": 198
 },
 {
  "id": "montsainteanne|QC",
  "name": "Mont-Sainte-Anne",
  "state": "QC",
  "lat": 47.075,
  "lng": -70.9071,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "limited",
    "note": "合作雪场（RCR）；完整 Epic 与 Stoneham 等 RCR 雪场合计 7 天",
    "base_excluded": true
   }
  ],
  "rank": 199
 },
 {
  "id": "saintbruno|QC",
  "name": "Ski Saint-Bruno",
  "state": "QC",
  "lat": 45.5554,
  "lng": -73.3315,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）; 26/27 新增",
    "base_excluded": false
   }
  ],
  "rank": 200
 },
 {
  "id": "valleebleue|QC",
  "name": "Ski Vallee Bleue",
  "state": "QC",
  "lat": 46.0305,
  "lng": -74.206,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "rank": 201
 },
 {
  "id": "sommetedelweiss|QC",
  "name": "Sommet Edelweiss",
  "state": "QC",
  "lat": 45.573,
  "lng": -75.903,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Snow",
    "access": "bonus",
    "note": "仅 Snow Triple Play",
    "base_excluded": false
   }
  ],
  "rank": 202
 },
 {
  "id": "sommetgabriel|QC",
  "name": "Sommet Gabriel",
  "state": "QC",
  "lat": 45.94,
  "lng": -74.095,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Snow",
    "access": "bonus",
    "note": "仅 Snow Triple Play",
    "base_excluded": false
   }
  ],
  "rank": 203
 },
 {
  "id": "sommetmorinheights|QC",
  "name": "Sommet Morin Heights",
  "state": "QC",
  "lat": 45.893,
  "lng": -74.247,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Snow",
    "access": "bonus",
    "note": "仅 Snow Triple Play",
    "base_excluded": false
   }
  ],
  "rank": 204
 },
 {
  "id": "sommetolympia|QC",
  "name": "Sommet Olympia",
  "state": "QC",
  "lat": 45.9047,
  "lng": -74.136,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Snow",
    "access": "bonus",
    "note": "仅 Snow Triple Play",
    "base_excluded": false
   }
  ],
  "rank": 205
 },
 {
  "id": "sommetsaintsauveur|QC",
  "name": "Sommet Saint-Sauveur",
  "state": "QC",
  "lat": 45.8875,
  "lng": -74.1589,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Snow",
    "access": "bonus",
    "note": "仅 Snow Triple Play",
    "base_excluded": false
   }
  ],
  "rank": 206
 },
 {
  "id": "stoneham|QC",
  "name": "Stoneham",
  "state": "QC",
  "lat": 47.0275,
  "lng": -71.3744,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Epic",
    "access": "limited",
    "note": "合作雪场（RCR）；完整 Epic 与 Mont-Sainte-Anne 等合计 7 天",
    "base_excluded": true
   }
  ],
  "rank": 207
 },
 {
  "id": "tremblant|QC",
  "name": "Tremblant",
  "state": "QC",
  "lat": 46.2096,
  "lng": -74.5853,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Ikon",
    "access": "unlimited",
    "note": "Ikon 无限次；Base 无限次但有限制日",
    "base_excluded": false
   }
  ],
  "rank": 208
 },
 {
  "id": "valdirene|QC",
  "name": "Val d'Irene",
  "state": "QC",
  "lat": 48.4811,
  "lng": -67.5636,
  "region": "ca-east",
  "kind": "alpine",
  "passes": [
   {
    "pass": "Indy",
    "access": "limited",
    "note": "2 天（第 3 天 75 折）",
    "base_excluded": false
   }
  ],
  "rank": 209
 }
];

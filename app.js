const ATTRIBUTES = {
  LU5: ["合穴", "水穴"],
  LU6: ["郄穴"],
  LU7: ["絡穴", "八脈交会穴"],
  LU8: ["経穴", "金穴"],
  LU9: ["兪穴", "原穴", "土穴", "八会穴: 脈会"],
  LU10: ["栄穴", "火穴"],
  LU11: ["井穴", "木穴"],
  LI1: ["井穴", "金穴"],
  LI2: ["栄穴", "水穴"],
  LI3: ["兪穴", "木穴"],
  LI4: ["原穴"],
  LI5: ["経穴", "火穴"],
  LI6: ["絡穴"],
  LI7: ["郄穴"],
  LI11: ["合穴", "土穴"],
  ST1: ["要穴: 眼下"],
  ST25: ["大腸の募穴"],
  ST34: ["郄穴"],
  ST36: ["合穴", "土穴"],
  ST40: ["絡穴"],
  ST41: ["経穴", "火穴"],
  ST42: ["原穴"],
  ST43: ["兪穴", "木穴"],
  ST44: ["栄穴", "水穴"],
  ST45: ["井穴", "金穴"],
  SP1: ["井穴", "木穴"],
  SP2: ["栄穴", "火穴"],
  SP3: ["兪穴", "原穴", "土穴"],
  SP4: ["絡穴", "八脈交会穴"],
  SP5: ["経穴", "金穴"],
  SP6: ["三陰交"],
  SP8: ["郄穴"],
  SP9: ["合穴", "水穴"],
  SP21: ["大絡"],
  HT1: ["心経の始点"],
  HT3: ["合穴", "水穴"],
  HT4: ["経穴", "金穴"],
  HT5: ["絡穴"],
  HT6: ["郄穴"],
  HT7: ["兪穴", "原穴", "土穴"],
  HT8: ["栄穴", "火穴"],
  HT9: ["井穴", "木穴"],
  SI1: ["井穴", "金穴"],
  SI2: ["栄穴", "水穴"],
  SI3: ["兪穴", "木穴", "八脈交会穴"],
  SI4: ["原穴"],
  SI5: ["経穴", "火穴"],
  SI6: ["郄穴"],
  SI7: ["絡穴"],
  SI8: ["合穴", "土穴"],
  SI19: ["終点"],
  BL1: ["起始部"],
  BL11: ["八会穴: 骨会"],
  BL13: ["肺兪"],
  BL15: ["心兪"],
  BL18: ["肝兪"],
  BL20: ["脾兪"],
  BL21: ["胃兪"],
  BL23: ["腎兪"],
  BL25: ["大腸兪"],
  BL28: ["膀胱兪"],
  BL40: ["合穴", "土穴"],
  BL58: ["絡穴"],
  BL59: ["郄穴"],
  BL60: ["経穴", "火穴"],
  BL62: ["八脈交会穴"],
  BL64: ["原穴"],
  BL65: ["兪穴", "木穴"],
  BL66: ["栄穴", "水穴"],
  BL67: ["井穴", "金穴"]
};

const RAW_MERIDIANS = [
  {
    id: "LU",
    name: "手太陰肺経",
    short: "肺経",
    kana: "てたいいんはいけい",
    color: "#2f7d95",
    route: "胸から腕の内側を通り、親指へ向かう。",
    prefix: "LU",
    pointNames: [
      "中府",
      "雲門",
      "天府",
      "侠白",
      "尺沢",
      "孔最",
      "列缺",
      "経渠",
      "太淵",
      "魚際",
      "少商"
    ]
  },
  {
    id: "LI",
    name: "手陽明大腸経",
    short: "大腸経",
    kana: "てようめいだいちょうけい",
    color: "#c45a3a",
    route: "人差し指から腕の外側、肩、顔へ向かう。",
    prefix: "LI",
    pointNames: [
      "商陽",
      "二間",
      "三間",
      "合谷",
      "陽渓",
      "偏歴",
      "温溜",
      "下廉",
      "上廉",
      "手三里",
      "曲池",
      "肘髎",
      "手五里",
      "臂臑",
      "肩髃",
      "巨骨",
      "天鼎",
      "扶突",
      "禾髎",
      "迎香"
    ]
  },
  {
    id: "ST",
    name: "足陽明胃経",
    short: "胃経",
    kana: "あしようめいいけい",
    color: "#b98719",
    route: "顔から胸腹部、脚の前面を下り、足の第2趾へ向かう。",
    prefix: "ST",
    pointNames: [
      "承泣",
      "四白",
      "巨髎",
      "地倉",
      "大迎",
      "頬車",
      "下関",
      "頭維",
      "人迎",
      "水突",
      "気舎",
      "欠盆",
      "気戸",
      "庫房",
      "屋翳",
      "膺窓",
      "乳中",
      "乳根",
      "不容",
      "承満",
      "梁門",
      "関門",
      "太乙",
      "滑肉門",
      "天枢",
      "外陵",
      "大巨",
      "水道",
      "帰来",
      "気衝",
      "髀関",
      "伏兎",
      "陰市",
      "梁丘",
      "犢鼻",
      "足三里",
      "上巨虚",
      "条口",
      "下巨虚",
      "豊隆",
      "解渓",
      "衝陽",
      "陥谷",
      "内庭",
      "厲兌"
    ]
  },
  {
    id: "SP",
    name: "足太陰脾経",
    short: "脾経",
    kana: "あしたいいんひけい",
    color: "#7b6fc2",
    route: "足の内側から脚の内側、腹胸部を上がる。",
    prefix: "SP",
    pointNames: [
      "隠白",
      "大都",
      "太白",
      "公孫",
      "商丘",
      "三陰交",
      "漏谷",
      "地機",
      "陰陵泉",
      "血海",
      "箕門",
      "衝門",
      "府舎",
      "腹結",
      "大横",
      "腹哀",
      "食竇",
      "天渓",
      "胸郷",
      "周栄",
      "大包"
    ]
  },
  {
    id: "HT",
    name: "手少陰心経",
    short: "心経",
    kana: "てしょういんしんけい",
    color: "#d43d51",
    route: "腋窩中央から腕の内側を通り、小指へ向かう。",
    prefix: "HT",
    pointNames: ["極泉", "青霊", "少海", "霊道", "通里", "陰郄", "神門", "少府", "少衝"]
  },
  {
    id: "SI",
    name: "手太陽小腸経",
    short: "小腸経",
    kana: "てたいようしょうちょうけい",
    color: "#15803d",
    route: "小指から腕の後面、肩甲部、顔へ向かう。",
    prefix: "SI",
    pointNames: [
      "少沢",
      "前谷",
      "後渓",
      "腕骨",
      "陽谷",
      "養老",
      "支正",
      "小海",
      "肩貞",
      "臑兪",
      "天宗",
      "秉風",
      "曲垣",
      "肩外兪",
      "肩中兪",
      "天窓",
      "天容",
      "顴髎",
      "聴宮"
    ]
  },
  {
    id: "BL",
    name: "足太陽膀胱経",
    short: "膀胱経",
    kana: "あしたいようぼうこうけい",
    color: "#2563eb",
    route: "目頭から頭、背部、脚の後面を下り、小趾へ向かう。",
    prefix: "BL",
    pointNames: [
      "睛明",
      "攅竹",
      "眉衝",
      "曲差",
      "五処",
      "承光",
      "通天",
      "絡却",
      "玉枕",
      "天柱",
      "大杼",
      "風門",
      "肺兪",
      "厥陰兪",
      "心兪",
      "督兪",
      "膈兪",
      "肝兪",
      "胆兪",
      "脾兪",
      "胃兪",
      "三焦兪",
      "腎兪",
      "気海兪",
      "大腸兪",
      "関元兪",
      "小腸兪",
      "膀胱兪",
      "中膂兪",
      "白環兪",
      "上髎",
      "次髎",
      "中髎",
      "下髎",
      "会陽",
      "承扶",
      "殷門",
      "浮郄",
      "委陽",
      "委中",
      "附分",
      "魄戸",
      "膏肓",
      "神堂",
      "譩譆",
      "膈関",
      "魂門",
      "陽綱",
      "意舎",
      "胃倉",
      "肓門",
      "志室",
      "胞肓",
      "秩辺",
      "合陽",
      "承筋",
      "承山",
      "飛揚",
      "跗陽",
      "崑崙",
      "僕参",
      "申脈",
      "金門",
      "京骨",
      "束骨",
      "足通谷",
      "至陰"
    ]
  }
];

const IMPORTANT_LOCATIONS = {
  HT1: "腋窩中央。心経の始点。",
  HT3: "肘窩横紋の内側端付近。",
  HT5: "手関節横紋の上方1寸、尺側。",
  HT7: "手関節前面横紋、尺側手根屈筋腱の橈側。",
  HT9: "小指末節橈側、爪甲角の近く。",
  LU1: "前胸部、第1肋間の高さ。",
  LU5: "肘窩横紋上、上腕二頭筋腱の橈側。",
  LU7: "手関節掌側横紋の上方1寸5分。",
  LU9: "手関節掌側横紋、橈骨動脈拍動部。",
  LI4: "手背、第2中手骨中点の橈側。",
  LI11: "肘を曲げたとき、肘窩横紋の外側端。",
  LI20: "鼻翼外縁中点と同じ高さ、鼻唇溝中。",
  ST1: "瞳孔の直下、眼窩下縁。",
  ST25: "臍中央の外方2寸。",
  ST36: "犢鼻の下方3寸、前脛骨筋上。",
  ST40: "外果尖の上方8寸、前脛骨筋の外側。",
  SP3: "第1中足指節関節の近位陥凹部。",
  SP6: "内果尖の上方3寸、脛骨内側縁の後際。",
  SP9: "脛骨内側顆下縁と脛骨内側縁の陥凹部。",
  SI3: "手を握ったとき、第5中手指節関節の近位端。",
  SI8: "肘頭と上腕骨内側上顆の間の陥凹部。",
  SI11: "肩甲骨上、棘下窩中央。",
  SI19: "耳珠前方、下顎骨関節突起後縁。",
  BL1: "内眼角の内上方。",
  BL10: "後頭部、僧帽筋外縁の陥凹部。",
  BL13: "第3胸椎棘突起下縁と同じ高さ、後正中線外方1寸5分。",
  BL15: "第5胸椎棘突起下縁と同じ高さ、後正中線外方1寸5分。",
  BL20: "第11胸椎棘突起下縁と同じ高さ、後正中線外方1寸5分。",
  BL23: "第2腰椎棘突起下縁と同じ高さ、後正中線外方1寸5分。",
  BL40: "膝窩横紋の中央。",
  BL60: "外果尖とアキレス腱の間の陥凹部。",
  BL67: "足の小趾外側、爪甲角の近く。"
};

const ROUTES = {
  LU: {
    view: "front",
    points: [
      [40, 28],
      [33, 34],
      [28, 43],
      [24, 55],
      [20, 70],
      [13, 84]
    ]
  },
  LI: {
    view: "front",
    points: [
      [88, 83],
      [82, 70],
      [77, 56],
      [71, 43],
      [66, 32],
      [60, 24],
      [54, 18],
      [56, 14]
    ]
  },
  ST: {
    view: "front",
    points: [
      [54, 13],
      [56, 22],
      [59, 32],
      [59, 46],
      [57, 61],
      [56, 74],
      [58, 93]
    ]
  },
  SP: {
    view: "front",
    points: [
      [43, 94],
      [42, 78],
      [43, 62],
      [44, 47],
      [43, 34],
      [38, 25]
    ]
  },
  HT: {
    view: "front",
    points: [
      [35, 31],
      [30, 42],
      [25, 54],
      [21, 68],
      [15, 84]
    ]
  },
  SI: {
    view: "back",
    points: [
      [12, 83],
      [18, 70],
      [24, 56],
      [31, 43],
      [39, 32],
      [43, 24],
      [47, 18],
      [55, 16]
    ]
  },
  BL: {
    view: "back",
    points: [
      [47, 14],
      [47, 22],
      [45, 34],
      [44, 48],
      [43, 62],
      [42, 77],
      [39, 94]
    ]
  }
};

const ATTRIBUTE_POOL = [
  "井穴",
  "栄穴",
  "兪穴",
  "経穴",
  "合穴",
  "原穴",
  "絡穴",
  "郄穴",
  "募穴",
  "背部兪穴",
  "八脈交会穴",
  "八会穴"
];

const TRUNK_LESSONS = [
  {
    label: "任脈 / 恥骨結合から臍",
    text: "恥骨結合上縁から臍中央までは5寸。曲骨、中極、関元、石門、気海、陰交、神闕。",
    speech: "恥骨結合上縁から臍中央までは5寸。下から、曲骨、中極、関元、石門、気海、陰交、神闕。"
  },
  {
    label: "任脈 / 臍から胸骨体下端",
    text: "神闕から中庭までは8寸。神闕、水分、下脘、建里、中脘、上脘、巨闕、鳩尾、中庭。",
    speech: "神闕から中庭までは8寸。下から、神闕、水分、下脘、建里、中脘、上脘、巨闕、鳩尾、中庭。"
  },
  {
    label: "任脈 / 臍から天突",
    text: "臍中央から天突までは12寸。神闕から中庭まで8寸、胸骨上の流れを上がって天突。",
    speech: "臍中央から天突までは12寸。神闕から中庭まで8寸。中庭から上へ、膻中、玉堂、紫宮、華蓋、璇璣、天突。"
  },
  {
    label: "聞き方",
    text: "距離、下からの順番、代表穴を1セットで聞く。",
    speech: "覚える順番は、距離、下からの順番、代表穴。まず距離を聞き、次に下から声に出します。"
  }
];

const INWARD_REVERSED_MERIDIANS = new Set(["LU", "ST", "HT", "BL"]);

const TERM_READINGS = {
  手太陰肺経: "てたいいんはいけい",
  手陽明大腸経: "てようめいだいちょうけい",
  足陽明胃経: "あしようめいいけい",
  足太陰脾経: "あしたいいんひけい",
  手少陰心経: "てしょういんしんけい",
  手太陽小腸経: "てたいようしょうちょうけい",
  足太陽膀胱経: "あしたいようぼうこうけい",
  肺経: "はいけい",
  大腸経: "だいちょうけい",
  胃経: "いけい",
  脾経: "ひけい",
  心経: "しんけい",
  小腸経: "しょうちょうけい",
  膀胱経: "ぼうこうけい",
  中府: "ちゅうふ",
  雲門: "うんもん",
  天府: "てんぷ",
  侠白: "きょうはく",
  尺沢: "しゃくたく",
  孔最: "こうさい",
  列缺: "れっけつ",
  経渠: "けいきょ",
  太淵: "たいえん",
  魚際: "ぎょさい",
  少商: "しょうしょう",
  商陽: "しょうよう",
  二間: "じかん",
  三間: "さんかん",
  合谷: "ごうこく",
  陽渓: "ようけい",
  偏歴: "へんれき",
  温溜: "おんる",
  下廉: "げれん",
  上廉: "じょうれん",
  手三里: "てさんり",
  曲池: "きょくち",
  肘髎: "ちゅうりょう",
  手五里: "てごり",
  臂臑: "ひじゅ",
  肩髃: "けんぐう",
  巨骨: "ここつ",
  天鼎: "てんてい",
  扶突: "ふとつ",
  禾髎: "かりょう",
  迎香: "げいこう",
  承泣: "しょうきゅう",
  四白: "しはく",
  巨髎: "こりょう",
  地倉: "ちそう",
  大迎: "だいげい",
  頬車: "きょうしゃ",
  下関: "げかん",
  頭維: "ずい",
  人迎: "じんげい",
  水突: "すいとつ",
  気舎: "きしゃ",
  欠盆: "けつぼん",
  気戸: "きこ",
  庫房: "こぼう",
  屋翳: "おくえい",
  膺窓: "ようそう",
  乳中: "にゅうちゅう",
  乳根: "にゅうこん",
  不容: "ふよう",
  承満: "しょうまん",
  梁門: "りょうもん",
  関門: "かんもん",
  太乙: "たいいつ",
  滑肉門: "かつにくもん",
  天枢: "てんすう",
  外陵: "がいりょう",
  大巨: "だいこ",
  水道: "すいどう",
  帰来: "きらい",
  気衝: "きしょう",
  髀関: "ひかん",
  伏兎: "ふくと",
  陰市: "いんし",
  梁丘: "りょうきゅう",
  犢鼻: "とくび",
  足三里: "あしさんり",
  上巨虚: "じょうこきょ",
  条口: "じょうこう",
  下巨虚: "げこきょ",
  豊隆: "ほうりゅう",
  解渓: "かいけい",
  衝陽: "しょうよう",
  陥谷: "かんこく",
  内庭: "ないてい",
  厲兌: "れいだ",
  隠白: "いんぱく",
  大都: "だいと",
  太白: "たいはく",
  公孫: "こうそん",
  商丘: "しょうきゅう",
  三陰交: "さんいんこう",
  漏谷: "ろうこく",
  地機: "ちき",
  陰陵泉: "いんりょうせん",
  血海: "けっかい",
  箕門: "きもん",
  衝門: "しょうもん",
  府舎: "ふしゃ",
  腹結: "ふっけつ",
  大横: "だいおう",
  腹哀: "ふくあい",
  食竇: "しょくとく",
  天渓: "てんけい",
  胸郷: "きょうきょう",
  周栄: "しゅうえい",
  大包: "だいほう",
  極泉: "きょくせん",
  青霊: "せいれい",
  少海: "しょうかい",
  霊道: "れいどう",
  通里: "つうり",
  陰郄: "いんげき",
  神門: "しんもん",
  少府: "しょうふ",
  少衝: "しょうしょう",
  少沢: "しょうたく",
  前谷: "ぜんこく",
  後渓: "こうけい",
  腕骨: "わんこつ",
  陽谷: "ようこく",
  養老: "ようろう",
  支正: "しせい",
  小海: "しょうかい",
  肩貞: "けんてい",
  臑兪: "じゅゆ",
  天宗: "てんそう",
  秉風: "へいふう",
  曲垣: "きょくえん",
  肩外兪: "けんがいゆ",
  肩中兪: "けんちゅうゆ",
  天窓: "てんそう",
  天容: "てんよう",
  顴髎: "けんりょう",
  聴宮: "ちょうきゅう",
  睛明: "せいめい",
  攅竹: "さんちく",
  眉衝: "びしょう",
  曲差: "きょくさ",
  五処: "ごしょ",
  承光: "しょうこう",
  通天: "つうてん",
  絡却: "らっきゃく",
  玉枕: "ぎょくちん",
  天柱: "てんちゅう",
  大杼: "だいじょ",
  風門: "ふうもん",
  肺兪: "はいゆ",
  厥陰兪: "けついんゆ",
  心兪: "しんゆ",
  督兪: "とくゆ",
  膈兪: "かくゆ",
  肝兪: "かんゆ",
  胆兪: "たんゆ",
  脾兪: "ひゆ",
  胃兪: "いゆ",
  三焦兪: "さんしょうゆ",
  腎兪: "じんゆ",
  気海兪: "きかいゆ",
  大腸兪: "だいちょうゆ",
  関元兪: "かんげんゆ",
  小腸兪: "しょうちょうゆ",
  膀胱兪: "ぼうこうゆ",
  中膂兪: "ちゅうりょゆ",
  白環兪: "はっかんゆ",
  上髎: "じょうりょう",
  次髎: "じりょう",
  中髎: "ちゅうりょう",
  下髎: "げりょう",
  会陽: "えよう",
  承扶: "しょうふ",
  殷門: "いんもん",
  浮郄: "ふげき",
  委陽: "いよう",
  委中: "いちゅう",
  附分: "ふぶん",
  魄戸: "はっこ",
  膏肓: "こうこう",
  神堂: "しんどう",
  譩譆: "いき",
  膈関: "かくかん",
  魂門: "こんもん",
  陽綱: "ようこう",
  意舎: "いしゃ",
  胃倉: "いそう",
  肓門: "こうもん",
  志室: "ししつ",
  胞肓: "ほうこう",
  秩辺: "ちっぺん",
  合陽: "ごうよう",
  承筋: "しょうきん",
  承山: "しょうざん",
  飛揚: "ひよう",
  跗陽: "ふよう",
  崑崙: "こんろん",
  僕参: "ぼくしん",
  申脈: "しんみゃく",
  金門: "きんもん",
  京骨: "けいこつ",
  束骨: "そっこつ",
  足通谷: "あしつうこく",
  至陰: "しいん",
  井穴: "せいけつ",
  栄穴: "えいけつ",
  兪穴: "ゆけつ",
  経穴: "けいけつ",
  合穴: "ごうけつ",
  原穴: "げんけつ",
  絡穴: "らくけつ",
  郄穴: "げきけつ",
  募穴: "ぼけつ",
  背部兪穴: "はいぶゆけつ",
  八脈交会穴: "はちみゃくこうえけつ",
  八会穴: "はちえけつ",
  水穴: "すいけつ",
  金穴: "きんけつ",
  土穴: "どけつ",
  木穴: "もくけつ",
  火穴: "かけつ",
  恥骨結合: "ちこつけつごう",
  恥骨結合上縁: "ちこつけつごうじょうえん",
  臍中央: "へそのちゅうおう",
  曲骨: "きょっこつ",
  中極: "ちゅうきょく",
  関元: "かんげん",
  石門: "せきもん",
  気海: "きかい",
  陰交: "いんこう",
  神闕: "しんけつ",
  水分: "すいぶん",
  下脘: "げかん",
  建里: "けんり",
  中脘: "ちゅうかん",
  上脘: "じょうかん",
  巨闕: "こけつ",
  鳩尾: "きゅうび",
  中庭: "ちゅうてい",
  膻中: "だんちゅう",
  玉堂: "ぎょくどう",
  紫宮: "しきゅう",
  華蓋: "かがい",
  璇璣: "せんき",
  天突: "てんとつ"
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const meridians = RAW_MERIDIANS.map((meridian, meridianIndex) => {
  const points = meridian.pointNames.map((name, index) => {
    const code = `${meridian.prefix}${index + 1}`;
    return {
      code,
      number: index + 1,
      name,
      meridianId: meridian.id,
      meridianName: meridian.name,
      meridianShort: meridian.short,
      attrs: ATTRIBUTES[code] || [],
      location: IMPORTANT_LOCATIONS[code] || `${meridian.short}${index + 1}番。${meridian.route}`,
      route: meridian.route,
      order: meridianIndex
    };
  });
  return { ...meridian, points };
});

const allPoints = meridians.flatMap((meridian) => meridian.points);
const meridianById = new Map(meridians.map((meridian) => [meridian.id, meridian]));
const pointByCode = new Map(allPoints.map((point) => [point.code, point]));
const pointByName = new Map(allPoints.map((point) => [point.name, point]));
const storageKey = "keiraku-ai-study-mistakes-v1";

const state = {
  mode: "listen",
  meridianId: "HT",
  selectedPointCode: "HT1",
  bodyView: "front",
  listenKind: "sequence",
  listenIndex: 0,
  quizKind: "mix",
  currentQuestion: null,
  voiceOn: true,
  selectedVoiceURI: "",
  autoTimer: null,
  quizLocked: false
};

const els = {
  voiceToggle: $("#voiceToggle"),
  voiceSelect: $("#voiceSelect"),
  rateRange: $("#rateRange"),
  meridianList: $("#meridianList"),
  coverageBadge: $("#coverageBadge"),
  listenLabel: $("#listenLabel"),
  listenText: $("#listenText"),
  sequenceStrip: $("#sequenceStrip"),
  prevListen: $("#prevListen"),
  nextListen: $("#nextListen"),
  speakListen: $("#speakListen"),
  speakAllListen: $("#speakAllListen"),
  autoListen: $("#autoListen"),
  quizMeta: $("#quizMeta"),
  quizPrompt: $("#quizPrompt"),
  quizOptions: $("#quizOptions"),
  quizFeedback: $("#quizFeedback"),
  newQuestion: $("#newQuestion"),
  readQuestion: $("#readQuestion"),
  pointSearch: $("#pointSearch"),
  pointList: $("#pointList"),
  routeLayer: $("#routeLayer"),
  pointLayer: $("#pointLayer"),
  frontFigure: $("#frontFigure"),
  backFigure: $("#backFigure"),
  pointCode: $("#pointCode"),
  pointName: $("#pointName"),
  pointMeridian: $("#pointMeridian"),
  pointBadges: $("#pointBadges"),
  pointLocation: $("#pointLocation"),
  readPoint: $("#readPoint"),
  quizThisPoint: $("#quizThisPoint"),
  teacherQuestion: $("#teacherQuestion"),
  askTeacher: $("#askTeacher"),
  teacherAnswer: $("#teacherAnswer"),
  teacherSpeak: $("#teacherSpeak"),
  reviewList: $("#reviewList"),
  clearMistakes: $("#clearMistakes")
};

function normalize(value) {
  return value.toString().replace(/\s+/g, "").toLowerCase();
}

function escapeHtml(value) {
  return value
    .toString()
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function toSpeechText(text) {
  let speech = text.toString();
  Object.keys(TERM_READINGS)
    .sort((a, b) => b.length - a.length)
    .forEach((term) => {
      speech = speech.replaceAll(term, TERM_READINGS[term]);
    });
  return speech;
}

function shuffle(list) {
  return [...list].sort(() => Math.random() - 0.5);
}

function sample(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function speak(text) {
  if (!state.voiceOn || !("speechSynthesis" in window)) return;
  const cleanText = toSpeechText(text).replace(/\s+/g, " ").trim();
  if (!cleanText) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(cleanText);
  const voices = window.speechSynthesis.getVoices();
  utterance.voice =
    voices.find((voice) => voice.voiceURI === state.selectedVoiceURI) ||
    voices.find((voice) => voice.lang.toLowerCase().startsWith("ja")) ||
    voices[0] ||
    null;
  utterance.lang = utterance.voice?.lang || "ja-JP";
  utterance.rate = Number(els.rateRange.value || 0.9);
  utterance.pitch = 1.06;
  window.speechSynthesis.speak(utterance);
}

function refreshVoices() {
  const voices = "speechSynthesis" in window ? window.speechSynthesis.getVoices() : [];
  const japanese = voices.filter((voice) => voice.lang.toLowerCase().startsWith("ja"));
  const orderedVoices = japanese.length ? japanese : voices;
  els.voiceSelect.innerHTML = "";

  if (!orderedVoices.length) {
    const option = document.createElement("option");
    option.textContent = "ブラウザ音声";
    option.value = "";
    els.voiceSelect.append(option);
    return;
  }

  orderedVoices.forEach((voice) => {
    const option = document.createElement("option");
    option.value = voice.voiceURI;
    option.textContent = `${voice.name} / ${voice.lang}`;
    els.voiceSelect.append(option);
  });

  if (!state.selectedVoiceURI) {
    state.selectedVoiceURI = orderedVoices[0].voiceURI;
  }
  els.voiceSelect.value = state.selectedVoiceURI;
}

function selectedMeridian() {
  return meridianById.get(state.meridianId);
}

function selectedPoint() {
  return pointByCode.get(state.selectedPointCode) || selectedMeridian().points[0];
}

function inwardOrderedPoints(meridian) {
  const points = [...meridian.points];
  return INWARD_REVERSED_MERIDIANS.has(meridian.id) ? points.reverse() : points;
}

function pointCoordinate(point) {
  const route = ROUTES[point.meridianId];
  const total = meridianById.get(point.meridianId).points.length;
  const t = total <= 1 ? 0 : (point.number - 1) / (total - 1);
  const scaled = t * (route.points.length - 1);
  const index = Math.floor(scaled);
  const nextIndex = Math.min(route.points.length - 1, index + 1);
  const part = scaled - index;
  const [x1, y1] = route.points[index];
  const [x2, y2] = route.points[nextIndex];
  return {
    view: route.view,
    x: x1 + (x2 - x1) * part,
    y: y1 + (y2 - y1) * part
  };
}

function setMode(mode) {
  state.mode = mode;
  $$(".mode-tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.mode === mode));
  $$("[data-panel]").forEach((panel) => panel.classList.toggle("hidden", panel.dataset.panel !== mode));
  if (mode === "quiz" && !state.currentQuestion) {
    makeNewQuestion();
  }
  if (mode === "review") {
    renderReview();
  }
}

function selectMeridian(id) {
  state.meridianId = id;
  const firstPoint = meridianById.get(id).points[0];
  selectPoint(firstPoint.code, { keepMode: true });
  state.listenIndex = 0;
  renderMeridians();
  renderPointList();
  renderListen();
  renderSequenceStrip();
}

function selectPoint(code, options = {}) {
  state.selectedPointCode = code;
  const coord = pointCoordinate(pointByCode.get(code));
  state.bodyView = coord.view;
  renderPointDetail();
  renderBodyMap();
  renderPointList();
  if (!options.keepMode && state.mode !== "points") {
    setMode("points");
  }
}

function renderMeridians() {
  els.coverageBadge.textContent = `${allPoints.length}穴`;
  els.meridianList.innerHTML = "";
  meridians.forEach((meridian) => {
    const button = document.createElement("button");
    button.className = `meridian-card ${state.meridianId === meridian.id ? "active" : ""}`;
    button.dataset.id = meridian.id;
    button.innerHTML = `
      <span class="color-mark" style="background:${meridian.color}"></span>
      <span>
        <span class="meridian-name">${meridian.name}</span>
        <span class="meridian-sub">${meridian.route}</span>
      </span>
      <span class="meridian-count">${meridian.points.length}</span>
    `;
    els.meridianList.append(button);
  });
}

function lessonItems() {
  if (state.listenKind === "sequence") {
    return meridians.map((meridian, index) => {
      const next = meridians[index + 1];
      return {
        label: `${index + 1}/${meridians.length} 経絡の順番`,
        text: next
          ? `${meridian.name}の次は、${next.name}です。`
          : `${meridian.name}までが、今回の試験範囲です。`,
        speech: next
          ? `${meridian.name}の次は、${next.name}です。`
          : `${meridian.name}までが、今回の試験範囲です。`
      };
    });
  }

  if (state.listenKind === "trunk") {
    return TRUNK_LESSONS;
  }

  const meridian = selectedMeridian();

  if (state.listenKind === "points") {
    const chunks = [];
    for (let i = 0; i < meridian.points.length; i += 5) {
      const part = meridian.points.slice(i, i + 5);
      chunks.push({
        label: `${meridian.name} ${part[0].number}番から${part[part.length - 1].number}番`,
        text: part.map((point) => `${point.number}. ${point.name}`).join(" / "),
        speech: `${meridian.name}。${part.map((point) => `${point.number}番、${point.name}`).join("。")}。`
      });
    }
    return chunks;
  }

  if (state.listenKind === "inward") {
    const inwardPoints = inwardOrderedPoints(meridian);
    const chunks = [];
    for (let i = 0; i < inwardPoints.length; i += 5) {
      const part = inwardPoints.slice(i, i + 5);
      chunks.push({
        label: `${meridian.name} 末端から中心へ ${i + 1}番目から${i + part.length}番目`,
        text: `中心へ: ${part.map((point) => `${point.name}（${point.code}）`).join(" → ")}`,
        speech: `${meridian.name}。末端側から中心側へ。${part.map((point) => `${point.name}、${point.code}`).join("。")}。`
      });
    }
    return chunks;
  }

  const attributePoints = meridian.points.filter((point) => point.attrs.length);
  return attributePoints.map((point) => ({
    label: `${point.code} 属性`,
    text: `${point.name}: ${point.attrs.join("・")}`,
    speech: `${point.name}は、${point.attrs.join("、")}です。`
  }));
}

function renderListen() {
  const items = lessonItems();
  if (!items.length) {
    els.listenLabel.textContent = "属性";
    els.listenText.textContent = "この経絡は属性データを追加中です。";
    return;
  }
  state.listenIndex = Math.max(0, Math.min(state.listenIndex, items.length - 1));
  const item = items[state.listenIndex];
  els.listenLabel.textContent = item.label;
  els.listenText.textContent = item.text;
}

function renderSequenceStrip() {
  els.sequenceStrip.innerHTML = "";
  meridians.forEach((meridian, index) => {
    const tile = document.createElement("div");
    tile.className = "mini-tile";
    tile.innerHTML = `
      <strong>${index + 1}. ${meridian.name}</strong>
      <span>${meridian.points.length}穴 / ${meridian.short}</span>
    `;
    els.sequenceStrip.append(tile);
  });
}

function renderPointList() {
  const query = normalize(els.pointSearch.value || "");
  const list = selectedMeridian().points.filter((point) => {
    const haystack = normalize([point.name, point.code, point.meridianName, point.attrs.join(" "), point.location].join(" "));
    return !query || haystack.includes(query);
  });
  els.pointList.innerHTML = "";
  list.forEach((point) => {
    const button = document.createElement("button");
    button.className = `point-button ${point.code === state.selectedPointCode ? "active" : ""}`;
    button.dataset.code = point.code;
    button.innerHTML = `
      <strong>${point.name}</strong>
      <span>${point.code} / ${point.attrs.length ? point.attrs.join("・") : point.meridianShort}</span>
    `;
    els.pointList.append(button);
  });
}

function renderPointDetail() {
  const point = selectedPoint();
  els.pointCode.textContent = point.code;
  els.pointName.textContent = point.name;
  els.pointMeridian.textContent = `${point.meridianName} ${point.number}番`;
  els.pointLocation.textContent = point.location;
  els.pointBadges.innerHTML = "";
  const badges = point.attrs.length ? point.attrs : [point.meridianShort];
  badges.forEach((attr) => {
    const span = document.createElement("span");
    span.className = `badge ${ATTRIBUTE_POOL.some((item) => attr.includes(item)) ? "hot" : ""}`;
    span.textContent = attr;
    els.pointBadges.append(span);
  });
}

function renderBodyMap() {
  const point = selectedPoint();
  const meridian = meridianById.get(point.meridianId);
  const route = ROUTES[meridian.id];
  els.frontFigure.classList.toggle("hidden", state.bodyView !== "front");
  els.backFigure.classList.toggle("hidden", state.bodyView !== "back");
  $$(".segmented [data-view]").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === state.bodyView);
  });
  els.routeLayer.innerHTML = "";
  els.pointLayer.innerHTML = "";

  if (route.view !== state.bodyView) return;

  const coords = meridian.points.map((item) => ({ point: item, ...pointCoordinate(item) }));
  const polyline = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
  polyline.setAttribute("points", coords.map((coord) => `${coord.x},${coord.y}`).join(" "));
  polyline.setAttribute("class", "route-line");
  polyline.setAttribute("stroke", meridian.color);
  els.routeLayer.append(polyline);

  coords.forEach((coord) => {
    const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    dot.setAttribute("cx", coord.x);
    dot.setAttribute("cy", coord.y);
    dot.setAttribute("r", coord.point.code === point.code ? 3.2 : 0.82);
    dot.setAttribute("fill", meridian.color);
    dot.setAttribute("class", coord.point.code === point.code ? "selected-point" : "route-dot");
    els.pointLayer.append(dot);
  });

  const selectedCoord = pointCoordinate(point);
  const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
  label.setAttribute("x", Math.min(92, selectedCoord.x + 4));
  label.setAttribute("y", Math.max(7, selectedCoord.y - 3));
  label.setAttribute("class", "point-label");
  label.textContent = `${point.name} ${point.code}`;
  els.pointLayer.append(label);
}

function questionChoices(correct, pool, count = 4) {
  const choices = [correct];
  shuffle(pool.filter((item) => item !== correct)).forEach((item) => {
    if (choices.length < count) choices.push(item);
  });
  return shuffle(choices);
}

function makeSequenceQuestion() {
  const index = Math.floor(Math.random() * (meridians.length - 1));
  const meridian = meridians[index];
  const correct = meridians[index + 1].name;
  return {
    kind: "順番",
    key: `sequence:${meridian.id}`,
    prompt: `${meridian.name}の次に流れる経絡は？`,
    correct,
    choices: questionChoices(correct, meridians.map((item) => item.name)),
    explanation: `${meridian.name}の次は${correct}です。`
  };
}

function makePointBelongsQuestion(point = sample(allPoints)) {
  return {
    kind: "所属経絡",
    key: `belong:${point.code}`,
    prompt: `${point.name}（${point.code}）が所属する経絡は？`,
    correct: point.meridianName,
    choices: questionChoices(point.meridianName, meridians.map((item) => item.name)),
    explanation: `${point.name}は${point.meridianName}の${point.number}番です。`
  };
}

function makePointOrderQuestion() {
  const meridian = selectedMeridian();
  const point = sample(meridian.points);
  return {
    kind: "経穴番号",
    key: `order:${point.code}`,
    prompt: `${meridian.name}の${point.number}番は？`,
    correct: point.name,
    choices: questionChoices(point.name, meridian.points.map((item) => item.name)),
    explanation: `${meridian.name}${point.number}番は${point.name}です。`
  };
}

function makeAttributeQuestion(point = sample(allPoints.filter((item) => item.attrs.length))) {
  const correct = sample(point.attrs);
  return {
    kind: "属性",
    key: `attr:${point.code}:${correct}`,
    prompt: `${point.name}（${point.code}）の属性として正しいものは？`,
    correct,
    choices: questionChoices(correct, ATTRIBUTE_POOL),
    explanation: `${point.name}は${point.attrs.join("、")}です。`
  };
}

function makeLocationQuestion() {
  const point = sample(allPoints.filter((item) => IMPORTANT_LOCATIONS[item.code]));
  return {
    kind: "位置",
    key: `location:${point.code}`,
    prompt: `${point.location} これはどの経穴？`,
    correct: point.name,
    choices: questionChoices(point.name, allPoints.map((item) => item.name)),
    explanation: `${point.location} ${point.meridianName}${point.number}番、${point.name}です。`
  };
}

function makeNewQuestion(forcedQuestion = null) {
  state.quizLocked = false;
  if (forcedQuestion) {
    state.currentQuestion = forcedQuestion;
  } else {
    const kind = state.quizKind === "mix" ? sample(["sequence", "point", "order", "attribute", "location"]) : state.quizKind;
    const makers = {
      sequence: makeSequenceQuestion,
      point: makePointBelongsQuestion,
      order: makePointOrderQuestion,
      attribute: makeAttributeQuestion,
      location: makeLocationQuestion
    };
    state.currentQuestion = makers[kind]();
  }
  renderQuestion();
}

function renderQuestion() {
  const question = state.currentQuestion;
  if (!question) return;
  els.quizMeta.textContent = question.kind;
  els.quizPrompt.textContent = question.prompt;
  els.quizFeedback.textContent = "";
  els.quizOptions.innerHTML = "";
  question.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.textContent = choice;
    button.dataset.choice = choice;
    els.quizOptions.append(button);
  });
}

function mistakes() {
  try {
    return JSON.parse(localStorage.getItem(storageKey) || "{}");
  } catch {
    return {};
  }
}

function saveMistakes(value) {
  localStorage.setItem(storageKey, JSON.stringify(value));
}

function recordMistake(question) {
  const data = mistakes();
  const today = new Date().toISOString().slice(0, 10);
  data[question.key] = {
    ...question,
    count: (data[question.key]?.count || 0) + 1,
    lastMissed: today
  };
  saveMistakes(data);
}

function answerQuestion(choice, button) {
  if (state.quizLocked || !state.currentQuestion) return;
  const question = state.currentQuestion;
  state.quizLocked = true;
  const correct = choice === question.correct;
  $$("#quizOptions button").forEach((option) => {
    option.disabled = true;
    if (option.dataset.choice === question.correct) option.classList.add("correct");
  });
  if (correct) {
    els.quizFeedback.textContent = `正解です。${question.explanation}`;
    speak(`正解です。${question.explanation}`);
  } else {
    button.classList.add("wrong");
    els.quizFeedback.textContent = `惜しいです。正しくは「${question.correct}」。${question.explanation}`;
    recordMistake(question);
    renderReview();
    speak(`惜しいです。正しくは、${question.correct}。${question.explanation}`);
  }

  const matchingPoint = pointByName.get(question.correct);
  if (matchingPoint) {
    selectPoint(matchingPoint.code, { keepMode: true });
  }
}

function renderReview() {
  const values = Object.values(mistakes()).sort((a, b) => b.count - a.count || b.lastMissed.localeCompare(a.lastMissed));
  els.reviewList.innerHTML = "";
  if (!values.length) {
    const empty = document.createElement("div");
    empty.className = "review-empty";
    empty.textContent = "まだ苦手記録はありません。間違えた問題だけ、ここに自動で戻ってきます。";
    els.reviewList.append(empty);
    return;
  }

  values.forEach((item) => {
    const card = document.createElement("article");
    card.className = "review-card";
    card.innerHTML = `
      <strong>${item.kind}: ${escapeHtml(item.prompt)}</strong>
      <p>${item.lastMissed} に ${item.count}回ミス / 正解: ${escapeHtml(item.correct)}</p>
      <button data-review-key="${escapeHtml(item.key)}">この問題を復習</button>
    `;
    els.reviewList.append(card);
  });
}

function makeTeacherAnswer(questionText) {
  const text = normalize(questionText);
  const point = allPoints.find((item) => text.includes(normalize(item.name)) || text.includes(normalize(item.code)));
  const meridian =
    meridians.find((item) => text.includes(normalize(item.name)) || text.includes(normalize(item.short))) || selectedMeridian();
  const sequence = meridians.map((item) => item.short.replace("経", "")).join(" → ");

  if (point) {
    return {
      title: `${point.name}の覚え方`,
      body: [
        `${point.name}は${point.meridianName}${point.number}番です。位置は「${point.location}」。`,
        point.attrs.length ? `属性は「${point.attrs.join("、")}」。まず声に出して、${point.name}、${point.code}、${point.attrs[0]}の3点セットで覚えます。` : `${point.name}は、まず番号と場所をセットで覚えます。`,
        `図の赤い点を見てから目を閉じて、「${point.name}は${point.location}」と1回言うと、耳と位置がつながりやすくなります。`
      ]
    };
  }

  if (text.includes("順番") || text.includes("じゅんばん")) {
    return {
      title: "経絡順番の覚え方",
      body: [
        `今回の範囲は、${sequence} の流れです。`,
        "1回で覚えようとせず、2つずつ区切ります。肺から大腸、胃から脾、心から小腸、最後に膀胱。",
        "聞く練習では「肺の次は大腸です」のように、前後ペアで聞くのが一番残りやすいです。"
      ]
    };
  }

  if (text.includes("属性") || text.includes("五") || text.includes("原") || text.includes("絡") || text.includes("郄")) {
    const attrs = meridian.points.filter((item) => item.attrs.length).slice(0, 10);
    return {
      title: `${meridian.short}の属性整理`,
      body: [
        `${meridian.short}は、まず五輸穴、原穴、絡穴、郄穴を別々に聞いて覚えます。`,
        attrs.map((item) => `${item.name}: ${item.attrs.join("、")}`).join(" / "),
        "暗記の順番は「名前だけ」「番号だけ」「属性だけ」に分けると楽です。混ぜるのは最後で大丈夫です。"
      ]
    };
  }

  if (text.includes("神闕") || text.includes("天突") || text.includes("寸") || text.includes("任脈")) {
    return {
      title: "体幹の寸法暗記",
      body: [
        "恥骨結合上縁から臍中央までは5寸。臍中央から天突までは12寸。",
        "神闕から中庭までは、神闕、水分、下脘、建里、中脘、上脘、巨闕、鳩尾、中庭、と下から聞きます。",
        "位置を覚える日は、距離だけを先に言ってから、下から順番に1回だけ唱えるのが楽です。"
      ]
    };
  }

  if (text.includes("位置") || text.includes("場所") || text.includes("からだ")) {
    const target = selectedPoint();
    return {
      title: "位置の覚え方",
      body: [
        `今選んでいる${target.name}は、${target.location}`,
        "位置は文章だけで覚えるより、赤い点を見る、声で聞く、指で自分の体をさす、の3つをセットにすると残りやすいです。",
        "まず重要穴だけに絞ります。極泉、神門、合谷、曲池、足三里、三陰交、委中、崑崙のようなよく出る点から固めましょう。"
      ]
    };
  }

  return {
    title: "今日の覚え方",
    body: [
      `まず経絡順番は ${sequence} と声で流します。`,
      "次に、選んだ経絡の経穴を5個ずつ聞きます。聞いたあとに図の赤い点を見て、場所だけ確認します。",
      "最後にクイズを2分だけします。間違えたものは苦手復習に残るので、翌日はそこだけ先に聞けば大丈夫です。"
    ]
  };
}

function renderTeacherAnswer(answer) {
  els.teacherAnswer.dataset.speech = `${answer.title}。${answer.body.join("。")}`;
  els.teacherAnswer.innerHTML = `
    <h3>${escapeHtml(answer.title)}</h3>
    <ul>
      ${answer.body.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
    </ul>
  `;
}

function bindEvents() {
  els.meridianList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-id]");
    if (button) selectMeridian(button.dataset.id);
  });

  $$(".mode-tab").forEach((tab) => {
    tab.addEventListener("click", () => setMode(tab.dataset.mode));
  });

  $$("[data-listen-kind]").forEach((button) => {
    button.addEventListener("click", () => {
      state.listenKind = button.dataset.listenKind;
      state.listenIndex = 0;
      $$("[data-listen-kind]").forEach((item) => item.classList.toggle("active", item === button));
      renderListen();
    });
  });

  $$("[data-quiz-kind]").forEach((button) => {
    button.addEventListener("click", () => {
      state.quizKind = button.dataset.quizKind;
      $$("[data-quiz-kind]").forEach((item) => item.classList.toggle("active", item === button));
      makeNewQuestion();
    });
  });

  els.prevListen.addEventListener("click", () => {
    const items = lessonItems();
    state.listenIndex = (state.listenIndex - 1 + items.length) % items.length;
    renderListen();
  });

  els.nextListen.addEventListener("click", () => {
    const items = lessonItems();
    state.listenIndex = (state.listenIndex + 1) % items.length;
    renderListen();
  });

  els.speakListen.addEventListener("click", () => {
    const item = lessonItems()[state.listenIndex];
    if (item) speak(item.speech);
  });

  els.speakAllListen.addEventListener("click", () => {
    const meridian = selectedMeridian();
    if (state.listenKind === "points") {
      speak(`${meridian.name}。${meridian.points.map((point) => `${point.number}番、${point.name}`).join("。")}。`);
      return;
    }
    if (state.listenKind === "inward") {
      const inwardPoints = inwardOrderedPoints(meridian);
      speak(`${meridian.name}。末端側から中心側へ。${inwardPoints.map((point) => `${point.name}、${point.code}`).join("。")}。`);
      return;
    }
    if (state.listenKind === "attributes") {
      const points = meridian.points.filter((point) => point.attrs.length);
      speak(`${meridian.name}の属性。${points.map((point) => `${point.name}は、${point.attrs.join("、")}`).join("。")}。`);
      return;
    }
    speak(lessonItems().map((item) => item.speech).join(" "));
  });

  els.autoListen.addEventListener("click", () => {
    const active = els.autoListen.getAttribute("aria-pressed") === "true";
    els.autoListen.setAttribute("aria-pressed", String(!active));
    els.autoListen.textContent = active ? "連続" : "停止";
    if (state.autoTimer) {
      clearInterval(state.autoTimer);
      state.autoTimer = null;
    }
    if (!active) {
      const play = () => {
        const item = lessonItems()[state.listenIndex];
        if (item) speak(item.speech);
        const items = lessonItems();
        state.listenIndex = (state.listenIndex + 1) % items.length;
        renderListen();
      };
      play();
      state.autoTimer = setInterval(play, 5200);
    }
  });

  els.newQuestion.addEventListener("click", () => makeNewQuestion());
  els.readQuestion.addEventListener("click", () => {
    const question = state.currentQuestion;
    if (question) speak(`${question.prompt}。選択肢は、${question.choices.join("、")}。`);
  });

  els.quizOptions.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button) answerQuestion(button.dataset.choice, button);
  });

  els.pointSearch.addEventListener("input", renderPointList);
  els.pointList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-code]");
    if (button) selectPoint(button.dataset.code, { keepMode: true });
  });

  $$("[data-view]").forEach((button) => {
    button.addEventListener("click", () => {
      state.bodyView = button.dataset.view;
      renderBodyMap();
    });
  });

  els.readPoint.addEventListener("click", () => {
    const point = selectedPoint();
    const attrs = point.attrs.length ? `属性は、${point.attrs.join("、")}。` : "";
    speak(`${point.name}。${point.meridianName}${point.number}番。${point.location}${attrs}`);
  });

  els.quizThisPoint.addEventListener("click", () => {
    const point = selectedPoint();
    setMode("quiz");
    makeNewQuestion(point.attrs.length ? makeAttributeQuestion(point) : makePointBelongsQuestion(point));
  });

  els.voiceToggle.addEventListener("click", () => {
    state.voiceOn = !state.voiceOn;
    els.voiceToggle.setAttribute("aria-pressed", String(state.voiceOn));
    els.voiceToggle.textContent = state.voiceOn ? "音声ON" : "音声OFF";
    if (!state.voiceOn && "speechSynthesis" in window) window.speechSynthesis.cancel();
  });

  els.voiceSelect.addEventListener("change", () => {
    state.selectedVoiceURI = els.voiceSelect.value;
  });

  els.askTeacher.addEventListener("click", () => {
    const answer = makeTeacherAnswer(els.teacherQuestion.value);
    renderTeacherAnswer(answer);
    speak(`${answer.title}。${answer.body.join("。")}`);
  });

  $$("[data-teacher-preset]").forEach((button) => {
    button.addEventListener("click", () => {
      els.teacherQuestion.value = button.dataset.teacherPreset;
      const answer = makeTeacherAnswer(els.teacherQuestion.value);
      renderTeacherAnswer(answer);
    });
  });

  els.teacherSpeak.addEventListener("click", () => {
    speak(els.teacherAnswer.dataset.speech || "");
  });

  els.reviewList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-review-key]");
    if (!button) return;
    const item = mistakes()[button.dataset.reviewKey];
    if (!item) return;
    setMode("quiz");
    makeNewQuestion(item);
  });

  els.clearMistakes.addEventListener("click", () => {
    saveMistakes({});
    renderReview();
  });
}

function init() {
  refreshVoices();
  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }
  els.voiceToggle.textContent = "音声ON";
  renderMeridians();
  renderListen();
  renderSequenceStrip();
  renderPointList();
  renderPointDetail();
  renderBodyMap();
  renderTeacherAnswer(makeTeacherAnswer(""));
  renderReview();
  bindEvents();
}

init();

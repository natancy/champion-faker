const BUDGET = 900;
const USER_TEAM_NAME = "你的梦之队";

const FORMATIONS = {
  "4-3-3": [
    ["GK", "门将", 50, 91],
    ["DEF", "左后卫", 20, 72],
    ["DEF", "中卫", 40, 76],
    ["DEF", "中卫", 60, 76],
    ["DEF", "右后卫", 80, 72],
    ["MID", "中场", 30, 52],
    ["MID", "中场", 50, 48],
    ["MID", "前腰", 70, 52],
    ["FWD", "左翼", 24, 25],
    ["FWD", "中锋", 50, 18],
    ["FWD", "右翼", 76, 25],
  ],
  "4-2-3-1": [
    ["GK", "门将", 50, 91],
    ["DEF", "左后卫", 20, 72],
    ["DEF", "中卫", 40, 76],
    ["DEF", "中卫", 60, 76],
    ["DEF", "右后卫", 80, 72],
    ["MID", "后腰", 38, 56],
    ["MID", "后腰", 62, 56],
    ["MID", "左前腰", 25, 36],
    ["MID", "前腰", 50, 32],
    ["MID", "右前腰", 75, 36],
    ["FWD", "中锋", 50, 16],
  ],
  "3-5-2": [
    ["GK", "门将", 50, 91],
    ["DEF", "中卫", 30, 76],
    ["DEF", "中卫", 50, 79],
    ["DEF", "中卫", 70, 76],
    ["MID", "左翼卫", 18, 54],
    ["MID", "中场", 36, 47],
    ["MID", "中场", 50, 43],
    ["MID", "中场", 64, 47],
    ["MID", "右翼卫", 82, 54],
    ["FWD", "前锋", 40, 19],
    ["FWD", "前锋", 60, 19],
  ],
  "4-4-2": [
    ["GK", "门将", 50, 91],
    ["DEF", "左后卫", 20, 72],
    ["DEF", "中卫", 40, 76],
    ["DEF", "中卫", 60, 76],
    ["DEF", "右后卫", 80, 72],
    ["MID", "左前卫", 22, 48],
    ["MID", "中场", 42, 48],
    ["MID", "中场", 58, 48],
    ["MID", "右前卫", 78, 48],
    ["FWD", "前锋", 40, 20],
    ["FWD", "前锋", 60, 20],
  ],
};

const STYLE_OPTIONS = {
  balanced: { label: "均衡", attack: 0, midfield: 0, defense: 0, stamina: 0 },
  press: { label: "高压", attack: 4, midfield: 2, defense: -2, stamina: -2 },
  counter: { label: "反击", attack: 2, midfield: -1, defense: 3, stamina: 1 },
  control: { label: "控球", attack: 1, midfield: 4, defense: 0, stamina: -1 },
};

const TEAM_GROUPS = {
  A: [
    team("墨西哥", "MEX", 79, 78, 77, 77),
    team("南非", "RSA", 68, 67, 68, 66),
    team("韩国", "KOR", 78, 80, 78, 76),
    team("捷克", "CZE", 75, 74, 75, 76),
  ],
  B: [
    team("加拿大", "CAN", 77, 80, 76, 73),
    team("波黑", "BIH", 69, 70, 70, 68),
    team("卡塔尔", "QAT", 67, 68, 67, 66),
    team("瑞士", "SUI", 80, 78, 81, 81),
  ],
  C: [
    team("巴西", "BRA", 91, 93, 90, 88),
    team("摩洛哥", "MAR", 83, 81, 82, 84),
    team("海地", "HAI", 64, 66, 63, 62),
    team("苏格兰", "SCO", 75, 74, 76, 75),
  ],
  D: [
    team("美国", "USA", 80, 82, 79, 77),
    team("巴拉圭", "PAR", 74, 73, 73, 75),
    team("澳大利亚", "AUS", 73, 72, 73, 74),
    team("土耳其", "TUR", 78, 80, 78, 75),
  ],
  E: [
    team("德国", "GER", 87, 86, 89, 84),
    team("库拉索", "CUW", 65, 67, 64, 63),
    team("科特迪瓦", "CIV", 77, 79, 76, 76),
    team("厄瓜多尔", "ECU", 76, 75, 76, 77),
  ],
  F: [
    team("荷兰", "NED", 86, 85, 86, 87),
    team("日本", "JPN", 81, 82, 82, 78),
    team("瑞典", "SWE", 77, 76, 77, 78),
    team("突尼斯", "TUN", 70, 70, 70, 71),
  ],
  G: [
    team("比利时", "BEL", 84, 85, 85, 80),
    team("埃及", "EGY", 77, 79, 76, 74),
    team("伊朗", "IRN", 76, 75, 76, 76),
    team("新西兰", "NZL", 64, 64, 64, 65),
  ],
  H: [
    team("西班牙", "ESP", 90, 88, 92, 86),
    team("佛得角", "CPV", 69, 70, 69, 68),
    team("沙特", "KSA", 70, 71, 70, 68),
    team("乌拉圭", "URU", 84, 84, 84, 85),
  ],
  I: [
    team("法国", "FRA", 91, 92, 89, 90),
    team("塞内加尔", "SEN", 80, 80, 79, 82),
    team("伊拉克", "IRQ", 66, 67, 66, 65),
    team("挪威", "NOR", 82, 84, 80, 79),
  ],
  J: [
    team("阿根廷", "ARG", 90, 89, 91, 87),
    team("阿尔及利亚", "ALG", 75, 76, 75, 74),
    team("奥地利", "AUT", 80, 79, 81, 80),
    team("约旦", "JOR", 65, 66, 65, 64),
  ],
  K: [
    team("葡萄牙", "POR", 88, 89, 88, 86),
    team("刚果（金）", "COD", 69, 70, 69, 68),
    team("乌兹别克斯坦", "UZB", 70, 70, 70, 69),
    team("哥伦比亚", "COL", 82, 83, 82, 80),
  ],
  L: [
    team("英格兰", "ENG", 89, 90, 89, 86),
    team("克罗地亚", "CRO", 82, 81, 84, 80),
    team("加纳", "GHA", 74, 76, 74, 72),
    team("巴拿马", "PAN", 67, 68, 66, 66),
  ],
};

const PLAYERS = [
  player("emi-martinez", "埃米利亚诺·马丁内斯", "阿根廷", "ARG", "GK", 42, 91, 75, 70, 88, 76),
  player("messi", "利昂内尔·梅西", "阿根廷", "ARG", "FWD", 94, 37, 96, 79, 79, 170),
  player("lautaro", "劳塔罗·马丁内斯", "阿根廷", "ARG", "FWD", 90, 50, 82, 82, 86, 114),
  player("julian", "胡利安·阿尔瓦雷斯", "阿根廷", "ARG", "FWD", 87, 59, 84, 88, 90, 106),
  player("mac-allister", "麦卡利斯特", "阿根廷", "ARG", "MID", 82, 76, 88, 76, 88, 96),
  player("enzo", "恩佐·费尔南德斯", "阿根廷", "ARG", "MID", 78, 78, 86, 75, 86, 86),
  player("romero", "克里斯蒂安·罗梅罗", "阿根廷", "ARG", "DEF", 54, 89, 76, 76, 84, 91),
  player("mbappe", "基利安·姆巴佩", "法国", "FRA", "FWD", 96, 46, 88, 98, 88, 185),
  player("griezmann", "安托万·格里兹曼", "法国", "FRA", "MID", 88, 68, 90, 78, 91, 118),
  player("dembele", "奥斯曼·登贝莱", "法国", "FRA", "FWD", 87, 42, 86, 94, 78, 103),
  player("tchouameni", "琼阿梅尼", "法国", "FRA", "MID", 72, 87, 84, 77, 88, 95),
  player("camavinga", "卡马文加", "法国", "FRA", "MID", 76, 82, 86, 84, 88, 98),
  player("saliba", "威廉·萨利巴", "法国", "FRA", "DEF", 50, 91, 78, 82, 86, 105),
  player("maignan", "迈尼昂", "法国", "FRA", "GK", 40, 90, 78, 75, 84, 82),
  player("vinicius", "维尼修斯", "巴西", "BRA", "FWD", 94, 45, 88, 97, 86, 176),
  player("rodrygo", "罗德里戈", "巴西", "BRA", "FWD", 88, 47, 87, 89, 84, 120),
  player("raphinha", "拉菲尼亚", "巴西", "BRA", "FWD", 87, 56, 84, 89, 88, 110),
  player("bruno-g", "布鲁诺·吉马良斯", "巴西", "BRA", "MID", 78, 82, 87, 75, 89, 97),
  player("marquinhos", "马尔基尼奥斯", "巴西", "BRA", "DEF", 55, 88, 80, 77, 85, 82),
  player("militao", "米利唐", "巴西", "BRA", "DEF", 56, 88, 75, 84, 83, 84),
  player("alisson", "阿利松", "巴西", "BRA", "GK", 42, 91, 80, 73, 86, 80),
  player("kane", "哈里·凯恩", "英格兰", "ENG", "FWD", 94, 55, 86, 74, 86, 142),
  player("bellingham", "裘德·贝林厄姆", "英格兰", "ENG", "MID", 88, 82, 91, 86, 92, 160),
  player("saka", "布卡约·萨卡", "英格兰", "ENG", "FWD", 90, 60, 88, 88, 90, 135),
  player("foden", "菲尔·福登", "英格兰", "ENG", "MID", 88, 58, 90, 86, 85, 126),
  player("rice", "德克兰·赖斯", "英格兰", "ENG", "MID", 75, 89, 86, 78, 91, 110),
  player("stones", "约翰·斯通斯", "英格兰", "ENG", "DEF", 58, 87, 84, 74, 83, 76),
  player("pickford", "皮克福德", "英格兰", "ENG", "GK", 36, 85, 73, 72, 84, 56),
  player("yamal", "拉明·亚马尔", "西班牙", "ESP", "FWD", 90, 48, 90, 91, 83, 145),
  player("pedri", "佩德里", "西班牙", "ESP", "MID", 83, 72, 93, 82, 84, 120),
  player("rodri", "罗德里", "西班牙", "ESP", "MID", 82, 91, 92, 70, 89, 139),
  player("nico", "尼科·威廉姆斯", "西班牙", "ESP", "FWD", 86, 50, 82, 94, 84, 102),
  player("olmo", "达尼·奥尔莫", "西班牙", "ESP", "MID", 86, 61, 88, 81, 82, 96),
  player("carvajal", "卡瓦哈尔", "西班牙", "ESP", "DEF", 69, 86, 82, 78, 86, 79),
  player("unai", "乌奈·西蒙", "西班牙", "ESP", "GK", 36, 86, 76, 71, 82, 60),
  player("ronaldo", "克里斯蒂亚诺·罗纳尔多", "葡萄牙", "POR", "FWD", 92, 45, 82, 74, 80, 112),
  player("bruno-f", "布鲁诺·费尔南德斯", "葡萄牙", "POR", "MID", 87, 72, 90, 78, 91, 118),
  player("bernardo", "贝尔纳多·席尔瓦", "葡萄牙", "POR", "MID", 84, 70, 91, 82, 88, 116),
  player("leao", "拉斐尔·莱奥", "葡萄牙", "POR", "FWD", 88, 42, 84, 95, 80, 115),
  player("vitinha", "维蒂尼亚", "葡萄牙", "POR", "MID", 78, 76, 89, 80, 88, 96),
  player("ruben-dias", "鲁本·迪亚斯", "葡萄牙", "POR", "DEF", 50, 90, 78, 72, 87, 95),
  player("diogo-costa", "迪奥戈·科斯塔", "葡萄牙", "POR", "GK", 38, 88, 78, 72, 82, 68),
  player("musiala", "贾马尔·穆西亚拉", "德国", "GER", "MID", 88, 56, 91, 90, 84, 132),
  player("wirtz", "弗洛里安·维尔茨", "德国", "GER", "MID", 88, 58, 92, 84, 86, 138),
  player("havertz", "凯·哈弗茨", "德国", "GER", "FWD", 84, 62, 84, 78, 86, 94),
  player("kimmich", "约书亚·基米希", "德国", "GER", "MID", 76, 84, 89, 74, 90, 98),
  player("rudiger", "吕迪格", "德国", "GER", "DEF", 52, 89, 75, 82, 86, 82),
  player("ter-stegen", "特尔施特根", "德国", "GER", "GK", 38, 89, 80, 70, 82, 75),
  player("gakpo", "科迪·加克波", "荷兰", "NED", "FWD", 87, 52, 84, 86, 85, 98),
  player("xavi-simons", "哈维·西蒙斯", "荷兰", "NED", "MID", 84, 54, 88, 88, 83, 98),
  player("frenkie", "弗兰基·德容", "荷兰", "NED", "MID", 78, 78, 91, 80, 84, 108),
  player("van-dijk", "范戴克", "荷兰", "NED", "DEF", 58, 91, 80, 75, 85, 93),
  player("ake", "阿克", "荷兰", "NED", "DEF", 58, 86, 79, 77, 84, 74),
  player("verbruggen", "维尔布鲁根", "荷兰", "NED", "GK", 35, 84, 75, 74, 80, 52),
  player("de-bruyne", "凯文·德布劳内", "比利时", "BEL", "MID", 89, 66, 94, 76, 82, 120),
  player("doku", "杰里米·多库", "比利时", "BEL", "FWD", 84, 44, 82, 96, 79, 88),
  player("lukaku", "罗梅卢·卢卡库", "比利时", "BEL", "FWD", 88, 52, 76, 74, 82, 80),
  player("onana-bel", "阿马杜·奥纳纳", "比利时", "BEL", "MID", 70, 86, 79, 77, 88, 80),
  player("courtois", "库尔图瓦", "比利时", "BEL", "GK", 35, 91, 76, 68, 80, 80),
  player("valverde", "费德里科·巴尔韦德", "乌拉圭", "URU", "MID", 84, 82, 88, 88, 92, 122),
  player("darwin", "达尔文·努涅斯", "乌拉圭", "URU", "FWD", 86, 54, 76, 91, 88, 92),
  player("araujo", "罗纳德·阿劳霍", "乌拉圭", "URU", "DEF", 52, 90, 76, 85, 84, 90),
  player("ugarte", "乌加特", "乌拉圭", "URU", "MID", 68, 87, 78, 78, 89, 78),
  player("modric", "卢卡·莫德里奇", "克罗地亚", "CRO", "MID", 78, 70, 91, 70, 78, 72),
  player("gvardiol", "格瓦迪奥尔", "克罗地亚", "CRO", "DEF", 66, 88, 82, 84, 88, 104),
  player("kovacic", "科瓦契奇", "克罗地亚", "CRO", "MID", 75, 78, 88, 80, 86, 82),
  player("livakovic", "利瓦科维奇", "克罗地亚", "CRO", "GK", 35, 84, 70, 70, 82, 48),
  player("hakimi", "阿什拉夫·哈基米", "摩洛哥", "MAR", "DEF", 78, 84, 83, 92, 88, 105),
  player("bounou", "布努", "摩洛哥", "MAR", "GK", 34, 86, 72, 68, 82, 50),
  player("en-nesyri", "恩内斯里", "摩洛哥", "MAR", "FWD", 82, 58, 73, 79, 84, 65),
  player("amrabat", "阿姆拉巴特", "摩洛哥", "MAR", "MID", 65, 84, 78, 72, 88, 54),
  player("kubo", "久保建英", "日本", "JPN", "MID", 84, 55, 87, 86, 84, 88),
  player("mitoma", "三笘薰", "日本", "JPN", "FWD", 84, 48, 84, 90, 82, 82),
  player("endo", "远藤航", "日本", "JPN", "MID", 66, 84, 78, 72, 88, 55),
  player("tomiyasu", "富安健洋", "日本", "JPN", "DEF", 56, 85, 77, 78, 82, 70),
  player("son", "孙兴慜", "韩国", "KOR", "FWD", 91, 52, 84, 88, 84, 112),
  player("lee-kangin", "李刚仁", "韩国", "KOR", "MID", 82, 55, 86, 80, 82, 72),
  player("kim-minjae", "金玟哉", "韩国", "KOR", "DEF", 48, 88, 74, 82, 84, 84),
  player("pulisic", "克里斯蒂安·普利西奇", "美国", "USA", "FWD", 86, 52, 84, 88, 84, 88),
  player("reyna", "乔瓦尼·雷纳", "美国", "USA", "MID", 80, 56, 86, 78, 76, 64),
  player("mckennie", "麦肯尼", "美国", "USA", "MID", 76, 78, 80, 79, 88, 60),
  player("dest", "德斯特", "美国", "USA", "DEF", 70, 76, 82, 86, 80, 58),
  player("davies", "阿方索·戴维斯", "加拿大", "CAN", "DEF", 80, 82, 84, 96, 86, 110),
  player("jonathan-david", "乔纳森·戴维", "加拿大", "CAN", "FWD", 86, 50, 80, 84, 86, 84),
  player("buchanan", "塔琼·布坎南", "加拿大", "CAN", "MID", 78, 68, 78, 88, 84, 58),
  player("luis-diaz", "路易斯·迪亚斯", "哥伦比亚", "COL", "FWD", 89, 55, 86, 91, 86, 110),
  player("james", "哈梅斯·罗德里格斯", "哥伦比亚", "COL", "MID", 82, 54, 90, 68, 74, 55),
  player("jhon-duran", "约翰·杜兰", "哥伦比亚", "COL", "FWD", 84, 50, 76, 83, 82, 70),
  player("xait", "格拉尼特·扎卡", "瑞士", "SUI", "MID", 78, 82, 88, 70, 88, 82),
  player("akanji", "阿坎吉", "瑞士", "SUI", "DEF", 54, 86, 80, 80, 85, 76),
  player("sommer", "索默", "瑞士", "SUI", "GK", 34, 84, 76, 68, 80, 42),
  player("mane", "萨迪奥·马内", "塞内加尔", "SEN", "FWD", 87, 54, 82, 87, 84, 80),
  player("koulibaly", "库利巴利", "塞内加尔", "SEN", "DEF", 45, 86, 72, 72, 82, 52),
  player("sarr", "伊斯梅拉·萨尔", "塞内加尔", "SEN", "FWD", 80, 45, 76, 90, 80, 50),
  player("salah", "穆罕默德·萨拉赫", "埃及", "EGY", "FWD", 91, 48, 86, 90, 86, 120),
  player("marmoush", "奥马尔·马尔穆什", "埃及", "EGY", "FWD", 85, 50, 80, 88, 84, 82),
  player("kudus", "穆罕默德·库杜斯", "加纳", "GHA", "MID", 84, 58, 84, 86, 83, 78),
  player("partey", "托马斯·帕尔特伊", "加纳", "GHA", "MID", 72, 83, 82, 72, 78, 54),
  player("kessie", "弗兰克·凯西", "科特迪瓦", "CIV", "MID", 78, 82, 82, 75, 88, 68),
  player("adingra", "阿丁格拉", "科特迪瓦", "CIV", "FWD", 80, 47, 78, 88, 80, 55),
  player("haller", "塞巴斯蒂安·阿莱", "科特迪瓦", "CIV", "FWD", 81, 55, 75, 68, 78, 42),
  player("gimenez", "圣地亚哥·希门尼斯", "墨西哥", "MEX", "FWD", 82, 50, 77, 78, 84, 64),
  player("edson", "埃德森·阿尔瓦雷斯", "墨西哥", "MEX", "MID", 65, 84, 76, 70, 86, 55),
  player("ochoa", "奥乔亚", "墨西哥", "MEX", "GK", 30, 82, 68, 62, 76, 24),
  player("haaland", "埃尔林·哈兰德", "挪威", "NOR", "FWD", 96, 48, 80, 88, 88, 176),
  player("odegaard", "马丁·厄德高", "挪威", "NOR", "MID", 86, 68, 92, 82, 88, 124),
  player("alaba", "大卫·阿拉巴", "奥地利", "AUT", "DEF", 70, 84, 84, 74, 80, 70),
  player("sabitzer", "马塞尔·萨比策", "奥地利", "AUT", "MID", 82, 72, 84, 78, 86, 68),
];

const state = {
  formation: "4-3-3",
  style: "balanced",
  pressing: 64,
  tempo: 68,
  group: "AUTO",
  selected: [
    "sommer",
    "tomiyasu",
    "akanji",
    "stones",
    "dest",
    "mac-allister",
    "kudus",
    "edson",
    "saka",
    "jonathan-david",
    "mitoma",
  ],
  lastTournament: null,
};

const els = {};

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  hydrateControls();
  bindEvents();
  normalizeSelectionForFormation();
  render();
});

function cacheElements() {
  Object.assign(els, {
    metricSelected: document.querySelector("#metricSelected"),
    metricBudget: document.querySelector("#metricBudget"),
    metricRating: document.querySelector("#metricRating"),
    playerPool: document.querySelector("#playerPool"),
    poolCount: document.querySelector("#poolCount"),
    searchInput: document.querySelector("#searchInput"),
    positionFilter: document.querySelector("#positionFilter"),
    countryFilter: document.querySelector("#countryFilter"),
    formationControls: document.querySelector("#formationControls"),
    styleControls: document.querySelector("#styleControls"),
    pressingInput: document.querySelector("#pressingInput"),
    pressingValue: document.querySelector("#pressingValue"),
    tempoInput: document.querySelector("#tempoInput"),
    tempoValue: document.querySelector("#tempoValue"),
    groupSelect: document.querySelector("#groupSelect"),
    pitch: document.querySelector("#pitch"),
    squadShape: document.querySelector("#squadShape"),
    squadStrip: document.querySelector("#squadStrip"),
    autoFill: document.querySelector("#autoFill"),
    clearSquad: document.querySelector("#clearSquad"),
    shuffleSquad: document.querySelector("#shuffleSquad"),
    simulateButton: document.querySelector("#simulateButton"),
    resultCard: document.querySelector("#resultCard"),
    ratingPanel: document.querySelector("#ratingPanel"),
    statusLine: document.querySelector("#statusLine"),
    standingsGrid: document.querySelector("#standingsGrid"),
    bracket: document.querySelector("#bracket"),
    groupMeta: document.querySelector("#groupMeta"),
    championMeta: document.querySelector("#championMeta"),
  });
}

function hydrateControls() {
  Object.keys(FORMATIONS).forEach((formation) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = formation;
    button.dataset.formation = formation;
    els.formationControls.append(button);
  });

  Object.entries(STYLE_OPTIONS).forEach(([key, option]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option.label;
    button.dataset.style = key;
    els.styleControls.append(button);
  });

  [...new Set(PLAYERS.map((item) => item.country))]
    .sort((a, b) => a.localeCompare(b, "zh-CN"))
    .forEach((country) => {
      const option = document.createElement("option");
      option.value = country;
      option.textContent = country;
      els.countryFilter.append(option);
    });

  Object.keys(TEAM_GROUPS).forEach((group) => {
    const option = document.createElement("option");
    option.value = group;
    option.textContent = `${group} 组`;
    els.groupSelect.append(option);
  });

  els.pressingInput.value = String(state.pressing);
  els.tempoInput.value = String(state.tempo);
}

function bindEvents() {
  els.searchInput.addEventListener("input", renderPlayerPool);
  els.positionFilter.addEventListener("change", renderPlayerPool);
  els.countryFilter.addEventListener("change", renderPlayerPool);

  els.formationControls.addEventListener("click", (event) => {
    const button = event.target.closest("[data-formation]");
    if (!button) return;
    state.formation = button.dataset.formation;
    normalizeSelectionForFormation();
    setStatus(`阵型切换为 ${state.formation}`);
    render();
  });

  els.styleControls.addEventListener("click", (event) => {
    const button = event.target.closest("[data-style]");
    if (!button) return;
    state.style = button.dataset.style;
    setStatus(`打法切换为 ${STYLE_OPTIONS[state.style].label}`);
    render();
  });

  els.pressingInput.addEventListener("input", () => {
    state.pressing = Number(els.pressingInput.value);
    renderRatings();
  });

  els.tempoInput.addEventListener("input", () => {
    state.tempo = Number(els.tempoInput.value);
    renderRatings();
  });

  els.groupSelect.addEventListener("change", () => {
    state.group = els.groupSelect.value;
  });

  els.autoFill.addEventListener("click", () => {
    autoFillSquad();
    setStatus("阵容已补齐");
    render();
  });

  els.clearSquad.addEventListener("click", () => {
    state.selected = [];
    state.lastTournament = null;
    setStatus("阵容已清空");
    render();
  });

  els.shuffleSquad.addEventListener("click", () => {
    draftRandomSquad();
    setStatus("已随机组队");
    render();
  });

  els.simulateButton.addEventListener("click", () => {
    if (!isSquadValid()) {
      setStatus("阵容未满");
      return;
    }
    state.lastTournament = runTournament();
    renderTournament();
  });

  els.playerPool.addEventListener("click", (event) => {
    const button = event.target.closest("[data-player-id]");
    if (!button) return;
    togglePlayer(button.dataset.playerId);
  });

  els.squadStrip.addEventListener("click", (event) => {
    const token = event.target.closest("[data-remove-id]");
    if (!token) return;
    removePlayer(token.dataset.removeId);
  });
}

function render() {
  renderTopMetrics();
  renderControls();
  renderPlayerPool();
  renderPitch();
  renderSquadStrip();
  renderRatings();
  renderTournament();
}

function renderTopMetrics() {
  const selected = getSelectedPlayers();
  const spent = selected.reduce((sum, item) => sum + item.value, 0);
  const rating = calculateFantasyTeam().overall;

  els.metricSelected.textContent = `${selected.length}/11`;
  els.metricBudget.textContent = String(BUDGET - spent);
  els.metricRating.textContent = selected.length ? String(Math.round(rating)) : "--";
  els.simulateButton.disabled = !isSquadValid();
}

function renderControls() {
  els.formationControls.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("active", button.dataset.formation === state.formation);
  });
  els.styleControls.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("active", button.dataset.style === state.style);
  });
  els.pressingValue.textContent = String(state.pressing);
  els.tempoValue.textContent = String(state.tempo);
  els.groupSelect.value = state.group;
  els.squadShape.textContent = `${state.formation} · ${STYLE_OPTIONS[state.style].label}`;
}

function renderPlayerPool() {
  const search = els.searchInput.value.trim().toLowerCase();
  const pos = els.positionFilter.value || "ALL";
  const country = els.countryFilter.value || "ALL";
  const selectedIds = new Set(state.selected);
  const requirements = getRequirements();
  const counts = countByPosition(getSelectedPlayers());
  const spent = getSelectedPlayers().reduce((sum, item) => sum + item.value, 0);

  const filtered = PLAYERS.filter((item) => {
    const matchesSearch =
      !search ||
      item.name.toLowerCase().includes(search) ||
      item.country.toLowerCase().includes(search) ||
      item.code.toLowerCase().includes(search);
    const matchesPos = pos === "ALL" || item.pos === pos;
    const matchesCountry = country === "ALL" || item.country === country;
    return matchesSearch && matchesPos && matchesCountry;
  }).sort((a, b) => playerRating(b) - playerRating(a));

  els.poolCount.textContent = `${filtered.length} 名球员`;
  els.playerPool.replaceChildren(
    ...filtered.map((item) => {
      const isSelected = selectedIds.has(item.id);
      const wouldExceedBudget = spent + item.value > BUDGET;
      const roleFull = counts[item.pos] >= requirements[item.pos];
      const card = document.createElement("article");
      card.className = `player-card${isSelected ? " is-selected" : ""}`;

      const avatar = document.createElement("div");
      avatar.className = "player-avatar";
      avatar.textContent = item.code;

      const main = document.createElement("div");
      main.className = "player-main";

      const name = document.createElement("div");
      name.className = "player-name";
      const strong = document.createElement("strong");
      strong.textContent = item.name;
      const tag = document.createElement("span");
      tag.className = `tag ${item.pos.toLowerCase()}`;
      tag.textContent = positionLabel(item.pos);
      name.append(strong, tag);

      const meta = document.createElement("div");
      meta.className = "player-meta";
      meta.append(`${item.country}`, `评分 ${Math.round(playerRating(item))}`, `${item.value}M`);

      const bars = document.createElement("div");
      bars.className = "mini-bars";
      ["atk", "ctl", "def"].forEach((stat) => {
        const bar = document.createElement("div");
        bar.className = "mini-bar";
        const fill = document.createElement("span");
        fill.style.width = `${item[stat]}%`;
        bar.append(fill);
        bars.append(bar);
      });

      main.append(name, meta, bars);

      const action = document.createElement("button");
      action.type = "button";
      action.className = `player-action${isSelected ? " remove" : ""}`;
      action.dataset.playerId = item.id;
      action.textContent = isSelected ? "−" : "+";
      action.title = isSelected ? "移出阵容" : "加入阵容";
      action.ariaLabel = action.title;
      action.disabled = !isSelected && (state.selected.length >= 11 || wouldExceedBudget || roleFull);

      card.append(avatar, main, action);
      return card;
    }),
  );
}

function renderPitch() {
  const slots = FORMATIONS[state.formation];
  const selected = getSelectedPlayers();
  const buckets = {
    GK: selected.filter((item) => item.pos === "GK"),
    DEF: selected.filter((item) => item.pos === "DEF"),
    MID: selected.filter((item) => item.pos === "MID"),
    FWD: selected.filter((item) => item.pos === "FWD"),
  };

  els.pitch.replaceChildren(
    ...slots.map(([pos, label, x, y]) => {
      const item = buckets[pos].shift();
      const slot = document.createElement("div");
      slot.className = `slot${item ? "" : " empty"}`;
      slot.style.left = `${x}%`;
      slot.style.top = `${y}%`;

      if (item) {
        const avatar = document.createElement("div");
        avatar.className = "slot-avatar";
        avatar.textContent = item.code;
        const name = document.createElement("strong");
        name.textContent = item.name;
        const meta = document.createElement("span");
        meta.textContent = `${label} · ${Math.round(playerRating(item))}`;
        slot.append(avatar, name, meta);
      } else {
        const name = document.createElement("strong");
        name.textContent = label;
        const meta = document.createElement("span");
        meta.textContent = positionLabel(pos);
        slot.append(name, meta);
      }
      return slot;
    }),
  );
}

function renderSquadStrip() {
  const selected = getSelectedPlayers();
  if (!selected.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "暂无球员";
    els.squadStrip.replaceChildren(empty);
    return;
  }

  els.squadStrip.replaceChildren(
    ...selected.map((item) => {
      const token = document.createElement("button");
      token.type = "button";
      token.className = "squad-token";
      token.dataset.removeId = item.id;
      token.title = "移出阵容";
      const name = document.createElement("strong");
      name.textContent = item.name;
      const meta = document.createElement("span");
      meta.textContent = `${positionLabel(item.pos)} · ${item.country} · ${item.value}M`;
      token.append(name, meta);
      return token;
    }),
  );
}

function renderRatings() {
  const teamStats = calculateFantasyTeam();
  const rows = [
    ["进攻", teamStats.attack],
    ["控制", teamStats.midfield],
    ["防守", teamStats.defense],
    ["体能", teamStats.stamina],
  ];

  els.ratingPanel.replaceChildren(
    ...rows.map(([label, value]) => {
      const row = document.createElement("div");
      row.className = "rating-row";
      const name = document.createElement("span");
      name.textContent = label;
      const track = document.createElement("div");
      track.className = "rating-track";
      const fill = document.createElement("span");
      fill.style.width = `${clamp(value, 0, 100)}%`;
      track.append(fill);
      const score = document.createElement("strong");
      score.textContent = String(Math.round(value || 0));
      row.append(name, track, score);
      return row;
    }),
  );

  els.pressingValue.textContent = String(state.pressing);
  els.tempoValue.textContent = String(state.tempo);
}

function renderTournament() {
  if (!state.lastTournament) {
    els.standingsGrid.replaceChildren(emptyBlock("开赛后显示小组积分"));
    els.bracket.replaceChildren(emptyBlock("开赛后显示淘汰赛路径"));
    els.groupMeta.textContent = "12 组 · 48 队";
    els.championMeta.textContent = "冠军待定";
    return;
  }

  const tournament = state.lastTournament;
  els.groupMeta.textContent = `入替 ${tournament.entryGroup} 组`;
  els.championMeta.textContent = `冠军：${tournament.champion.name}`;

  els.standingsGrid.replaceChildren(
    ...Object.entries(tournament.tables).map(([group, rows]) => {
      const table = document.createElement("div");
      table.className = "group-table";
      const title = document.createElement("h3");
      title.textContent = `${group} 组`;
      const header = document.createElement("div");
      header.className = "table-row header";
      header.append(textNode("球队"), textNode("分"), textNode("净"), textNode("进"));
      table.append(title, header);
      rows.forEach((row) => {
        const line = document.createElement("div");
        line.className = `table-row${row.name === USER_TEAM_NAME ? " user-team" : ""}`;
        const name = document.createElement("strong");
        name.textContent = row.name;
        line.append(name, textNode(row.pts), textNode(row.gd), textNode(row.gf));
        table.append(line);
      });
      return table;
    }),
  );

  els.bracket.replaceChildren(
    ...tournament.rounds.map((round) => {
      const section = document.createElement("section");
      section.className = "round";
      const title = document.createElement("h3");
      title.textContent = round.name;
      section.append(title);
      round.matches.forEach((match) => {
        const row = document.createElement("div");
        row.className = "match-row";
        const a = document.createElement("span");
        a.className = `team${match.winner.name === match.a.name ? " winner" : ""}`;
        a.textContent = match.a.name;
        const score = document.createElement("span");
        score.className = "score";
        score.textContent = `${match.goalsA}-${match.goalsB}`;
        if (match.penalties) score.textContent += ` 点 ${match.penalties}`;
        const b = document.createElement("span");
        b.className = `team${match.winner.name === match.b.name ? " winner" : ""}`;
        b.textContent = match.b.name;
        row.append(a, score, b);
        section.append(row);
      });
      return section;
    }),
  );

  const userFinish = tournament.userFinish;
  const copy =
    userFinish === "冠军"
      ? "你捧起了奖杯。"
      : userFinish
        ? `止步${userFinish}。`
        : "小组赛出局。";

  els.resultCard.replaceChildren(
    element("span", "result-kicker", "模拟结果"),
    element("strong", "", `${copy}`),
    element("p", "", `冠军：${tournament.champion.name}。你的球队战力 ${Math.round(tournament.userTeam.overall)}，小组为 ${tournament.entryGroup} 组。`),
  );
  setStatus(`${USER_TEAM_NAME}：${copy}`);
}

function runTournament() {
  const entryGroup = state.group === "AUTO" ? pickRandom(Object.keys(TEAM_GROUPS)) : state.group;
  const userTeam = calculateFantasyTeam();
  userTeam.name = USER_TEAM_NAME;
  userTeam.code = "YOU";
  userTeam.isUser = true;

  const groups = cloneGroupsWithUser(entryGroup, userTeam);
  const tables = {};
  const qualifiers = [];
  const thirds = [];

  Object.entries(groups).forEach(([group, teams]) => {
    const table = initializeTable(teams);
    groupFixtures(teams).forEach(([a, b]) => {
      const result = simulateMatch(a, b, false);
      applyGroupResult(table, result);
    });
    const rows = [...table.values()].sort(sortTableRows);
    tables[group] = rows;
    qualifiers.push(markSeed(rows[0], group, 1), markSeed(rows[1], group, 2));
    thirds.push(markSeed(rows[2], group, 3));
  });

  thirds.sort(sortTableRows).slice(0, 8).forEach((row) => qualifiers.push(row));

  const seeded = qualifiers
    .sort((a, b) => sortTableRows(a, b) || b.team.overall - a.team.overall)
    .map((row, index) => ({ ...row.team, seed: index + 1 }));

  const initialPairs = pairSeeds(seeded);
  const rounds = [];
  let contenders = initialPairs.map(([a, b]) => [a, b]);
  let userFinish = null;

  ["32强", "16强", "1/4决赛", "半决赛", "决赛"].forEach((roundName) => {
    const matches = contenders.map(([a, b]) => simulateMatch(a, b, true));
    rounds.push({ name: roundName, matches });

    const next = matches.map((match) => match.winner);
    const userMatch = matches.find((match) => match.a.isUser || match.b.isUser);
    if (userMatch && !userMatch.winner.isUser) {
      userFinish = roundName;
    }
    contenders = pairSequential(next);
  });

  const champion = rounds.at(-1).matches[0].winner;
  if (champion.isUser) userFinish = "冠军";
  if (!seeded.some((teamItem) => teamItem.isUser)) userFinish = null;

  return {
    entryGroup,
    userTeam,
    tables,
    rounds,
    champion,
    userFinish,
  };
}

function simulateMatch(a, b, knockout) {
  const styleSwing = randomBetween(-0.18, 0.18);
  const aEdge =
    (a.attack - b.defense) * 0.035 +
    (a.midfield - b.midfield) * 0.025 +
    (a.overall - b.overall) * 0.02 +
    styleSwing;
  const bEdge =
    (b.attack - a.defense) * 0.035 +
    (b.midfield - a.midfield) * 0.025 +
    (b.overall - a.overall) * 0.02 -
    styleSwing;

  let goalsA = poisson(clamp(1.22 + aEdge, 0.18, 4.2));
  let goalsB = poisson(clamp(1.22 + bEdge, 0.18, 4.2));
  let winner = null;
  let penalties = null;

  if (knockout && goalsA === goalsB) {
    const extraA = Math.random() < clamp((a.attack + a.stamina - b.defense) / 220, 0.12, 0.48) ? 1 : 0;
    const extraB = Math.random() < clamp((b.attack + b.stamina - a.defense) / 220, 0.12, 0.48) ? 1 : 0;
    goalsA += extraA;
    goalsB += extraB;
  }

  if (goalsA > goalsB) winner = a;
  if (goalsB > goalsA) winner = b;

  if (knockout && !winner) {
    const aPenaltySkill = a.overall + a.midfield * 0.3 + randomBetween(0, 18);
    const bPenaltySkill = b.overall + b.midfield * 0.3 + randomBetween(0, 18);
    winner = aPenaltySkill >= bPenaltySkill ? a : b;
    const base = winner === a ? "5-4" : "4-5";
    penalties = base;
  }

  return { a, b, goalsA, goalsB, winner, penalties };
}

function applyGroupResult(table, result) {
  const rowA = table.get(result.a.name);
  const rowB = table.get(result.b.name);
  rowA.played += 1;
  rowB.played += 1;
  rowA.gf += result.goalsA;
  rowA.ga += result.goalsB;
  rowB.gf += result.goalsB;
  rowB.ga += result.goalsA;
  rowA.gd = rowA.gf - rowA.ga;
  rowB.gd = rowB.gf - rowB.ga;
  if (result.goalsA > result.goalsB) {
    rowA.pts += 3;
  } else if (result.goalsB > result.goalsA) {
    rowB.pts += 3;
  } else {
    rowA.pts += 1;
    rowB.pts += 1;
  }
}

function calculateFantasyTeam() {
  const players = getSelectedPlayers();
  if (!players.length) {
    return team(USER_TEAM_NAME, "YOU", 0, 0, 0, 0);
  }

  const avg = (items, getter) => {
    if (!items.length) return average(players.map(getter));
    return average(items.map(getter));
  };

  const gks = players.filter((item) => item.pos === "GK");
  const defenders = players.filter((item) => item.pos === "DEF");
  const midfielders = players.filter((item) => item.pos === "MID");
  const forwards = players.filter((item) => item.pos === "FWD");

  const baseAttack =
    avg(forwards, (item) => item.atk * 0.72 + item.ctl * 0.18 + item.pace * 0.1) * 0.62 +
    avg(midfielders, (item) => item.atk * 0.28 + item.ctl * 0.52 + item.pace * 0.2) * 0.32 +
    avg(defenders, (item) => item.atk * 0.4 + item.ctl * 0.3 + item.pace * 0.3) * 0.06;

  const baseMidfield =
    avg(midfielders, (item) => item.ctl * 0.56 + item.def * 0.2 + item.atk * 0.14 + item.stamina * 0.1) * 0.58 +
    avg(forwards, (item) => item.ctl * 0.58 + item.atk * 0.24 + item.stamina * 0.18) * 0.18 +
    avg(defenders, (item) => item.ctl * 0.5 + item.def * 0.35 + item.stamina * 0.15) * 0.24;

  const baseDefense =
    avg(defenders, (item) => item.def * 0.68 + item.pace * 0.18 + item.ctl * 0.14) * 0.5 +
    avg(midfielders, (item) => item.def * 0.5 + item.ctl * 0.3 + item.stamina * 0.2) * 0.28 +
    avg(gks, (item) => item.def * 0.82 + item.ctl * 0.1 + item.stamina * 0.08) * 0.22;

  const baseStamina = average(players.map((item) => item.stamina));
  const style = STYLE_OPTIONS[state.style];
  const formationBonus = getFormationBonus(state.formation);
  const pressurePenalty = Math.max(0, (state.pressing - baseStamina) * 0.08);
  const tempoBonus = (state.tempo - 60) * 0.04;

  const attack = clamp(baseAttack + style.attack + formationBonus.attack + tempoBonus, 35, 99);
  const midfield = clamp(baseMidfield + style.midfield + formationBonus.midfield, 35, 99);
  const defense = clamp(baseDefense + style.defense + formationBonus.defense - pressurePenalty, 35, 99);
  const stamina = clamp(baseStamina + style.stamina - Math.max(0, state.pressing - 70) * 0.12, 35, 99);
  const overall = attack * 0.32 + midfield * 0.3 + defense * 0.28 + stamina * 0.1;

  return {
    name: USER_TEAM_NAME,
    code: "YOU",
    attack,
    midfield,
    defense,
    stamina,
    overall,
    rating: overall,
  };
}

function cloneGroupsWithUser(entryGroup, userTeam) {
  const output = {};
  Object.entries(TEAM_GROUPS).forEach(([group, teams]) => {
    output[group] = teams.map((item) => ({ ...item }));
  });
  const target = output[entryGroup];
  const weakestIndex = target.reduce((weakest, item, index, list) => {
    return item.overall < list[weakest].overall ? index : weakest;
  }, 0);
  target[weakestIndex] = { ...userTeam };
  return output;
}

function autoFillSquad() {
  const requirements = getRequirements();
  const selected = getSelectedPlayers();
  const selectedIds = new Set(state.selected);
  let spent = selected.reduce((sum, item) => sum + item.value, 0);
  const counts = countByPosition(selected);

  Object.keys(requirements).forEach((pos) => {
    while (counts[pos] < requirements[pos]) {
      const candidate = PLAYERS.filter((item) => {
        return item.pos === pos && !selectedIds.has(item.id) && spent + item.value <= BUDGET;
      }).sort((a, b) => valueScore(b) - valueScore(a))[0];
      if (!candidate) break;
      state.selected.push(candidate.id);
      selectedIds.add(candidate.id);
      spent += candidate.value;
      counts[pos] += 1;
    }
  });
}

function draftRandomSquad() {
  state.selected = [];
  const requirements = getRequirements();
  const positions = Object.entries(requirements).flatMap(([pos, count]) => Array(count).fill(pos));
  let spent = 0;
  positions.forEach((pos) => {
    const options = PLAYERS.filter((item) => {
      return item.pos === pos && !state.selected.includes(item.id) && spent + item.value <= BUDGET;
    }).sort((a, b) => valueScore(b) - valueScore(a));
    const topSlice = options.slice(0, Math.min(options.length, 18));
    const candidate = pickRandom(topSlice);
    if (candidate) {
      state.selected.push(candidate.id);
      spent += candidate.value;
    }
  });
  autoFillSquad();
}

function togglePlayer(id) {
  if (state.selected.includes(id)) {
    removePlayer(id);
    return;
  }
  const item = PLAYERS.find((playerItem) => playerItem.id === id);
  if (!item) return;
  const selected = getSelectedPlayers();
  const requirements = getRequirements();
  const counts = countByPosition(selected);
  const spent = selected.reduce((sum, playerItem) => sum + playerItem.value, 0);
  if (state.selected.length >= 11 || counts[item.pos] >= requirements[item.pos] || spent + item.value > BUDGET) {
    return;
  }
  state.selected.push(id);
  state.lastTournament = null;
  render();
}

function removePlayer(id) {
  state.selected = state.selected.filter((item) => item !== id);
  state.lastTournament = null;
  render();
}

function normalizeSelectionForFormation() {
  const requirements = getRequirements();
  const next = [];
  const counts = { GK: 0, DEF: 0, MID: 0, FWD: 0 };
  state.selected.forEach((id) => {
    const item = PLAYERS.find((playerItem) => playerItem.id === id);
    if (!item) return;
    if (counts[item.pos] >= requirements[item.pos]) return;
    next.push(id);
    counts[item.pos] += 1;
  });
  state.selected = next;
}

function isSquadValid() {
  if (state.selected.length !== 11) return false;
  const spent = getSelectedPlayers().reduce((sum, item) => sum + item.value, 0);
  const requirements = getRequirements();
  const counts = countByPosition(getSelectedPlayers());
  return spent <= BUDGET && Object.keys(requirements).every((pos) => counts[pos] === requirements[pos]);
}

function getSelectedPlayers() {
  const map = new Map(PLAYERS.map((item) => [item.id, item]));
  return state.selected.map((id) => map.get(id)).filter(Boolean);
}

function getRequirements() {
  return FORMATIONS[state.formation].reduce(
    (acc, [pos]) => {
      acc[pos] += 1;
      return acc;
    },
    { GK: 0, DEF: 0, MID: 0, FWD: 0 },
  );
}

function countByPosition(players) {
  return players.reduce(
    (acc, item) => {
      acc[item.pos] += 1;
      return acc;
    },
    { GK: 0, DEF: 0, MID: 0, FWD: 0 },
  );
}

function getFormationBonus(formation) {
  if (formation === "4-3-3") return { attack: 3, midfield: 0, defense: -1 };
  if (formation === "4-2-3-1") return { attack: 0, midfield: 2, defense: 2 };
  if (formation === "3-5-2") return { attack: 2, midfield: 3, defense: -2 };
  return { attack: 1, midfield: 1, defense: 1 };
}

function initializeTable(teams) {
  return new Map(
    teams.map((teamItem) => [
      teamItem.name,
      {
        team: teamItem,
        name: teamItem.name,
        played: 0,
        pts: 0,
        gf: 0,
        ga: 0,
        gd: 0,
      },
    ]),
  );
}

function groupFixtures(teams) {
  return [
    [teams[0], teams[1]],
    [teams[2], teams[3]],
    [teams[0], teams[2]],
    [teams[3], teams[1]],
    [teams[3], teams[0]],
    [teams[1], teams[2]],
  ];
}

function markSeed(row, group, place) {
  return {
    ...row,
    seedTag: `${group}${place}`,
  };
}

function pairSeeds(teams) {
  const pairs = [];
  const half = Math.floor(teams.length / 2);
  for (let index = 0; index < half; index += 1) {
    pairs.push([teams[index], teams[teams.length - 1 - index]]);
  }
  return pairs;
}

function pairSequential(teams) {
  const pairs = [];
  for (let index = 0; index < teams.length; index += 2) {
    if (teams[index + 1]) pairs.push([teams[index], teams[index + 1]]);
  }
  return pairs;
}

function sortTableRows(a, b) {
  return b.pts - a.pts || b.gd - a.gd || b.gf - a.gf || b.team.overall - a.team.overall;
}

function player(id, name, country, code, pos, atk, def, ctl, pace, stamina, value) {
  return { id, name, country, code, pos, atk, def, ctl, pace, stamina, value };
}

function team(name, code, overall, attack, midfield, defense) {
  return {
    name,
    code,
    overall,
    rating: overall,
    attack,
    midfield,
    defense,
    stamina: overall,
  };
}

function playerRating(item) {
  if (item.pos === "GK") return item.def * 0.72 + item.ctl * 0.18 + item.stamina * 0.1;
  if (item.pos === "DEF") return item.def * 0.58 + item.ctl * 0.18 + item.pace * 0.16 + item.stamina * 0.08;
  if (item.pos === "MID") return item.ctl * 0.44 + item.def * 0.2 + item.atk * 0.22 + item.stamina * 0.14;
  return item.atk * 0.54 + item.ctl * 0.22 + item.pace * 0.16 + item.stamina * 0.08;
}

function valueScore(item) {
  return playerRating(item) - item.value * 0.18 + Math.random() * 5;
}

function positionLabel(pos) {
  return {
    GK: "门将",
    DEF: "后卫",
    MID: "中场",
    FWD: "前锋",
  }[pos];
}

function average(items) {
  if (!items.length) return 0;
  return items.reduce((sum, value) => sum + value, 0) / items.length;
}

function poisson(lambda) {
  const limit = Math.exp(-lambda);
  let product = 1;
  let count = 0;
  do {
    count += 1;
    product *= Math.random();
  } while (product > limit);
  return Math.min(count - 1, 8);
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function pickRandom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function emptyBlock(text) {
  const block = document.createElement("div");
  block.className = "empty-state";
  block.textContent = text;
  return block;
}

function textNode(value) {
  return document.createTextNode(String(value));
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.textContent = text;
  return node;
}

function setStatus(text) {
  els.statusLine.textContent = text;
}

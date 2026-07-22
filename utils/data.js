// 轮播图数据
const bannerList = [
  "/images/banner1.jpg",
  "/images/banner2.jpg",
  "/images/banner3.jpg"
]

// 全部电影模拟数据
const movieData = [
  {
    id: 1,
    name: "星际穿越",
    score: 9.4,
    type: "科幻",
    director: "克里斯托弗·诺兰",
    actor: "马修·麦康纳、安妮·海瑟薇",
    desc: "近未来地球环境恶化，宇航员库珀穿越虫洞，为人类寻找宜居新家园，探讨亲情与时空。",
    img: "/images/m1.jpg"
  },
  {
    id: 2,
    name: "肖申克的救赎",
    score: 9.7,
    type: "剧情",
    director: "弗兰克·德拉邦特",
    actor: "蒂姆·罗宾斯、摩根·弗里曼",
    desc: "银行家安迪蒙冤入狱，在肖申克监狱隐忍二十年，用一把小锤子凿出通往自由的隧道。",
    img: "/images/m2.jpg"
  },
  {
    id: 3,
    name: "疯狂动物城",
    score: 9.2,
    type: "喜剧动画",
    director: "拜伦·霍华德",
    actor: "金妮弗·古德温、杰森·贝特曼",
    desc: "兔子朱迪成为动物城首位兔子警官，搭档狐狸尼克破解全城动物狂暴失踪谜案。",
    img: "/images/m3.jpg"
  },
  {
    id: 4,
    name: "流浪地球2",
    score: 8.3,
    type: "国产科幻",
    director: "郭帆",
    actor: "吴京、刘德华、李雪健",
    desc: "太阳急速膨胀，人类建造行星发动机与太空电梯，对抗月球危机，守护地球。",
    img: "/images/m4.jpg"
  },
  {
    id: 5,
    name: "泰坦尼克号",
    score: 9.5,
    type: "爱情",
    director: "詹姆斯·卡梅隆",
    actor: "莱昂纳多、凯特·温丝莱特",
    desc: "1912年泰坦尼克号邮轮上，穷画家杰克与贵族少女露丝跨越阶层的凄美爱情故事。",
    img: "/images/m5.jpg"
  },
  {
    id: 6,
    name: "飞驰人生2",
    score: 8.4,
    type: "喜剧",
    director: "韩寒",
    actor: "沈腾、范丞丞",
    desc: "落魄赛车手张弛重新组队，克服资金、伤病难题，重返巴音布鲁克赛场追逐梦想。",
    img: "/images/m6.jpg"
  },
  {
    id: 7,
    name: "爱乐之城",
    score: 8.4,
    type: "爱情",
    director: "达米恩·查泽雷",
    actor: "艾玛·斯通、瑞恩·高斯",
    desc: "故事发生在洛杉矶，讲述了两个怀揣梦想的年轻人在追梦路上的相遇、相爱与别离。",
    img: "/images/m7.jpg"
  },
  {
  id: 8,
    name: "绿皮书",
    score: 8.9,
    type: "剧情",
    director: "彼得·法雷里",
    actor: "维果·莫腾森、马赫沙拉·阿里",
    desc: "上世纪60年代，黑人钢琴家唐·谢利与白人助理托尼·瓦莱隆加在美国南部巡演途中，伴随着接触与了解衍生出一段跨越种族和阶级的友谊的故事。",
    img: "/images/m8.jpg"
  },
  {
  id: 9,
    name: "小丑",
    score: 8.7,
    type: "剧情",
    director: "托德·菲利普斯",
    actor: "罗伯特·德尼罗、华金·菲尼克斯",
    desc: "生活在哥谭市社会底层的亚瑟·弗兰克依靠扮演小丑谋生。他是一个同时患有狂笑症和多种精神障碍疾病的人，在情绪波动时无法控制自己的笑声。 ",
    img: "/images/m9.jpg"
  },
  {
  id: 10,
    name: "暮光之城",
    score: 9,
    type: "剧情/爱情",
    director: "凯瑟琳·哈德威克",
    actor: "克里斯汀·斯图尔特、罗伯特·帕丁森",
    desc: "因父母离异，贝拉来到福克斯小镇与父亲生活，在学校里她注意到神秘的爱德华·卡伦。随着交往深入，两人互生情愫，贝拉发现爱德华是吸血鬼，他为保护贝拉努力控制嗜血本能，同时他们还要面对来自其他吸血鬼的威胁。 ",
  img: "/images/m10.jpg"
},
]

module.exports = {
  bannerList,
  movieData
}
// data.js
export const movieList = [
  {id:1,name:'电影1'},
  {id:2,name:'电影2'}
]
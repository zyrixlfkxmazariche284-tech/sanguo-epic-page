
import { Character, TimelineEvent } from './types';

export const HERO_POEM = {
  title: "临江仙 · 滚滚长江东逝水",
  content: [
    "滚滚长江东逝水，浪花淘尽英雄。",
    "是非成败转头空。",
    "青山依旧在，几度夕阳红。",
    "白发渔樵江渚上，惯看秋月春风。",
    "一壶浊酒喜相逢。",
    "古今多少事，都付笑谈中。"
  ]
};

export const FEATURED_CHARACTERS: Character[] = [
  {
    name: "关羽",
    title: "义绝 · 忠义无双",
    tag: 'Loyalty',
    description: "千里走单骑，过五关斩六将，其忠义之志，千古垂范。",
    image: "./image/image.png",
    bioLink: "#",
    bio: "关羽，字云长，河东解良人。早年与刘备、张飞在桃园结义，情同手足。他温酒斩华雄，威震诸侯；面对曹操的高官厚禄、美女金帛，他丝毫不为所动，挂印封金，千里寻兄。在荆州期间，他水淹七军，威震华夏，其忠、义、勇的形象成为后世崇拜的“武圣”。虽终因大意失荆州而壮烈牺牲，但其浩然正气贯穿古今。"
  },
  {
    name: "诸葛亮",
    title: "智绝 · 算无遗策",
    tag: 'Wisdom',
    description: "鞠躬尽瘁，死而后已。运筹帷幄之中，决胜千里之外。",
    image: "./image/image copy.png",
    bioLink: "#",
    bio: "诸葛亮，字孔明，号卧龙。隐居隆中时，刘备三顾茅庐，其《隆中对》高瞻远瞩，奠定了三分天下的蓝图。他草船借箭、借东风、火烧赤壁，谈笑间强虏灰飞烟灭。入川后，他治蜀有方，南征孟获，七擒七纵。为兴复汉室，他六出祁山，上《出师表》以明志。最终病逝于五丈原，实践了“鞠躬尽瘁，死而后已”的伟大诺言。"
  },
  {
    name: "曹操",
    title: "奸绝 · 一代枭雄",
    tag: 'Ambition',
    description: "宁我负人，毋人负我。挟天子以令诸侯，开创魏基。",
    image: "./image/image copy 2.png",
    bioLink: "#",
    bio: "曹操，字孟德，东汉末年杰出的政治家、军事家、文学家。他在乱世中崛起，挟天子以令诸侯，平定北方。官渡之战中，他以少胜多击败袁绍。虽有“宁我负人，毋人负我”的狠戾一面，但他唯才是举，重用能臣将才，开创了曹魏基业。作为建安文学的领袖，其诗作“对酒当歌，人生几何”尽显枭雄壮志与人生感慨，是一个性格极其复杂的盖世英雄。"
  }
];

export const OTHER_CHARACTERS: Partial<Character>[] = [
  { name: "刘备", title: "仁德之君", bio: "刘备，字玄德。以仁德治天下，白手起家，建立蜀汉。" },
  { name: "孙权", title: "江东之主", bio: "孙权，字仲谋。年少有为，坐镇江东，三分天下有其一。" },
  { name: "张飞", title: "万人之敌", bio: "张飞，字翼德。长坂坡前一声吼，断桥退万敌。" },
  { name: "赵云", title: "常胜将军", bio: "赵云，字子龙。单骑救主，于百万军中如入无人之境。" },
  { name: "吕布", title: "三国第一猛将", bio: "吕布，字奉先。人中吕布，马中赤兔，战力冠绝古今。" },
  { name: "周瑜", title: "江东美周郎", bio: "周瑜，字公瑾。赤壁之战的总指挥，羽扇纶巾，谈笑破曹。" },
  { name: "司马懿", title: "深谋远虑", bio: "司马懿，字仲达。隐忍深沉，终成晋朝基业。" },
  { name: "貂蝉", title: "闭月之貌", bio: "貂蝉。倾国倾城，舍身报国，巧妙周旋于董卓与吕布之间。" }
];

export const TIMELINE: TimelineEvent[] = [
  { year: "184年", title: "黄巾起义", description: "苍天已死，黄天当立。天下大乱之始。" },
  { year: "190年", title: "讨伐董卓", description: "十八路诸侯并起，吕布虎牢关之勇。" },
  { year: "208年", title: "赤壁之战", description: "孙刘联军火烧赤壁，奠定三分天下之势。" },
  { year: "220年", title: "曹丕称帝", description: "东汉灭亡，魏国建立。进入三国鼎立期。" },
  { year: "280年", title: "西晋统一", description: "三分归晋，百年动荡终归一统。" }
];

export const POWER_DATA = [
  { name: '曹魏 (Wei)', influence: 45, color: '#3b82f6' },
  { name: '蜀汉 (Shu)', influence: 30, color: '#ef4444' },
  { name: '东吴 (Wu)', influence: 25, color: '#22c55e' }
];

export const BOOK_INFO = {
  title: "三国演义",
  subtitle: "中国古典四大名著之首",
  author: "罗贯中",
  cover: "https://img3m4.ddimg.cn/81/34/11018231514-1_w_1.jpg",
  buyLink: "https://product.dangdang.com/11018231514.html",
  ebookLink: "https://sanguo.5000yan.com/",
  description: "全名为《三国志通俗演义》，元末明初小说家罗贯中创作。作品展现了近百年的历史面貌，反映了黑暗社会状况，歌颂了忠义英雄，是我国第一部长篇章回体历史演义小说。"
};

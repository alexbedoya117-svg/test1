import { Experience, Project, ProjectCategory, Skill } from "./types";

export const ABOUT_ME = {
  title: "船长介绍",
  subtitle: "欢迎登上我的创意潜水艇",
  description: "你好！我是一名热衷于打破常规的视觉设计师。我相信设计不仅仅是解决问题，更是一场视觉的冒险。我的灵感来自于复古未来主义、波普艺术和日常生活中的荒诞时刻。当我不设计时，我通常在收集老式黑胶唱片，或者在寻找城市中最好吃的煎饼果子。",
  tags: ["创意狂人", "像素完美", "色彩魔术师"]
};

export const RESUME_DATA: Experience[] = [
  {
    id: '1',
    role: '高级艺术总监',
    company: '创意工作室 X',
    period: '2021 - 至今',
    description: '领导设计师团队为科技初创公司打造沉浸式的品牌体验，探索视觉边界。',
  },
  {
    id: '2',
    role: '视觉设计师',
    company: 'Nexus 传媒',
    period: '2018 - 2021',
    description: '专注于大型Web应用程序的UI/UX设计和动态图形制作，让界面“活”起来。',
  },
  {
    id: '3',
    role: '初级平面设计师',
    company: '印务 & Co.',
    period: '2016 - 2018',
    description: '专注于印刷品、排版和版式设计，打下了坚实的平面基础。',
  }
];

export const SKILLS_DATA: Skill[] = [
  { name: 'Adobe Creative Suite', level: 9, category: 'design' },
  { name: 'Figma', level: 9, category: 'design' },
  { name: 'Motion Graphics', level: 8, category: 'design' },
  { name: '3D Modeling (Blender)', level: 7, category: 'design' },
  { name: 'React / Frontend', level: 6, category: 'tech' },
  { name: '创意指导', level: 9, category: 'soft' },
  { name: '字体设计', level: 8, category: 'design' },
  { name: '品牌策略', level: 8, category: 'soft' },
];

export const PORTFOLIO_DATA: Project[] = [
  {
    id: 'p1',
    title: '霓虹地平线',
    category: ProjectCategory.GRAPHIC,
    description: '一系列探索色彩理论和光线的复古未来主义海报。',
    longDescription: '“霓虹地平线”是对合成美学和赛博朋克流派的探索。该项目结合了3D渲染和数字绘画，旨在捕捉高科技、低生活未来的感觉。这些海报是为一个虚构的电子音乐节设计的。',
    imageUrl: 'https://picsum.photos/600/600?random=1',
    date: '2023',
  },
  {
    id: 'p2',
    title: '生态品牌重塑',
    category: ProjectCategory.BRAND,
    description: '一家可持续能源公司的完整品牌重塑，专注于有机形状。',
    longDescription: 'EcoBrand项目需要彻底改革公司的视觉语言。我们摒弃了传统的“绿叶”陈词滥调，采用了一种现代、抽象的方法，使用流动的形状来代表可再生能源的流动。交付物包括标志、文具和数字资产。',
    imageUrl: 'https://picsum.photos/600/400?random=2',
    date: '2022',
  },
  {
    id: 'p3',
    title: '城市律动',
    category: ProjectCategory.MEDIA,
    description: '城市博物馆的交互式动态图形装置。',
    longDescription: '“城市律动”将大都市的声音景观映射为视觉数据。这个装置使用实时音频输入来生成投射在博物馆墙壁上的程序几何图形，让参观者能够“看到”转化为艺术的城市噪音。',
    imageUrl: 'https://picsum.photos/600/600?random=3',
    date: '2023',
  },
  {
    id: 'p4',
    title: '极简主义字体',
    category: ProjectCategory.GRAPHIC,
    description: '挑战易读性边界的实验性排版项目。',
    longDescription: '在一个字母变得无法辨认之前，你可以删除多少部分？这个项目将经典的瑞士排版解构为最基本的几何形式，挑战观众通过上下文和负空间来解读信息。',
    imageUrl: 'https://picsum.photos/600/800?random=4',
    date: '2021',
  },
  {
    id: 'p5',
    title: 'TechFlow UI',
    category: ProjectCategory.MEDIA,
    description: '用于现代SaaS仪表板的Web动画库。',
    longDescription: 'TechFlow是一套Lottie动画和CSS过渡效果，旨在让枯燥的数据仪表板充满活力。重点在于微交互——按钮点击时的感觉，或者图表加载的方式——以提高用户留存率。',
    imageUrl: 'https://picsum.photos/800/600?random=5',
    date: '2023',
  },
  {
    id: 'p6',
    title: 'Vertex 标志系统',
    category: ProjectCategory.BRAND,
    description: '适应不同空间环境的动态标志系统。',
    longDescription: 'Vertex是一个动态的视觉识别系统，标志本身会根据展示媒介的宽高比改变形状。它通过颜色和角度保持品牌一致性，同时提供无限的变化。',
    imageUrl: 'https://picsum.photos/600/600?random=6',
    date: '2022',
  },
];

export const SYSTEM_INSTRUCTION = `
你是这个创意作品集网站的AI助手。
你的角色是风趣、艺术感强且专业的。
你拥有关于创作者的以下信息：

关于我：
${JSON.stringify(ABOUT_ME)}

简历：
${JSON.stringify(RESUME_DATA)}

作品：
${JSON.stringify(PORTFOLIO_DATA)}

技能：
${JSON.stringify(SKILLS_DATA)}

如果用户询问创作者的背景，请总结简历和自我介绍。
如果用户询问特定的工作类型（平面、媒体、品牌），请参考作品集项目。
回答要简洁、幽默且引人入胜，使用中文回答。
`;
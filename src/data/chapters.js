export const chapters = [
  {
    id: 1,
    title: '三年级，从一支钢笔开始',
    range: '01—07',
    storyIds: [1, 2, 3, 4, 5, 6, 7],
    dateRange: '9 月',
    theme: '一层楼、一支钢笔、一句 Hello',
    intro:
      '三年级开学，教室搬到了四楼。窗子更高了，看得见远处的电视塔，也看得见云从楼顶上走过去。从这学期起，作业要用钢笔写——写错了不能擦，只能划一道，在旁边重新写。第一句英语从嘴里出来的时候，像一颗不听话的豆子。',
    cover: 'images/chapters/chapter-1.webp',
    alt: '四楼教室的窗边，一支钢笔和一瓶蓝黑墨水放在课桌上，窗外是初秋高高的天',
    color: '#B98A3E',
    soft: '#FBF0D7'
  },
  {
    id: 2,
    title: '家里多了一个“秘密”',
    range: '08—14',
    storyIds: [8, 9, 10, 11, 12, 13, 14],
    dateRange: '10 月—11 月',
    theme: '走开的饭桌、医院的心跳、奶奶的旧毛线',
    intro:
      '国庆回来的第一个早上，妈妈闻不得豆浆味，端着碗走开了。大人们在门缝后面说悄悄话，说完又装作什么都没说。十月的一个傍晚，妈妈坐下来，第一次把那件事说给我听。从那天起，家里的日历上，多了一个还没来的人。',
    cover: 'images/chapters/chapter-2.webp',
    alt: '秋夜的客厅，台灯下放着一团浅黄色的毛线和一根织了一半的小袜子',
    color: '#B56C67',
    soft: '#FAE8E5'
  },
  {
    id: 3,
    title: '秋天的手和眼',
    range: '15—21',
    storyIds: [15, 16, 17, 18, 19, 20, 21],
    dateRange: '11 月',
    theme: '一张作文纸、一圈跑道、一把多出来的椅子',
    intro:
      '十一月的风把操场吹得很干净。期中考试的作文题是《我的家》，我写了五口半人——那半个还没来。运动会上四百米跑得腿发酸，秋游的山路上红叶落在书包里。月底，四叶草小队开了一次会，议题只有一个：要不要再加一把椅子。',
    cover: 'images/chapters/chapter-3.webp',
    alt: '十一月午后的操场跑道，一只接力圈放在起跑线上，远处是落了叶的树',
    color: '#5E8B7D',
    soft: '#E9F2EF'
  },
  {
    id: 4,
    title: '冬天，慢慢长',
    range: '22—28',
    storyIds: [22, 23, 24, 25, 26, 27, 28],
    dateRange: '12 月—1 月',
    theme: '小豆子、一碗热汤、一台联欢会',
    intro:
      '冬天来了，天黑得早，家里的灯亮得早。妈妈的情绪像天气，有时晴，有时忽然下一阵雨。全家开始给那个还没来的人起小名；冬至那天汤锅冒着白汽；元旦联欢会上话筒坏了，可我们照样把歌唱完。',
    cover: 'images/chapters/chapter-4.webp',
    alt: '冬夜的餐桌，一锅冒着白汽的汤和几只碗，窗玻璃上凝着水珠',
    color: '#4F7FA6',
    soft: '#E8F1F8'
  },
  {
    id: 5,
    title: '三年级，再见',
    range: '29—35',
    storyIds: [29, 30, 31, 32, 33, 34, 35],
    dateRange: '1 月',
    theme: '三张复习纸、第一场雪、一份写“稳”的成绩单',
    intro:
      '一月像一条越走越窄的路：复习、考试、发成绩单，然后放假。这中间下了一场雪，雪把操场盖住，也把一学期盖住了。结业那天，妈妈的肚子已经藏不住了——明年六月，家里会多一个人，叫什么呢？还没有人知道。',
    cover: 'images/chapters/chapter-5.webp',
    alt: '结业日的教室，黑板上写着三年级再见，桌上摊着成绩单、钢笔和一支腊梅',
    color: '#7C649C',
    soft: '#F1EAF7'
  }
];

export const getChapter = (id) => chapters.find((chapter) => chapter.id === Number(id));

export const getChapterOfStory = (storyId) =>
  chapters.find((chapter) => chapter.storyIds.includes(Number(storyId)));

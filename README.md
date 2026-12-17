# joye-g3s1

《佳宜时光》三年级上学期（G3-S1），35 篇原创儿童校园成长故事。骨架来自 joye-g2s2。

## 这一册讲什么

- 九月开学，教室从三楼搬到四楼，窗子更高，看得见远处的电视塔。
- 三年级开始用钢笔写作业：写错了不能擦，只能划一道，在旁边重写。
- 英语课的第一句 Hello 卡在喉咙里，清和在楼梯间练到第七遍才说出口。
- 国庆回来，妈妈闻不得豆浆味；十月的一个傍晚，她把那件事告诉了佳宜——家里要多一个人。
- 十一月，全家第一次听见医院里的胎心；奶奶翻出旧毛线，爷爷翻起老字典，全家开始给“小豆子”起小名。
- 四叶草小队加了一把椅子，名字不改：四叶草是名字，不是人数。

## 插图

暂未生成，全部故事封面先落回 `public/images/placeholder.svg`。图片路径已按约定写好：

- 故事封面：`public/images/stories/NN.webp`（1024×768）
- 章节封面：`public/images/chapters/chapter-N.webp`（1536×1024）
- 人物：`public/images/characters/*.webp`（900×1200）
- 首页大图：`public/images/hero/hero.webp`（1792×1024）
- 场景图：`public/images/scenes/*.webp`（1024×768）

把原图放进 `raw-images/generated/`，再跑 `npm run images` 即可转成 WebP。

## 命令

```bash
npm install
npm run dev       # 本地开发，端口 5177
npm run validate  # 校验 35 篇故事的结构、字数与时间线
npm run build     # 生成 sitemap 并打包到 dist
npm run preview   # 预览打包结果，端口 4177
```

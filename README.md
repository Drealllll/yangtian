# 杨田 · 学术主页

中英双语学术个人网站，使用海军蓝、亮蓝与金色区分学术身份、研究和荣誉。首页以高清肖像、首届临床杰青、核心成果、重要荣誉及代表研究组织内容；内页包括论文、荣誉、成果与专利、学术交流、团队培养、简历、科普和联系。支持浅色/深色主题、关键词/年份/研究方向筛选、逐篇原文链接、复制引用和打印简历。

## 本地运行

需要 Node.js 18 或更新版本，无需安装依赖：

```powershell
node build.mjs
node server.mjs
```

访问 http://127.0.0.1:4173 。输出位于 `dist/`，可部署至 GitHub Pages 等静态托管服务。页面使用相对路径，支持 `/yangtian/` 项目路径及各子页面刷新。

## 修改内容

- `assets/site-data.js`：基础身份、邮箱和原有15篇论文；旧论文 ID 用于页面引用。
- `assets/academic-data.js`：教育、工作、任职、课题等基础履历数据。
- `assets/achievement-update.js`：2026年新版简历的累计指标、分类荣誉、授权专利、公开申请及软件著作权。
- `assets/publication-catalog.js`：扩充与校正后的84篇论文，包含研究方向、重点标记及 DOI / PubMed 标识。
- `assets/app.js`：各页面中英文介绍、导航与交互。
- `assets/styles.css`：基础组件与打印样式。
- `assets/showcase.css`：新版配色、首页布局、目录及移动端样式。
- `assets/yang-tian-profile.jpg`：提供的2026年PPT简历中的高清肖像。
- `index.html`：所有页面共享的 HTML 外壳。

数据依次加载 `site-data.js` → `academic-data.js` → `achievement-update.js` → `publication-catalog.js`，最后运行 `app.js`。更新后运行 `node build.mjs`。双语内容成对维护，论文应保留 DOI / PubMed 原始记录。

## 内容依据

资料核对时间：2026年11月30日。履历及肖像以维护者提供的2026年简历、考核材料和截图为基础；公开身份另参考[厦门大学2026年讲座介绍](https://life.xmu.edu.cn/info/1046/39812.htm)和[徐州医科大学讲座介绍](https://kjc.xzhmu.edu.cn/info/1013/3223.htm)。研究与科普动态参考[新华网人物报道](https://app.xinhuanet.com/news/article.html?articleId=859f0850627e52d6c4e8f272829e52d2)。公开学术邮箱来自[徐州医科大学导师页](https://yjsxxgl.xzhmu.edu.cn/gmis/dsfc/dsfcgrxx/CFFDC405F5A1A21B531B6161BE90B511)。

累计指标采用PPT口径：第一/通讯作者论文248篇（含共同）、引用超过10,000次、H指数50、31项研究纳入指南、主持国自然6项。这些不是实时数据库统计，不与考核期产出相加。截图中的229篇/H51/29项是另一版本，未混入上述指标。

论文目录为84篇选录，包含原有15篇和新增69篇；84篇均有DOI，83篇有PubMed编号。新增条目逐篇确认作者Tian Yang及其本人东方肝胆单位信息，目录不等同于248篇第一/通讯作者统计。12篇标为重点代表作。荣誉页按科研奖励、人才计划、国际会议分组，共34条记录。知识产权列出9条历史授权记录（4发明、5实用新型）、5项已公开发明申请和1项可核对的软件著作权；历史授权不表示目前法律状态均有效。

上海市科技一等奖按官方名录校正为2018年，江苏医学科技二等奖按原始决定校正为2020年。全国青年创新金奖年份在所给截图与医院报道间存在2026/2025差异，页面暂按维护者最新截图列2026年。杰青执行期限在材料间不一致，项目列表仅列2024年获选，不混合起止日期。

## GitHub Pages

仓库提供 `.github/workflows/pages.yml`。源码推送到 `main` 后，在 GitHub 仓库 Settings → Pages → Build and deployment 中选择 GitHub Actions，即可通过该工作流部署。默认项目网址为 `https://drealllll.github.io/yangtian/`；该地址是否已启用，以仓库 Pages 设置和 Actions 运行结果为准。

### 自定义域名 yangtian.me

先在仓库 Settings → Pages → Custom domain 填写 `yangtian.me` 并保存，再在域名的 DNS 管理平台配置：

| 主机记录 | 类型 | 记录值 |
| --- | --- | --- |
| @ | A | 185.199.108.153 |
| @ | A | 185.199.109.153 |
| @ | A | 185.199.110.153 |
| @ | A | 185.199.111.153 |
| www | CNAME | drealllll.github.io |

解析成功、证书签发后，在 Pages 中勾选 Enforce HTTPS。此仓库使用 GitHub Actions 发布，添加 `CNAME` 文件不能代替 Pages 中的域名设置。具体步骤以 [GitHub 官方说明](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)为准。

工作流从 Pages 设置自动读取网站地址，生成各页面的 canonical 与分享链接。修改域名设置后重新运行部署即可同步这些链接。本地运行 `node build.mjs` 默认使用 GitHub 项目网址；可设置环境变量 `SITE_URL=https://yangtian.me` 检查自定义域名输出。域名是否已生效，应以公共 DNS 和实际访问结果为准。

页面不展示本站项目、源码、GitHub或资料来源入口。ASAP与GAMAD以研究介绍和论文链接展示，未实现临床风险计算器。原始简历、考核文件及`qa-output/`中的临时核查记录不进入公开仓库。

版式参考：https://zhangkaicr.github.io/software/?lang=zh 。本站使用原生 HTML/CSS/JavaScript，未使用或声称使用 Jekyll / AcademicPages 的代码。

// Normalized achievements from the September 2026 CV and checked publication records.
// Keep cumulative CV metrics separate from the assessment-period figures.
(() => {
  const d = window.SITE_DATA;
  if (!d) return;
  const bi = (zh, en) => ({ zh, en });
  const entry = (period, zh, en, detailZh = '', detailEn = '') => ({ period, title: bi(zh, en), detail: bi(detailZh, detailEn) });

  d.metrics = { papers: '248', citations: '10,000+', hIndex: '50', guidelineStudies: '31', nsfc: '6' };
  d.stats = [
    { value: '248', label: bi('第一 / 通讯作者 SCI 论文（含共同）', 'SCI papers as first / corresponding author (including shared roles)') },
    { value: '10,000+', label: bi('论文总被引次数', 'Citations') },
    { value: '31', label: bi('纳入国内外指南的研究', 'Studies incorporated into guidelines') },
    { value: '6', label: bi('主持国家自然科学基金', 'NSFC projects led') }
  ];
  d.metricDetails = bi('第一 / 通讯作者含共同作者；涵盖 SCI 论著、综述和述评。', 'First / corresponding authorship includes shared authorship; papers include original research, reviews and commentaries.');
  d.profile.appointments = bi('院长助理 · 临床研究院副院长 · 中心实验室主任 · 肝外一科主任', 'Assistant to the Hospital President · Deputy Director, Clinical Research Institute · Director, Central Laboratory · Director, Hepatic Surgery Unit I');
  d.profile.intro = bi('杨田，医学博士，主任医师、教授、博士生导师、博士后合作导师。现任海军军医大学第三附属医院（上海东方肝胆外科医院）院长助理、临床研究院副院长、中心实验室主任、肝外一科主任。师从吴孟超院士，曾赴美国纽约西奈山医学院担任临床访问学者。', 'Tian Yang, MD, is a chief physician, professor and supervisor of doctoral and postdoctoral researchers at the Eastern Hepatobiliary Surgery Hospital, Naval Medical University, Shanghai. He serves as Assistant to the Hospital President, Deputy Director of the Clinical Research Institute, Director of the Central Laboratory and Director of Hepatic Surgery Unit I. He trained under Mengchao Wu and was a clinical fellow at Mount Sinai in New York.');

  // Conflicting project terms are not combined; preserve the agreed selection year.
  d.projects[0] = entry('2024', '国家杰出青年科学基金（首届临床杰青）', 'National Science Fund for Distinguished Young Scholars, inaugural clinical medicine cohort', '2024年获选；项目负责人', 'Selected in 2024; principal investigator');

  // The September CV explicitly describes the international committee roles as former roles.
  d.additionalAppointments = [
    bi('国际肝胆胰协会（IHPBA）、亚太肝胆胰协会（A-PHPBA）学术委员会原委员', 'Former scientific committee member, IHPBA and A-PHPBA'),
    bi('国际肝胆胰协会中国分会（CC-IHPBA）秘书长', 'Secretary-General, Chinese Chapter of IHPBA'),
    bi('中国临床肿瘤学会（CSCO）青年委员会副主任委员、肝癌专家委员会常务委员、胆道肿瘤专家委员会副秘书长', 'Vice Chair, CSCO Youth Committee; Standing Member, Liver Cancer Expert Committee; Deputy Secretary-General, Biliary Tract Cancer Expert Committee'),
    bi('中国抗癌协会中西医肝癌整合诊疗委员会副主任委员', 'Vice Chair, CACA Committee for Integrated Chinese and Western Medicine in Liver Cancer'),
    bi('中华医学会肝病学分会青年学组副组长', 'Deputy Lead, Young Members Group, Chinese Society of Hepatology'),
    bi('中国研究型医院学会肝胆胰外科专业委员会常务委员', 'Standing Member, Hepatopancreatobiliary Surgery Committee, Chinese Research Hospital Association'),
    bi('中国医药生物技术协会慢性病管理分会常务委员', 'Standing Member, Chronic Disease Management Branch, Chinese Medicinal Biotechnology Association'),
    bi('《中国医师进修杂志》副主编', 'Deputy Editor-in-Chief, Chinese Journal of Postgraduates of Medicine'),
    bi('Frontiers in Immunology 副主编；HBSN、HPB、Hepatic Oncology 等期刊编委', 'Associate Editor, Frontiers in Immunology; editorial board service for HBSN, HPB and Hepatic Oncology'),
    bi('《中华外科杂志》《中华消化外科杂志》《中华实验外科杂志》等期刊编委', 'Editorial board service for Chinese Journal of Surgery, Chinese Journal of Digestive Surgery and Chinese Journal of Experimental Surgery')
  ];

  const researchAwards = [
    entry('2026', '全国卫生健康行业青年创新大赛金奖', 'Gold Award, National Health Industry Youth Innovation Competition', '肝癌 ASAP 诊断模型的临床应用与推广', 'Clinical implementation of the ASAP model for liver cancer diagnosis'),
    entry('2025', '江苏省医学科技奖三等奖', 'Third Prize, Jiangsu Medical Science and Technology Award', '第2完成人', 'Second contributor'),
    entry('2025', '卫生健康行业青年创新大赛上海赛区金奖', 'Gold Award, Shanghai Division of the Health Industry Youth Innovation Competition', '肝癌 ASAP 诊断模型的临床应用与推广', 'Clinical implementation of the ASAP model for liver cancer diagnosis'),
    entry('2024', '中国抗癌协会肿瘤标志物创新技术产品一等奖', 'First Prize, CACA Innovative Tumor Biomarker Technology and Products'),
    entry('2023', '全国首届临床医学研究奖', 'Inaugural National Clinical Medical Research Award'),
    entry('2023', '全国肝癌规范化诊疗 MDT 实践最佳优胜奖', 'Best Award, National MDT Practice for Standardized Liver Cancer Care'),
    entry('2021', '全国肿瘤多学科团队整合诊疗奖一等奖', 'First Prize, National Oncology Multidisciplinary Team Integrated Care Award'),
    { ...entry('2020', '江苏医学科技奖二等奖', 'Second Prize, Jiangsu Medical Science and Technology Award', '原发性肝癌预后的个体化预测研究；第2完成人', 'Individualized prediction of prognosis in primary liver cancer; second contributor'), url: 'https://www.jsma.net.cn/UploadFile/kindeditor/file/20210202/20210202092459_4791.pdf' },
    { ...entry('2018', '上海市科学技术奖一等奖', 'First Prize, Shanghai Science and Technology Award', '肝癌个体化外科治疗策略的建立和应用；第2完成人', 'Establishment and application of individualized surgical strategies for liver cancer; second contributor'), url: 'https://stcsm.sh.gov.cn/kjjl/hjxmcx/20200109/0016-163029.html' },
    entry('2013', '上海市科学技术奖一等奖', 'First Prize, Shanghai Science and Technology Award', '第11完成人', 'Eleventh contributor')
  ];
  const talentAwards = [
    entry('2026', '中国抗癌协会青年科学家奖', 'Young Scientist Award, China Anti-Cancer Association'),
    entry('2025', '第十二届树兰医学奖青年奖', '12th Shulan Medicine Youth Award'),
    entry('2024', '国家杰出青年科学基金 · 首届临床杰青', 'National Science Fund for Distinguished Young Scholars · Inaugural Clinical Medicine Cohort'),
    entry('2024', '全国生命科学创新创业领军人物', 'National Leader in Life Science Innovation and Entrepreneurship'),
    entry('2023', '上海市优秀学术带头人', 'Shanghai Outstanding Academic Leader'),
    entry('2022', '上海市卫生健康学科带头人', 'Shanghai Health Discipline Leader'),
    entry('2022', '军队青年科技英才', 'Military Young Science and Technology Talent'),
    entry('2021', '上海市曙光学者', 'Shanghai Dawn Scholar'),
    entry('2020', '人民好医生金山茶花杰出贡献奖', 'Golden Camellia Outstanding Contribution Award'),
    entry('2018 / 2017', '上海市杰出医学青年人才 / 杰出青年医学人才', 'Shanghai Outstanding Young Medical Talent Programs'),
    entry('2016', '上海市浦江人才', 'Shanghai Pujiang Talent'),
    entry('2016', '上海市青年拔尖人才', 'Shanghai Outstanding Young Talent'),
    entry('2015', '上海市青年医师银蛇奖二等奖', 'Second Prize, Shanghai Silver Snake Award for Young Physicians'),
    entry('2012', '吴孟超医学青年基金奖', 'Mengchao Wu Young Medical Research Award'),
    entry('2012', '上海市青年科技启明星', 'Shanghai Rising-Star Program')
  ];
  const internationalAwards = [
    entry('2025', 'APASL · 青年科学家奖', 'APASL · Young Scientist Award', '亚太肝病学大会', 'Asian Pacific Association for the Study of the Liver meeting'),
    entry('2024 / 2018', 'IHPBA · 主会场报告荣誉', 'IHPBA · Plenary Presentation Recognition', '国际肝胆胰协会世界大会', 'IHPBA World Congress'),
    entry('2023', 'ESMO Asia · 最佳壁报展示奖', 'ESMO Asia · Best Poster Award', '新加坡', 'Singapore'),
    entry('2022', 'HBP Surgery Week · 大会主席特别荣誉奖', 'HBP Surgery Week · Presidential Award', '韩国首尔', 'Seoul, South Korea'),
    entry('2021', 'The Liver Week · 国际科学家奖', 'The Liver Week · Foreign Investigator Award', '线上会议（韩国主办）', 'Virtual meeting hosted from South Korea'),
    entry('2019 / 2018', 'HBP Surgery Week · 最佳口头报告奖', 'HBP Surgery Week · Best Oral Presentation Award', '韩国釜山', 'Busan, South Korea'),
    entry('2018', 'APPLE · 青年科学家奖', 'APPLE · Young Investigator Award', '亚太肝癌专家会议；韩国首尔', 'Asia-Pacific Primary Liver Cancer Expert Meeting; Seoul, South Korea'),
    entry('2016', 'APPLE · 最佳口头报告奖', 'APPLE · Best Oral Presentation Award', '中国香港', 'Hong Kong, China'),
    entry('2013', 'A-PHPBA · 青年科学家奖', 'A-PHPBA · Young Investigator Award', '中国上海', 'Shanghai, China')
  ];
  d.awardGroups = [
    { id: 'research', title: bi('科技奖励与临床创新', 'Research & Clinical Innovation'), items: researchAwards },
    { id: 'talent', title: bi('人才计划与个人荣誉', 'Distinctions & Talent Programs'), items: talentAwards },
    { id: 'international', title: bi('国际会议荣誉', 'International Conference Recognition'), items: internationalAwards }
  ];
  d.awards = [...researchAwards, ...talentAwards].sort((a, b) => b.period.localeCompare(a.period));
  d.conferenceAwards = internationalAwards;
  d.featuredHonors = [
    entry('2024', '首届临床杰青', 'Inaugural Clinical Distinguished Young Scholar', '国家杰出青年科学基金', 'National Science Fund for Distinguished Young Scholars'),
    entry('2025', '树兰医学奖青年奖', 'Shulan Medicine Youth Award', '第十二届树兰医学奖', '12th Shulan Medicine Awards'),
    entry('2026', '中国抗癌协会青年科学家奖', 'CACA Young Scientist Award', '中国抗癌协会', 'China Anti-Cancer Association'),
    entry('2018 / 2013', '两获上海市科学技术奖一等奖', 'Two Shanghai Science and Technology First Prizes', '2018年第2完成人 · 2013年第11完成人', 'Second contributor in 2018 · Eleventh contributor in 2013'),
    researchAwards[3],
    researchAwards[4],
    internationalAwards[3],
    internationalAwards[4]
  ];

  const utilityPatents = [
    {
      title: bi('一种新型可降解的创面填塞止血纱布', 'A biodegradable hemostatic gauze for wound packing'),
      number: 'ZL202221799939.5', publication: 'CN218792373U', granted: '2023-04-07', type: 'utility',
      inventors: bi('杨田、沈锋、吴寒、朱嘉琪、李超', 'Tian Yang, Feng Shen, Han Wu, Jiaqi Zhu, Chao Li'),
      url: 'https://patents.google.com/patent/CN218792373U/zh'
    },
    {
      title: bi('一种拼接式新型体外肝门阻断弹簧圈', 'A modular extracorporeal spring coil for hepatic inflow occlusion'),
      number: 'ZL202221664775.5', publication: 'CN217938298U', granted: '2022-12-02', type: 'utility',
      inventors: bi('杨田、李超、李镇利、刁永康', 'Tian Yang, Chao Li, Zhenli Li, Yongkang Diao'),
      url: 'https://patents.google.com/patent/CN217938298U/zh'
    },
    {
      title: bi('一种可预防针道转移、出血的经皮肿瘤穿刺活检装置', 'A percutaneous tumor biopsy device designed to prevent needle-tract seeding and bleeding'),
      number: 'ZL201820012444.0', publication: 'CN208677454U', granted: '2019-04-02', type: 'utility',
      inventors: bi('张汉、徐德超、李镇利、杨田', 'Han Zhang, Dechao Xu, Zhenli Li, Tian Yang'),
      url: 'https://patents.google.com/patent/CN208677454U/zh'
    },
    {
      title: bi('一种黏贴式血管压迫垫', 'An adhesive vascular compression pad'),
      number: 'ZL201320787339.1', publication: 'CN203619621U', granted: '2014-06-04', type: 'utility',
      inventors: bi('杨田、张金旻、张汉', 'Tian Yang, Jinmin Zhang, Han Zhang'),
      url: 'https://patents.google.com/patent/CN203619621U/zh'
    },
    {
      title: bi('一种呼吸机湿化器恒量加液管', 'A constant-volume filling tube for a ventilator humidifier'),
      number: 'ZL201120377993.6', publication: 'CN202277598U', granted: '2012-06-20', type: 'utility',
      inventors: bi('杨田、俞卫锋、张金旻', 'Tian Yang, Weifeng Yu, Jinmin Zhang'),
      url: 'https://patents.google.com/patent/CN202277598U/zh'
    }
  ];
  d.patents = [...d.patents.map(p => ({ ...p, type: 'invention' })), ...utilityPatents].sort((a, b) => b.granted.localeCompare(a.granted));
  // These dates record historical grants, not an assertion that every patent remains in force.
  d.patents.forEach(p => { p.status = 'granted'; });
  const application = (titleZh, titleEn, number, publication, filed, published, inventorsZh, inventorsEn) => ({
    title: bi(titleZh, titleEn), number, publication, filed, published,
    type: 'invention', status: 'published',
    inventors: bi(inventorsZh, inventorsEn), url: `https://patents.google.com/patent/${publication}/zh`
  });
  d.patentApplications = [
    application('一种指导肝癌治疗选择的cfDNA基因突变评分系统以及所使用的特异的标志物', 'A cfDNA mutation scoring system and specific biomarkers to guide liver cancer treatment selection', '202610526030.9', 'CN122303429A', '2026-04-21', '2026-06-30', '尉文新、沈锋、夏勇、沈皓、王葵、杨田', 'Wenxin Wei, Feng Shen, Yong Xia, Hao Shen, Kui Wang, Tian Yang'),
    application('一种缺氧调控型多级栓塞微球及肝癌治疗应用', 'Hypoxia-regulating multilevel embolic microspheres for liver cancer treatment', '202511183963.4', 'CN120983378A', '2025-08-22', '2025-11-21', '杨田、张楚悦、李晓民、吴寒、邢恩云、顾丽慧、徐家豪、王明达、赵宇泽、李超、史家宁', 'Tian Yang, Chuyue Zhang, Xiaomin Li, Han Wu, Enyun Xing, Lihui Gu, Jiahao Xu, Mingda Wang, Yuze Zhao, Chao Li, Jianing Shi'),
    application('一种酞菁-MOF杂化声动力材料及其肝癌免疫治疗应用', 'A phthalocyanine–MOF hybrid sonodynamic material for liver cancer immunotherapy', '202511183962.X', 'CN120754247A', '2025-08-22', '2025-10-10', '杨田、吴寒、顾丽慧、徐家豪、张楚悦、李宇辰、陈富杰、范慧萱、王明达、李超、沈锋', 'Tian Yang, Han Wu, Lihui Gu, Jiahao Xu, Chuyue Zhang, Yuchen Li, Fujie Chen, Huixuan Fan, Mingda Wang, Chao Li, Feng Shen'),
    application('有机磷光纳米闪烁体的制备方法及其在肝癌治疗中的应用', 'Preparation of organic phosphorescent nanoscintillators and their application in liver cancer treatment', '202411131474.X', 'CN118987274A', '2024-08-18', '2024-11-22', '杨田、顾丽慧、吴寒、蔡尚立、徐家豪、王明达、李超、姚岚清、刁永康', 'Tian Yang, Lihui Gu, Han Wu, Shangli Cai, Jiahao Xu, Mingda Wang, Chao Li, Lanqing Yao, Yongkang Diao'),
    application('一种负载两单抗药物的纳米复合水凝胶的制备方法及其应用', 'Preparation and application of a nanocomposite hydrogel loaded with two monoclonal antibody drugs', '202311006486.5', 'CN117045589A', '2023-08-11', '2023-11-14', '杨田、朱嘉琪、吴寒、黄东胜、沈锋、李超、王明达、姚岚清、李镇利、顾丽慧、尹东旭', 'Tian Yang, Jiaqi Zhu, Han Wu, Dongsheng Huang, Feng Shen, Chao Li, Mingda Wang, Lanqing Yao, Zhenli Li, Lihui Gu, Dongxu Yin')
  ];
  d.softwareCopyrights = [{
    title: bi('GAMAD肝癌早期诊断模型系统', 'GAMAD Early Liver Cancer Diagnosis Model System'),
    number: '2025SR0922079', year: '2025', type: 'software',
    detail: bi('计算机软件著作权；单位署名', 'Registered computer software copyright; institutional attribution')
  }];
  d.ipSummary = { value: '40+', label: bi('专利与软件著作权', 'Patents & Software Copyrights') };
})();

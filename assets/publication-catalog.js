// Curated publication catalog. Bibliographic records checked against NCBI PubMed.
// Load after site-data.js. Existing publication IDs remain stable for page references.
(function () {
  "use strict";
  if (!window.SITE_DATA || !Array.isArray(window.SITE_DATA.publications)) return;
  const additional = [
  {
    "id": "pmid42410425",
    "year": 2026,
    "type": "research",
    "title": "Liquid biopsy-based multi-omics approach for early detection of hepatocellular carcinoma (ASCEND-Hep): a multiphase prospective development and validation study.",
    "authors": "Wang C, Cai L, Yang Y, et al.",
    "journal": "BMC Medicine",
    "citation": "24(1)",
    "doi": "10.1186/s12916-026-05032-2",
    "pmid": "42410425",
    "topic": {
      "zh": "ASCEND-Hep · 多组学液体活检",
      "en": "ASCEND-Hep · Multi-omics liquid biopsy"
    },
    "researchArea": "detection",
    "featured": false
  },
  {
    "id": "pmid42680605",
    "year": 2026,
    "type": "research",
    "title": "Development and validation of the APASL score: A laboratory-based prognostic model for survival prediction in patients undergoing hepatectomy for hepatocellular carcinoma.",
    "authors": "Yin DX, He MD, Zhao YZ, et al.",
    "journal": "Hepatobiliary & Pancreatic Diseases International",
    "citation": "",
    "doi": "10.1016/j.hbpd.2026.08.005",
    "pmid": "42680605",
    "topic": {
      "zh": "APASL · 术后生存预测",
      "en": "APASL · Survival prediction"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid42108449",
    "year": 2026,
    "type": "review",
    "title": "From guardians to traitors: molecular mechanisms of tumor-induced T cell betrayal.",
    "authors": "Ye P, Kuang H, Lin A, et al.",
    "journal": "Molecular Cancer",
    "citation": "25(1)",
    "doi": "10.1186/s12943-026-02669-8",
    "pmid": "42108449",
    "topic": {
      "zh": "肿瘤免疫 · T 细胞",
      "en": "Tumor immunity · T cells"
    },
    "researchArea": "translation",
    "featured": false
  },
  {
    "id": "pmid41913379",
    "year": 2026,
    "type": "review",
    "title": "Surgery-centered integrated strategies for personalized hepatocellular carcinoma care.",
    "authors": "Cui Y, Du Z, Xu J, et al.",
    "journal": "Cancer Biology & Medicine",
    "citation": "23(8):1108-27",
    "doi": "10.20892/j.issn.2095-3941.2026.0045",
    "pmid": "41913379",
    "topic": {
      "zh": "以外科为中心的个体化治疗",
      "en": "Surgery-centered personalized care"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid41676768",
    "year": 2026,
    "type": "research",
    "title": "Laparoscopic approach reduces the incidence of postoperative pulmonary complications after hepatectomy for hepatocellular carcinoma: a multicenter overlap propensity score-weighted analysis.",
    "authors": "Xu J, Gu L, Wang X, et al.",
    "journal": "Hepatobiliary Surgery and Nutrition",
    "citation": "15(1):2",
    "doi": "10.21037/hbsn-24-276",
    "pmid": "41676768",
    "topic": {
      "zh": "腹腔镜肝切除 · 肺部并发症",
      "en": "Laparoscopic hepatectomy · Pulmonary complications"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid41672781",
    "year": 2026,
    "type": "research",
    "title": "Development and validation of six-parameter laboratory-based prognostic model (APHPBA score) for patients undergoing hepatectomy for hepatitis B virus-related hepatocellular carcinoma.",
    "authors": "Liu YF, Wang H, Zhou YH, et al.",
    "journal": "HPB",
    "citation": "28(5):635-643",
    "doi": "10.1016/j.hpb.2026.01.005",
    "pmid": "41672781",
    "topic": {
      "zh": "APHPBA · 预后模型",
      "en": "APHPBA · Prognostic model"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid41506131",
    "year": 2026,
    "type": "research",
    "title": "Development and validation of the APTNM staging system: Integration of serum biomarkers with TNM classification for enhanced prognostic stratification following hepatectomy for hepatocellular carcinoma.",
    "authors": "Li X, Liu YF, Zhou CY, et al.",
    "journal": "European Journal of Surgical Oncology",
    "citation": "52(2):111384",
    "doi": "10.1016/j.ejso.2026.111384",
    "pmid": "41506131",
    "topic": {
      "zh": "APTNM · 预后分期",
      "en": "APTNM · Prognostic staging"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid41362694",
    "year": 2025,
    "type": "research",
    "title": "Development and validation of an individualized online calculator for early mortality risk after hepatectomy among patients with HCC.",
    "authors": "Wang SY, Diao YK, Yang YZ, et al.",
    "journal": "iLIVER",
    "citation": "4(4):100201",
    "doi": "10.1016/j.iliver.2025.100201",
    "pmid": "41362694",
    "topic": {
      "zh": "肝切除 · 早期死亡风险",
      "en": "Hepatectomy · Early mortality risk"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid40928575",
    "year": 2025,
    "type": "research",
    "title": "Development and Validation of an Individualized Prediction Model for Postoperative Late Recurrence After Hepatectomy for Hepatocellular Carcinoma (POLAR-HCC): A Multicenter Study.",
    "authors": "Xu XF, Wu H, Gu LH, et al.",
    "journal": "Annals of Surgical Oncology",
    "citation": "32(13):9573-9583",
    "doi": "10.1245/s10434-025-18213-9",
    "pmid": "40928575",
    "topic": {
      "zh": "POLAR-HCC · 晚期复发预测",
      "en": "POLAR-HCC · Late recurrence prediction"
    },
    "researchArea": "recurrence",
    "featured": false
  },
  {
    "id": "pmid40829381",
    "year": 2025,
    "type": "research",
    "title": "Heterogeneity in prognosis for early-stage hepatocellular carcinoma after hepatectomy: A multicenter analysis of 4,623 patients across five major staging systems.",
    "authors": "Yao LQ, Fan HX, Chen FJ, et al.",
    "journal": "European Journal of Surgical Oncology",
    "citation": "51(10):110383",
    "doi": "10.1016/j.ejso.2025.110383",
    "pmid": "40829381",
    "topic": {
      "zh": "早期肝癌 · 预后异质性",
      "en": "Early-stage HCC · Prognostic heterogeneity"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid40769085",
    "year": 2025,
    "type": "research",
    "title": "Preoperative ASAP score predicts recurrence and survival following curative hepatic resection for hepatitis B virus-related hepatocellular carcinoma: A multicenter cohort study.",
    "authors": "Yin D, Wang Z, Li C, et al.",
    "journal": "European Journal of Surgical Oncology",
    "citation": "51(10):110361",
    "doi": "10.1016/j.ejso.2025.110361",
    "pmid": "40769085",
    "topic": {
      "zh": "ASAP · 复发与生存预测",
      "en": "ASAP · Recurrence and survival"
    },
    "researchArea": "recurrence",
    "featured": false
  },
  {
    "id": "pmid40202169",
    "year": 2025,
    "type": "research",
    "title": "α-Fetoprotein model versus Milan criteria in predicting outcomes after hepatic resection for hepatocellular carcinoma: multicentre study.",
    "authors": "Li C, Diao YK, Li YF, et al.",
    "journal": "BJS Open",
    "citation": "9(2)",
    "doi": "10.1093/bjsopen/zraf041",
    "pmid": "40202169",
    "topic": {
      "zh": "AFP 模型 · 米兰标准",
      "en": "AFP model · Milan criteria"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid40188279",
    "year": 2025,
    "type": "research",
    "title": "Statistical Cure After Hepatectomy for Hepatitis B Virus-Associated Hepatocellular Carcinoma: A Risk-Stratification Model.",
    "authors": "Li YF, Yao LQ, Li C, et al.",
    "journal": "Annals of Surgical Oncology",
    "citation": "32(6):4396-4407",
    "doi": "10.1245/s10434-025-17176-1",
    "pmid": "40188279",
    "topic": {
      "zh": "肝切除 · 统计学治愈",
      "en": "Hepatectomy · Statistical cure"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid40157713",
    "year": 2025,
    "type": "research",
    "title": "Tumor biology characteristics score based on alpha-fetoprotein and protein induced by vitamin K absence or antagonist II as a predictor for recurrence and survival after curative resection for hepatocellular carcinoma: a multicenter cohort study.",
    "authors": "Wang MD, Wang BD, Diao YK, et al.",
    "journal": "Journal of Gastrointestinal Surgery",
    "citation": "29(6):102038",
    "doi": "10.1016/j.gassur.2025.102038",
    "pmid": "40157713",
    "topic": {
      "zh": "AFP / PIVKA-II · 肿瘤生物学",
      "en": "AFP / PIVKA-II · Tumor biology"
    },
    "researchArea": "recurrence",
    "featured": false
  },
  {
    "id": "pmid40148147",
    "year": 2025,
    "type": "research",
    "title": "Impact of compliance to postoperative regular follow-up on long-term prognosis after curative resection for hepatocellular carcinoma: A multicenter analysis.",
    "authors": "Yao LQ, Gong JB, Cai L, et al.",
    "journal": "Hepatobiliary & Pancreatic Diseases International",
    "citation": "24(3):261-268",
    "doi": "10.1016/j.hbpd.2025.03.003",
    "pmid": "40148147",
    "topic": {
      "zh": "术后随访 · 长期预后",
      "en": "Postoperative follow-up · Long-term outcomes"
    },
    "researchArea": "recurrence",
    "featured": false
  },
  {
    "id": "pmid39921532",
    "year": 2024,
    "type": "research",
    "title": "Association of preoperative frailty with short- and long-term outcomes after hepatic resection for elderly patients with hepatocellular carcinoma: multicentre analysis.",
    "authors": "Diao YK, Li D, Wu H, et al.",
    "journal": "BJS Open",
    "citation": "9(1)",
    "doi": "10.1093/bjsopen/zrae171",
    "pmid": "39921532",
    "topic": {
      "zh": "老年肝癌 · 衰弱评估",
      "en": "Older patients · Frailty assessment"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid39917418",
    "year": 2025,
    "type": "research",
    "title": "Prognostic Value of the ASAP Score for Patients Undergoing Hepatic Resection for Hepatocellular Carcinoma: A Multicenter Analysis of 1,239 Patients.",
    "authors": "Yang T, Yin DX, Diao YK, et al.",
    "journal": "Journal of Clinical and Experimental Hepatology",
    "citation": "15(3):102497",
    "doi": "10.1016/j.jceh.2024.102497",
    "pmid": "39917418",
    "topic": {
      "zh": "ASAP · 外科预后",
      "en": "ASAP · Surgical prognosis"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid39749919",
    "year": 2025,
    "type": "research",
    "title": "Global, Regional, and National Burden of Primary Liver Cancer Attributable to Metabolic Risks: An Analysis of the Global Burden of Disease Study 1990-2021.",
    "authors": "Wu C, Targher G, Byrne CD, et al.",
    "journal": "The American Journal of Gastroenterology",
    "citation": "120(10):2280-2290",
    "doi": "10.14309/ajg.0000000000003288",
    "pmid": "39749919",
    "topic": {
      "zh": "肝癌疾病负担 · 代谢风险",
      "en": "Liver cancer burden · Metabolic risks"
    },
    "researchArea": "other",
    "featured": false
  },
  {
    "id": "pmid39730966",
    "year": 2025,
    "type": "research",
    "title": "Perioperative Changes in Serum Transaminases Levels Predicts Long-Term Survival Following Liver Resection of Hepatocellular Carcinoma.",
    "authors": "Lu J, Wang F, Zhang W, et al.",
    "journal": "Annals of Surgical Oncology",
    "citation": "32(4):2446-2455",
    "doi": "10.1245/s10434-024-16705-8",
    "pmid": "39730966",
    "topic": {
      "zh": "围手术期转氨酶 · 长期生存",
      "en": "Perioperative transaminases · Long-term survival"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid39271376",
    "year": 2024,
    "type": "research",
    "title": "Preoperative frailty as a key predictor of short- and long-term outcomes among octogenarians undergoing hepatectomy for hepatocellular carcinoma: a multicenter comprehensive analysis.",
    "authors": "Yang YF, Zhang P, Wu B, et al.",
    "journal": "HPB",
    "citation": "26(12):1495-1504",
    "doi": "10.1016/j.hpb.2024.08.010",
    "pmid": "39271376",
    "topic": {
      "zh": "高龄患者 · 围手术期风险",
      "en": "Octogenarians · Perioperative risk"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid38911192",
    "year": 2024,
    "type": "research",
    "title": "Association of Pringle maneuver with postoperative recurrence and survival following hepatectomy for hepatocellular carcinoma: a multicenter propensity score and competing-risks regression analysis.",
    "authors": "Tang SC, Diao YK, Lin KY, et al.",
    "journal": "Hepatobiliary Surgery and Nutrition",
    "citation": "13(3):412-424",
    "doi": "10.21037/hbsn-23-7",
    "pmid": "38911192",
    "topic": {
      "zh": "肝门阻断 · 复发与生存",
      "en": "Pringle maneuver · Recurrence and survival"
    },
    "researchArea": "recurrence",
    "featured": false
  },
  {
    "id": "pmid38907676",
    "year": 2024,
    "type": "research",
    "title": "Prognostic significance of postoperative serological incomplete conversion of AFP and PIVKA-II after hepatic resection for hepatocellular carcinoma: a multicenter analysis of 1755 patients.",
    "authors": "Wang M, Qian G, Xiao H, et al.",
    "journal": "The Oncologist",
    "citation": "29(12):e1723-e1733",
    "doi": "10.1093/oncolo/oyae139",
    "pmid": "38907676",
    "topic": {
      "zh": "AFP / PIVKA-II · 术后转阴",
      "en": "AFP / PIVKA-II · Postoperative conversion"
    },
    "researchArea": "recurrence",
    "featured": false
  },
  {
    "id": "pmid40636474",
    "year": 2024,
    "type": "research",
    "title": "Diagnostic performance comparisons of two commonly used multi-biomarker-based scores for detection of hepatocellular carcinoma in non-alcoholic fatty liver disease.",
    "authors": "Ouyang W, Wang MD, Guan MC, et al.",
    "journal": "iLIVER",
    "citation": "3(2):100098",
    "doi": "10.1016/j.iliver.2024.100098",
    "pmid": "40636474",
    "topic": {
      "zh": "脂肪性肝病 · 多标志物检测",
      "en": "Fatty liver disease · Multi-biomarker detection"
    },
    "researchArea": "detection",
    "featured": false
  },
  {
    "id": "pmid38734502",
    "year": 2024,
    "type": "research",
    "title": "Development and validation of nomograms to predict survival and recurrence after hepatectomy for intermediate/advanced (BCLC stage B/C) hepatocellular carcinoma.",
    "authors": "Diao YK, Sun L, Wang MD, et al.",
    "journal": "Surgery",
    "citation": "176(1):137-147",
    "doi": "10.1016/j.surg.2024.03.028",
    "pmid": "38734502",
    "topic": {
      "zh": "中晚期肝癌 · 外科风险预测",
      "en": "Intermediate / advanced HCC · Surgical prediction"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid38695305",
    "year": 2024,
    "type": "review",
    "title": "Conversion therapy for advanced hepatocellular carcinoma in the era of precision medicine: Current status, challenges and opportunities.",
    "authors": "Wang MD, Xu XJ, Wang KC, et al.",
    "journal": "Cancer Science",
    "citation": "115(7):2159-2169",
    "doi": "10.1111/cas.16194",
    "pmid": "38695305",
    "topic": {
      "zh": "精准医学 · 转化治疗",
      "en": "Precision medicine · Conversion therapy"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid38348655",
    "year": 2025,
    "type": "research",
    "title": "Perioperative Changes in Serum Transaminase Levels: Impact on Postoperative Morbidity After Liver Resection of Hepatocellular Carcinoma.",
    "authors": "Wang F, Lu J, Yang T, et al.",
    "journal": "Annals of Surgery",
    "citation": "281(4):624-631",
    "doi": "10.1097/SLA.0000000000006235",
    "pmid": "38348655",
    "topic": {
      "zh": "围手术期转氨酶 · 并发症",
      "en": "Perioperative transaminases · Morbidity"
    },
    "researchArea": "surgery",
    "featured": true
  },
  {
    "id": "pmid38322222",
    "year": 2024,
    "type": "research",
    "title": "Grading severity of microscopic vascular invasion was independently associated with recurrence and survival following hepatectomy for solitary hepatocellular carcinoma.",
    "authors": "Yao LQ, Li C, Diao YK, et al.",
    "journal": "Hepatobiliary Surgery and Nutrition",
    "citation": "13(1):16-28",
    "doi": "10.21037/hbsn-22-411",
    "pmid": "38322222",
    "topic": {
      "zh": "微血管侵犯 · 复发风险分层",
      "en": "Microvascular invasion · Recurrence stratification"
    },
    "researchArea": "recurrence",
    "featured": false
  },
  {
    "id": "pmid38199909",
    "year": 2025,
    "type": "research",
    "title": "Comparison between models for detecting hepatocellular carcinoma in patients with chronic liver diseases of various etiologies: ASAP score versus GALAD score.",
    "authors": "Sun LY, Wang NY, Diao YK, et al.",
    "journal": "Hepatobiliary & Pancreatic Diseases International",
    "citation": "24(4):412-422",
    "doi": "10.1016/j.hbpd.2023.12.004",
    "pmid": "38199909",
    "topic": {
      "zh": "ASAP 与 GALAD · 早期检测",
      "en": "ASAP versus GALAD · Early detection"
    },
    "researchArea": "detection",
    "featured": false
  },
  {
    "id": "pmid37925654",
    "year": 2024,
    "type": "research",
    "title": "Prognostic Value of Serum α-Fetoprotein Level as an Important Characteristic of Tumor Biology for Patients Undergoing Liver Resection of Early-Stage Hepatocellular Carcinoma (BCLC Stage 0/A): A Large Multicenter Analysis.",
    "authors": "Yao LQ, Fan ZQ, Wang MD, et al.",
    "journal": "Annals of Surgical Oncology",
    "citation": "31(2):1219-1231",
    "doi": "10.1245/s10434-023-14525-w",
    "pmid": "37925654",
    "topic": {
      "zh": "早期肝癌 · AFP 与肿瘤生物学",
      "en": "Early-stage HCC · AFP and tumor biology"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid37723113",
    "year": 2023,
    "type": "research",
    "title": "Refinement and validation of a comprehensive clinical diagnostic model (GAMAD) based on gender, age, multitarget circulating tumour DNA methylation signature and commonly used serological biomarkers for early detection of hepatocellular carcinoma: a multicentre, prospective observational study protocol.",
    "authors": "Yang T, Wang N, Wang F, Liu H, Shen F, Lv G.",
    "journal": "BMJ Open",
    "citation": "13(9):e076467",
    "doi": "10.1136/bmjopen-2023-076467",
    "pmid": "37723113",
    "topic": {
      "zh": "GAMAD · 前瞻性研究方案",
      "en": "GAMAD · Prospective study protocol"
    },
    "researchArea": "detection",
    "featured": false
  },
  {
    "id": "pmid37549980",
    "year": 2023,
    "type": "research",
    "title": "From clinical variables to multiomics analysis: a margin morphology-based gross classification system for hepatocellular carcinoma stratification.",
    "authors": "Fan Z, Jin M, Zhang L, et al.",
    "journal": "Gut",
    "citation": "72(11):2149-2163",
    "doi": "10.1136/gutjnl-2023-330461",
    "pmid": "37549980",
    "topic": {
      "zh": "肝癌形态分型 · 多组学",
      "en": "HCC morphology classification · Multiomics"
    },
    "researchArea": "surgery",
    "featured": true
  },
  {
    "id": "pmid37384119",
    "year": 2023,
    "type": "research",
    "title": "Liver resection versus liver transplantation for hepatocellular carcinoma within the Milan criteria based on estimated microvascular invasion risks.",
    "authors": "Yang P, Teng F, Bai S, et al.",
    "journal": "Gastroenterology Report",
    "citation": "11:goad035",
    "doi": "10.1093/gastro/goad035",
    "pmid": "37384119",
    "topic": {
      "zh": "肝切除与肝移植 · 风险分层",
      "en": "Resection versus transplantation · Risk stratification"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid37382760",
    "year": 2023,
    "type": "research",
    "title": "Perioperative safety, oncologic outcome, and risk factors of salvage liver resection for initially unresectable hepatocellular carcinoma converted by transarterial chemoembolization plus tyrosine kinase inhibitor and anti-PD-1 antibody: a retrospective multicenter study of 83 patients.",
    "authors": "Lin KY, Lin ZW, Chen QJ, et al.",
    "journal": "Hepatology International",
    "citation": "17(6):1477-1489",
    "doi": "10.1007/s12072-023-10561-6",
    "pmid": "37382760",
    "topic": {
      "zh": "联合转化治疗 · 挽救性肝切除",
      "en": "Combination conversion therapy · Salvage resection"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid37161522",
    "year": 2023,
    "type": "research",
    "title": "Postoperative infectious complications following laparoscopic versus open hepatectomy for hepatocellular carcinoma: a multicenter propensity score analysis of 3876 patients.",
    "authors": "Pu JL, Xu X, Chen LL, et al.",
    "journal": "International Journal of Surgery",
    "citation": "109(8):2267-2275",
    "doi": "10.1097/JS9.0000000000000446",
    "pmid": "37161522",
    "topic": {
      "zh": "腹腔镜与开腹 · 感染并发症",
      "en": "Laparoscopic versus open surgery · Infections"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid36974673",
    "year": 2023,
    "type": "research",
    "title": "Association of severity in the grading of microvascular invasion with long-term oncological prognosis after liver resection for early-stage hepatocellular carcinoma: a multicenter retrospective cohort study from a hepatitis B virus-endemic area.",
    "authors": "Xu XF, Diao YK, Zeng YY, et al.",
    "journal": "International Journal of Surgery",
    "citation": "109(4):841-849",
    "doi": "10.1097/JS9.0000000000000325",
    "pmid": "36974673",
    "topic": {
      "zh": "微血管侵犯分级 · 肿瘤预后",
      "en": "Microvascular invasion grading · Oncologic outcomes"
    },
    "researchArea": "recurrence",
    "featured": false
  },
  {
    "id": "pmid36769597",
    "year": 2023,
    "type": "review",
    "title": "The Performance of GALAD Score for Diagnosing Hepatocellular Carcinoma in Patients with Chronic Liver Diseases: A Systematic Review and Meta-Analysis.",
    "authors": "Guan MC, Zhang SY, Ding Q, et al.",
    "journal": "Journal of Clinical Medicine",
    "citation": "12(3)",
    "doi": "10.3390/jcm12030949",
    "pmid": "36769597",
    "topic": {
      "zh": "GALAD · 系统评价与荟萃分析",
      "en": "GALAD · Systematic review and meta-analysis"
    },
    "researchArea": "detection",
    "featured": false
  },
  {
    "id": "pmid36744779",
    "year": 2023,
    "type": "research",
    "title": "Development and Validation of an α-Fetoprotein Tumor Burden Score Model to Predict Postrecurrence Survival among Patients with Hepatocellular Carcinoma.",
    "authors": "Ding HF, Yang T, Lv Y, Zhang XF, Pawlik TM,  .",
    "journal": "Journal of the American College of Surgeons",
    "citation": "236(5):982-992",
    "doi": "10.1097/XCS.0000000000000638",
    "pmid": "36744779",
    "topic": {
      "zh": "AFP 肿瘤负荷 · 复发后生存",
      "en": "AFP tumor burden · Postrecurrence survival"
    },
    "researchArea": "recurrence",
    "featured": false
  },
  {
    "id": "pmid36710606",
    "year": 2023,
    "type": "review",
    "title": "Utility of combining PIVKA-II and AFP in the surveillance and monitoring of hepatocellular carcinoma in the Asia-Pacific region.",
    "authors": "Kim DY, Toan BN, Tan CK, et al.",
    "journal": "Clinical and Molecular Hepatology",
    "citation": "29(2):277-292",
    "doi": "10.3350/cmh.2022.0212",
    "pmid": "36710606",
    "topic": {
      "zh": "PIVKA-II 与 AFP · 亚太监测",
      "en": "PIVKA-II and AFP · Asia-Pacific surveillance"
    },
    "researchArea": "detection",
    "featured": false
  },
  {
    "id": "pmid36263214",
    "year": 2022,
    "type": "research",
    "title": "ASAP Score versus GALAD Score for detection of hepatitis C-related hepatocellular carcinoma: A multicenter case-control analysis.",
    "authors": "Liu SY, Li C, Sun LY, et al.",
    "journal": "Frontiers in Oncology",
    "citation": "12:1018396",
    "doi": "10.3389/fonc.2022.1018396",
    "pmid": "36263214",
    "topic": {
      "zh": "丙肝相关肝癌 · ASAP 与 GALAD",
      "en": "HCV-related HCC · ASAP versus GALAD"
    },
    "researchArea": "detection",
    "featured": false
  },
  {
    "id": "pmid36030039",
    "year": 2022,
    "type": "research",
    "title": "Development and validation of safety and efficacy-associated risk calculator for hepatocellular carcinoma in the elderly after resection (SEARCHER): A multi-institutional observational study.",
    "authors": "Chen ZX, Schwartz M, Gu LH, et al.",
    "journal": "International Journal of Surgery",
    "citation": "106:106842",
    "doi": "10.1016/j.ijsu.2022.106842",
    "pmid": "36030039",
    "topic": {
      "zh": "SEARCHER · 老年肝癌外科决策",
      "en": "SEARCHER · Surgical decisions in older patients"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid35995351",
    "year": 2022,
    "type": "research",
    "title": "Prothrombin induced by vitamin K Absence-II versus alpha-fetoprotein in detection of both resectable hepatocellular carcinoma and early recurrence after curative liver resection: A retrospective cohort study.",
    "authors": "Wang MD, Sun LY, Qian GJ, et al.",
    "journal": "International Journal of Surgery",
    "citation": "105:106843",
    "doi": "10.1016/j.ijsu.2022.106843",
    "pmid": "35995351",
    "topic": {
      "zh": "PIVKA-II · 肝癌及早期复发检测",
      "en": "PIVKA-II · HCC and early recurrence detection"
    },
    "researchArea": "detection",
    "featured": false
  },
  {
    "id": "pmid40213113",
    "year": 2022,
    "type": "review",
    "title": "Novel Strategy for Optimized Nanocatalytic Tumor Therapy: From an Updated View.",
    "authors": "Li ZL, Wu H, Zhu JQ, et al.",
    "journal": "Small Science",
    "citation": "2(7):2200024",
    "doi": "10.1002/smsc.202200024",
    "pmid": "40213113",
    "topic": {
      "zh": "纳米催化治疗 · 策略综述",
      "en": "Nanocatalytic therapy · Strategy review"
    },
    "researchArea": "translation",
    "featured": false
  },
  {
    "id": "pmid35643910",
    "year": 2022,
    "type": "research",
    "title": "Alpha-fetoprotein, protein induced by vitamin K absence or antagonist-II, lens culinaris agglutinin-reactive fraction of alpha-fetoprotein alone and in combination for early detection of hepatocellular carcinoma from nonalcoholic fatty liver disease: A multicenter analysis.",
    "authors": "Guan MC, Ouyang W, Liu SY, et al.",
    "journal": "Hepatobiliary & Pancreatic Diseases International",
    "citation": "21(6):559-568",
    "doi": "10.1016/j.hbpd.2022.05.003",
    "pmid": "35643910",
    "topic": {
      "zh": "NAFLD 相关肝癌 · 早期检测",
      "en": "NAFLD-associated HCC · Early detection"
    },
    "researchArea": "detection",
    "featured": false
  },
  {
    "id": "pmid35643251",
    "year": 2022,
    "type": "research",
    "title": "Association of Adjuvant Radiation Therapy With Long-Term Overall and Recurrence-Free Survival After Hepatectomy for Hepatocellular Carcinoma: A Multicenter Propensity-Matched Study.",
    "authors": "Gou XX, Shi HY, Li C, et al.",
    "journal": "International Journal of Radiation Oncology, Biology, Physics",
    "citation": "114(2):238-249",
    "doi": "10.1016/j.ijrobp.2022.05.020",
    "pmid": "35643251",
    "topic": {
      "zh": "辅助放疗 · 长期生存",
      "en": "Adjuvant radiotherapy · Long-term survival"
    },
    "researchArea": "recurrence",
    "featured": false
  },
  {
    "id": "pmid35583434",
    "year": 2022,
    "type": "review",
    "title": "Responsive Hydrogels Based on Triggered Click Reactions for Liver Cancer.",
    "authors": "Zhu JQ, Wu H, Li ZL, et al.",
    "journal": "Advanced Materials",
    "citation": "34(38):e2201651",
    "doi": "10.1002/adma.202201651",
    "pmid": "35583434",
    "topic": {
      "zh": "响应性水凝胶 · 药物递送",
      "en": "Responsive hydrogels · Drug delivery"
    },
    "researchArea": "translation",
    "featured": true
  },
  {
    "id": "pmid35192156",
    "year": 2022,
    "type": "research",
    "title": "Clinical Features of Recurrence After Hepatic Resection for Early-Stage Hepatocellular Carcinoma and Long-Term Survival Outcomes of Patients with Recurrence: A Multi-institutional Analysis.",
    "authors": "Yao LQ, Chen ZL, Feng ZH, et al.",
    "journal": "Annals of Surgical Oncology",
    "citation": "29(7):4291-4303",
    "doi": "10.1245/s10434-022-11454-y",
    "pmid": "35192156",
    "topic": {
      "zh": "早期肝癌 · 复发特征与生存",
      "en": "Early-stage HCC · Recurrence patterns and survival"
    },
    "researchArea": "recurrence",
    "featured": false
  },
  {
    "id": "pmid34791793",
    "year": 2021,
    "type": "research",
    "title": "Biointerfacing Antagonizing T-Cell Inhibitory Nanoparticles Potentiate Hepatocellular Carcinoma Checkpoint Blockade Therapy.",
    "authors": "Wu H, Zhu JQ, Xu XF, et al.",
    "journal": "Small",
    "citation": "17(51):e2105237",
    "doi": "10.1002/smll.202105237",
    "pmid": "34791793",
    "topic": {
      "zh": "纳米免疫治疗 · 免疫检查点",
      "en": "Nano-immunotherapy · Checkpoint blockade"
    },
    "researchArea": "translation",
    "featured": false
  },
  {
    "id": "pmid34772914",
    "year": 2021,
    "type": "research",
    "title": "Fatty acid transport protein-5 (FATP5) deficiency enhances hepatocellular carcinoma progression and metastasis by reprogramming cellular energy metabolism and regulating the AMPK-mTOR signaling pathway.",
    "authors": "Wang MD, Wang NY, Zhang HL, et al.",
    "journal": "Oncogenesis",
    "citation": "10(11):74",
    "doi": "10.1038/s41389-021-00364-5",
    "pmid": "34772914",
    "topic": {
      "zh": "FATP5 · 代谢重编程",
      "en": "FATP5 · Metabolic reprogramming"
    },
    "researchArea": "translation",
    "featured": false
  },
  {
    "id": "pmid34509526",
    "year": 2022,
    "type": "research",
    "title": "Circular RNA ACTN4 promotes intrahepatic cholangiocarcinoma progression by recruiting YBX1 to initiate FZD7 transcription.",
    "authors": "Chen Q, Wang H, Li Z, et al.",
    "journal": "Journal of Hepatology",
    "citation": "76(1):135-147",
    "doi": "10.1016/j.jhep.2021.08.027",
    "pmid": "34509526",
    "topic": {
      "zh": "circACTN4 · 肝内胆管癌机制",
      "en": "circACTN4 · Intrahepatic cholangiocarcinoma"
    },
    "researchArea": "translation",
    "featured": false
  },
  {
    "id": "pmid33534082",
    "year": 2021,
    "type": "research",
    "title": "Development and validation of an individualized prediction calculator of postoperative mortality within 6 months after surgical resection for hepatocellular carcinoma: an international multicenter study.",
    "authors": "Liang L, Quan B, Wu H, et al.",
    "journal": "Hepatology International",
    "citation": "15(2):459-471",
    "doi": "10.1007/s12072-021-10140-7",
    "pmid": "33534082",
    "topic": {
      "zh": "肝切除 · 术后早期死亡预测",
      "en": "Hepatectomy · Early postoperative mortality"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid33448111",
    "year": 2021,
    "type": "review",
    "title": "Nanotechnology for Hepatocellular Carcinoma: From Surveillance, Diagnosis to Management.",
    "authors": "Wu H, Wang MD, Liang L, et al.",
    "journal": "Small",
    "citation": "17(6):e2005236",
    "doi": "10.1002/smll.202005236",
    "pmid": "33448111",
    "topic": {
      "zh": "肝癌纳米技术 · 诊疗综述",
      "en": "Nanotechnology for HCC · Diagnosis and management"
    },
    "researchArea": "translation",
    "featured": false
  },
  {
    "id": "pmid33391461",
    "year": 2021,
    "type": "research",
    "title": "Extracellular-vesicles delivered tumor-specific sequential nanocatalysts can be used for MRI-informed nanocatalytic Therapy of hepatocellular carcinoma.",
    "authors": "Wu H, Xing H, Wu MC, Shen F, Chen Y, Yang T.",
    "journal": "Theranostics",
    "citation": "11(1):64-78",
    "doi": "10.7150/thno.46124",
    "pmid": "33391461",
    "topic": {
      "zh": "细胞外囊泡 · 纳米催化治疗",
      "en": "Extracellular vesicles · Nanocatalytic therapy"
    },
    "researchArea": "translation",
    "featured": false
  },
  {
    "id": "pmid32472951",
    "year": 2020,
    "type": "research",
    "title": "Early and Late Recurrence of Hepatitis B Virus-Associated Hepatocellular Carcinoma.",
    "authors": "Wang MD, Li C, Liang L, et al.",
    "journal": "The Oncologist",
    "citation": "25(10):e1541-e1551",
    "doi": "10.1634/theoncologist.2019-0944",
    "pmid": "32472951",
    "topic": {
      "zh": "乙肝相关肝癌 · 早期与晚期复发",
      "en": "HBV-associated HCC · Early and late recurrence"
    },
    "researchArea": "recurrence",
    "featured": false
  },
  {
    "id": "pmid32164877",
    "year": 2020,
    "type": "research",
    "title": "Adjuvant 131I-metuximab for hepatocellular carcinoma after liver resection: a randomised, controlled, multicentre, open-label, phase 2 trial.",
    "authors": "Li J, Xing J, Yang Y, et al.",
    "journal": "The Lancet Gastroenterology & Hepatology",
    "citation": "5(6):548-560",
    "doi": "10.1016/S2468-1253(19)30422-4",
    "pmid": "32164877",
    "topic": {
      "zh": "辅助放射免疫治疗 · 随机试验",
      "en": "Adjuvant radioimmunotherapy · Randomized trial"
    },
    "researchArea": "recurrence",
    "featured": true
  },
  {
    "id": "pmid31879090",
    "year": 2021,
    "type": "research",
    "title": "Repeat hepatectomy for patients with early and late recurrence of hepatocellular carcinoma: A multicenter propensity score matching analysis.",
    "authors": "Xing H, Sun LY, Yan WT, et al.",
    "journal": "Surgery",
    "citation": "169(4):911-920",
    "doi": "10.1016/j.surg.2019.11.005",
    "pmid": "31879090",
    "topic": {
      "zh": "复发性肝癌 · 再次肝切除",
      "en": "Recurrent HCC · Repeat hepatectomy"
    },
    "researchArea": "recurrence",
    "featured": false
  },
  {
    "id": "pmid31774468",
    "year": 2020,
    "type": "research",
    "title": "Long-term Effects of Repeat Hepatectomy vs Percutaneous Radiofrequency Ablation Among Patients With Recurrent Hepatocellular Carcinoma: A Randomized Clinical Trial.",
    "authors": "Xia Y, Li J, Liu G, et al.",
    "journal": "JAMA Oncology",
    "citation": "6(2):255-263",
    "doi": "10.1001/jamaoncol.2019.4477",
    "pmid": "31774468",
    "topic": {
      "zh": "再次肝切除与射频消融 · 随机试验",
      "en": "Repeat resection versus ablation · Randomized trial"
    },
    "researchArea": "recurrence",
    "featured": true
  },
  {
    "id": "pmid31607637",
    "year": 2020,
    "type": "research",
    "title": "Defining and predicting early recurrence after liver resection of hepatocellular carcinoma: a multi-institutional study.",
    "authors": "Xing H, Zhang WG, Cescon M, et al.",
    "journal": "HPB",
    "citation": "22(5):677-689",
    "doi": "10.1016/j.hpb.2019.09.006",
    "pmid": "31607637",
    "topic": {
      "zh": "早期复发 · 定义与预测",
      "en": "Early recurrence · Definition and prediction"
    },
    "researchArea": "recurrence",
    "featured": false
  },
  {
    "id": "pmid31361910",
    "year": 2020,
    "type": "research",
    "title": "Tissue and serum metabolomic phenotyping for diagnosis and prognosis of hepatocellular carcinoma.",
    "authors": "Han J, Han ML, Xing H, et al.",
    "journal": "International Journal of Cancer",
    "citation": "146(6):1741-1753",
    "doi": "10.1002/ijc.32599",
    "pmid": "31361910",
    "topic": {
      "zh": "组织与血清代谢组 · 诊断及预后",
      "en": "Tissue and serum metabolomics · Diagnosis and prognosis"
    },
    "researchArea": "detection",
    "featured": false
  },
  {
    "id": "pmid30718183",
    "year": 2019,
    "type": "research",
    "title": "The impact of resection margin and microvascular invasion on long-term prognosis after curative resection of hepatocellular carcinoma: a multi-institutional study.",
    "authors": "Han J, Li ZL, Xing H, et al.",
    "journal": "HPB",
    "citation": "21(8):962-971",
    "doi": "10.1016/j.hpb.2018.11.005",
    "pmid": "30718183",
    "topic": {
      "zh": "切缘与微血管侵犯 · 长期预后",
      "en": "Resection margin and microvascular invasion"
    },
    "researchArea": "recurrence",
    "featured": false
  },
  {
    "id": "pmid30594407",
    "year": 2019,
    "type": "research",
    "title": "Liver resection is justified for multinodular hepatocellular carcinoma in selected patients with cirrhosis: A multicenter analysis of 1,066 patients.",
    "authors": "Li ZL, Yu JJ, Guo JW, et al.",
    "journal": "European Journal of Surgical Oncology",
    "citation": "45(5):800-807",
    "doi": "10.1016/j.ejso.2018.12.016",
    "pmid": "30594407",
    "topic": {
      "zh": "多结节肝癌 · 外科适应证",
      "en": "Multinodular HCC · Surgical selection"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid30389456",
    "year": 2019,
    "type": "research",
    "title": "Tissue and serum metabolite profiling reveals potential biomarkers of human hepatocellular carcinoma.",
    "authors": "Han J, Qin WX, Li ZL, et al.",
    "journal": "Clinica Chimica Acta",
    "citation": "488:68-75",
    "doi": "10.1016/j.cca.2018.10.039",
    "pmid": "30389456",
    "topic": {
      "zh": "代谢组学 · 生物标志物",
      "en": "Metabolomics · Biomarkers"
    },
    "researchArea": "detection",
    "featured": false
  },
  {
    "id": "pmid30080736",
    "year": 2018,
    "type": "research",
    "title": "Liver Transplantation and Hepatic Resection can Achieve Cure for Hepatocellular Carcinoma.",
    "authors": "Pinna AD, Yang T, Mazzaferro V, et al.",
    "journal": "Annals of Surgery",
    "citation": "268(5):868-875",
    "doi": "10.1097/SLA.0000000000002889",
    "pmid": "30080736",
    "topic": {
      "zh": "肝切除与肝移植 · 治愈研究",
      "en": "Resection and transplantation · Cure research"
    },
    "researchArea": "surgery",
    "featured": true
  },
  {
    "id": "pmid30073257",
    "year": 2018,
    "type": "research",
    "title": "Association of Preoperative Antiviral Treatment With Incidences of Microvascular Invasion and Early Tumor Recurrence in Hepatitis B Virus-Related Hepatocellular Carcinoma.",
    "authors": "Li Z, Lei Z, Xia Y, et al.",
    "journal": "JAMA Surgery",
    "citation": "153(10):e182721",
    "doi": "10.1001/jamasurg.2018.2721",
    "pmid": "30073257",
    "topic": {
      "zh": "术前抗病毒治疗 · 微血管侵犯",
      "en": "Preoperative antiviral therapy · Microvascular invasion"
    },
    "researchArea": "recurrence",
    "featured": false
  },
  {
    "id": "pmid29663543",
    "year": 2018,
    "type": "research",
    "title": "Surface Nanopore Engineering of 2D MXenes for Targeted and Synergistic Multitherapies of Hepatocellular Carcinoma.",
    "authors": "Li Z, Zhang H, Han J, Chen Y, Lin H, Yang T.",
    "journal": "Advanced Materials",
    "citation": "30(25):e1706981",
    "doi": "10.1002/adma.201706981",
    "pmid": "29663543",
    "topic": {
      "zh": "二维 MXene · 协同纳米治疗",
      "en": "2D MXenes · Synergistic nanotherapy"
    },
    "researchArea": "translation",
    "featured": true
  },
  {
    "id": "pmid29155069",
    "year": 2018,
    "type": "research",
    "title": "Antiviral therapy improves survival in patients with HBV infection and intrahepatic cholangiocarcinoma undergoing liver resection.",
    "authors": "Lei Z, Xia Y, Si A, et al.",
    "journal": "Journal of Hepatology",
    "citation": "68(4):655-662",
    "doi": "10.1016/j.jhep.2017.11.015",
    "pmid": "29155069",
    "topic": {
      "zh": "肝内胆管癌 · 抗病毒治疗",
      "en": "Intrahepatic cholangiocarcinoma · Antiviral therapy"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid28634137",
    "year": 2017,
    "type": "research",
    "title": "Comparison of Patterns and Outcomes of Liver Resection for Hepatocellular Carcinoma: East vs West.",
    "authors": "Yang T, Tabrizian P, Zhang H, et al.",
    "journal": "Clinical Gastroenterology and Hepatology",
    "citation": "15(12):1972-1974",
    "doi": "10.1016/j.cgh.2017.06.025",
    "pmid": "28634137",
    "topic": {
      "zh": "东西方肝切除 · 国际比较",
      "en": "Liver resection · East–West comparison"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid27923614",
    "year": 2017,
    "type": "research",
    "title": "Antiviral Therapy Inhibits Viral Reactivation and Improves Survival after Repeat Hepatectomy for Hepatitis B Virus-Related Recurrent Hepatocellular Carcinoma.",
    "authors": "Huang S, Xia Y, Lei Z, et al.",
    "journal": "Journal of the American College of Surgeons",
    "citation": "224(3):283-293.e4",
    "doi": "10.1016/j.jamcollsurg.2016.11.009",
    "pmid": "27923614",
    "topic": {
      "zh": "再次肝切除 · 抗病毒治疗",
      "en": "Repeat hepatectomy · Antiviral therapy"
    },
    "researchArea": "recurrence",
    "featured": false
  },
  {
    "id": "pmid26596543",
    "year": 2016,
    "type": "research",
    "title": "Perioperative blood transfusion does not influence recurrence-free and overall survivals after curative resection for hepatocellular carcinoma: A Propensity Score Matching Analysis.",
    "authors": "Yang T, Lu JH, Lau WY, et al.",
    "journal": "Journal of Hepatology",
    "citation": "64(3):583-93",
    "doi": "10.1016/j.jhep.2015.10.012",
    "pmid": "26596543",
    "topic": {
      "zh": "围手术期输血 · 倾向评分研究",
      "en": "Perioperative transfusion · Propensity-matched study"
    },
    "researchArea": "surgery",
    "featured": false
  },
  {
    "id": "pmid25398772",
    "year": 2016,
    "type": "research",
    "title": "STK33 promotes hepatocellular carcinoma through binding to c-Myc.",
    "authors": "Yang T, Song B, Zhang J, et al.",
    "journal": "Gut",
    "citation": "65(1):124-33",
    "doi": "10.1136/gutjnl-2014-307545",
    "pmid": "25398772",
    "topic": {
      "zh": "STK33 / c-Myc · 肝癌机制",
      "en": "STK33 / c-Myc · HCC mechanisms"
    },
    "researchArea": "translation",
    "featured": false
  }
];
  const originalAreas = {
  "gamad2026": "detection",
  "sdt2026": "translation",
  "wu2025": "translation",
  "methylation2025": "detection",
  "nanoscintillator2025": "translation",
  "hydrogel2024": "translation",
  "nodular2024": "surgery",
  "nanosheet2024": "translation",
  "yang2023": "surgery",
  "singlecell2023": "translation",
  "recurrence2023": "recurrence",
  "yang2020": "surgery",
  "xu2019": "recurrence",
  "asap2019": "detection",
  "yang2011": "other"
};
  const featured = new Set(["asap2019", "gamad2026", "methylation2025", "nanoscintillator2025", "pmid29663543", "pmid30080736", "pmid31774468", "pmid32164877", "pmid35583434", "pmid37549980", "pmid38348655", "xu2019"]);
  const merged = new Map();
  for (const publication of [...window.SITE_DATA.publications, ...additional]) {
    if (!merged.has(publication.id)) {
      merged.set(publication.id, {
        ...publication,
        researchArea: publication.researchArea || originalAreas[publication.id] || "other",
        featured: featured.has(publication.id)
      });
    }
  }
  window.SITE_DATA.publications = [...merged.values()].sort((a, b) =>
    b.year - a.year || Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title)
  );
})();

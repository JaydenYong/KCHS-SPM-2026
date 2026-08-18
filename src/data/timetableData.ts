import { ExamSession, SubjectInfo, Language } from '../types';

export const RAW_TIMETABLE_DATA: ExamSession[] = [
  {
    code: "1103/3",
    subject_code: "1103",
    paper: "Bahasa Melayu Kertas 3 (Ujian Bertutur)",
    type: "Oral",
    date: "2026-10-26",
    date_end: "2026-10-29",
    day: "Isnin - Khamis",
    time_start: "08:00",
    time_end: "16:10",
    streams: ["common"],
    notes: {
      ms: "Calon dikehendaki berada di bilik menunggu 30 minit lebih awal. Giliran mengikut jadual giliran sekolah.",
      en: "Candidates must be at the waiting room 30 minutes early. Batches follow school schedule.",
      zh: "考生须提前30分钟到达等候室。按学校公布的分批批次进行。"
    }
  },
  {
    code: "1119/3",
    subject_code: "1119",
    paper: "Bahasa Inggeris Kertas 3 (Ujian Bertutur)",
    type: "Oral",
    date: "2026-11-02",
    date_end: "2026-11-05",
    day: "Isnin - Khamis",
    time_start: "08:00",
    time_end: "16:15",
    streams: ["common"],
    notes: {
      ms: "Ujian bertutur berpasangan (paired speaking test). Sila bawa kad pengenalan dan slip peperiksaan.",
      en: "Paired speaking test. Please bring NRIC and SPM exam registration slip.",
      zh: "配对口语测试（2人一组）。请携带身份证及考试准考证。"
    }
  },
  {
    code: "4531/3",
    subject_code: "4531",
    paper: "Fizik Kertas 3 (Ujian Amali Sains)",
    type: "Practical",
    date: "2026-11-16",
    day: "Isnin",
    time_start: "08:05",
    time_end: "13:00",
    streams: ["science"],
    notes: {
      ms: "Ujian amali bertulis / makmal fizik. Calon wajib memakai baju makmal / pakaian seragam lengkap.",
      en: "Physics science practical examination. Lab coat / complete school uniform required.",
      zh: "物理科学实验操作考。请穿戴整齐校服/实验服。"
    }
  },
  {
    code: "4541/3",
    subject_code: "4541",
    paper: "Kimia Kertas 3 (Ujian Amali Sains)",
    type: "Practical",
    date: "2026-11-17",
    day: "Selasa",
    time_start: "08:05",
    time_end: "13:00",
    streams: ["science"],
    notes: {
      ms: "Ujian amali kimia. Bawa kalkulator saintifik yang dibenarkan.",
      en: "Chemistry practical exam. Bring approved non-programmable scientific calculator.",
      zh: "化学科学实验操作考。请携带符合教育部规定之科学计算器。"
    }
  },
  {
    code: "4551/3",
    subject_code: "4551",
    paper: "Biologi Kertas 3 (Ujian Amali Sains)",
    type: "Practical",
    date: "2026-11-18",
    day: "Rabu",
    time_start: "08:05",
    time_end: "13:00",
    streams: ["science"],
    notes: {
      ms: "Ujian amali biologi. Sila bawa peralatan geometri dan alat tulis mencukupi.",
      en: "Biology practical exam. Bring complete stationery and drawing tools.",
      zh: "生物科学实验操作考。请自备完整文具及绘图用具。"
    }
  },
  {
    code: "1103/4",
    subject_code: "1103",
    paper: "Bahasa Melayu Kertas 4 (Ujian Mendengar)",
    type: "Listening",
    date: "2026-11-23",
    day: "Isnin",
    time_start: "09:00",
    time_end: "09:30",
    streams: ["common"],
    notes: {
      ms: "Tempoh ujian 30 minit. Calon tidak dibenarkan masuk selepas rakaman audio dimulakan.",
      en: "Duration 30 mins. No candidate allowed to enter after audio playback begins.",
      zh: "考试时长30分钟。录音音频播放开始后严禁入场。"
    }
  },
  {
    code: "1103/1",
    subject_code: "1103",
    paper: "Bahasa Melayu Kertas 1",
    type: "Written",
    date: "2026-11-23",
    day: "Isnin",
    time_start: "10:45",
    time_end: "12:45",
    streams: ["common"],
    notes: {
      ms: "Karangan Bahagian A & B. Tempoh: 2 jam.",
      en: "Essay writing Section A & B. Duration: 2 hours.",
      zh: "作文（甲组及乙组），考试时间：2小时。"
    }
  },
  {
    code: "1103/2",
    subject_code: "1103",
    paper: "Bahasa Melayu Kertas 2",
    type: "Written",
    date: "2026-11-23",
    day: "Isnin",
    time_start: "14:30",
    time_end: "17:00",
    streams: ["common"],
    notes: {
      ms: "Sistem & Aplikasi Bahasa, Pemahaman & Rumusan, Novel. Tempoh: 2 jam 30 minit.",
      en: "Language Systems & Applications, Comprehension, Summary, Novel. Duration: 2h 30m.",
      zh: "语文知识、现代文阅读理解与概述、小说文学。考试时间：2小时30分。"
    }
  },
  {
    code: "1119/4",
    subject_code: "1119",
    paper: "Bahasa Inggeris Kertas 4 (Ujian Mendengar)",
    type: "Listening",
    date: "2026-11-24",
    day: "Selasa",
    time_start: "09:00",
    time_end: "09:40",
    streams: ["common"],
    notes: {
      ms: "Ujian Mendengar Bahasa Inggeris. Tempoh: 40 minit.",
      en: "English Listening Examination. Duration: 40 minutes.",
      zh: "英文听力测试。考试时间：40分钟。"
    }
  },
  {
    code: "1119/1",
    subject_code: "1119",
    paper: "Bahasa Inggeris Kertas 1",
    type: "Written",
    date: "2026-11-24",
    day: "Selasa",
    time_start: "11:00",
    time_end: "12:30",
    streams: ["common"],
    notes: {
      ms: "Reading & Use of English. Tempoh: 1 jam 30 minit.",
      en: "Reading and Use of English. Duration: 1 hour 30 minutes.",
      zh: "阅读理解与英语运用。考试时间：1小时30分。"
    }
  },
  {
    code: "1119/2",
    subject_code: "1119",
    paper: "Bahasa Inggeris Kertas 2",
    type: "Written",
    date: "2026-11-24",
    day: "Selasa",
    time_start: "14:30",
    time_end: "16:00",
    streams: ["common"],
    notes: {
      ms: "Writing Paper. Tempoh: 1 jam 30 minit.",
      en: "Writing Paper (Guided & Extended Writing). Duration: 1 hour 30 minutes.",
      zh: "英语写作（引导式与自选题）。考试时间：1小时30分。"
    }
  },
  {
    code: "1225",
    subject_code: "1225",
    paper: "Pendidikan Moral",
    type: "Written",
    date: "2026-11-25",
    day: "Rabu",
    time_start: "08:15",
    time_end: "10:45",
    streams: ["common"],
    notes: {
      ms: "Pendidikan Moral Kertas 1. Tempoh: 2 jam 30 minit.",
      en: "Moral Education Paper 1. Duration: 2 hours 30 minutes.",
      zh: "道德教育。考试时间：2小时30分。"
    }
  },
  {
    code: "1449/1",
    subject_code: "1449",
    paper: "Matematik Kertas 1",
    type: "Written",
    date: "2026-11-26",
    day: "Khamis",
    time_start: "08:15",
    time_end: "09:45",
    streams: ["common"],
    notes: {
      ms: "Objektif (40 soalan). Kalkulator saintifik dibenarkan.",
      en: "Objective (40 questions). Scientific calculator permitted.",
      zh: "选择题（40题）。准许使用科学计算器。"
    }
  },
  {
    code: "1449/2",
    subject_code: "1449",
    paper: "Matematik Kertas 2",
    type: "Written",
    date: "2026-11-26",
    day: "Khamis",
    time_start: "10:45",
    time_end: "13:15",
    streams: ["common"],
    notes: {
      ms: "Subjektif Bahagian A, B & C. Bawa set geometri dan kalkulator.",
      en: "Subjective Sections A, B & C. Bring geometry set and calculator.",
      zh: "主观题（A、B及C组）。请携带几何作图工具及计算器。"
    }
  },
  {
    code: "1249/1",
    subject_code: "1249",
    paper: "Sejarah Kertas 1",
    type: "Written",
    date: "2026-11-30",
    day: "Isnin",
    time_start: "08:15",
    time_end: "09:15",
    streams: ["common"],
    notes: {
      ms: "Objektif (40 soalan). Tempoh: 1 jam. Gunakan pensel 2B pada kertas OMR.",
      en: "Objective (40 questions). Duration: 1 hour. Use 2B pencil on OMR sheet.",
      zh: "选择题（40题）。考试时间：1小时。须使用2B铅笔填涂OMR答题卡。"
    }
  },
  {
    code: "1249/2",
    subject_code: "1249",
    paper: "Sejarah Kertas 2",
    type: "Written",
    date: "2026-11-30",
    day: "Isnin",
    time_start: "10:30",
    time_end: "13:00",
    streams: ["common"],
    notes: {
      ms: "Struktur & Esei. Tempoh: 2 jam 30 minit.",
      en: "Structured and Essay Questions. Duration: 2 hours 30 minutes.",
      zh: "结构题与简答论述题。考试时间：2小时30分。"
    }
  },
  {
    code: "2611/2",
    subject_code: "2611",
    paper: "Pendidikan Seni Visual Kertas 2",
    type: "Practical",
    date: "2026-12-01",
    day: "Selasa",
    time_start: "08:15",
    time_end: "11:15",
    streams: ["elective"],
    notes: {
      ms: "Seni Halus (Lukisan/Catan). Bawa peralatan mewarna, berus dan palet.",
      en: "Fine Art (Drawing/Painting). Bring coloring media, brushes, and palette.",
      zh: "纯美术绘画与着色。请自备颜料画具、画笔及调色盘。"
    }
  },
  {
    code: "2611/1",
    subject_code: "2611",
    paper: "Pendidikan Seni Visual Kertas 1",
    type: "Written",
    date: "2026-12-01",
    day: "Selasa",
    time_start: "12:00",
    time_end: "13:00",
    streams: ["elective"],
    notes: {
      ms: "Teori Seni Visual (Objektif). Tempoh: 1 jam.",
      en: "Visual Art Theory (Objective). Duration: 1 hour.",
      zh: "视觉艺术理论（选择题）。考试时间：1小时。"
    }
  },
  {
    code: "4551/1",
    subject_code: "4551",
    paper: "Biologi Kertas 1",
    type: "Written",
    date: "2026-12-02",
    day: "Rabu",
    time_start: "08:15",
    time_end: "09:30",
    streams: ["science"],
    notes: {
      ms: "Objektif (40 soalan). Tempoh: 1 jam 15 minit.",
      en: "Objective (40 questions). Duration: 1 hour 15 minutes.",
      zh: "生物选择题（40题）。考试时间：1小时15分。"
    }
  },
  {
    code: "4551/2",
    subject_code: "4551",
    paper: "Biologi Kertas 2",
    type: "Written",
    date: "2026-12-02",
    day: "Rabu",
    time_start: "10:45",
    time_end: "13:15",
    streams: ["science"],
    notes: {
      ms: "Struktur & Esei. Tempoh: 2 jam 30 minit.",
      en: "Structured & Essay Paper. Duration: 2 hours 30 minutes.",
      zh: "生物结构题与问答题。考试时间：2小时30分。"
    }
  },
  {
    code: "1511/1",
    subject_code: "1511",
    paper: "Sains Kertas 1",
    type: "Written",
    date: "2026-12-03",
    day: "Khamis",
    time_start: "08:15",
    time_end: "09:30",
    streams: ["commerce", "art_commerce"],
    notes: {
      ms: "Sains Teras Kertas 1 (Objektif). Tempoh: 1 jam 15 minit.",
      en: "Core Science Paper 1 (Objective). Duration: 1 hour 15 minutes.",
      zh: "综合科学选择题（40题）。考试时间：1小时15分。"
    }
  },
  {
    code: "4531/1",
    subject_code: "4531",
    paper: "Fizik Kertas 1",
    type: "Written",
    date: "2026-12-03",
    day: "Khamis",
    time_start: "08:15",
    time_end: "09:30",
    streams: ["science"],
    notes: {
      ms: "Objektif (40 soalan). Kalkulator saintifik dibenarkan.",
      en: "Objective (40 questions). Scientific calculator permitted.",
      zh: "物理选择题（40题）。准许使用计算器。"
    }
  },
  {
    code: "1511/2",
    subject_code: "1511",
    paper: "Sains Kertas 2",
    type: "Written",
    date: "2026-12-03",
    day: "Khamis",
    time_start: "10:30",
    time_end: "13:00",
    streams: ["commerce", "art_commerce"],
    notes: {
      ms: "Sains Teras Kertas 2 (Struktur & Esei). Tempoh: 2 jam 30 minit.",
      en: "Core Science Paper 2 (Structured & Essay). Duration: 2 hours 30 minutes.",
      zh: "综合科学结构题与论述题。考试时间：2小时30分。"
    }
  },
  {
    code: "4531/2",
    subject_code: "4531",
    paper: "Fizik Kertas 2",
    type: "Written",
    date: "2026-12-03",
    day: "Khamis",
    time_start: "10:30",
    time_end: "13:00",
    streams: ["science"],
    notes: {
      ms: "Struktur & Esei Fizik. Tempoh: 2 jam 30 minit.",
      en: "Physics Structured & Essay. Duration: 2 hours 30 minutes.",
      zh: "物理结构题与计算论述题。考试时间：2小时30分。"
    }
  },
  {
    code: "3767/1",
    subject_code: "3767",
    paper: "Ekonomi Kertas 1",
    type: "Written",
    date: "2026-12-07",
    day: "Isnin",
    time_start: "08:15",
    time_end: "09:30",
    streams: ["commerce"],
    notes: {
      ms: "Objektif (40 soalan). Tempoh: 1 jam 15 minit.",
      en: "Objective (40 questions). Duration: 1 hour 15 minutes.",
      zh: "经济学选择题（40题）。考试时间：1小时15分。"
    }
  },
  {
    code: "3767/2",
    subject_code: "3767",
    paper: "Ekonomi Kertas 2",
    type: "Written",
    date: "2026-12-07",
    day: "Isnin",
    time_start: "10:45",
    time_end: "13:00",
    streams: ["commerce"],
    notes: {
      ms: "Struktur & Esei Ekonomi. Tempoh: 2 jam 15 minit.",
      en: "Economics Structured & Essay. Duration: 2 hours 15 minutes.",
      zh: "经济学主观论述与分析题。考试时间：2小时15分。"
    }
  },
  {
    code: "6351/1",
    subject_code: "6351",
    paper: "Bahasa Cina Kertas 1",
    type: "Written",
    date: "2026-12-08",
    day: "Selasa",
    time_start: "08:15",
    time_end: "10:00",
    streams: ["common"],
    notes: {
      ms: "Karangan & Aplikasi Bahasa Cina. Tempoh: 1 jam 45 minit.",
      en: "Chinese Essay & Practical Writing. Duration: 1 hour 45 minutes.",
      zh: "华文试卷一（应用文与作文）。考试时间：1小时45分。"
    }
  },
  {
    code: "6351/2",
    subject_code: "6351",
    paper: "Bahasa Cina Kertas 2",
    type: "Written",
    date: "2026-12-08",
    day: "Selasa",
    time_start: "14:30",
    time_end: "16:45",
    streams: ["common"],
    notes: {
      ms: "Pemahaman Moden, Klasik & Puisi. Tempoh: 2 jam 15 minit.",
      en: "Modern & Classical Comprehension, Poetry. Duration: 2 hours 15 minutes.",
      zh: "华文试卷二（现代文理解与概述、文言文阅读、古代诗歌鉴赏）。考试时间：2小时15分。"
    }
  },
  {
    code: "3756/1",
    subject_code: "3756",
    paper: "Prinsip Perakaunan Kertas 1",
    type: "Written",
    date: "2026-12-14",
    day: "Isnin",
    time_start: "08:15",
    time_end: "09:30",
    streams: ["commerce", "art_commerce"],
    notes: {
      ms: "Objektif (40 soalan). Kalkulator dibenarkan.",
      en: "Objective (40 questions). Calculator permitted.",
      zh: "会计学选择题（40题）。准许使用计算器。"
    }
  },
  {
    code: "3756/2",
    subject_code: "3756",
    paper: "Prinsip Perakaunan Kertas 2",
    type: "Written",
    date: "2026-12-14",
    day: "Isnin",
    time_start: "10:45",
    time_end: "13:15",
    streams: ["commerce", "art_commerce"],
    notes: {
      ms: "Subjektif / Lejar / Penyata Kewangan. Tempoh: 2 jam 30 minit.",
      en: "Ledger, Financial Statements & Analysis. Duration: 2 hours 30 minutes.",
      zh: "会计学主观题（财务报表、分类账与综合分析）。考试时间：2小时30分。"
    }
  },
  {
    code: "4541/1",
    subject_code: "4541",
    paper: "Kimia Kertas 1",
    type: "Written",
    date: "2026-12-15",
    day: "Selasa",
    time_start: "08:15",
    time_end: "09:30",
    streams: ["science"],
    notes: {
      ms: "Objektif (40 soalan). Bawa Jadual Berkala (disediakan dalam soalan) & kalkulator.",
      en: "Objective (40 questions). Periodic table included in paper.",
      zh: "化学选择题（40题）。试卷附有元素周期表。"
    }
  },
  {
    code: "4541/2",
    subject_code: "4541",
    paper: "Kimia Kertas 2",
    type: "Written",
    date: "2026-12-15",
    day: "Selasa",
    time_start: "10:45",
    time_end: "13:15",
    streams: ["science"],
    notes: {
      ms: "Struktur & Esei Kimia. Tempoh: 2 jam 30 minit.",
      en: "Chemistry Structured & Essay. Duration: 2 hours 30 minutes.",
      zh: "化学结构题与论述计算题。考试时间：2小时30分。"
    }
  },
  {
    code: "2206",
    subject_code: "2206",
    paper: "Kesusasteraan Inggeris",
    type: "Written",
    date: "2026-12-16",
    day: "Rabu",
    time_start: "08:15",
    time_end: "10:45",
    streams: ["elective"],
    notes: {
      ms: "English Literature (Elective). Tempoh: 2 jam 30 minit.",
      en: "Literature in English. Duration: 2 hours 30 minutes.",
      zh: "英国文学选修。考试时间：2小时30分。"
    }
  },
  {
    code: "9216",
    subject_code: "9216",
    paper: "Kesusasteraan Cina",
    type: "Written",
    date: "2026-12-16",
    day: "Rabu",
    time_start: "08:15",
    time_end: "10:45",
    streams: ["common"],
    notes: {
      ms: "Kesusasteraan Cina (Prosa & Puisi Klasik/Moden). Tempoh: 2 jam 30 minit.",
      en: "Chinese Literature (Classical & Modern). Duration: 2 hours 30 minutes.",
      zh: "华文文学（诗歌、散文、戏曲与小说鉴赏）。考试时间：2小时30分。"
    }
  },
  {
    code: "3472/1",
    subject_code: "3472",
    paper: "Matematik Tambahan Kertas 1",
    type: "Written",
    date: "2026-12-17",
    day: "Khamis",
    time_start: "08:15",
    time_end: "10:15",
    streams: ["common"],
    notes: {
      ms: "Bahagian A & B. Kalkulator saintifik dibenarkan. Tempoh: 2 jam.",
      en: "Section A & B. Scientific calculator permitted. Duration: 2 hours.",
      zh: "高级数学试卷一（A组与B组）。准许使用计算器。考试时间：2小时。"
    }
  },
  {
    code: "3472/2",
    subject_code: "3472",
    paper: "Matematik Tambahan Kertas 2",
    type: "Written",
    date: "2026-12-17",
    day: "Khamis",
    time_start: "14:30",
    time_end: "17:00",
    streams: ["common"],
    notes: {
      ms: "Kertas Terakhir SPM 2026! Bahagian A, B & C. Bawa set geometri & kalkulator. Tempoh: 2 jam 30 minit.",
      en: "Final Paper of SPM 2026! Section A, B & C. Bring geometry set & calculator. Duration: 2h 30m.",
      zh: "2026年SPM最后一科收官之战！A、B及C组。携带几何作图工具及计算器。考试时间：2小时30分。"
    }
  }
];

export const SUBJECT_DICTIONARY: Record<string, SubjectInfo> = {
  "1103": { ms: "Bahasa Melayu", en: "Malay Language", zh: "马来文", category: "core" },
  "1119": { ms: "Bahasa Inggeris", en: "English Language", zh: "英文", category: "core" },
  "6351": { ms: "Bahasa Cina", en: "Chinese Language", zh: "华文", category: "language" },
  "1449": { ms: "Matematik", en: "Mathematics", zh: "数学", category: "core" },
  "3472": { ms: "Matematik Tambahan", en: "Additional Mathematics", zh: "高级数学", category: "core" },
  "9216": { ms: "Kesusasteraan Cina", en: "Chinese Literature", zh: "华文文学", category: "language" },
  "1249": { ms: "Sejarah", en: "History", zh: "历史", category: "core" },
  "1225": { ms: "Pendidikan Moral", en: "Moral Education", zh: "道德教育", category: "core" },
  "4551": { ms: "Biologi", en: "Biology", zh: "生物", category: "science" },
  "4531": { ms: "Fizik", en: "Physics", zh: "物理", category: "science" },
  "4541": { ms: "Kimia", en: "Chemistry", zh: "化学", category: "science" },
  "3756": { ms: "Prinsip Perakaunan", en: "Principles of Accounting", zh: "簿记与会计", category: "commerce" },
  "3767": { ms: "Ekonomi", en: "Economics", zh: "经济学", category: "commerce" },
  "1511": { ms: "Sains", en: "Science", zh: "科学", category: "commerce" },
  "2611": { ms: "Pendidikan Seni Visual", en: "Visual Arts Education", zh: "视觉艺术 (美术)", category: "arts" },
  "2206": { ms: "Kesusasteraan Inggeris", en: "English Literature", zh: "英文文学", category: "language" }
};

export const UI_DICTIONARY = {
  title: {
    ms: "Jadual Waktu SPM 2026",
    en: "SPM 2026 Timetable",
    zh: "2026年SPM考试时间表"
  },
  subtitle: {
    ms: "Sekolah Menengah Kuen Cheng (Kuen Cheng High School)",
    en: "Kuen Cheng High School, Kuala Lumpur",
    zh: "吉隆坡坤成中学 • SPM考试日程门户"
  },
  stream_science: {
    ms: "Aliran Sains Tulen",
    en: "Pure Science",
    zh: "理科"
  },
  stream_commerce: {
    ms: "Aliran Perdagangan Tulen",
    en: "Pure Commerce",
    zh: "纯商科"
  },
  stream_art_commerce: {
    ms: "Aliran Sastera Perdagangan",
    en: "Arts & Commerce",
    zh: "文商科"
  },
  stream_all: {
    ms: "Semua Subjek",
    en: "All Subjects",
    zh: "全部科目"
  },
  electives: {
    ms: "Subjek Elektif",
    en: "Elective Subjects",
    zh: "选修科目"
  },
  view_list: {
    ms: "Paparan Senarai",
    en: "List View",
    zh: "列表视图"
  },
  view_kanban: {
    ms: "Paparan Papan",
    en: "Kanban View",
    zh: "看板视图"
  },
  view_calendar: {
    ms: "Paparan Kalendar",
    en: "Calendar View",
    zh: "月历视图"
  },
  paper: {
    ms: "Kertas",
    en: "Paper",
    zh: "试卷"
  },
  duration: {
    ms: "Tempoh",
    en: "Duration",
    zh: "时长"
  },
  morning: {
    ms: "Pagi",
    en: "Morning",
    zh: "早课"
  },
  afternoon: {
    ms: "Petang",
    en: "Afternoon",
    zh: "午课"
  },
  search_placeholder: {
    ms: "Cari mengikut kod subjek atau nama kertas...",
    en: "Search by subject code, title or paper name...",
    zh: "搜索科目代码、名称或试卷..."
  },
  countdown_title: {
    ms: "Kiraan Detik Peperiksaan SPM 2026",
    en: "SPM 2026 Exam Countdown",
    zh: "SPM 2026 考试倒计时"
  },
  countdown_first: {
    ms: "Menjelang Kertas Pertama (1103/3 Ujian Bertutur BM)",
    en: "Until First Paper (1103/3 BM Oral Speaking)",
    zh: "距首门考试（1103/3 马来文口试）"
  },
  days: {
    ms: "Hari",
    en: "Days",
    zh: "天"
  },
  hours: {
    ms: "Jam",
    en: "Hours",
    zh: "小时"
  },
  minutes: {
    ms: "Minit",
    en: "Mins",
    zh: "分钟"
  },
  seconds: {
    ms: "Saat",
    en: "Secs",
    zh: "秒"
  },
  export_calendar: {
    ms: "Eksport ke Kalendar (.ics)",
    en: "Export to Calendar (.ics)",
    zh: "导出日历 (.ics)"
  },
  print_schedule: {
    ms: "Cetak / Simpan PDF",
    en: "Print / Save PDF",
    zh: "打印 / 存为PDF"
  },
  filter_papers_count: {
    ms: "kertas peperiksaan",
    en: "exam papers",
    zh: "门试卷"
  },
  days_count: {
    ms: "hari peperiksaan",
    en: "exam days",
    zh: "天考试日"
  },
  details_modal_title: {
    ms: "Maklumat Terperinci Peperiksaan",
    en: "Detailed Exam Information",
    zh: "考试详细信息"
  },
  instructions: {
    ms: "Arahan & Peringatan Calon",
    en: "Candidate Instructions & Reminders",
    zh: "考生须知与备考提醒"
  },
  close: {
    ms: "Tutup",
    en: "Close",
    zh: "关闭"
  },
  no_results: {
    ms: "Tiada kertas peperiksaan ditemui untuk tapisan semasa.",
    en: "No exam sessions found for the current filters.",
    zh: "未找到符合当前筛选条件的考试科目。"
  },
  clear_filters: {
    ms: "Set Semula Penapis",
    en: "Reset Filters",
    zh: "重置筛选"
  },
  select_all_electives: {
    ms: "Pilih Semua",
    en: "Select All",
    zh: "全选"
  },
  clear_all_electives: {
    ms: "Kosongkan",
    en: "Clear",
    zh: "清空"
  },
  copied_link: {
    ms: "Pautan disalin ke papan klip!",
    en: "Link copied to clipboard!",
    zh: "链接已复制到剪贴板！"
  },
  share: {
    ms: "Kongsi",
    en: "Share",
    zh: "分享"
  },
  school_motto: {
    ms: "Menjana Kecemerlangan, Berintegriti & Berdaya Maju",
    en: "Excellence • Integrity • Forward-looking",
    zh: "自强不息 • 诚朴勤毅 • 追求卓越"
  }
};

export function calculateDuration(startTime: string, endTime: string): string {
  const [startH, startM] = startTime.split(':').map(Number);
  const [endH, endM] = endTime.split(':').map(Number);

  let diffMinutes = (endH * 60 + endM) - (startH * 60 + startM);
  if (diffMinutes < 0) diffMinutes += 24 * 60;

  const hours = Math.floor(diffMinutes / 60);
  const mins = diffMinutes % 60;

  if (hours > 0 && mins > 0) {
    return `${hours}h ${mins}m`;
  } else if (hours > 0) {
    return `${hours} hr${hours > 1 ? 's' : ''}`;
  } else {
    return `${mins} mins`;
  }
}

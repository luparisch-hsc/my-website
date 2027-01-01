// 備份內容：試算表暫時讀不到時，網站會先顯示這份資料。平常不用修改。
const BACKUP = {
 "profile": [
  [
   "代號（請勿修改）",
   "項目",
   "中文",
   "English"
  ],
  [
   "name",
   "姓名",
   "呂秀娟",
   "( Hsiu Chuan ) Lena Lu"
  ],
  [
   "title",
   "職稱",
   "AI 產品經理／專案經理",
   "AI Product Manager / Project Manager"
  ],
  [
   "headline",
   "標語",
   "20 年國際 OEM/ODM 經驗，用 AI 改善商務流程",
   "20+ years of OEM/ODM projects, now built with AI"
  ],
  [
   "lead",
   "簡介",
   "近 15 年專注於客製化伺服器與工業電腦產業，擔任客戶與研發、採購、製造、品保之間的主要窗口。熟悉辦公室事務與工廠作業流程。",
   "With nearly 15 years of experience in the customized server and industrial PC industries, serving as the key liaison between customers and cross-functional teams, including R&D, Procurement, Manufacturing, and Quality Assurance. Well-versed in both office administration and factory operations, with a strong understanding of end-to-end business and production workflows."
  ],
  [
   "location",
   "地點",
   "工作地點偏好 :  桃園 | 新北林口 | 遠端工作",
   "Preferred locations: Taoyuan | Linkou, New Taipei | Remote"
  ],
  [
   "strengths",
   "專長",
   "AI 應用與流程優化、商業需求分析、國際專案規劃與管理、跨部門資源整合、利害關係人溝通、NPI 導入",
   "AI application and process improvement, business requirement analysis, international project management, cross-team coordination, stakeholder communication, NPI"
  ],
  [
   "tools",
   "工具",
   "Claude, ChatGPT, Firebase, Google Cloud Run, Oracle ERP, Microsoft Project, Excel",
   "Claude, ChatGPT, Firebase, Google Cloud Run, Oracle ERP, Microsoft Project, Excel"
  ],
  [
   "education",
   "語言與學歷",
   "中文、英文（TOEIC 705 分，2010 年 12 月）、台語。景文工商專科學校 資訊管理科",
   "Mandarin, English (TOEIC 705, Dec 2010), Taiwanese. Information Management, Jinwen Junior College"
  ],
  [
   "email",
   "Email",
   "lenahc.lu@gmail.com",
   "lenahc.lu@gmail.com"
  ],
  [
   "linkedin",
   "LinkedIn 網址",
   "https://www.linkedin.com/in/hsiuchuan-h-5b0a57a5",
   "https://www.linkedin.com/in/hsiuchuan-h-5b0a57a5"
  ],
  [
   "photo",
   "照片檔名",
   "photo.jpg",
   "photo.jpg"
  ],
  [
   "banner",
   "Banner 檔名",
   "banner.jpg",
   "banner.jpg"
  ]
 ],
 "works": [
  [
   "是否顯示",
   "狀態",
   "代號（英文）",
   "名稱",
   "Name",
   "一句話介紹",
   "One line",
   "說明",
   "Description",
   "圖片檔名（一行一張）",
   "圖片說明（一行一張）",
   "Captions",
   "重點（標題｜內容）",
   "Highlights",
   "流程（步驟｜誰處理｜AI）",
   "Process",
   "特色標題",
   "Feature title",
   "特色內容（標題｜內容）",
   "Feature points"
  ],
  [
   "是",
   "完成",
   "rfq",
   "客戶線上詢價報價系統",
   "Online RFQ and quotation system",
   "網站＋LINE Bot，AI 接詢價、人來報價",
   "Website and LINE bot: AI takes inquiries, people quote",
   "詢價散在各處、難以歸檔，還可能重複報價。這套系統把詢價、分派、報價到主管核准集中管理，共 19 個頁面、5 種角色。",
   "Inquiries were scattered, hard to file and sometimes quoted twice. This system brings inquiry, assignment, quotation and approval together across 19 pages and 5 user roles.",
   "rfq-home.jpg\nrfq-approve.jpg\nrfq-kpi.jpg",
   "客戶從這裡開始詢價\n主管檢視成本與毛利後核准\n報價 KPI 報表",
   "Where customers start an inquiry\nManagers check cost and margin before approving\nQuotation KPI report",
   "我的角色｜與 Claude 協作完成需求規劃、流程設計、開發與測試\n使用工具｜Vue 3、Firebase、Python、OpenAI Agents SDK、LINE、Google Cloud Run",
   "My role｜Requirements, process design, development and testing, in collaboration with Claude\nTools｜Vue 3, Firebase, Python, OpenAI Agents SDK, LINE, Google Cloud Run",
   "送出詢價｜客戶＋AI｜AI\n提醒重複｜系統\n分派業務｜主管\n編輯報價｜業務、助理\n核准｜主管\nEmail 寄出｜業務",
   "Send inquiry｜Customer + AI｜AI\nFlag repeats｜System\nAssign｜Manager\nPrepare quote｜Sales team\nApprove｜Manager\nEmail quote｜Sales",
   "AI 不報價，用三層防護把關",
   "The AI never quotes a price: three safeguards",
   "讀不到｜AI 拿不到價格和成本資料\n不經過｜客戶問價格時，直接引導填詢價單\n攔下來｜AI 回答若出現金額，整段替換",
   "No access｜The AI cannot read price or cost data\nDiverted｜Price questions go straight to the inquiry form\nBlocked｜Any reply containing an amount is replaced"
  ],
  [
   "是",
   "完成",
   "copy",
   "智慧社群文案產生器",
   "Social media copy generator",
   "一份內容，10 個平台的文案",
   "One input, copy for 10 platforms",
   "同一則內容要為每個平台重寫，字數和語氣又各不相同。輸入一次，就能產出 10 個平台的文案、行銷策略和配圖提示詞。",
   "The same message has to be rewritten for every platform, each with its own length and tone. Enter it once to get copy, strategy notes and image prompts for 10 platforms.",
   "copy.jpg",
   "選擇語氣、受眾和平台",
   "Choose tone, audience and platforms",
   "字數警示｜依平台標示字數，超過上限會警示\n不編造內容｜要求 AI 只根據來源資料撰寫\n使用工具｜Claude、JavaScript、OpenAI API",
   "Length check｜Counts characters per platform and warns when over the limit\nNo invented facts｜The AI is told to use only the source text\nTools｜Claude, JavaScript, OpenAI API",
   "",
   "",
   "",
   "",
   "",
   ""
  ],
  [
   "是",
   "完成",
   "dash",
   "多月銷貨比較儀表板",
   "Monthly sales comparison dashboard",
   "拖入 Excel，離線產生報表",
   "Drop in Excel files, get reports offline",
   "每月手動整理 Excel 很花時間，銷售資料又不適合上傳到外部網站。把檔案拖進網頁，就能看到客戶、業務和品項的變化。",
   "Compiling monthly Excel files takes time, and sales data should not go to outside websites. Drop the files in to see changes by customer, salesperson and product.",
   "dashboard.jpg",
   "最多比較 24 個月",
   "Compares up to 24 months",
   "完全離線｜資料不會離開使用者的電腦\n自動檢查｜找出重複資料和金額不符\n使用工具｜Claude、JavaScript、SheetJS、Chart.js",
   "Fully offline｜Data never leaves the user's computer\nData checks｜Finds duplicate rows and mismatched amounts\nTools｜Claude, JavaScript, SheetJS, Chart.js",
   "",
   "",
   "",
   "",
   "",
   ""
  ],
  [
   "是",
   "完成",
   "resume-bot",
   "履歷問答助理",
   "Resume assistant",
   "中英文問答，AI 依履歷回答",
   "AI answers from the resume",
   "把履歷變成可以對話的小助理。訪客可以點選題目，或用中文、英文直接詢問 Lena 的經歷、作品和求職條件。",
   "A resume you can talk to. Visitors can pick a question or ask in Chinese or English about Lena's experience, projects and job preferences.",
   "resume-bot.jpg",
   "點選題目，或直接提問",
   "Pick a question or ask your own",
   "我的角色｜規劃內容與規則、測試並提出修改，程式由 Claude 撰寫\n使用工具｜Claude、Python、OpenAI API、Google Cloud Run",
   "My role｜Planned content and rules, tested, directed changes; code written by Claude\nTools｜Claude, Python, OpenAI API, Google Cloud Run",
   "整理問答｜Lena\n提出問題｜訪客\n檢查次數與長度｜系統\n依履歷回答｜AI｜AI\n檢查回答｜系統\n顯示回答｜網站",
   "Prepare content｜Lena\nAsk｜Visitor\nCheck limits｜System\nAnswer from resume｜AI｜AI\nCheck answer｜System\nShow answer｜Website",
   "只說履歷裡有的，用三層把關",
   "Only what the resume says: three safeguards",
   "不放個資｜電話、地址和年齡不放進 AI 的資料\n不推測｜查不到就直說，並請訪客來信\n再檢查｜回答若出現電話、年齡或金額，整段替換",
   "Left out｜Phone, address and age are never given to the AI\nNo guessing｜If it is not in the resume, the AI says so\nChecked｜Replies containing a phone number, age or amount are replaced"
  ],
  [
   "是",
   "完成",
   "party-game",
   "猜題命運轉盤",
   "Quiz and prize wheel game",
   "多人同時答題，答對再抽獎",
   "Play together, answer, then spin",
   "過年聚餐的多人猜題遊戲，題庫共 388 題。發起人設定獎項並分享連結到 LINE 群組，大家用手機同時答題，最後一起轉轉盤抽獎。",
   "A group quiz for New Year gatherings, with 388 questions in Chinese. The host sets prizes and shares a link to a LINE group; everyone answers by phone, then spins for prizes.",
   "party-game-play.jpg\nparty-game-setup.jpg\nparty-game-prizes.jpg",
   "抽類別、答題、轉盤抽獎\n設定獎項和難度\n獎項清單與兌現",
   "Category, question and prize wheel\nSet prizes and difficulty\nPrize list",
   "我的角色｜規劃玩法與規則、測試並提出修改，程式和題目由 Claude 撰寫\n使用工具｜Claude、Python、FastAPI、Firestore、Google Cloud Run",
   "My role｜Planned the game and rules, tested, directed changes; Claude wrote the code and questions\nTools｜Claude, Python, FastAPI, Firestore, Google Cloud Run",
   "設定獎項｜發起人\n分享連結｜發起人\n抽類別出題｜系統\n同時答題｜參加者\n轉盤抽獎｜答對的人\n勾選兌現｜發起人",
   "Set prizes｜Host\nShare link｜Host\nDraw a category｜System\nAnswer｜Players\nSpin for prizes｜Winners\nMark as given｜Host",
   "依聚會需求設計的規則",
   "Rules designed for gatherings",
   "一起作答｜最多 50 人同時看到同一題\n減少重複｜24 小時內看過的題目優先避開\n健康題｜對照官方或醫院資料查證",
   "Together｜Up to 50 players see the same question\nVariety｜Avoids questions seen in the past 24 hours\nHealth｜Checked against official or hospital sources"
  ]
 ],
 "jobs": [
  [
   "是否顯示",
   "期間",
   "公司",
   "Company",
   "職稱",
   "Job title",
   "工作內容",
   "Description"
  ],
  [
   "是",
   "2011/7 – 2026/6",
   "營邦企業",
   "AIC Inc.",
   "Sales Account Manager",
   "Sales Account Manager",
   "職稱是業務，實際負責專案管理。曾同時擔任 3 個高複雜度伺服器機構平台專案的客戶主要窗口。",
   "Held a sales title while managing projects in practice. Served as the primary customer contact for three complex server chassis platform projects running concurrently."
  ],
  [
   "是",
   "2007/7 – 2010/6",
   "泰山電子",
   "Eastern Electronics Co., Ltd.",
   "國外業務代表",
   "International Sales Representative",
   "客戶關係維護、新客戶開發、報價、RMA 與國內外展覽，並獲派到美國客戶端短期駐廠。",
   "Managed customer relationships, new business development, quotations, RMA, and domestic and international trade shows. Selected for a short-term on-site assignment at a customer facility in the United States."
  ],
  [
   "是",
   "2002/10 – 2005/2",
   "正峰工業",
   "Jenn Feng Industrial Tools Co., Ltd.",
   "國外業務",
   "International Sales",
   "負責 OEM 案件，擔任國外客戶與研發工程師的溝通窗口。",
   "Handled OEM projects as the contact between overseas customers and R&D engineers."
  ],
  [
   "是",
   "1997 – 2003",
   "早期經歷",
   "Early career",
   "國外業務助理、執行秘書",
   "International Sales Assistant, Executive Secretary",
   "國際貿易、採購、物料管理與活動企劃。",
   "International trade, purchasing, materials management and event planning."
  ]
 ]
};

const conceptSupport = ['參與產品構想並提供協助','Contributed to and supported product ideation'];
const productDiscussion = ['參與產品討論','Participated in product discussions'];

export const project = {
  course:['PMCS-EMI · 115 學年度第 1 學期','PMCS-EMI · Academic Year 115, Semester 1'],
  instructor:['駱世民教授','Prof. Shihmin Lo'],
  group:['第三組','Group 3'],
  styleReference:'Vibe Coding Agent Architecture Handbook',
  members:[
    {zh:'賴彥辰',en:'Morris',role:['組長，負責產品構想整合與產出','Team lead, responsible for integrating product ideas and delivering the project'],videoUrl:'https://www.youtube.com/watch?v=6co1Pidelrs'},
    {zh:'陳沛淳',en:'Froggy',role:conceptSupport,videoUrl:'https://m.youtube.com/watch?si=szkiMONtseEijmB0&v=aJrdfPuR-Is&feature=youtu.be'},
    {zh:'陳愉涵',en:'Melody',role:conceptSupport,videoUrl:'https://youtu.be/HZY3rXlfWk4'},
    {zh:'黃婷芬',en:'Tiffany',role:productDiscussion,videoUrl:'https://youtu.be/GgB7WPfIlRo?si=dpm-R1vIfyQD6SAA'},
    {zh:'張展翔',en:'William',role:productDiscussion},
    {zh:'林佾廷',en:'Wilson',role:productDiscussion,videoUrl:'https://youtube.com/watch?v=LQVZSigGx7w&si=a_owPXcZoZjKNn6A'},
  ],
  dataUpdated:'2026-12-11',
  requirements:'https://novoicefire.github.io/1151_TP_rundown/pmcs-emi/#requirements',
};

export const glossary = [
  {term:['合併財務報表','Consolidated financial statements'], definition:['將母公司與控制的子公司視為單一經濟個體，並沖銷集團內交易。','Presents a parent and its controlled subsidiaries as one entity, eliminating intragroup transactions.'], section:'financials'},
  {term:['TIFRS','TIFRS'], definition:['臺灣採認的國際財務報導準則。三家公司的財務比較使用同一曆季的合併數據。','International Financial Reporting Standards as endorsed in Taiwan. The peer dashboard uses consolidated figures from the same calendar quarters.'], section:'financials'},
  {term:['營收年增率','Year-over-year revenue growth'], definition:['本季營收除以上年同季營收、減一，再乘以 100%。用來比較同季規模變化。','Current-quarter revenue divided by revenue in the same quarter a year earlier, minus one, multiplied by 100%.'], section:'financials'},
  {term:['毛利率','Gross margin'], definition:['營業毛利除以營業收入。看的是扣除營業成本後，每 100 元營收留下多少毛利。','Gross profit divided by revenue. It shows how much remains after cost of revenue for each 100 in sales.'], section:'financials'},
  {term:['營業利益率','Operating margin'], definition:['營業利益除以營業收入。可觀察營業活動扣除成本及費用後的獲利。','Operating income divided by revenue. It reflects profit from operations after operating costs and expenses.'], section:'financials'},
  {term:['研發費用率','R&D intensity'], definition:['研究發展費用除以營業收入，用於比較公司在不同營收規模下的研發投入比例。','Research and development expense divided by revenue, used to compare R&D spending relative to sales.'], section:'financials'},
  {term:['SoC（系統單晶片）','SoC (system on a chip)'], definition:['把運算與其他系統功能整合在一顆晶片。此專案以智慧電視 SoC 對照聯發科與聯詠。','Integrates computing and other system functions on a single chip. This project compares MediaTek and Novatek in smart TV SoCs.'], section:'competition'},
  {term:['BE7200','BE7200'], definition:['Wi‑Fi 7 路由平台的標示速率級距。實際傳輸速度會受設備與測試條件影響。','A marketed speed class for Wi‑Fi 7 router platforms. Actual speeds depend on devices and test conditions.'], section:'competition'},
  {term:['PESTEL','PESTEL'], definition:['以政治、經濟、社會、科技、環境與法律六個面向整理外部變化及可能影響。','Organizes external developments and potential effects into political, economic, social, technological, environmental and legal factors.'], section:'pestel'},
  {term:['波特五力','Porter’s Five Forces'], definition:['從現有競爭者、新進入者、供應商、買方和替代方案看產業競爭壓力。','Examines competitive pressure from rivals, entrants, suppliers, buyers and substitutes.'], section:'competition'},
];

export const guide = [
  {
    preset:'Taiwan-Yating', language:'zh-TW', voices:/\byating\b|雅婷/i,
    audio:'./assets/guide-zh.mp3', fallback:'HsiaoChen (zh‑TW)',
    transcript:'歡迎來到聯發科研究網站。這個專案比較聯發科、瑞昱和聯詠。從營運財務開始，你可以切換季度和指標，查看三家公司同一季的財報。在競爭分析，比較聯發科與瑞昱的家用無線網路，以及聯發科與聯詠的智慧電視晶片。接著到研究結論看比較後的發現，再到作品附錄查看原始財報、計算方式和人工核對狀態。遇到專有名詞，可以打開名詞解釋。',
  },
  {
    preset:'British-Male', language:'en-GB', voices:/Google UK English Male|\b(Daniel|George|Ryan|Thomas|Oliver)\b|British.*male/i,
    audio:'./assets/guide-en.mp3', fallback:'Ryan (en‑GB)',
    transcript:'Welcome to the MediaTek research website. This project compares MediaTek, Realtek and Novatek. Start in Financials. Change the quarter or metric to compare the three companies over the same period. In Competition, see where MediaTek overlaps with Realtek in home Wi-Fi and with Novatek in smart TV chips. Then visit Conclusions for the findings and the Project Appendix for primary sources, calculations and the review status. The Glossary explains unfamiliar terms.',
  },
];

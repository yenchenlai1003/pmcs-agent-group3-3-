export const links = {
  twse: 'https://openapi.twse.com.tw/',
  tpex: 'https://www.tpex.org.tw/openapi/',
  mops: 'https://mops.twse.com.tw/',
  ir: 'https://www.mediatek.com/investor-relations/financial-information',
  mediatek: 'https://www.mediatek.com/products/networking-and-connectivity',
  pentonic: 'https://www.mediatek.com/products/smart-home/pentonic-smart-tvs',
  realtek: 'https://www.realtek.com/Product/ProductHitsDetail?id=4743&menu_id=419&lang=en-GB',
  realtekIr: 'https://www.realtek.com/InvestorRelations/FinancialStatements?menu_id=705&lang=en-GB',
  novatek: 'https://www.novatek.com.tw/en-global/Product/product/Overview',
  novatekSoc: 'https://www.novatek.com.tw/en-global/Product/product/Index/product_1',
  novatekIr: 'https://www.novatek.com.tw/en-global/Download/ir_quarterlyreport',
  novatekEsg: 'https://esg.novatek.com.tw/en',
  bis: 'https://www.bis.gov/regulations/ear',
  tsmc: 'https://www.tsmc.com/english/dedicatedFoundry/technology/logic/l_2nm',
  mediaSustain: 'https://www.mediatek.com/sustainability',
  wipo: 'https://www.wipo.int/en/web/patents/topics/sep',
  demo: 'https://novoicefire.github.io/pmcs-agent/',
  mediatek104: 'https://www.104.com.tw/company/12noppgo?jobsource=index_s_cs',
};

export const jobRoles = {
  engineer: {
    name:['工程師（不限領域）','Engineer (all disciplines)'],
    keyword:'工程師',
    description:['以較廣的職稱搜尋研發、設計、軟體與測試職缺，再依工作內容挑選。','Search across R&D, design, software and testing, then narrow by job duties.'],
  },
  ic: {
    name:['IC 設計工程師','IC design engineer'],
    keyword:'IC設計',
    description:['可留意數位設計、類比／混合訊號、RTL 或實體設計相關工作。','Look for digital design, analog or mixed-signal work, RTL, or physical design.'],
  },
  firmware: {
    name:['韌體／嵌入式工程師','Firmware / embedded engineer'],
    keyword:'韌體',
    description:['可留意嵌入式系統、驅動程式、晶片啟動及硬體整合。','Look for embedded systems, device drivers, chip bring-up and hardware integration.'],
  },
  software: {
    name:['軟體工程師','Software engineer'],
    keyword:'軟體工程師',
    description:['可依興趣補充 Linux、Android、C++ 或平台開發等關鍵字。','Add keywords such as Linux, Android, C++, or platform development to match your interests.'],
  },
  verification: {
    name:['驗證／測試工程師','Verification / test engineer'],
    keyword:'驗證',
    description:['可留意 IC 功能驗證、晶片測試與測試自動化，也可另搜「測試工程師」。','Look for IC functional verification, silicon testing, and test automation. Also try the title 測試工程師 (test engineer).'],
  },
  product: {
    name:['產品管理（PM）','Product management (PM)'],
    keyword:'產品經理',
    description:['留意產品規劃、需求訪談、規格定義和市場分析。相關職稱也可能是產品企劃或產品專員。','Look for product planning, customer discovery, specifications and market analysis. Related titles include product planner and product specialist.'],
  },
  project: {
    name:['專案管理（PjM）','Project management (PjM)'],
    keyword:'專案管理',
    description:['留意里程碑、進度與風險管理、跨部門協作。也可搜尋專案助理或專案工程師。','Look for milestones, schedules, risk management and cross-functional coordination. Also try project assistant or project engineer.'],
  },
};

export const jobRoleGroups = {
  engineering:{name:['工程師（各領域）','Engineering disciplines'],roles:['ic','firmware','software','verification']},
  management:{name:['產品管理＋專案管理','Product and project management'],roles:['product','project']},
};

const sources = {
  network: {name:'MediaTek Connectivity',url:links.mediatek},
  tv: {name:'MediaTek Pentonic',url:links.pentonic},
  realtek: {name:'Realtek Wi-Fi 7',url:links.realtek},
  realtekIr: {name:'Realtek IR',url:links.realtekIr},
  nova: {name:'Novatek Products',url:links.novatek},
  novaSoc: {name:'Novatek SoC',url:links.novatekSoc},
  tsmc: {name:'TSMC 2 nm',url:links.tsmc},
  bis: {name:'U.S. BIS',url:links.bis},
  cbc: {name:'Taiwan CBC',url:'https://www.cbc.gov.tw/en/cp-510-1865-DA249-2.html'},
  wifi: {name:'Wi-Fi Alliance',url:'https://www.wi-fi.org/discover-wi-fi/wi-fi-certified-7'},
  esg: {name:'Novatek ESG',url:links.novatekEsg},
  mediaEsg: {name:'MediaTek Sustainability',url:links.mediaSustain},
  wipo: {name:'WIPO',url:links.wipo},
};
const s = sources;

export const productComparisons = [
  {
    market:['家用 Wi‑Fi 7','Home Wi‑Fi 7'],
    application:['路由器與無線基地台（AP）','Routers and wireless access points (APs)'],
    mediatek:{
      name:'Filogic 860',
      detail:['雙頻 BE7200 平台，適用於路由器、延伸器、閘道器與 AP。','A dual-band BE7200 platform for routers, repeaters, gateways and APs.'],
      url:'https://www.mediatek.com/products/broadband-wifi/mediatek-filogic-860',
    },
    peer:{
      company:['瑞昱','Realtek'], name:['Wi‑Fi 7 AP Router BE7200 方案','Wi‑Fi 7 AP Router BE7200 solution'],
      detail:['由 RTL8198GB、RTL8934AR 與 RTL8194EAR 組成，用於 Wi‑Fi 7 路由器與 AP。','Combines RTL8198GB, RTL8934AR and RTL8194EAR for Wi‑Fi 7 routers and APs.'],
      url:links.realtek,
    },
    comparison:['兩者都定位於 BE7200 路由器／AP，可對照無線級距與有線介面。實際吞吐、覆蓋和功耗須在相同設備與測試條件下量測。','Both target BE7200 routers and APs, so their wireless class and wired interfaces are comparable. Throughput, coverage and power require matched test conditions.'],
  },
  {
    market:['智慧電視 SoC','Smart TV SoCs'],
    application:['電視系統與影像處理','TV system control and image processing'],
    mediatek:{
      name:'Pentonic 800',
      detail:['4K 智慧電視 SoC，公開規格包含影像動態補償（MEMC）與 AI 畫質處理。','A 4K smart TV SoC with published motion compensation (MEMC) and AI picture processing.'],
      url:'https://www.mediatek.com/products/pentonic/800',
    },
    peer:{
      company:['聯詠','Novatek'], name:['電視控制器系列','TV controller portfolio'],
      detail:['官方 SoC 頁列出數位電視與智慧電視應用，功能涵蓋系統控制及訊號處理。','Novatek lists digital and smart TV applications, with TV system control and signal processing.'],
      url:links.novatekSoc,
    },
    comparison:['兩者可比較電視系統與影像處理的應用。聯詠公開頁以產品系列為單位，逐型號的解析度、更新率或 AI 功能仍需對應規格表。','The offerings overlap in TV system and image-processing applications. Novatek’s public page describes a portfolio, so resolution, refresh rate and AI features require model-level specifications.'],
  },
];

export const companyStrengths = [
  {
    id:'mediatek',code:'2454',name:['聯發科','MediaTek'],
    product:['手機 SoC、網通、智慧電視 SoC','Mobile SoCs, connectivity, smart TV SoCs'],
    focus:['手機與邊緣裝置平台，產品橫跨無線連網與智慧電視。','Mobile and edge-device platforms, with wireless connectivity and smart TV products.'],
    overlap:['Filogic 可與瑞昱的 Wi-Fi 路由器方案比產品定位。Pentonic 可與聯詠電視 SoC 比整合功能。','Compare Filogic with Realtek’s Wi-Fi router solutions and Pentonic with Novatek’s TV SoCs.'],
    strength:['跨平台整合。網通和電視各有專用產品平台，可從不同終端觀察技術與客戶應用。','Platform breadth. Dedicated connectivity and TV offerings provide multiple routes to device markets.'],
    weakness:['跨平台研發與量產時程。多條產品線的設計、驗證和上市節奏不同，值得追蹤成本與進度。','Execution across multiple platforms. Different design, validation and launch cycles make cost and timing important to track.'],
    sources:[s.network,s.tv],
  },
  {
    id:'realtek',code:'2379',name:['瑞昱','Realtek'],
    product:['網通、乙太網路、音訊與多媒體 IC','Connectivity, Ethernet, audio and multimedia ICs'],
    focus:['涵蓋 Wi-Fi、乙太網路、電腦周邊與音訊等元件。','Portfolio covering Wi-Fi, Ethernet, PC peripherals and audio components.'],
    overlap:['與聯發科在家用路由器與無線連網有具體產品交集。','Overlaps with MediaTek in home routers and wireless connectivity.'],
    strength:['連網與周邊產品廣。提供 Wi-Fi 路由器方案，並可從乙太網路與音訊產品延伸至不同終端。','Connectivity and peripheral breadth. Wi-Fi routing, Ethernet and audio serve multiple end-device categories.'],
    weakness:['連網規格更迭與價格壓力。舊世代產品能否平順轉換到新規格，是值得追蹤的風險。','Standards transitions and pricing pressure. The pace of migration from legacy connectivity products is a key exposure to track.'],
    sources:[s.realtek,{name:'Realtek Products',url:'https://www.realtek.com/'},s.realtekIr],
  },
  {
    id:'novatek',code:'3034',name:['聯詠','Novatek'],
    product:['顯示驅動 IC、影像與電視 SoC','Display drivers, imaging and TV SoCs'],
    focus:['顯示驅動與影像處理是兩條主要產品線。','Display drivers and image-processing SoCs are two principal product lines.'],
    overlap:['電視 SoC 可與聯發科 Pentonic 比較。顯示驅動 IC 可觀察顯示供應鏈的需求變化。','Its TV SoCs overlap with MediaTek Pentonic. Display drivers offer a view of demand across the display supply chain.'],
    strength:['顯示產品布局。顯示驅動 IC 與影像 SoC 覆蓋從面板驅動到終端影像處理的不同環節。','Display coverage. Driver ICs and imaging SoCs address different stages from panel driving to device-level processing.'],
    weakness:['顯示終端景氣曝險。面板和電視需求、備貨或規格變化，可能同時影響多項產品。','Display-cycle exposure. Panel and TV demand, inventories and specification changes can affect multiple products at once.'],
    sources:[s.nova,s.novaSoc],
  },
];

export const fiveForces = [
  {
    id:'rivalry',title:['現有競爭者','Competitive rivalry'],pressure:'high',
    fact:['聯發科與瑞昱均有 Wi-Fi 路由器方案。聯發科與聯詠均有智慧電視 SoC 產品。','MediaTek and Realtek offer Wi-Fi router solutions. MediaTek and Novatek offer smart TV SoCs.'],
    analysis:['在這兩個交集市場，晶片整合能力、功耗、認證、上市時程及價格都會影響 OEM 採用。','Integration, power, certification, time to market and pricing shape design wins in the two areas of overlap.'],
    sources:[s.network,s.realtek,s.tv,s.novaSoc],
  },
  {
    id:'entrants',title:['新進入者威脅','Threat of new entrants'],pressure:'low',
    fact:['Wi-Fi CERTIFIED 7 有互通性認證。先進製程供應商也提供相應的設計技術。','Wi-Fi CERTIFIED 7 includes interoperability certification. Advanced foundries provide process-specific design technology.'],
    analysis:['商用平台須同時投入 IC 設計、韌體、互通認證及客戶量產驗證，形成切入門檻。','Commercial entry requires IC design, firmware, interoperability and customer production validation.'],
    sources:[s.wifi,s.tsmc],
  },
  {
    id:'suppliers',title:['供應商議價能力','Supplier bargaining power'],pressure:'high',
    fact:['晶圓代工的各製程有相應的設計資源與技術規格。','Foundry process nodes come with corresponding design resources and technical specifications.'],
    analysis:['製程或封測切換可能牽動重設計、良率及供貨時程。先進 SoC 的轉換成本通常更值得關注。','Foundry or packaging changes can affect redesign, yield and delivery. Switching costs are especially relevant to advanced SoCs.'],
    sources:[s.tsmc],
  },
  {
    id:'buyers',title:['買方議價能力','Buyer bargaining power'],pressure:'high',
    fact:['公開的產品資料顯示，連網設備商和電視品牌在部分應用可評估多家晶片平台。','Public product catalogs show multiple chip platform options for some networking and TV applications.'],
    analysis:['OEM 可在機種規劃階段比較報價、認證和供貨。設計定案後，驗證與切換成本會限制短期轉單。','OEMs can compare pricing, certification and supply during design selection. Qualification can constrain switching after a design win.'],
    sources:[s.network,s.realtek,s.tv,s.novaSoc],
  },
  {
    id:'substitutes',title:['替代方案威脅','Threat of substitutes'],pressure:'moderate',
    fact:['供應商提供高度整合的路由器或智慧電視晶片平台。','Vendors offer highly integrated router and smart TV chip platforms.'],
    analysis:['終端品牌可依機型改用整合平台，縮減部分獨立元件需求；成本、功能與驗證條件會影響替代速度。','OEMs can reduce demand for some standalone components by selecting integrated platforms. Costs, features and qualification shape the pace.'],
    sources:[s.realtek,s.tv,s.novaSoc],
  },
];

export const pestel = [
  {id:'P',title:['政治','Political'],theme:['出口管制與供應鏈布局','Export controls and sourcing'],
   fact:['美國 BIS 公布出口管理條例及受管制項目。','The U.S. BIS publishes the Export Administration Regulations and control lists.'],
   inference:['三家應按晶片功能、客戶與市場逐案檢查。高階 SoC、連網晶片與顯示 IC 的影響會因品項而異。','Assess exposure by chip, customer and market. Advanced SoCs, networking chips and display ICs may be affected differently.'],sources:[s.bis]},
  {id:'E',title:['經濟','Economic'],theme:['匯率與終端備貨週期','Exchange rates and inventory cycles'],
   fact:['臺灣央行發布新臺幣對美元等匯率統計。','Taiwan’s central bank publishes NTD exchange-rate statistics.'],
   inference:['聯發科可追蹤手機與電視需求，瑞昱看 PC 與網通，聯詠看顯示終端。匯率對三家的影響仍取決於各自收入、成本與避險結構。','Track phones and TVs for MediaTek, PCs and networking for Realtek, and displays for Novatek. FX exposure also depends on revenue, costs and hedging.'],sources:[s.cbc,s.realtekIr,s.nova]},
  {id:'S',title:['社會','Social'],theme:['連網、視聽與終端體驗','Connected and audiovisual experiences'],
   fact:['三家公司公開產品涵蓋家用 Wi-Fi、智慧電視和顯示驅動。','Company catalogs cover home Wi-Fi, smart TVs and display drivers.'],
   inference:['使用者對穩定連線與影像品質的偏好，可能影響品牌的規格取捨。採用速度仍須由終端銷售驗證。','Demand for reliable connectivity and image quality may shape device specifications. End-device sales are needed to validate adoption.'],sources:[s.network,s.realtek,s.nova]},
  {id:'T',title:['科技','Technological'],theme:['Wi-Fi 7、先進製程與顯示整合','Wi-Fi 7, advanced nodes and display integration'],
   fact:['Wi-Fi Alliance 提供 Wi-Fi 7 認證。聯發科與瑞昱公布相關方案，聯詠提供顯示驅動與 SoC 產品。','Wi-Fi Alliance offers Wi-Fi 7 certification. MediaTek and Realtek offer related products, and Novatek markets display drivers and SoCs.'],
   inference:['聯發科與瑞昱比較連網效能和認證進度；聯發科與聯詠比較電視平台整合，驅動 IC 另看面板規格演進。','Compare MediaTek and Realtek on connectivity and certification, and MediaTek and Novatek on TV platform integration. Track panel changes for driver ICs.'],sources:[s.wifi,s.realtek,s.tv,s.novaSoc,s.tsmc]},
  {id:'E',title:['環境','Environmental'],theme:['供應鏈能源與產品能效','Supply-chain energy and product efficiency'],
   fact:['聯發科及聯詠公開永續資訊及報告。','MediaTek and Novatek publish sustainability information and reports.'],
   inference:['三家委外製造相關的碳排及能耗比較，要核對供應鏈範圍、年度、用電及碳排計算方式。','Compare outsourced manufacturing footprints using matched value-chain boundaries, years, electricity data and emissions methods.'],sources:[s.mediaEsg,s.esg]},
  {id:'L',title:['法律','Legal'],theme:['通訊標準、專利及授權','Connectivity standards, patents and licensing'],
   fact:['WIPO 提供標準必要專利及授權制度的說明。','WIPO explains standards-essential patents and licensing.'],
   inference:['聯發科和瑞昱的連網平台可追蹤通訊標準相關授權與互通要求；聯詠也須依顯示介面與產品規格檢查適用的 IP。','Track standards licensing and interoperability for MediaTek and Realtek connectivity. For Novatek, check applicable IP by display interface and product specification.'],sources:[s.wipo,s.wifi,s.nova]},
];

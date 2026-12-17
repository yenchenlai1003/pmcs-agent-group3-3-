import { links, pestel, fiveForces, companyStrengths, productComparisons, jobRoles, jobRoleGroups } from './content.js';
import { peerQuarters } from './peer-financials.js';
import { project, glossary, guide } from './project-content.js';
import { pageNarration } from './page-narration.js';

const paths = {
  chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 9h6v6H9zM9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3"/>',
  home:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  chart:'<path d="M3 3v18h18M7 15l4-5 4 3 6-7"/>',
  users:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m1-15a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 4.5V20"/>',
  globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  book:'<path d="M4 4h13a2 2 0 0 1 2 2v15H6a2 2 0 0 1-2-2V4Zm0 14h15M8 9h7m-7 4h5"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.1"/>',
  chevron:'<path d="m9 6 6 6-6 6"/>',
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  up:'<path d="m4 16 6-6 4 3 6-7m-5 0h5v5"/>',
  external:'<path d="M13 5h6v6m0-6-8 8m-1-6H5v12h12v-5"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2"/>',
  moon:'<path d="M20 14.3A8.5 8.5 0 0 1 9.7 4 8.5 8.5 0 1 0 20 14.3Z"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  coins:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v5c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 11v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/>',
  bars:'<path d="M4 20h16M7 16V9m5 7V4m5 12v-5"/>',
  percent:'<path d="m5 19 14-14"/><circle cx="7" cy="7" r="2"/><circle cx="17" cy="17" r="2"/>',
  search:'<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/>',
  briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12h18m-10 3h2"/>',
  audio:'<path d="M3 9v6h4l5 4V5L7 9H3m13 0a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10"/>',
  stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',
};
const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
function stored(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }
const sections = {
  overview: {icon:'home', label:['總覽','Overview']},
  financials: {icon:'chart', label:['營運財務','Financials']},
  competition: {icon:'users', label:['競爭分析','Competition']},
  pestel: {icon:'globe', label:['外部環境','External environment']},
  jobs: {icon:'briefcase', label:['職缺探索','Job explorer']},
  conclusions: {icon:'bars', label:['研究結論','Conclusions']},
  guide: {icon:'audio', label:['語音導覽','Audio guide']},
  glossary: {icon:'book', label:['名詞解釋','Glossary']},
  appendix: {icon:'book', label:['作品附錄','Project appendix']},
  sources: {icon:'book', label:['資料與方法','Sources & methods']},
  about: {icon:'info', label:['關於專案','About']},
};
let lang = stored('pmcs-lang', 1);
let data;
let chartMode = 'monthly';
let peerMetric = 'growth';
let peerPeriod = peerQuarters.at(-1).period;
const initialJobs = {role:'engineering',keyword:''};
let jobFilters = {...initialJobs};
let jobResults = {...initialJobs};
let chartCleanup;
const tr = (zh, en) => lang === 1 ? en : zh;
const local = values => values[lang === 1 ? 1 : 0];
const fmt = (value, decimals = 0) => new Intl.NumberFormat('en-US',{minimumFractionDigits:decimals,maximumFractionDigits:decimals}).format(value);
const ext = (url, label) => `<a class="source-link" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)} ${icon('external')}</a>`;
const navLink = (id, active) => `<a href="#${id}" ${active === id ? 'aria-current="page"' : ''}>${icon(sections[id].icon)} ${local(sections[id].label)}</a>`;
const root = document.querySelector('#content');
const getSection = () => Object.hasOwn(sections,location.hash.slice(1)) ? location.hash.slice(1) : 'overview';
const dateStamp = () => `${tr('資料更新','Data updated')} <time datetime="${project.dataUpdated}">${project.dataUpdated}</time>`;

function drawShell(page) {
  document.documentElement.lang = tr('zh-Hant','en');
  document.title = tr('PMCS Agent · 聯發科','PMCS Agent · MediaTek');
  document.querySelector('.skip').textContent = tr('跳至主要內容','Skip to content');
  document.querySelector('#sidebar').innerHTML = `
    <a class="brand" href="#overview"><span class="brand-mark">${icon('chip')}</span><span><strong>PMCS Agent</strong><small>${tr('企業競爭情報','COMPANY INTELLIGENCE')}</small></span></a>
    <div class="nav-label">${tr('研究工作區','Research')}</div>
    <nav class="nav" aria-label="${tr('研究工作區','Research')}">${['overview','financials','competition','pestel','jobs','conclusions'].map(id=>navLink(id,page)).join('')}</nav>
    <div class="nav-label nav-secondary">${tr('專案資訊','Project')}</div>
    <nav class="nav" aria-label="${tr('專案資訊','Project')}">${['guide','glossary','sources','appendix','about'].map(id=>navLink(id,page)).join('')}</nav>
    <div class="side-bottom"><a class="side-company" href="#financials"><span class="company-icon">${icon('chip')}</span><span><b>${tr('聯發科技','MediaTek Inc.')}</b><small>TWSE : 2454</small></span></a></div>`;
  const light = document.documentElement.dataset.theme === 'light';
  document.querySelector('#topbar').innerHTML = `
    <div class="crumb"><button class="control menu-toggle" id="menu" aria-controls="sidebar" aria-expanded="false" aria-label="${tr('開啟導覽','Open navigation')}">${icon('menu')}</button>
    <span>PMCS Agent</span>${icon('chevron')}<strong>${local(sections[page].label)}</strong></div>
    <div class="top-actions"><button class="control" type="button" id="page-guide" aria-label="${tr('播放本頁語音導覽','Play this page’s audio guide')}" title="${tr('播放本頁語音導覽','Play this page’s audio guide')}">${icon('audio')}</button><span class="sr-only" id="page-guide-status" role="status"></span><button class="control" id="language" aria-label="${tr('Switch to English','切換繁體中文')}">${icon('globe')} ${tr('EN','繁中')}</button>
    <button class="control" id="theme" aria-label="${light ? tr('切換深色模式','Dark mode') : tr('切換淺色模式','Light mode')}">${icon(light?'moon':'sun')}</button></div>`;
  document.querySelector('#footer').innerHTML = `<div class="footer-inner">
    <div><span>${local(project.course)}</span> · <a href="#about">${local(project.group)}</a>
      <span class="footer-date">${tr('指導教授／專案規格範本','Instructor / project specification template')} · ${local(project.instructor)}</span>
      <span class="footer-date">${dateStamp()}</span>
    </div>
    <div><span>${tr('本網頁僅供學習用途，不構成投資或求職建議。','For educational purposes only. This is not investment or career advice.')}</span>
      <span class="footer-date">${tr(`風格改編自駱世民教授的《${project.styleReference}》。`,`Design adapted from Prof. Shihmin Lo’s <cite>${project.styleReference}</cite>.`)}</span>
    </div>
    <a href="#overview">${tr('回首頁','Back to home')}</a>
  </div>`;
  document.querySelector('#language').onclick = () => { lang = lang === 1 ? 0 : 1; save('pmcs-lang',lang); render(); document.querySelector('#language').focus(); };
  const themeButton=document.querySelector('#theme');
  themeButton.onclick = () => {
    const dark = document.documentElement.dataset.theme==='light';
    const theme=dark?'dark':'light';
    document.documentElement.dataset.theme=theme;
    themeButton.innerHTML=icon(dark?'sun':'moon');
    themeButton.setAttribute('aria-label',dark?tr('切換淺色模式','Light mode'):tr('切換深色模式','Dark mode'));
    try { localStorage.setItem('pmcs-theme',theme); } catch {}
    window.dispatchEvent(new Event('resize'));
  };
  const sidebar=document.querySelector('#sidebar');
  const menu=document.querySelector('#menu');
  sidebar.classList.remove('open');
  menu.onclick=()=>{const open=sidebar.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));};
  sidebar.onclick=event=>{if(event.target.closest('a')){sidebar.classList.remove('open');menu.setAttribute('aria-expanded','false');}};
}
function heading(page, summary) {
  return `<div class="page-heading"><div class="eyebrow">MediaTek · TWSE 2454</div><h1>${local(sections[page].label)}</h1><p>${summary}</p></div>`;
}
function metric(label,value,unit,foot,name) {
  return `<article class="metric"><div class="metric-top">${label}<span class="metric-icon">${icon(name)}</span></div><strong class="metric-value">${value}${unit ? `<small>${unit}</small>` : ''}</strong><div class="metric-bottom">${foot}</div></article>`;
}
function chartCard() {
  return `<section class="card" aria-labelledby="revenue-title"><div class="card-head"><div><h2 id="revenue-title">${tr('合併營收趨勢','Consolidated revenue')}</h2><p>${tr('聯發科合併營收如何隨時間變動？','How has MediaTek’s consolidated revenue changed over time?')}</p><p>${tr('新臺幣十億元','NT$ billion')} · ${tr('聯發科合併口徑','MediaTek consolidated')}</p></div><div class="segments" aria-label="${tr('報告期間','Reporting period')}"><button data-chart="monthly" aria-pressed="${chartMode==='monthly'}">${tr('月營收','Monthly')}</button><button data-chart="annual" aria-pressed="${chartMode==='annual'}">${tr('年度','Annual')}</button></div></div>
    <div class="chart"><canvas aria-label="${tr('聯發科合併營收圖，完整數值列於營運財務表。','MediaTek consolidated revenue chart. Full values are in the financials table.')}" role="img"></canvas><div class="chart-tooltip" hidden></div></div>
    <div class="chart-foot"><span id="chart-period"></span>${ext(links.ir,tr('聯發科投資人關係','MediaTek Investor Relations'))}</div></section>`;
}
const datasets = [['monthly','月營收','Monthly revenue'],['income','綜合損益表','Income statement'],['balance','資產負債表','Balance sheet'],['material','重大訊息','Material information']];
function quick(id, description) {
  return `<a class="card quick" href="#${id}"><span class="feature-icon">${icon(sections[id].icon)}</span><span><strong>${local(sections[id].label)}</strong><small>${description}</small></span>${icon('chevron')}</a>`;
}
function overview() {
  const latest=data.monthly.at(-1);
  const annual=data.annual.at(-1);
  return `<section class="hero"><div class="hero-inner"><div class="hero-kicker"><span class="dot"></span> COMPANY RESEARCH <span aria-hidden="true">/</span> TWSE 2454</div><h1>${tr('聯發科研究總覽','MediaTek Research')}</h1><p>${tr('以聯發科為焦點，比較瑞昱與聯詠的財務表現、產品定位與外部環境。','Compare MediaTek with Realtek and Novatek across financial performance, product positioning and the external environment.')}</p>
  <div class="hero-actions"><a class="button primary" href="#financials">${tr('探索營運財務','Explore financials')} ${icon('arrow')}</a></div></div><span class="hero-badge">SEMICONDUCTORS / IC DESIGN</span></section>
  <div class="section-heading"><div><h2>${tr('關鍵財務指標','Key financial indicators')}</h2><p>${tr('聯發科合併口徑 · 財務快照','MediaTek consolidated · Financial snapshot')}</p></div><span class="period">${latest.period}</span></div>
  <div class="metrics">
    ${metric(tr('單月營收','Monthly revenue'),fmt(latest.sales/1000,2),tr('十億元','NT$ bn'),`<span class="positive">+ ${fmt(latest.mom,2)}%</span> ${tr('月增率','MoM')}`,'coins')}
    ${metric(tr('單月營收年增率','Monthly revenue YoY'),`+${fmt(latest.yoy,2)}%`,'',tr('較去年同月','vs. same month last year'),'up')}
    ${metric(tr('年度毛利率','Annual gross margin'),`${fmt(annual.gross/annual.sales*100,2)}%`,'',`FY ${annual.period} · TIFRS`,'percent')}
    ${metric(tr('年度研發費用率','Annual R&D intensity'),`${fmt(annual.rd/annual.sales*100,2)}%`,'',`FY ${annual.period} · TIFRS`,'bars')}
  </div><div class="overview-chart">${chartCard()}</div>
  <div class="quick-grid">${quick('competition',tr('聯發科、瑞昱與聯詠','MediaTek, Realtek and Novatek'))}${quick('pestel',tr('檢視 PESTEL 六個面向','Explore six PESTEL factors'))}${quick('jobs',tr('在 104 探索工程與管理職缺','Explore engineering and management on 104'))}</div>`;
}
function financials() {
  const annualRows=data.annual.slice().reverse().map(r=>`<tr><td>${r.period}</td><td>${fmt(r.sales)}</td><td>${fmt(r.yoy,1)}%</td><td>${fmt(r.gross/r.sales*100,2)}%</td><td>${fmt(r.operating/r.sales*100,2)}%</td><td>${fmt(r.rd)}</td><td>${fmt(r.rd/r.sales*100,2)}%</td><td>${r.published} · ${ext(r.url,'PDF')}</td></tr>`).join('');
  const monthlyRows=data.monthly.slice().reverse().map(r=>`<tr><td>${r.period}</td><td>${fmt(r.sales)}</td><td>${fmt(r.yoy,2)}%</td><td>${fmt(r.mom,2)}%</td><td>${r.published} · ${ext(r.url,'PDF')}</td></tr>`).join('');
  return heading('financials',tr('比較同季的同業財務表現，並檢視聯發科的營收、獲利及研發投入。','Compare peers over aligned quarters, then explore MediaTek revenue, profitability and R&D investment.'))+`<div class="stack">${peerDashboard()}${chartCard()}
  <section class="card"><h2>${tr('財務觀察','Financial observations')}</h2>
  <p class="copy">${tr('2025 年合併營收年增 12.3%，毛利率則由 2024 年約 49.6% 降至 47.5%。毛利率與營收的變動幅度分別以各年合併資料計算。','Consolidated revenue grew 12.3% in 2025, while gross margin fell from approximately 49.6% in 2024 to 47.5%. Both comparisons use full-year consolidated figures.')}</p>
  ${ext(data.annual.at(-1).url,tr('2025 全年財務發布','2025 full-year release'))}</section>
  <section class="card"><h2>${tr('年度財務指標','Annual financial indicators')}</h2><p class="copy">${tr('2023–2025 完整年度。金額為新臺幣百萬元。','Full fiscal years 2023–2025. Amounts in NT$ million.')}</p>
  <div class="table-wrap" tabindex="0"><table><thead><tr>${[tr('年度','Year'),tr('營收','Revenue'),tr('年增率','YoY'),tr('毛利率','Gross margin'),tr('營益率','Operating margin'),tr('研發費用','R&D expense'),tr('研發費用率','R&D intensity'),tr('發布日／來源','Release / source')].map(s=>`<th scope="col">${s}</th>`).join('')}</tr></thead><tbody>${annualRows}</tbody></table></div>
  <p class="note">${tr('毛利率、營業利益率與研發費用率，分別以同期間的毛利、營業利益及研發費用除以營業收入後換算為百分比。','Gross margin, operating margin and R&D intensity divide the respective amount by revenue in the same fiscal year.')}</p></section>
  <section class="card"><h2>${tr('2026 已揭露月營收','2026 reported monthly revenue')}</h2><p class="copy">${tr('新臺幣百萬元，2026 年數字未經審計。','NT$ million. The 2026 figures are unaudited.')}</p><div class="table-wrap" tabindex="0"><table><thead><tr>${[tr('月份','Month'),tr('營收','Revenue'),tr('年增率','YoY'),tr('月增率','MoM'),tr('發布日／來源','Release / source')].map(s=>`<th scope="col">${s}</th>`).join('')}</tr></thead><tbody>${monthlyRows}</tbody></table></div></section></div>`;
}
const peerMetrics = {
  growth: {name:['營收年增率','Revenue YoY'], value:row=>(row.revenue/row.prior-1)*100},
  revenue: {name:['營收（新臺幣十億元）','Revenue (NT$ billion)'], value:row=>row.revenue/1000},
  operating: {name:['營業利益率','Operating margin'], value:row=>row.operating/row.revenue*100},
  gross: {name:['毛利率','Gross margin'], value:row=>row.gross/row.revenue*100},
  research: {name:['研發費用率','R&D intensity'], value:row=>row.research/row.revenue*100},
  index: {name:['營收指數','Revenue index'], value:(row,company)=>row.revenue/peerQuarters[0][company].revenue*100},
};
function peerValue(value, metric) {
  const plus = metric==='growth' && value>0 ? '+' : '';
  return plus+fmt(value,1)+(['index','revenue'].includes(metric)?'':'%');
}
function peerChart() {
  const metric=peerMetrics[peerMetric];
  const values=peerQuarters.flatMap(quarter=>companyStrengths.map(({id})=>metric.value(quarter[id],id)));
  const spread=Math.max(0,...values)-Math.min(0,...values);
  const step=[1,2,5,10,20,25,50,100].find(interval=>interval>=spread/5) ?? 100;
  const min=Math.floor(Math.min(0,...values)/step)*step;
  const max=Math.max(step,Math.ceil(Math.max(...values)/step)*step);
  const left=value=>100*(value-min)/(max-min);
  const axis=Array.from({length:(max-min)/step+1},(_,i)=>min+i*step);
  return `<div class="peer-chart" aria-label="${tr('同業比較圖','Peer comparison chart')}">
    <div class="peer-axis" aria-hidden="true"><div>${axis.map(value=>`<span>${value}${['index','revenue'].includes(peerMetric)?'':'%'}</span>`).join('')}</div></div>
    ${peerQuarters.map(quarter=>`
      <div class="peer-quarter ${quarter.period===peerPeriod?'selected':''}">
        <button class="peer-quarter-button" type="button" data-peer-quarter="${quarter.period}" aria-pressed="${quarter.period===peerPeriod}">${quarter.period.replace('-',' ')}</button>
        <div class="peer-pair">${companyStrengths.map(company=>{
          const value=metric.value(quarter[company.id],company.id);
          return `<div class="peer-bar-row" aria-label="${local(company.name)} ${peerValue(value,peerMetric)}">
            <div class="peer-track" aria-hidden="true" style="--zero:${left(0)}%;--divisions:${axis.length-1}">
              <span class="peer-bar peer-${company.id}" style="--offset:${left(Math.min(value,0))}%;--length:${Math.abs(left(value)-left(0))}%"></span>
            </div><strong>${peerValue(value,peerMetric)}</strong></div>`;
        }).join('')}</div>
      </div>`).join('')}
    </div>`;
}
function peerDashboard() {
  const quarter=peerQuarters.find(row=>row.period===peerPeriod);
  const metric=peerMetrics[peerMetric];
  const companyRows=companyStrengths.map(company=>{
    const row=quarter[company.id];
    return `<tr><th scope="row">${local(company.name)}<small>TWSE ${company.code}</small></th>
      <td>${row.end}</td>
      <td>${fmt(row.revenue)}</td>
      ${['growth','gross','operating','research'].map(key=>`<td>${peerValue(peerMetrics[key].value(row,company.id),key)}</td>`).join('')}
      <td>${ext(row.url,tr('原始財報','Original report'))}${row.comparisonUrl?`<small>${ext(row.comparisonUrl,tr('前三季累計','Nine-month report'))}</small>`:''}</td>
    </tr>`;
  }).join('');
  return `<section class="card peer-dashboard" id="peer-dashboard" aria-labelledby="peer-dashboard-title">
    <div class="card-head"><div>
      <h2 id="peer-dashboard-title">${tr('同業財務儀表板','Peer financial dashboard')}</h2>
      <p>${tr('同一季度，哪家營收成長快？哪家營業利益率高？','In the same quarter, who grew faster and who earned the highest operating margin?')}</p>
      <p>${tr('相同曆季 · TIFRS 合併財報','Same calendar quarters · TIFRS consolidated financials')}</p>
    </div><span class="period">2025 Q3 – 2026 Q3</span></div>
    <div class="peer-controls">
      <label>${tr('比較指標','Metric')}<select id="peer-metric">${Object.entries(peerMetrics).map(([id,item])=>`<option value="${id}" ${peerMetric===id?'selected':''}>${local(item.name)}</option>`).join('')}</select></label>
      <label>${tr('明細季度','Detail quarter')}<select id="peer-quarter">${peerQuarters.slice().reverse().map(item=>`<option value="${item.period}" ${peerPeriod===item.period?'selected':''}>${item.period.replace('-',' ')}</option>`).join('')}</select></label>
    </div>
    <div class="peer-metrics">${companyStrengths.map(company=>`<div class="peer-metric">
      <div><span class="peer-swatch peer-${company.id}"></span>${local(company.name)} <small>${company.code}</small></div>
      <strong>${peerValue(metric.value(quarter[company.id],company.id),peerMetric)}</strong>
    </div>`).join('')}</div>
    ${peerChart()}
    <h3 class="peer-detail-title">${quarter.period.replace('-',' ')} · ${tr('財務明細','Financial detail')}</h3>
    <div class="table-wrap peer-table" tabindex="0" aria-label="${tr('同業財務明細','Peer financial details')}"><table>
      <thead><tr>${[tr('公司','Company'),tr('季度截止日','Quarter end'),tr('營收（新臺幣百萬元）','Revenue (NT$ million)'),local(peerMetrics.growth.name),local(peerMetrics.gross.name),local(peerMetrics.operating.name),local(peerMetrics.research.name),tr('財報來源','Original report')].map(label=>`<th scope="col">${label}</th>`).join('')}</tr></thead>
      <tbody>${companyRows}</tbody>
    </table></div>
    <div class="peer-note note">${tr(
      '三家公司採同一曆季，以新臺幣和 TIFRS 合併財報比較。瑞昱和聯詠的 2025 Q4 單季金額由全年減前三季累計計算。營收指數以各公司 2025 Q3 為 100，年增率與上年同季比較。各項比率以合併營收為分母。',
      'Uses the same calendar quarters and TIFRS consolidated reports in NT dollars. Realtek and Novatek Q4 2025 figures are full-year amounts minus nine-month totals. The revenue index uses each company’s 2025 Q3 as 100. YoY uses the same quarter the previous year. Ratios use consolidated revenue as the denominator.'
    )}</div>
  </section>`;
}
function competitionReferences(sources) {
  return `<div class="competition-references">${sources.map(source=>ext(source.url,source.name)).join('')}</div>`;
}
function fiveForcesPanel() {
  const pressure = {
    high: tr('高','High'),
    moderate: tr('中','Moderate'),
    low: tr('低','Low'),
  };
  const forces = fiveForces.map(force=>`
    <article class="force force-${force.id}">
      <div class="force-head"><h3>${local(force.title)}</h3><span class="pressure pressure-${force.pressure}"><span class="dot"></span>${pressure[force.pressure]}</span></div>
      <p class="copy"><strong>${tr('來源事實','Evidence')}</strong> · ${local(force.fact)}</p>
      <p class="copy"><strong>${tr('分析判斷','Assessment')}</strong> · ${local(force.analysis)}</p>
      ${competitionReferences(force.sources)}
    </article>`).join('');
  return `
    <section class="card competition-panel" aria-labelledby="five-forces-title">
      <div class="card-head"><div><h2 id="five-forces-title">${tr('波特五力分析','Porter’s Five Forces')}</h2><p>${tr('以家用連網與智慧電視 SoC 的產品交集為範圍','Scope: overlapping home networking and smart TV SoC products')}</p></div><span class="period">2026-12</span></div>
      <div class="five-forces">${forces}</div>
      <p class="note">${tr('高、中、低代表各因素對晶片供應商的相對壓力，依公開產品資訊與申報資料作定性判斷。','High, moderate and low indicate relative pressure on chip suppliers, assessed qualitatively from public product information and filings.')}</p>
    </section>`;
}
function companyStrengthsPanel() {
  return `
    <section class="card competition-panel" aria-labelledby="company-strengths-title">
      <div class="card-head"><div><h2 id="company-strengths-title">${tr('各公司優勢與最弱環節','Company strengths and weakest links')}</h2><p>${tr('以三家產品布局為基礎，整理各自的優勢與值得追蹤的風險。','Strengths and areas to watch based on the three product portfolios.')}</p></div></div>
      <div class="strengths-grid">${companyStrengths.map(company=>`
        <article class="force">
          <header><h3>${local(company.name)}</h3><span class="eyebrow">${local(company.product)}</span></header>
          <dl class="strengths-list">
            <div><dt>${tr('優勢','Strength')}</dt><dd>${local(company.strength)}</dd></div>
            <div><dt>${tr('最弱環節','Weakest link')}</dt><dd>${local(company.weakness)}</dd></div>
          </dl>
          ${competitionReferences(company.sources)}
        </article>`).join('')}</div>
    </section>`;
}
function productComparisonPanel() {
  return `
    <section class="card competition-panel" aria-labelledby="product-comparison-title">
      <div class="card-head"><div>
        <h2 id="product-comparison-title">${tr('產品交集對照','Product overlap comparison')}</h2>
        <p>${tr('按應用場景，看聯發科在哪裡和瑞昱、聯詠競爭。','Compare MediaTek with Realtek and Novatek by application.')}</p>
      </div></div>
      <div class="table-wrap product-comparison-wrap" tabindex="0" aria-labelledby="product-comparison-title">
        <table class="product-comparison-table">
          <thead><tr>${[tr('應用場景','Application'),tr('聯發科代表產品','MediaTek offering'),tr('同業代表產品','Peer offering'),tr('可比較範圍','Comparison scope')].map(label=>`<th scope="col">${label}</th>`).join('')}</tr></thead>
          <tbody>${productComparisons.map(({market,application,mediatek,peer,comparison})=>`
            <tr>
              <th scope="row">${local(market)}<p class="copy">${local(application)}</p></th>
              <td><strong>${mediatek.name}</strong><p class="copy">${local(mediatek.detail)}</p>${ext(mediatek.url,tr('聯發科規格','MediaTek specifications'))}</td>
              <td><strong>${local(peer.company)} · ${local(peer.name)}</strong><p class="copy">${local(peer.detail)}</p>${ext(peer.url,tr('同業官方資料','Peer product information'))}</td>
              <td>${local(comparison)}</td>
            </tr>`).join('')}</tbody>
        </table>
      </div>
    </section>`;
}
function competitionPage() {
  const rows=companyStrengths.map(company=>`<tr><th scope="row">${local(company.name)} <small>${company.code}</small></th>
    <td>${local(company.product)}</td><td>${local(company.focus)}</td><td>${local(company.overlap)}</td></tr>`).join('');
  return heading('competition',tr('以聯發科為焦點，對照瑞昱與聯詠的產品定位及實際業務交集。','Compare MediaTek with Realtek and Novatek across product positioning and areas of overlap.'))+`
  <div class="stack">
    <section class="card competition-panel">
      <div class="card-head"><div><h2>${tr('三家公司產品定位','Product positioning')}</h2><p>${tr('台灣上市 IC 設計 · 聯發科 2454、瑞昱 2379、聯詠 3034','Taiwan-listed IC design · MediaTek 2454, Realtek 2379 and Novatek 3034')}</p></div></div>
      <div class="table-wrap" tabindex="0"><table>
        <thead><tr>${[tr('公司','Company'),tr('主要產品','Core products'),tr('產品定位','Position'),tr('可比較的交集','Areas of overlap')].map(label=>`<th scope="col">${label}</th>`).join('')}</tr></thead>
        <tbody>${rows}</tbody></table></div>
      <p class="note">${tr('瑞昱著重網通與周邊元件，聯詠著重顯示驅動及影像 SoC。產品交集以特定應用判斷，營收與獲利比較採公司合併口徑。','Realtek emphasizes connectivity and peripherals. Novatek emphasizes display drivers and image-processing SoCs. Product overlap is application-specific, and financial comparisons use consolidated company results.')}</p>
    </section>${productComparisonPanel()}${fiveForcesPanel()}${companyStrengthsPanel()}
  </div>`;
}
function environmentPage() {
  return heading('pestel',tr('以台灣 IC 設計產業為範圍，檢視外部因素對聯發科、瑞昱與聯詠的可能影響。','Review how external factors may affect MediaTek, Realtek and Novatek in Taiwan’s IC design industry.'))+`
  <div class="content-grid">${pestel.map(item=>`<article class="card"><div class="eyebrow">${item.id} / ${local(item.title)}</div><h3>${local(item.theme)}</h3><p class="copy"><strong>${tr('來源事實','Sourced fact')}</strong> · ${local(item.fact)}</p><p class="copy"><strong>${tr('分析推論','Inference')}</strong> · ${local(item.inference)}</p>${competitionReferences(item.sources)}</article>`).join('')}</div>`;
}
function jobOptions(entries, current) {
  return Object.entries(entries).map(([value, item])=>
    `<option value="${value}" ${value===current?'selected':''}>${local(item.name)}</option>`
  ).join('');
}
function jobSearchUrl(role, keyword) {
  const url=new URL(links.mediatek104);
  const query=[role?.keyword,keyword].filter(Boolean).join(' ');
  if(query)url.searchParams.set('keyword',query);
  url.hash='info06';
  return url.href;
}
function jobResultsMarkup() {
  const {role:roleId,keyword}=jobResults;
  const roles=(jobRoleGroups[roleId]?.roles ?? [roleId]).map(id=>jobRoles[id]);
  return `<div class="section-heading jobs-results-heading"><div><h2>${tr('聯發科技股份有限公司 · 104 職缺','MediaTek Inc. · 104 job openings')}</h2>${keyword?`<p>${tr('補充關鍵字','Additional keywords')} · ${escape(keyword)}</p>`:''}</div>
    <a class="button" href="${escape(jobSearchUrl())}" target="_blank" rel="noopener noreferrer">${tr('查看聯發科全部職缺','See all MediaTek openings')} ${icon('external')}</a></div>
    <div class="jobs-results">${roles.map(role=>`
      <article class="card job-role">
        <div class="card-title"><span class="feature-icon">${icon('briefcase')}</span><h3>${local(role.name)}</h3></div>
        <p class="copy">${local(role.description)}</p>
        <a class="button primary" href="${escape(jobSearchUrl(role,keyword))}" target="_blank" rel="noopener noreferrer">${tr('在 104 搜尋','Search on 104')} ${icon('external')}</a>
      </article>`).join('')}</div>
    ${roleId==='engineering'?`<div class="job-source-links">${ext(jobSearchUrl(jobRoles.engineer,keyword),tr('搜尋所有工程師職缺','Search all engineering roles'))}</div>`:''}`;
}
function jobsPage() {
  const engineeringRoles={engineering:jobRoleGroups.engineering,engineer:jobRoles.engineer};
  for(const id of jobRoleGroups.engineering.roles)engineeringRoles[id]=jobRoles[id];
  const managementRoles={management:jobRoleGroups.management,product:jobRoles.product,project:jobRoles.project};
  return heading('jobs',tr('探索聯發科技股份有限公司在 104 人力銀行刊登的工程師、產品管理與專案管理職缺。','Explore engineering, product management and project management openings posted by MediaTek Inc. on 104 Job Bank.'))+`
    <div class="stack">
      <section class="card job-search-panel" aria-labelledby="job-search-title">
        <div class="card-head"><div class="card-title"><span class="feature-icon">${icon('search')}</span><div><h2 id="job-search-title">${tr('設定搜尋條件','Set search filters')}</h2><p>${tr('搜尋範圍固定為聯發科技股份有限公司的 104 公司專頁。','Searches are scoped to the MediaTek Inc. employer page on 104.')}</p></div></div></div>
        <form class="form job-search-form" id="job-search-form">
          <div class="job-filters">
            <label>${tr('職務方向','Role')}<select name="role"><optgroup label="${tr('工程師','Engineering')}">${jobOptions(engineeringRoles,jobFilters.role)}</optgroup><optgroup label="${tr('產品與專案管理','Product and project management')}">${jobOptions(managementRoles,jobFilters.role)}</optgroup></select></label>
            <label>${tr('補充關鍵字','Additional keywords')}<input name="keyword" type="search" maxlength="40" value="${escape(jobFilters.keyword)}" placeholder="${tr('例如：SoC、Linux、DFT','e.g. SoC, Linux, DFT')}"></label>
            <button class="button primary" type="submit">${icon('search')} ${tr('更新搜尋入口','Update search links')}</button>
            <button class="button" type="reset">${tr('重設','Reset')}</button>
          </div>
        </form>
      </section>
      <section id="job-results" aria-live="polite">${jobResultsMarkup()}</section>
      <section class="card">
        <h2>${tr('看職缺時，先核對這三項','What to check in a listing')}</h2>
        <ul class="copy job-checklist">
          <li>${tr('在原始職缺確認工作地點及更新日期。','Check the location and update date in the original listing.')}</li>
          <li>${tr('閱讀實際工作內容和經歷要求。PM 可指產品或專案管理，請以職務內容判斷。','Read the duties and experience requirements. PM can mean product or project management, depending on the role.')}</li>
          <li>${tr('職缺狀態、薪資與投遞資訊以 104 原頁為準。若結果較少，可回到公司頁查看全部職缺。','Check the original 104 listing for availability, pay and application details. If your search is sparse, view all openings on the employer page.')}</li>
        </ul>
      </section>
    </div>`;
}
function sourcesPage() {
  const library=[
    [tr('聯發科投資人關係','MediaTek Investor Relations'),links.ir,tr('原始月營收及全年財報發布','Original monthly and annual releases')],
    ['TWSE OpenAPI',links.twse,tr('上市公司資料集','Listed company datasets')],
    ['TPEx OpenAPI',links.tpex,tr('上櫃公司資料集','OTC company datasets')],
    [tr('公開資訊觀測站','MOPS'),links.mops,tr('歷史財報、月營收及重大訊息','Historical filings, monthly sales and disclosures')],
    [tr('瑞昱財務報表','Realtek Financial Statements'),links.realtekIr,tr('歷年合併財務報告','Historical consolidated statements')],
    [tr('聯詠財務報表','Novatek Financial Statements'),links.novatekIr,tr('年度與季度合併財報','Annual and quarterly consolidated statements')],
    [tr('聯發科技股份有限公司 · 104','MediaTek Inc. · 104 Job Bank'),links.mediatek104,tr('聯發科原始職缺刊登','Original MediaTek job listings')],
    [tr('PMCS 課程 Demo','PMCS course demo'),links.demo,tr('專案參考','Project reference')],
  ];
  return heading('sources',tr('查看資料入口、股票代號欄位及比較準則。','Review source directories, stock-code fields and comparison rules.'))+`
  <div class="stack"><div class="content-grid">${library.map(([name,url,description])=>`<article class="card"><h3>${name}</h3><p class="copy">${description}</p>${ext(url,tr('開啟來源','Open source'))}</article>`).join('')}</div>
  <section class="card"><h2>${tr('官方資料集選擇','Official dataset selection')}</h2><div class="table-wrap" tabindex="0"><table><thead><tr><th scope="col">${tr('資料集','Dataset')}</th><th scope="col">TWSE</th><th scope="col">TPEx</th></tr></thead><tbody>
  ${datasets.map(([id,zh,en])=>`<tr><td>${tr(zh,en)}</td><td><code>公司代號</code></td><td><code>${id==='monthly'?'公司代號':'SecuritiesCompanyCode'}</code></td></tr>`).join('')}</tbody></table></div>
  <p class="note">${tr('比較同名指標前，請確認財務期間、幣別、單位與業務範圍一致。','Check that financial periods, currencies, units and business scopes match before comparing figures.')}</p></section></div>`;
}
function aboutPage() {
  const roster=project.members.map(member=>`
    <tr>
      <th scope="row">${escape(member.zh)}</th>
      <td>${escape(member.en)}${member.videoUrl?` · ${ext(member.videoUrl,'YouTube')}`:''}</td>
      <td>${escape(local(member.role))}</td>
    </tr>`).join('');
  return heading('about',tr('PMCS-EMI 期末專案｜聯發科與台灣 IC 設計公司','PMCS-EMI final project · MediaTek and its Taiwan IC design peers'))+`
    <div class="stack"><div class="content-grid project-columns">
      <article class="card"><h2>${tr('研究目標','Research goal')}</h2><p class="copy">${tr('以可追溯的公開資料，對照聯發科、瑞昱與聯詠的營運表現，以及連網和顯示應用的競爭。','Use traceable public sources to compare MediaTek, Realtek and Novatek on financial performance and overlap in connectivity and display applications.')}</p></article>
      <article class="card"><h2>${tr('目標使用者','Intended users')}</h2><p class="copy">${tr('修課同學、指導教授，以及想入門了解 IC 設計與財報比較的讀者。','Classmates, the instructor and readers learning about IC design and comparative financial analysis.')}</p></article>
      <article class="card"><h2>${tr('課程與指導教授','Course and instructor')}</h2><p class="copy">${local(project.course)}<br>${local(project.group)}<br>${tr('專案規格範本','Project specification template')} · ${local(project.instructor)}</p>${ext(project.requirements,tr('課程作品要求','Course requirements'))}</article>
    </div>
    <section class="card"><h2>${tr('小組成員','Team members')}</h2>
      <div class="table-wrap" tabindex="0"><table><thead><tr>${[tr('中文姓名','Chinese name'),tr('英文姓名','English name'),tr('角色','Role')].map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${roster}</tbody></table></div>
      <figure class="team-photo">
        <img src="./assets/group-photo.jpg" width="1206" height="904" loading="lazy" decoding="async" alt="${tr('第三組組員合照','Group 3 team photo')}">
      </figure>
      <section>
        <h3>${tr('課程心得','Course reflection')}</h3>
        <p class="copy">${tr(
          '透過本課程讓我更加了解AI的使用方法例如KB.md PRD.MD等等以及PM/PJM兩種職位之間不同的差別。同時我也了解不懂的東西透過不斷摸索與學習自然而然就會更加了解。',
          'This course helped me better understand how to use AI through tools such as KB.md and PRD.MD, and how the PM and PJM roles differ. I also learned that when something is unfamiliar, I can understand it better by continuing to explore and learn.'
        )}</p>
      </section>
    </section></div>`;
}
function conclusionsPage() {
  const quarter=peerQuarters.find(row=>row.period==='2026-Q3');
  const growth=companyStrengths.map(({id})=>fmt(peerMetrics.growth.value(quarter[id]),1)+'%');
  const margins=companyStrengths.map(({id})=>fmt(peerMetrics.operating.value(quarter[id]),1)+'%');
  return heading('conclusions',tr('用同季財報和實際產品交集，回答聯發科與兩家同業有何差異。','See how same-quarter financials and product overlap distinguish MediaTek from its two peers.'))+`
    <div class="stack"><div class="content-grid project-columns">
      <article class="card"><h2>${tr('瑞昱營收成長最快','Realtek led revenue growth')}</h2><p class="copy">${tr(`2026 Q3 聯發科、瑞昱及聯詠的合併營收分別年增 ${growth.join('、')}。這個季度的成長率以瑞昱最高。`,`In 2026 Q3, consolidated revenue grew ${growth[0]} at MediaTek, ${growth[1]} at Realtek and ${growth[2]} at Novatek. Realtek grew fastest that quarter.`)}</p><a class="source-link" href="#financials">${tr('查同季財報','View same-quarter statements')} ${icon('arrow')}</a></article>
      <article class="card"><h2>${tr('聯詠營業利益率最高','Novatek led operating margin')}</h2><p class="copy">${tr(`同季三家公司營業利益率依序為 ${margins.join('、')}。若要看每百元營收留下多少營業利益，聯詠在這一季居首。`,`Operating margins were ${margins[0]} at MediaTek, ${margins[1]} at Realtek and ${margins[2]} at Novatek. Novatek retained the most operating profit per dollar of revenue that quarter.`)}</p><a class="source-link" href="#financials">${tr('查獲利明細','View profitability details')} ${icon('arrow')}</a></article>
      <article class="card"><h2>${tr('產品交集集中在兩個應用','Overlap spans two applications')}</h2><p class="copy">${tr('聯發科可用 Filogic 與瑞昱對照家用 Wi‑Fi 7，並以 Pentonic 與聯詠對照智慧電視 SoC。兩個應用都值得分開看規格和客戶採用。','Compare MediaTek’s Filogic with Realtek in home Wi-Fi 7, and Pentonic with Novatek in smart TV SoCs. Assess specifications and design wins separately for each use case.')}</p><a class="source-link" href="#competition">${tr('查官方產品對照','View sourced product comparison')} ${icon('arrow')}</a></article>
    </div><p class="note">${tr('財務觀察使用新臺幣計價的同一曆季合併報表。若要解釋特定產品對成長或獲利的貢獻，仍須取得對應產品線的財務揭露。','Financial observations use consolidated NT dollar statements for the same calendar quarter. Attributing growth or profit to a particular product requires the corresponding segment disclosure.')}</p></div>`;
}
function glossaryPage() {
  return heading('glossary',tr('搜尋財務與晶片產業名詞，回到對應的分析頁查看用法。','Search financial and semiconductor terms, then see how they are used in the analysis.'))+`
    <section class="card"><label class="glossary-search">${tr('搜尋名詞','Search terms')}<input id="glossary-query" type="search" placeholder="${tr('例如：SoC、毛利率','e.g. SoC, operating margin')}"></label>
    <dl class="glossary-list">${glossary.map(item=>`<div class="glossary-entry" data-query="${escape([...item.term,...item.definition].join(' ').toLowerCase())}"><dt>${local(item.term)}</dt><dd>${local(item.definition)} <a class="source-link" href="#${item.section}">${local(sections[item.section].label)} ${icon('arrow')}</a></dd></div>`).join('')}</dl>
    <p class="copy" role="status" id="glossary-empty" hidden>${tr('找不到符合的名詞。','No matching terms.')}</p></section>`;
}
function guidePage() {
  const voice=local(guide);
  return heading('guide',tr('這裡可以聆聽全站介紹。瀏覽其他頁面時，點右上角的喇叭即可播放該頁的導覽。','Listen to the site introduction here. On any other page, use the speaker button in the top bar to hear that page’s guide.'))+`
    <section class="card stack guide-card" aria-labelledby="guide-controls-title">
      <div class="card-head"><div><h2 id="guide-controls-title">${tr('播放導覽','Play the tour')}</h2><p>${tr('預設語音','Preferred voice')} · <span lang="en">${voice.preset}</span></p></div></div>
      <div class="guide-controls"><button class="button primary" type="button" id="guide-play">${icon('audio')} ${tr('播放','Play')}</button>
      <button class="button" type="button" id="guide-stop" disabled>${tr('停止','Stop')}</button></div>
      <p class="copy" id="guide-status" role="status">${tr('若裝置缺少預設語音，會播放備援錄音。','If the preferred voice is unavailable on your device, the recording will play.')}</p>
      <div class="guide-transcript"><h3>${tr('導覽逐字稿','Transcript')}</h3><p class="copy" lang="${voice.language}">${voice.transcript}</p></div>
    </section>`;
}
function appendixPage() {
  return heading('appendix',tr('查看資料如何整理、AI 用在哪裡，以及結論如何回到原始報表。','See how the data was prepared, where AI was used and how findings trace back to primary reports.'))+`
    <div class="stack">
      <section class="card"><h2>${tr('資料來源與更新','Sources and update date')}</h2><p class="copy">${dateStamp()} · ${tr('財務比較涵蓋 2025 Q3 至 2026 Q3，採新臺幣百萬元及合併財報。產品比較採各公司官網規格。','Peer financial data covers 2025 Q3 to 2026 Q3, using consolidated results in NT$ millions. Product comparisons use company specifications.')}</p>
        <p class="copy">${ext('./evidence.json',tr('聯發科財務資料檔','MediaTek data file'))} · ${ext('./peer-financials.js',tr('同業財務資料檔','Peer data file'))} · <a class="source-link" href="#sources">${tr('來源清單','Source directory')}</a></p></section>
      <section class="card"><h2>${tr('AI 使用揭露與版權','AI use and credits')}</h2>
        <p class="copy">${tr('本專案使用 OpenAI Codex 協助網站程式、雙語草稿、資料清理、計算與測試。首頁晶片示意圖使用 OpenAI ImageGen。語音錄音使用 Microsoft Edge 語音合成。','OpenAI Codex assisted with implementation, bilingual drafting, data preparation, calculations and testing. The homepage chip illustration was generated with OpenAI ImageGen. The recorded tour uses Microsoft Edge text-to-speech.')}</p>
        <p class="copy">${tr('財報與產品資料的權利歸原權利人。本站引用公開數值、以自製圖表呈現，並連回原始文件供核對。','Rights in financial reports and product information belong to their respective owners. This site cites public figures, uses custom charts and links back to primary documents.')}</p>
      </section>
      <section class="card"><h2>${tr('學習歷程與小組覆核','Learning journey and team review')}</h2>
        <ol class="copy appendix-steps"><li>${tr('依回饋將比較對象調整為瑞昱與聯詠，分開檢查連網、電視應用和公司財報。','Feedback changed the comparison to Realtek and Novatek. Connectivity, TV applications and consolidated reports were examined separately.')}</li>
        <li>${tr('以相同曆季和合併口徑對齊財報，在本機整理資料與分析，再整合為靜態圖表及比較頁。','Reports were aligned by calendar quarter and consolidated basis, processed locally and integrated into static charts and comparison pages.')}</li>
        <li>${tr('組員分工列於「關於專案」。覆核人與修改紀錄待小組確認後補登。','Team contributions are listed on the About page. Reviewers and revisions await confirmation from the group.')}</li></ol>
      </section>
    </div>`;
}
function attachChart(){
  if(chartCleanup){chartCleanup();chartCleanup=null;}
  const canvas=document.querySelector('.chart canvas');
  if(!canvas)return;
  const tooltip=document.querySelector('.chart-tooltip');
  const months=new Intl.DateTimeFormat('en',{month:'short',timeZone:'UTC'});
  let points=[];
  function short(period){return chartMode==='annual'?period:tr(`${Number(period.slice(5))}月`,months.format(new Date(period+'-01T00:00:00Z')));}
  function repaint(){
    const bounds=canvas.getBoundingClientRect();
    const width=bounds.width,height=bounds.height;
    if(!width||!height)return;
    const scale=window.devicePixelRatio||1;
    canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);
    const ctx=canvas.getContext('2d');
    ctx.setTransform(scale,0,0,scale,0,0);
    const colors=getComputedStyle(document.documentElement);
    const accent=colors.getPropertyValue('--accent').trim(), grid=colors.getPropertyValue('--grid').trim(), muted=colors.getPropertyValue('--muted').trim(), panel=colors.getPropertyValue('--panel').trim();
    const sample=data[chartMode];
    const max=chartMode==='monthly'?80:700, min=chartMode==='monthly'?20:0;
    const guides=chartMode==='monthly'?[20,35,50,65,80]:[0,175,350,525,700];
    const x0=39,x1=width-15,y0=12,y1=height-29;
    const y=v=>y1-(v-min)/(max-min)*(y1-y0);
    ctx.font='11px "IBM Plex Mono", monospace';
    ctx.lineWidth=1;
    guides.forEach(n=>{
      ctx.fillStyle=muted;ctx.textAlign='right';ctx.textBaseline='middle';ctx.fillText(n,x0-9,y(n));
      ctx.beginPath();ctx.strokeStyle=grid;ctx.moveTo(x0,y(n));ctx.lineTo(x1,y(n));ctx.stroke();
    });
    points=sample.map((row,i)=>({x:x0+7+(x1-x0-14)*i/Math.max(1,sample.length-1),y:y(row.sales/1000),row}));
    const gradient=ctx.createLinearGradient(0,y0,0,y1);
    gradient.addColorStop(0,accent+'54');gradient.addColorStop(1,accent+'05');
    ctx.beginPath();ctx.moveTo(points[0].x,y1);
    points.forEach(p=>ctx.lineTo(p.x,p.y));
    ctx.lineTo(points.at(-1).x,y1);ctx.closePath();ctx.fillStyle=gradient;ctx.fill();
    ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));
    ctx.strokeStyle=accent;ctx.lineWidth=2.4;ctx.stroke();
    points.forEach((p,i)=>{
      ctx.beginPath();ctx.arc(p.x,p.y,i===points.length-1?4.4:2.5,0,2*Math.PI);ctx.fillStyle=i===points.length-1?accent:panel;ctx.fill();ctx.lineWidth=1.6;ctx.stroke();
      if(width>445 || i%2===0 || chartMode==='annual'){
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=muted;ctx.fillText(short(p.row.period),p.x,y1+17);
      }
    });
    const first=sample[0].period,last=sample.at(-1).period;
    document.querySelector('#chart-period').textContent=`${first} — ${last} · ${chartMode==='monthly'?tr('未經審計','Unaudited'):'TIFRS'}`;
  }
  canvas.onpointermove=event=>{
    const x=event.clientX-canvas.getBoundingClientRect().left;
    const point=points.reduce((closest,p)=>!closest||Math.abs(p.x-x)<Math.abs(closest.x-x)?p:closest,null);
    if(!point)return;
    tooltip.textContent=`${point.row.period} · NT$ ${fmt(point.row.sales/1000,2)}B`;
    tooltip.hidden=false;
    tooltip.style.left=Math.min(Math.max(0,point.x-45),canvas.clientWidth-tooltip.offsetWidth)+'px';
    tooltip.style.top=Math.max(0,point.y-32)+'px';
  };
  canvas.onpointerleave=()=>{tooltip.hidden=true;};
  const observer=new ResizeObserver(repaint);
  observer.observe(canvas);
  window.addEventListener('resize',repaint);
  chartCleanup=()=>{observer.disconnect();window.removeEventListener('resize',repaint);};
  document.querySelectorAll('[data-chart]').forEach(button=>button.onclick=()=>{
    chartMode=button.dataset.chart;
    document.querySelectorAll('[data-chart]').forEach(control=>control.setAttribute('aria-pressed',String(control.dataset.chart===chartMode)));
    tooltip.hidden=true;repaint();
  });
  repaint();
}
function attachPeerDashboard() {
  const dashboard=document.querySelector('#peer-dashboard');
  if(!dashboard)return;
  function refresh(focusSelector) {
    dashboard.outerHTML=peerDashboard();
    attachPeerDashboard();
    document.querySelector(focusSelector).focus({preventScroll:true});
  }
  dashboard.querySelector('#peer-metric').onchange=event=>{
    peerMetric=event.target.value;
    refresh('#peer-metric');
  };
  dashboard.querySelector('#peer-quarter').onchange=event=>{
    peerPeriod=event.target.value;
    refresh('#peer-quarter');
  };
  dashboard.querySelectorAll('[data-peer-quarter]').forEach(button=>button.onclick=()=>{
    peerPeriod=button.dataset.peerQuarter;
    refresh(`[data-peer-quarter="${peerPeriod}"]`);
  });
}
function attachJobSearch() {
  const form=document.querySelector('#job-search-form');
  if(!form)return;
  function updateResults() {
    jobResults={...jobFilters,keyword:jobFilters.keyword.trim()};
    document.querySelector('#job-results').innerHTML=jobResultsMarkup();
  }
  form.oninput=()=>{jobFilters=Object.fromEntries(new FormData(form));};
  form.onsubmit=event=>{
    event.preventDefault();
    jobFilters=Object.fromEntries(new FormData(form));
    updateResults();
  };
  form.onreset=event=>{
    event.preventDefault();
    jobFilters={...initialJobs};
    for(const [key,value] of Object.entries(jobFilters))form.elements[key].value=value;
    updateResults();
  };
}
function attachGlossary() {
  const query=document.querySelector('#glossary-query');
  if(!query)return;
  const entries=[...document.querySelectorAll('.glossary-entry')];
  query.oninput=()=>{
    const needle=query.value.trim().toLowerCase();
    entries.forEach(entry=>{entry.hidden=!entry.dataset.query.includes(needle);});
    document.querySelector('#glossary-empty').hidden=entries.some(entry=>!entry.hidden);
  };
}
let stopGuide;
function attachGuide(page) {
  const toggle=document.querySelector('#page-guide');
  const play=document.querySelector('#guide-play');
  const stop=document.querySelector('#guide-stop');
  const recording=document.querySelector('#guide-recording');
  const status=document.querySelector('#guide-status') ?? document.querySelector('#page-guide-status');
  const synthesis=window.speechSynthesis;
  const voice=local(guide);
  const transcript=page==='guide'?voice.transcript:local(pageNarration[page]);
  const audio=page==='guide'?voice.audio:`./assets/narration/${page}-${tr('zh','en')}.mp3`;
  let requestNumber=0;
  let playing=false;
  let speaking=false;

  function setPlaying(active) {
    playing=active;
    const label=active?tr('停止本頁語音導覽','Stop this page’s audio guide'):tr('播放本頁語音導覽','Play this page’s audio guide');
    toggle.title=label;
    toggle.setAttribute('aria-label',label);
    toggle.classList.toggle('playing',active);
    toggle.innerHTML=icon(active?'stop':'audio');
    if(play)play.disabled=active;
    if(stop)stop.disabled=!active;
  }
  stopGuide=()=>{
    requestNumber+=1;
    if(speaking)synthesis.cancel();
    speaking=false;
    recording.onended=null;
    recording.pause();
    if(recording.currentTime)recording.currentTime=0;
    setPlaying(false);
  };
  function stopPlayback() {
    stopGuide();
    status.textContent=tr('已停止播放。','Playback stopped.');
  }
  function startPlayback() {
    const request=++requestNumber;
    setPlaying(true);
    const onFinish=()=>{
      if(request!==requestNumber)return;
      speaking=false;
      setPlaying(false);
      status.textContent=tr('導覽已播放完畢。','The tour has finished.');
    };
    const playRecording=async()=>{
      if(request!==requestNumber)return;
      speaking=false;
      recording.src=audio;
      recording.onended=onFinish;
      status.textContent=tr(`播放錄音：${voice.fallback}`,`Playing recording: ${voice.fallback}`);
      try { await recording.play(); }
      catch {
        if(request!==requestNumber)return;
        setPlaying(false);
        status.textContent=tr('無法播放語音導覽。','The audio guide could not play.');
      }
    };
    const installed=synthesis?.getVoices().find(candidate=>candidate.lang.replace('_','-').toLowerCase()===voice.language.toLowerCase() && voice.voices.test(candidate.name));
    if(!installed || !window.SpeechSynthesisUtterance){
      playRecording();
      return;
    }
    const utterance=new SpeechSynthesisUtterance(transcript);
    utterance.voice=installed;
    utterance.lang=voice.language;
    utterance.onend=onFinish;
    utterance.onerror=playRecording;
    status.textContent=tr(`播放預設語音：${voice.preset}`,`Playing preferred voice: ${voice.preset}`);
    speaking=true;
    synthesis.speak(utterance);
  }
  toggle.onclick=()=>playing?stopPlayback():startPlayback();
  if(play)play.onclick=startPlayback;
  if(stop)stop.onclick=()=>{
    stopPlayback();
    play.focus();
  };
}
const pages={overview,financials,competition:competitionPage,pestel:environmentPage,jobs:jobsPage,conclusions:conclusionsPage,guide:guidePage,glossary:glossaryPage,appendix:appendixPage,sources:sourcesPage,about:aboutPage};
function render(){
  if(stopGuide){stopGuide();stopGuide=null;}
  const page=getSection();
  drawShell(page);
  root.innerHTML=data ? pages[page]() : `<div class="card">${tr('正在載入研究資料…','Loading research data…')}</div>`;
  if(!data)return;
  attachChart();attachPeerDashboard();attachJobSearch();attachGuide(page);attachGlossary();
}
window.addEventListener('hashchange',()=>{
  render();
  window.scrollTo(0,0);
  root.focus({preventScroll:true});
});
render();
try {
  const response=await fetch(new URL('./evidence.json', import.meta.url));
  if(!response.ok)throw new Error('Snapshot unavailable');
  data=await response.json();
  render();
} catch {
  root.innerHTML=`<div class="card" role="alert">${tr('無法載入研究資料，請重新整理。','Research data could not load. Refresh to try again.')}</div>`;
}

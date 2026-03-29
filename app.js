const state = {
  profiles: new Map(),
  fileMatches: [],
  pairResults: [],
  riskScores: new Map(),
  communities: [],
  communityByNumber: new Map(),
  zainTowerMap: new Map(),
  asiaTowerMap: new Map(),
  asiaTowerBySiteKey: new Map(),
  asiaTowerByName: new Map(),
  pinnedTowerFiles: {
    zain: [],
    asia: []
  },
  diagnostics: {
    zainEventsWithCoords: 0,
    zainEventsWithoutCoords: 0,
    asiaEventsWithCoords: 0,
    asiaEventsWithoutCoords: 0
  },
  incidentCallPatternRows: [],
  surveillanceRoute: [],
  currentLocationRows: [],
  network: null,
  pinnedNodes: new Set(),
  selectedNodeId: null,
  selectedEdgeId: null,
  map: null,
  nearIncidentTowersLayer: null,
  nearSurveillanceTowersLayer: null,
  lastNearSurveillanceTowersRows: [],
  lastMapScenario: null,
  mapViewOverride: null,
  selectedNodeIds: [],
  currentZainRows: [],
  currentAsiaRows: [],
  currentCrossRows: [],
  graphMeta: null,
  lastAnalysisViewKey: null,
  manualChart: {
    mode: 'auto',
    nodes: new Map(),
    links: new Map(),
    hiddenNodes: new Set(),
    savedSelections: new Map(),
    seeded: false,
    mouseLinkMode: false,
    linkDraftSource: ''
  }
};

const el = id => document.getElementById(id);
const dom = {
  statusBar: el('statusBar'),
  analyzeBtn: el('analyzeBtn'),
  resetBtn: el('resetBtn'),
  exportExcelBtn: el('exportExcelBtn'),
  exportPdfBtn: el('exportPdfBtn'),
  exportGraphPdfBtn: el('exportGraphPdfBtn'),
  applyFilterBtn: el('applyFilterBtn'),
  pinSelectedBtn: el('pinSelectedBtn'),
  excludeSelectedBtn: el('excludeSelectedBtn'),
  restoreLastExcludedBtn: el('restoreLastExcludedBtn'),
  shortestPathBtn: el('shortestPathBtn'),
  highlightSharedImeiBtn: el('highlightSharedImeiBtn'),
  highlightCoLocationBtn: el('highlightCoLocationBtn'),
  clearGraphHighlightBtn: el('clearGraphHighlightBtn'),
  resetGraphViewBtn: el('resetGraphViewBtn'),
  searchBtn: el('searchByLocationTimeBtn'),
  generalSearchBtn: el('generalTextSearchBtn'),
  analyzeCaseBtn: el('analyzeCaseBtn'),
  closeCaseSummaryBtn: el('closeCaseSummaryBtn'),
  targetIdentityBtn: el('targetIdentityBtn'),
  targetCompanionsBtn: el('targetCompanionsBtn'),
  targetMovementBtn: el('targetMovementBtn'),
  surveillanceValidateBtn: el('surveillanceValidateBtn'),
  surveillanceRouteBtn: el('surveillanceRouteBtn'),
  incidentCallPatternBtn: el('incidentCallPatternBtn'),
  exportIncidentCallPatternBtn: el('exportIncidentCallPatternBtn'),
  analyzeCurrentLocationBtn: el('analyzeCurrentLocationBtn'),
  showCurrentLocationMapBtn: el('showCurrentLocationMapBtn'),
  exportCurrentLocationCandidatesBtn: el('exportCurrentLocationCandidatesBtn'),
  clearCurrentLocationBtn: el('clearCurrentLocationBtn'),
  caseRolesBtn: el('caseRolesBtn'),
  zainCallerNearTargetBtn: el('zainCallerNearTargetBtn'),
  zainCallerNearIncidentBtn: el('zainCallerNearIncidentBtn'),
  incidentScanBtn: el('incidentScanBtn'),
  convertMilitaryCoordBtn: el('convertMilitaryCoordBtn'),
  toggleMapSizeBtn: el('toggleMapSizeBtn'),
  openMapWindowBtn: el('openMapWindowBtn'),
  openGoogleMapsBtn: el('openGoogleMapsBtn'),
  clearUnifiedMapBtn: el('clearUnifiedMapBtn'),
  toggleSurveillanceRouteLineBtn: el('toggleSurveillanceRouteLineBtn'),
  toggleMapRadiusBtn: el('toggleMapRadiusBtn'),
  toggleMapNearestIncidentBtn: el('toggleMapNearestIncidentBtn'),
  toggleMapResidenceBtn: el('toggleMapResidenceBtn'),
  toggleMapResidenceIncidentLineBtn: el('toggleMapResidenceIncidentLineBtn'),
  toggleNearIncidentTowersBtn: el('toggleNearIncidentTowersBtn'),
  nearIncidentTowersDistanceM: el('nearIncidentTowersDistanceM'),
  toggleNearSurveillanceTowersBtn: el('toggleNearSurveillanceTowersBtn'),
  nearSurveillanceTowersDistanceM: el('nearSurveillanceTowersDistanceM'),
  mapResidenceScope: el('mapResidenceScope'),
  mapResidenceCustomWrap: el('mapResidenceCustomWrap'),
  mapResidenceCustomNumbers: el('mapResidenceCustomNumbers'),
  graphEditorMode: el('graphEditorMode'),
  manualSeedFromAutoBtn: el('manualSeedFromAutoBtn'),
  manualClearChartBtn: el('manualClearChartBtn'),
  manualSaveStateBtn: el('manualSaveStateBtn'),
  manualLoadStateBtn: el('manualLoadStateBtn'),
  manualExportStateBtn: el('manualExportStateBtn'),
  manualImportStateBtn: el('manualImportStateBtn'),
  manualImportStateFile: el('manualImportStateFile'),
  manualEntitySearch: el('manualEntitySearch'),
  manualAddSelectedBtn: el('manualAddSelectedBtn'),
  manualAddBlankNodeBtn: el('manualAddBlankNodeBtn'),
  manualRebuildSelectionBtn: el('manualRebuildSelectionBtn'),
  manualLinkSource: el('manualLinkSource'),
  manualLinkTarget: el('manualLinkTarget'),
  manualLinkType: el('manualLinkType'),
  manualLinkText: el('manualLinkText'),
  manualLinkColor: el('manualLinkColor'),
  manualLinkStyle: el('manualLinkStyle'),
  manualCreateLinkBtn: el('manualCreateLinkBtn'),
  manualMouseLinkBtn: el('manualMouseLinkBtn'),
  manualDeleteLinkBtn: el('manualDeleteLinkBtn'),
  manualHideSelectedBtn: el('manualHideSelectedBtn'),
  manualHideBranchBtn: el('manualHideBranchBtn'),
  manualIsolateSelectedBtn: el('manualIsolateSelectedBtn'),
  manualShowOnlySelectedBtn: el('manualShowOnlySelectedBtn'),
  manualHiddenNodesSelect: el('manualHiddenNodesSelect'),
  manualRestoreHiddenBtn: el('manualRestoreHiddenBtn'),
  manualRestoreAllHiddenBtn: el('manualRestoreAllHiddenBtn'),
  currentLocationFile: el('currentLocationFile'),
  currentLocationCompanyMode: el('currentLocationCompanyMode'),
  pinZainTowerFiles: el('pinZainTowerFiles'),
  pinAsiaTowerFiles: el('pinAsiaTowerFiles'),
  zainTowerPinStatus: el('zainTowerPinStatus'),
  asiaTowerPinStatus: el('asiaTowerPinStatus')
};

const ANALYSIS_BLOCK_TOGGLE_GROUPS = [
  {key:'targetCompanions', blockId: 'targetCompanionsBlock', buttonId: 'toggleTargetCompanionsBlockBtn', showLabel: 'إظهار من كان قرب الهدف', hideLabel: 'إخفاء من كان قرب الهدف', run: () => runTargetCompanionsAnalysis(), clearsMap: true},
  {key:'targetMovement', blockId: 'targetMovementBlock', buttonId: 'toggleTargetMovementBlockBtn', showLabel: 'إظهار مسار حركة الهدف', hideLabel: 'إخفاء مسار حركة الهدف', run: () => runTargetMovementAnalysis(), clearsMap: true},
  {key:'zainCallerTarget', blockId: 'zainCallerBlock', buttonId: 'toggleZainCallerTargetBlockBtn', showLabel: 'إظهار فحص المتصلين قرب الهدف', hideLabel: 'إخفاء فحص المتصلين قرب الهدف', run: () => runZainCallerNearTargetAnalysis(), clearsMap: true},
  {key:'incidentScan', blockId: 'incidentScanBlock', buttonId: 'toggleIncidentScanBlockBtn', showLabel: 'إظهار من مر قرب الحادث', hideLabel: 'إخفاء من مر قرب الحادث', run: () => runIncidentScanAnalysis(), clearsMap: true},
  {key:'zainCallerIncident', blockId: 'zainCallerBlock', buttonId: 'toggleZainCallerIncidentBlockBtn', showLabel: 'إظهار فحص المتصلين قرب الحادث', hideLabel: 'إخفاء فحص المتصلين قرب الحادث', run: () => runZainCallerNearIncidentAnalysis(), clearsMap: true},
  {key:'incidentCallPattern', blockId: 'incidentCallPatternBlock', buttonId: 'toggleIncidentCallPatternBlockBtn', showLabel: 'إظهار فحص الاتصالات قبل وبعد الحادث', hideLabel: 'إخفاء فحص الاتصالات قبل وبعد الحادث', run: () => runIncidentCallPatternAnalysis(), clearsMap: false}
];
function setGraphStatus(message, tone = 'muted'){
  const box = el('graphStatus');
  if(!box) return;
  box.className = `detail-box graph-status ${tone}`;
  box.textContent = message;
}

function setStatus(message, tone = 'muted'){
  dom.statusBar.className = `status ${tone}`;
  dom.statusBar.textContent = message;
}
function setAnalysisStatus(message, tone = 'muted'){
  const box = el('analysisStatus');
  if(!box) return;
  box.className = `detail-box context-status ${tone}`;
  box.textContent = message;
}
function setAnalysisFeedback(message, tone = 'muted'){
  setStatus(message, tone);
  setAnalysisStatus(message, tone);
}
function setToggleButtonVisualState(button, isActive){
  if(!button) return;
  button.classList.add('secondary');
  button.classList.remove('ghost');
  button.classList.toggle('is-active', !!isActive);
  button.classList.toggle('is-inactive', !isActive);
  button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
}
function showAnalysisBlock(id){
  const block = el(id);
  if(!block) return;
  block.classList.remove('hidden');
  syncAnalysisBlockToggles();
}
function hideAnalysisBlocks(){
  [
    'targetIdentityBlock',
    'targetCompanionsBlock',
    'targetMovementBlock',
    'surveillanceBlock',
    'incidentCallPatternBlock',
    'caseRolesBlock',
    'zainCallerBlock',
    'incidentScanBlock'
  ].forEach(id => el(id)?.classList.add('hidden'));
  state.lastAnalysisViewKey = null;
  syncAnalysisBlockToggles();
}
function setAnalysisBlockVisibility(blockId, visible){
  const block = el(blockId);
  if(!block) return;
  block.classList.toggle('hidden', !visible);
  syncAnalysisBlockToggles();
}
function syncAnalysisBlockToggles(){
  ANALYSIS_BLOCK_TOGGLE_GROUPS.forEach(group => {
    const visible = state.lastAnalysisViewKey === group.key && !el(group.blockId)?.classList.contains('hidden');
    const button = el(group.buttonId);
    if(button){
      button.textContent = visible ? group.hideLabel : group.showLabel;
      setToggleButtonVisualState(button, visible);
    }
  });
}
function initializeAnalysisBlockToggles(){
  ANALYSIS_BLOCK_TOGGLE_GROUPS.forEach(group => {
    const button = el(group.buttonId);
    if(!button) return;
    button.addEventListener('click', () => {
      const visible = state.lastAnalysisViewKey === group.key && !el(group.blockId)?.classList.contains('hidden');
      if(visible){
        setMapViewOverrideFromCurrent();
        setAnalysisBlockVisibility(group.blockId, false);
        if(group.clearsMap) restoreIndependentMapLayersOrClear();
        state.lastAnalysisViewKey = null;
        syncAnalysisBlockToggles();
        return;
      }
      setMapViewOverrideFromCurrent();
      group.run();
    });
  });
  syncAnalysisBlockToggles();
}
function scrollToElement(id){
  const node = el(id);
  if(!node) return;
  node.scrollIntoView({behavior:'smooth', block:'start'});
}
function scrollCaseSummaryTarget(id){
  scrollToElement(id);
}
function renderCaseSummaryPanel(){
  const panel = el('caseSummaryPanel');
  const content = el('caseSummaryContent');
  if(!panel || !content) return;
  const riskRows = [...state.riskScores.values()].sort((a, b) => b.score - a.score || a.number.localeCompare(b.number));
  const communityRows = [...state.communities].sort((a, b) => b.size - a.size || b.avgRisk - a.avgRisk);
  const dangerRows = getDangerImeiRows();
  const strongestLinks = [...state.pairResults]
    .filter(row => (row.score || 0) > 0)
    .sort((a, b) => b.score - a.score || (b.sharedImei || 0) - (a.sharedImei || 0))
    .slice(0, 5);
  const targetNumber = displayPhone(el('analysisTargetNumber')?.value || el('graphTargetNumber')?.value || '');
  const targetProfile = targetNumber ? state.profiles.get(targetNumber) : null;
  const topRisk = riskRows.slice(0, 5);
  const topCommunities = communityRows.slice(0, 4);
  const summaryCards = [
    {
      title: 'الوضع العام',
      body: `الملفات الشخصية: ${state.profiles.size} | الروابط التحليلية: ${state.pairResults.length} | المجتمعات: ${state.communities.length} | IMEI الخطيرة: ${dangerRows.length}`,
      actionLabel: 'الذهاب للملخص',
      targetId: 'stats'
    },
    {
      title: 'الأهداف الأعلى خطورة',
      body: topRisk.length ? topRisk.map(row => `${row.number} (${row.score}/100)`).join(' | ') : 'لا توجد درجات مخاطر متاحة حاليا.',
      actionLabel: 'فتح جدول المخاطر',
      targetId: 'riskScoresTbody'
    },
    {
      title: 'المجتمعات البارزة',
      body: topCommunities.length ? topCommunities.map(row => `${row.label} (${row.size} عضو، متوسط ${row.avgRisk})`).join(' | ') : 'لا توجد مجتمعات مكتشفة حاليا.',
      actionLabel: 'فتح جدول المجتمعات',
      targetId: 'communitiesTbody'
    },
    {
      title: 'الروابط الأقوى',
      body: strongestLinks.length ? strongestLinks.map(row => `${row.a} ↔ ${row.b} (${row.score}/100)`).join(' | ') : 'لا توجد روابط قوية حاليا.',
      actionLabel: 'فتح جدول الارتباطات',
      targetId: 'linksTbody'
    }
  ];
  if(targetProfile){
    summaryCards.unshift({
      title: 'الهدف المختار',
      body: `${targetProfile.number} - ${targetProfile.company} | السجلات: ${targetProfile.records} | IMEI: ${targetProfile.imeis.size} | المواقع: ${targetProfile.locations.size} | أول ظهور: ${formatDateTime(targetProfile.first)} | آخر ظهور: ${formatDateTime(targetProfile.last)}`,
      actionLabel: 'فتح تحليل الهدف',
      targetId: 'analysisSummary'
    });
  }
  const cardHtml = summaryCards.map(card => `
    <div class="case-summary-card">
      <h4>${card.title}</h4>
      <p>${card.body}</p>
      <div class="case-summary-actions">
        <button class="secondary" onclick="scrollCaseSummaryTarget('${card.targetId}')">${card.actionLabel}</button>
      </div>
    </div>
  `).join('');
  const indicatorsHtml = `
    <div class="case-summary-card">
      <h4>مؤشرات حرجة</h4>
      <div class="case-summary-list">
        ${dangerRows.slice(0, 5).map(row => `
          <div class="case-summary-item">
            <div>
              <strong>${row.imei}</strong>
              <span>${row.count} رقم/أرقام | ${row.numbers.slice(0, 4).join(' | ')}</span>
            </div>
            <button class="ghost" onclick="scrollCaseSummaryTarget('dangerImeiTbody')">IMEI خطيرة</button>
          </div>
        `).join('') || `<div class="case-summary-item"><div><strong>لا توجد IMEI خطيرة</strong><span>لا توجد قيم تجاوزت العتبة الحالية.</span></div><button class="ghost" onclick="scrollCaseSummaryTarget('dangerImeiTbody')">الجدول</button></div>`}
      </div>
    </div>
  `;
  const recommendationHtml = `
    <div class="case-summary-card">
      <h4>خلاصة تحقيقية</h4>
      <p>
        ${topRisk[0] ? `أعلى ملف خطرًا حاليًا هو <strong>${topRisk[0].number}</strong> بدرجة <strong>${topRisk[0].score}/100</strong>.` : 'لا يوجد ملف ذو خطورة مرتفعة حاليا.'}
        ${topCommunities[0] ? `المجتمع الأكثر بروزًا هو <strong>${topCommunities[0].label}</strong> بعدد <strong>${topCommunities[0].size}</strong> عضو.` : ''}
        ${strongestLinks[0] ? `أقوى ارتباط حالي هو بين <strong>${strongestLinks[0].a}</strong> و<strong>${strongestLinks[0].b}</strong>.` : ''}
      </p>
      <div class="case-summary-actions">
        <button class="secondary" onclick="scrollCaseSummaryTarget('entityGraph')">فتح الرسم</button>
        <button class="ghost" onclick="scrollCaseSummaryTarget('riskScoresTbody')">فتح المخاطر</button>
        <button class="ghost" onclick="scrollCaseSummaryTarget('communitiesTbody')">فتح المجتمعات</button>
      </div>
    </div>
  `;
  content.innerHTML = `<div class="case-summary-grid">${cardHtml}${indicatorsHtml}${recommendationHtml}</div>`;
  panel.classList.remove('hidden');
  setAnalysisFeedback('تم توليد ملخص القضية بالاعتماد على البيانات الحالية.', 'success');
}
function hideCaseSummaryPanel(){
  const panel = el('caseSummaryPanel');
  if(!panel) return;
  panel.classList.add('hidden');
}
window.scrollCaseSummaryTarget = scrollCaseSummaryTarget;

function onlyDigits(v){ return String(v ?? '').replace(/\D/g, ''); }
function normalizeHeader(v){ return String(v ?? '').trim().replace(/\s+/g, '_').toUpperCase(); }
function normalizeLocationText(v){ return String(v || '').trim().replace(/\s+/g, ' ').toLowerCase(); }
function normalizeSiteKey(v){
  let s = String(v ?? '').trim().replace(/‏|‎/g, '').replace(/\s+/g, '');
  if(s.endsWith('.0')) s = s.slice(0, -2);
  return s.replace(/\D/g, '');
}
function normalizeLooseText(v){
  let s = String(v || '').toLowerCase().trim();
  s = s.replace(/[ً-ٰٟ]/g, '');
  s = s.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
  s = s.replace(/baghdad|bgd/g, ' بغداد ');
  s = s.replace(/bayaa|baya|baya'a/g, ' بياع ');
  s = s.replace(/site|cell|tower|lac|ecgi|zone|dist|district|area|sector|sec|ubg/g, ' ');
  return s.replace(/[_\-\/]/g, ' ').replace(/[^\w\u0600-\u06ff\s]/g, ' ').replace(/\s+/g, ' ').trim();
}
function textSimilarityLoose(a, b){
  const x = normalizeLooseText(a);
  const y = normalizeLooseText(b);
  if(!x || !y) return false;
  if(x === y || x.includes(y) || y.includes(x)) return true;
  const sx = new Set(x.split(' '));
  let shared = 0;
  for(const token of y.split(' ')) if(sx.has(token)) shared++;
  return shared > 0;
}
function displayPhone(v){
  let s = onlyDigits(v);
  if(!s) return '';
  if(s.startsWith('00964')) s = s.slice(5);
  else if(s.startsWith('964')) s = s.slice(3);
  if(s.startsWith('0') && s.length === 11) s = s.slice(1);
  return s;
}
function isRealPhone(v){ return /^7\d{9}$/.test(displayPhone(v)); }
function parseMaybeFloat(v){
  const text = String(v ?? '').trim();
  if(!text) return null;
  const n = Number(text);
  return Number.isFinite(n) ? n : null;
}
function isWithinIraqBounds(lat, lon){
  return Number.isFinite(lat) && Number.isFinite(lon) && lat >= 28 && lat <= 38.8 && lon >= 38 && lon <= 49.5;
}
function normalizeCoordinatePair(lat, lon){
  const latNum = parseMaybeFloat(lat);
  const lonNum = parseMaybeFloat(lon);
  if(!Number.isFinite(latNum) || !Number.isFinite(lonNum)) return {lat: latNum, lon: lonNum, swapped: false};
  const directValid = isValidMapCoordinate(latNum, lonNum);
  const swappedValid = isValidMapCoordinate(lonNum, latNum);
  const directIraq = isWithinIraqBounds(latNum, lonNum);
  const swappedIraq = isWithinIraqBounds(lonNum, latNum);
  if((!directIraq && swappedIraq) || (!directValid && swappedValid)){
    return {lat: lonNum, lon: latNum, swapped: true};
  }
  return {lat: latNum, lon: lonNum, swapped: false};
}
function parseMaybeDate(v){
  if(v instanceof Date) return v;
  if(typeof v === 'number'){
    const d = XLSX.SSF.parse_date_code(v);
    if(d) return new Date(d.y, d.m - 1, d.d, d.H, d.M, d.S);
  }
  const s = String(v ?? '').trim();
  if(!s) return null;

  const dmy = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?$/);
  if(dmy){
    return new Date(+dmy[3], +dmy[2] - 1, +dmy[1], +(dmy[4] || 0), +(dmy[5] || 0), +(dmy[6] || 0));
  }

  const ymd = s.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?$/);
  if(ymd){
    return new Date(+ymd[1], +ymd[2] - 1, +ymd[3], +(ymd[4] || 0), +(ymd[5] || 0), +(ymd[6] || 0));
  }

  const d = new Date(s);
  return isNaN(d) ? null : d;
}
function formatDateTime(dt){
  if(!dt) return '-';
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  const hh = String(dt.getHours()).padStart(2, '0');
  const mm = String(dt.getMinutes()).padStart(2, '0');
  return `${y}-${m}-${d} ${hh}:${mm}`;
}
function formatDateTimeLocalValue(dt){
  if(!dt || !(dt instanceof Date) || isNaN(dt)) return '';
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  const hh = String(dt.getHours()).padStart(2, '0');
  const mm = String(dt.getMinutes()).padStart(2, '0');
  return `${y}-${m}-${d}T${hh}:${mm}`;
}
function formatClockMinutes(totalMinutes){
  if(!Number.isFinite(totalMinutes)) return '-';
  const normalized = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const hh = String(Math.floor(normalized / 60)).padStart(2, '0');
  const mm = String(normalized % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}
function parseTimeOnlyValue(value){
  if(value instanceof Date){
    const minutes = value.getHours() * 60 + value.getMinutes();
    return {minutes, label: formatClockMinutes(minutes)};
  }
  if(typeof value === 'number'){
    if(value > 0 && value < 1){
      const minutes = Math.round(value * 24 * 60);
      return {minutes, label: formatClockMinutes(minutes)};
    }
    const digits = String(Math.trunc(value)).replace(/\D/g, '');
    if(digits.length === 3 || digits.length === 4){
      const hh = Number(digits.slice(0, digits.length - 2));
      const mm = Number(digits.slice(-2));
      if(Number.isFinite(hh) && Number.isFinite(mm) && hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59){
        const minutes = hh * 60 + mm;
        return {minutes, label: formatClockMinutes(minutes)};
      }
    }
  }
  const text = String(value ?? '').trim();
  if(!text) return null;
  const normalized = text.replace(/[٫.]/g, ':');
  const hm = normalized.match(/^(\d{1,2}):(\d{2})$/);
  if(hm){
    const hh = Number(hm[1]);
    const mm = Number(hm[2]);
    if(hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59){
      const minutes = hh * 60 + mm;
      return {minutes, label: formatClockMinutes(minutes)};
    }
  }
  const digits = normalized.replace(/\D/g, '');
  if(digits.length === 3 || digits.length === 4){
    const hh = Number(digits.slice(0, digits.length - 2));
    const mm = Number(digits.slice(-2));
    if(hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59){
      const minutes = hh * 60 + mm;
      return {minutes, label: formatClockMinutes(minutes)};
    }
  }
  return null;
}
function formatSurveillancePointTime(point){
  if(point?.timeLabel) return point.timeLabel;
  if(point?.date) return formatDateTime(point.date);
  return '-';
}
function shortJoin(arr, limit = 6){ return (arr || []).slice(0, limit).join(' | ') || '-'; }
function scoreBadge(score){
  if(score >= 80) return '<span class="badge strong">قوي جدا</span>';
  if(score >= 50) return '<span class="badge strong">قوي</span>';
  if(score >= 30) return '<span class="badge medium">متوسط</span>';
  return '<span class="badge weak">ضعيف</span>';
}
function riskBadge(score){
  if(score >= 80) return '<span class="badge danger">عال جدا</span>';
  if(score >= 60) return '<span class="badge strong">عال</span>';
  if(score >= 40) return '<span class="badge medium">متوسط</span>';
  return '<span class="badge weak">منخفض</span>';
}
function communityBadge(index){
  const color = getCommunityColor(index);
  return `<span class="badge" style="background:${color.bg};color:${color.text};border:1px solid ${color.border}">C${index + 1}</span>`;
}
function getCommunityPalette(){
  return [
    {bg:'#dbeafe', border:'#2563eb', text:'#1e3a8a'},
    {bg:'#dcfce7', border:'#16a34a', text:'#166534'},
    {bg:'#fef3c7', border:'#d97706', text:'#92400e'},
    {bg:'#fce7f3', border:'#db2777', text:'#9d174d'},
    {bg:'#ede9fe', border:'#7c3aed', text:'#5b21b6'},
    {bg:'#cffafe', border:'#0891b2', text:'#155e75'},
    {bg:'#fee2e2', border:'#dc2626', text:'#991b1b'},
    {bg:'#e0f2fe', border:'#0284c7', text:'#075985'}
  ];
}
function getCommunityColor(index){
  const palette = getCommunityPalette();
  return palette[Math.abs(Number(index) || 0) % palette.length];
}
function safePercent(shared, totalA, totalB){
  const base = Math.max(Math.min(totalA, totalB), 1);
  return Math.round((shared / base) * 100);
}
function yieldToUi(){ return new Promise(resolve => setTimeout(resolve, 0)); }
async function processRowsInChunks(rows, handler, options = {}){
  const chunkSize = Math.max(100, Number(options.chunkSize || 400));
  const onProgress = typeof options.onProgress === 'function' ? options.onProgress : null;
  for(let index = 0; index < rows.length; index++){
    await handler(rows[index], index);
    if((index + 1) % chunkSize === 0){
      if(onProgress) onProgress(index + 1, rows.length);
      await yieldToUi();
    }
  }
  if(onProgress) onProgress(rows.length, rows.length);
}
const TOWER_PIN_DB_NAME = 'tower-reference-pins';
const TOWER_PIN_STORE = 'files';
let towerPinDbPromise = null;

function openTowerPinDb(){
  if(!('indexedDB' in window)) return Promise.resolve(null);
  if(towerPinDbPromise) return towerPinDbPromise;
  towerPinDbPromise = new Promise(resolve => {
    try{
      const request = indexedDB.open(TOWER_PIN_DB_NAME, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if(!db.objectStoreNames.contains(TOWER_PIN_STORE)) db.createObjectStore(TOWER_PIN_STORE);
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    }catch(_error){
      resolve(null);
    }
  });
  return towerPinDbPromise;
}

async function getPinnedTowerFiles(kind){
  const db = await openTowerPinDb();
  if(!db) return [];
  return new Promise(resolve => {
    try{
      const tx = db.transaction(TOWER_PIN_STORE, 'readonly');
      const req = tx.objectStore(TOWER_PIN_STORE).get(kind);
      req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
      req.onerror = () => resolve([]);
    }catch(_error){
      resolve([]);
    }
  });
}

async function setPinnedTowerFiles(kind, files){
  const db = await openTowerPinDb();
  if(!db) return false;
  return new Promise(resolve => {
    try{
      const tx = db.transaction(TOWER_PIN_STORE, 'readwrite');
      tx.objectStore(TOWER_PIN_STORE).put(files, kind);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    }catch(_error){
      resolve(false);
    }
  });
}

async function clearPinnedTowerFiles(kind){
  const db = await openTowerPinDb();
  if(!db) return false;
  return new Promise(resolve => {
    try{
      const tx = db.transaction(TOWER_PIN_STORE, 'readwrite');
      tx.objectStore(TOWER_PIN_STORE).delete(kind);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    }catch(_error){
      resolve(false);
    }
  });
}

function updatePinnedTowerStatus(kind){
  const isZain = kind === 'zain';
  const files = isZain ? state.pinnedTowerFiles.zain : state.pinnedTowerFiles.asia;
  const checkbox = isZain ? dom.pinZainTowerFiles : dom.pinAsiaTowerFiles;
  const statusEl = isZain ? dom.zainTowerPinStatus : dom.asiaTowerPinStatus;
  if(!statusEl) return;
  if(checkbox?.checked && files.length){
    const names = files.slice(0, 2).map(file => file.name).join(' ، ');
    const extra = files.length > 2 ? ` +${files.length - 2}` : '';
    statusEl.textContent = `مثبت: ${files.length} ملف/ملفات${names ? ` (${names}${extra})` : ''}.`;
    return;
  }
  if(checkbox?.checked){
    statusEl.textContent = 'مفعّل، بانتظار اختيار ملفات لحفظها.';
    return;
  }
  statusEl.textContent = files.length ? 'الملفات محفوظة محليًا لكن التثبيت غير مفعّل.' : 'غير مثبت.';
}

async function persistTowerFilesFromInput(kind){
  const inputId = kind === 'zain' ? 'zainTowerFiles' : 'asiaTowerFiles';
  const files = [...(el(inputId)?.files || [])];
  if(!files.length) return;
  const unique = uniqueFiles(files);
  const saved = await setPinnedTowerFiles(kind, unique);
  if(saved){
    state.pinnedTowerFiles[kind] = unique;
    updatePinnedTowerStatus(kind);
    setStatus(`تم تثبيت ${kind === 'zain' ? 'مرجع أبراج زين' : 'مرجع أبراج آسيا سيل'} محليًا.`, 'success');
  }else{
    setStatus('تعذر حفظ مرجع الأبراج محليًا في هذا المتصفح.', 'warn');
  }
}

async function restorePinnedTowerReferences(){
  state.pinnedTowerFiles.zain = uniqueFiles(await getPinnedTowerFiles('zain'));
  state.pinnedTowerFiles.asia = uniqueFiles(await getPinnedTowerFiles('asia'));
  if(dom.pinZainTowerFiles) dom.pinZainTowerFiles.checked = state.pinnedTowerFiles.zain.length > 0;
  if(dom.pinAsiaTowerFiles) dom.pinAsiaTowerFiles.checked = state.pinnedTowerFiles.asia.length > 0;
  updatePinnedTowerStatus('zain');
  updatePinnedTowerStatus('asia');
}

function getFiles(id){
  const liveFiles = [...(el(id)?.files || [])];
  if(id === 'zainTowerFiles') return uniqueFiles([...liveFiles, ...(dom.pinZainTowerFiles?.checked ? state.pinnedTowerFiles.zain : [])]);
  if(id === 'asiaTowerFiles') return uniqueFiles([...liveFiles, ...(dom.pinAsiaTowerFiles?.checked ? state.pinnedTowerFiles.asia : [])]);
  return liveFiles;
}
function pairKey(a, b){ return a < b ? `${a}|${b}` : `${b}|${a}`; }
function intersectionValues(a, b){
  const out = [];
  if(!a?.size || !b?.size) return out;
  const small = a.size < b.size ? a : b;
  const big = a.size < b.size ? b : a;
  for(const v of small) if(big.has(v)) out.push(v);
  return out;
}
function parseDateInputValue(value){
  if(!value) return null;
  const dt = new Date(value);
  return isNaN(dt) ? null : dt;
}
function tokenizeContactValues(text){
  return [...new Set(String(text || '')
    .split(/[\n\r,،;]+/)
    .map(v => String(v || '').trim())
    .filter(Boolean))];
}
function getSurveillanceCompareScope(){
  return String(el('surveillanceCompareScope')?.value || 'all').trim() || 'all';
}
function getSurveillanceListedNumbers(){
  return tokenizeContactValues(el('surveillanceCompareNumbers')?.value || '')
    .map(value => displayPhone(value) || onlyDigits(value) || String(value).trim())
    .filter(Boolean);
}
function getSurveillanceComparisonProfiles(){
  const scope = getSurveillanceCompareScope();
  const layerScope = getAnalysisLayerScope();
  const allProfiles = [...state.profiles.values()].sort((a, b) => a.number.localeCompare(b.number));
  if(scope === 'selected'){
    const targetNumber = displayPhone(el('analysisTargetNumber')?.value || '');
    if(!targetNumber || !state.profiles.has(targetNumber)) throw new Error('اختر الملف الشخصي الهدف أولاً إذا كنت تريد مقارنة الهدف المختار فقط مع خط سير الكاميرات.');
    return {scope, label: `الهدف المختار فقط: ${targetNumber}`, profiles: [state.profiles.get(targetNumber)]};
  }
  if(scope === 'listed'){
    const listedNumbers = getSurveillanceListedNumbers();
    if(!listedNumbers.length) throw new Error('أدخل رقمًا واحدًا على الأقل في حقل "أرقام أهداف محددة للمقارنة".');
    const found = [];
    const missing = [];
    listedNumbers.forEach(number => {
      if(state.profiles.has(number)) found.push(state.profiles.get(number));
      else missing.push(number);
    });
    if(!found.length) throw new Error('الأرقام المدخلة في قائمة المقارنة غير موجودة ضمن الملفات الشخصية المحللة.');
    const missingText = missing.length ? ` | غير موجودة: ${missing.join('، ')}` : '';
    const filtered = found.filter(profile => matchesLayerScope(profile, layerScope));
    return {scope, label: `أهداف محددة: ${found.map(profile => profile.number).join('، ')}${missingText}`, profiles: filtered};
  }
  const filteredAll = allProfiles.filter(profile => matchesLayerScope(profile, layerScope));
  return {scope: 'all', label: `كل الأهداف المحللة (${filteredAll.length})`, profiles: filteredAll};
}
function parseExcludedContactNumbers(text){
  return new Set(tokenizeContactValues(text).map(v => displayPhone(v) || v));
}
function appendExcludedContactNumber(number){
  const rawValue = String(number || '').trim();
  const value = displayPhone(rawValue) || rawValue;
  if(!value) return false;
  const input = el('excludedContactNumbers');
  if(!input) return false;
  const current = tokenizeContactValues(input.value || '').map(v => displayPhone(v) || v);
  if(current.includes(value)) return true;
  current.push(value);
  input.value = current.join(', ');
  return true;
}
function removeLastExcludedContactNumber(){
  const input = el('excludedContactNumbers');
  if(!input) return '';
  const current = tokenizeContactValues(input.value || '').map(v => displayPhone(v) || v);
  if(!current.length) return '';
  const removed = current.pop() || '';
  input.value = current.join(', ');
  return removed;
}
function getAnalysisDistance(){
  return Math.max(50, Number(el('analysisDistanceM')?.value || el('crossDistanceM')?.value || 500));
}
function getAnalysisTimeWindowMs(){
  return Math.max(1, Number(el('timeWindowMin').value || 30)) * 60000;
}
function describeAnalysisWindow(from = null, to = null){
  if(from || to){
    return `الفترة: <strong>${from ? formatDateTime(from) : 'بداية مفتوحة'}</strong> إلى <strong>${to ? formatDateTime(to) : 'نهاية مفتوحة'}</strong>`;
  }
  return 'بدون فلتر زمني';
}
function getRequiredAnalysisRange(){
  const from = parseDateInputValue(el('analysisTimeFrom')?.value || '');
  const to = parseDateInputValue(el('analysisTimeTo')?.value || '');
  if(!from || !to) throw new Error('حدد الفترة الزمنية من/إلى أولاً قبل تشغيل هذا التحليل.');
  if(to < from) throw new Error('وقت النهاية يجب أن يكون بعد البداية.');
  return {from, to};
}
function getIncidentCallConfig(){
  const incidentFrom = parseDateInputValue(el('incidentCallFrom')?.value || '');
  const incidentTo = parseDateInputValue(el('incidentCallTo')?.value || '');
  const beforeMin = Math.max(1, Number(el('incidentCallBeforeMin')?.value || 60));
  const afterMin = Math.max(1, Number(el('incidentCallAfterMin')?.value || 60));
  return {incidentFrom, incidentTo, beforeMin, afterMin};
}
function phaseBadgeValue(count){
  return count > 0 ? count : '-';
}
function booleanBadgeValue(flag){
  return flag ? 'نعم' : 'لا';
}
function getLayerLabel(layer){
  if(layer === 'secondary') return 'ثانوي';
  return 'رئيسي';
}
function getProfileLayerLabel(profile){
  const layers = [...(profile?.caseLayers || [])];
  if(layers.includes('primary') && layers.includes('secondary')) return 'رئيسي + ثانوي';
  if(layers.includes('secondary')) return 'ثانوي';
  return 'رئيسي';
}
function duplicateColorStyle(value){
  const palette = [
    ['#dbeafe', '#1d4ed8', '#93c5fd'],
    ['#dcfce7', '#166534', '#86efac'],
    ['#fee2e2', '#b42318', '#fca5a5'],
    ['#fef3c7', '#92400e', '#fcd34d'],
    ['#ede9fe', '#6d28d9', '#c4b5fd'],
    ['#cffafe', '#155e75', '#67e8f9'],
    ['#fae8ff', '#a21caf', '#f0abfc'],
    ['#ffe4e6', '#be123c', '#fda4af']
  ];
  const text = String(value || '');
  let hash = 0;
  for(let i = 0; i < text.length; i++) hash = ((hash << 5) - hash) + text.charCodeAt(i);
  const [bg, fg, border] = palette[Math.abs(hash) % palette.length];
  return `background:${bg};color:${fg};border-color:${border};`;
}
function renderProfileNumberChip(number, duplicate = false){
  if(!number) return '-';
  const style = duplicate ? ` style="${duplicateColorStyle(number)}"` : '';
  const cls = duplicate ? '' : ' plain';
  return `<span class="entity-chip${cls}"${style}>${number}</span>`;
}
function renderImeiChip(imei, duplicate = false){
  if(!imei) return '-';
  const style = duplicate ? ` style="${duplicateColorStyle(imei)}"` : '';
  const cls = duplicate ? '' : ' plain';
  return `<span class="imei-chip${cls}"${style}>${imei}</span>`;
}
function getAnalysisLayerScope(){
  return String(el('analysisLayerScope')?.value || 'all').trim() || 'all';
}
function matchesLayerScope(profile, scope, targetProfile = null){
  if(!profile) return false;
  const layers = profile.caseLayers || new Set();
  if(scope === 'primary') return layers.has('primary');
  if(scope === 'secondary') return layers.has('secondary');
  if(scope === 'bridge'){
    if(!targetProfile) return layers.has('primary') || layers.has('secondary');
    const targetHasPrimary = targetProfile.caseLayers?.has('primary');
    const targetHasSecondary = targetProfile.caseLayers?.has('secondary');
    if(targetHasPrimary && !targetHasSecondary) return layers.has('secondary');
    if(targetHasSecondary && !targetHasPrimary) return layers.has('primary');
    return true;
  }
  return true;
}
function getProfileCoordEvents(profile, from = null, to = null){
  if(!profile) return [];
  return profile.events.filter(ev =>
    ev.date &&
    isValidMapCoordinate(ev.lat, ev.lon) &&
    (!from || ev.date >= from) &&
    (!to || ev.date <= to)
  );
}
function getProfileContactEvents(profile, from = null, to = null){
  if(!profile) return [];
  return profile.events.filter(ev => ev.date && ev.other && (!from || ev.date >= from) && (!to || ev.date <= to));
}
function parseIncidentPoint(){
  const lat = parseMaybeFloat(el('incidentLat')?.value);
  const lon = parseMaybeFloat(el('incidentLon')?.value);
  if(lat == null || lon == null) return null;
  return {lat, lon, label: 'موقع الحادث'};
}
function getCurrentMapView(){
  if(!state.map) return null;
  try{
    const center = state.map.getCenter();
    const zoom = state.map.getZoom();
    if(!center || !Number.isFinite(center.lat) || !Number.isFinite(center.lng) || !Number.isFinite(zoom)) return null;
    return {lat: center.lat, lon: center.lng, zoom};
  }catch(e){
    return null;
  }
}
function consumeMapViewOverride(){
  const view = state.mapViewOverride;
  state.mapViewOverride = null;
  return view;
}
function applyMapViewOverride(map){
  const view = consumeMapViewOverride();
  if(!map || !view) return false;
  try{
    map.setView([view.lat, view.lon], view.zoom, {animate: false});
    setTimeout(() => {
      try{ map.invalidateSize(); }catch(e){}
    }, 120);
    return true;
  }catch(e){
    return false;
  }
}
function setMapViewOverrideFromCurrent(){
  state.mapViewOverride = getCurrentMapView();
}
function shouldShowAnalysisRadius(){
  return !!el('showAnalysisRadius')?.checked;
}
function shouldShowNearestIncidentPoints(){
  return !!el('showNearestIncidentPoints')?.checked;
}
function shouldShowTargetResidence(){
  return !!el('showTargetResidence')?.checked;
}
function shouldShowResidenceIncidentLine(){
  return !!el('showResidenceIncidentLine')?.checked;
}
function shouldShowNearIncidentTowers(){
  return !!el('showNearIncidentTowers')?.checked;
}
function shouldShowNearSurveillanceTowers(){
  return !!el('showNearSurveillanceTowers')?.checked;
}
function shouldShowSurveillanceRouteLine(){
  return !!el('showSurveillanceRouteLine')?.checked;
}
function getNearIncidentTowersDistance(){
  return Math.max(50, Number(dom.nearIncidentTowersDistanceM?.value || 500));
}
function getNearSurveillanceTowersDistance(){
  return Math.max(50, Number(dom.nearSurveillanceTowersDistanceM?.value || 500));
}
function getMapResidenceScope(){
  return String(dom.mapResidenceScope?.value || 'selected');
}
function getMapResidenceCustomNumbers(){
  if(!dom.mapResidenceCustomNumbers) return [];
  return [...dom.mapResidenceCustomNumbers.selectedOptions]
    .map(option => displayPhone(option.value || ''))
    .filter(isRealPhone);
}
function getCurrentAnalysisRange(){
  const from = parseDateInputValue(el('analysisTimeFrom')?.value || '');
  const to = parseDateInputValue(el('analysisTimeTo')?.value || '');
  return {from, to};
}
function getResidenceProfilesForMap(fallbackProfile = null){
  const scope = getMapResidenceScope();
  if(scope === 'all') return [...state.profiles.values()];
  if(scope === 'custom'){
    const numbers = new Set(getMapResidenceCustomNumbers());
    return [...numbers].map(number => state.profiles.get(number)).filter(Boolean);
  }
  const selected = fallbackProfile || getSelectedAnalysisTargetProfile();
  return selected ? [selected] : [];
}
function syncMapLayerButtons(){
  const routeVisible = shouldShowSurveillanceRouteLine();
  if(dom.toggleSurveillanceRouteLineBtn){
    dom.toggleSurveillanceRouteLineBtn.textContent = routeVisible ? 'إخفاء خط سير الكاميرات' : 'إظهار خط سير الكاميرات';
    setToggleButtonVisualState(dom.toggleSurveillanceRouteLineBtn, routeVisible);
  }
  const radiusVisible = shouldShowAnalysisRadius();
  if(dom.toggleMapRadiusBtn){
    dom.toggleMapRadiusBtn.textContent = radiusVisible ? 'إخفاء الدائرة' : 'إظهار الدائرة';
    setToggleButtonVisualState(dom.toggleMapRadiusBtn, radiusVisible);
  }
  const nearestVisible = shouldShowNearestIncidentPoints();
  if(dom.toggleMapNearestIncidentBtn){
    dom.toggleMapNearestIncidentBtn.textContent = nearestVisible ? 'إخفاء أقرب نقطة للحادث' : 'إظهار أقرب نقطة للحادث';
    setToggleButtonVisualState(dom.toggleMapNearestIncidentBtn, nearestVisible);
  }
  const residenceVisible = shouldShowTargetResidence();
  if(dom.toggleMapResidenceBtn){
    dom.toggleMapResidenceBtn.textContent = residenceVisible ? 'إخفاء مكان المبيت' : 'إظهار مكان المبيت';
    setToggleButtonVisualState(dom.toggleMapResidenceBtn, residenceVisible);
  }
  const residenceLineVisible = shouldShowResidenceIncidentLine();
  if(dom.toggleMapResidenceIncidentLineBtn){
    dom.toggleMapResidenceIncidentLineBtn.textContent = residenceLineVisible ? 'إخفاء خط المبيت والحادث' : 'إظهار خط المبيت والحادث';
    setToggleButtonVisualState(dom.toggleMapResidenceIncidentLineBtn, residenceLineVisible);
  }
  const nearIncidentVisible = shouldShowNearIncidentTowers();
  if(dom.toggleNearIncidentTowersBtn){
    dom.toggleNearIncidentTowersBtn.textContent = nearIncidentVisible ? 'إخفاء الأبراج القريبة من الحادث' : 'إظهار الأبراج القريبة من الحادث';
    setToggleButtonVisualState(dom.toggleNearIncidentTowersBtn, nearIncidentVisible);
  }
  const nearSurveillanceVisible = shouldShowNearSurveillanceTowers();
  if(dom.toggleNearSurveillanceTowersBtn){
    dom.toggleNearSurveillanceTowersBtn.textContent = nearSurveillanceVisible ? 'إخفاء الأبراج القريبة من خط السير' : 'إظهار الأبراج القريبة من خط السير';
    setToggleButtonVisualState(dom.toggleNearSurveillanceTowersBtn, nearSurveillanceVisible);
  }
  dom.mapResidenceCustomWrap?.classList.toggle('is-hidden', getMapResidenceScope() !== 'custom');
}
function toggleMapCheckbox(id){
  const input = el(id);
  if(!input) return;
  input.checked = !input.checked;
  syncMapLayerButtons();
  rerenderLastMapScenario(true);
}
function toggleSurveillanceRouteLineLayer(){
  const last = state.lastMapScenario;
  const input = el('showSurveillanceRouteLine');
  if(!input) return;
  if(!last || last.mode !== 'surveillance'){
    setAnalysisFeedback('اعرض خط سير الكاميرات أولًا ثم استخدم هذا الزر.', 'error');
    return;
  }
  if(state.map) setMapViewOverrideFromCurrent();
  input.checked = !input.checked;
  syncMapLayerButtons();
  rerenderLastMapScenario(true);
}
function toggleMapResidenceLayer(){
  if(getMapResidenceScope() === 'custom' && !getMapResidenceCustomNumbers().length && !shouldShowTargetResidence()){
    setAnalysisFeedback('أدخل رقمًا واحدًا على الأقل في أرقام المبيت المحددة أولًا.', 'error');
    return;
  }
  const hasStandaloneResidenceCandidates = getResidenceProfilesForMap().length > 0;
  if(!state.lastMapScenario && !shouldShowTargetResidence() && hasStandaloneResidenceCandidates){
    const input = el('showTargetResidence');
    if(input) input.checked = true;
    syncMapLayerButtons();
    renderResidenceOnlyMap();
    return;
  }
  toggleMapCheckbox('showTargetResidence');
}
function toggleResidenceIncidentLineLayer(){
  const incident = parseIncidentPoint();
  if(!incident && !shouldShowResidenceIncidentLine()){
    setAnalysisFeedback('أدخل إحداثيات الحادث أولًا لإظهار خط المبيت والحادث.', 'error');
    return;
  }
  if(getMapResidenceScope() === 'custom' && !getMapResidenceCustomNumbers().length && !shouldShowResidenceIncidentLine()){
    setAnalysisFeedback('أدخل رقمًا واحدًا على الأقل في أرقام المبيت المحددة أولًا.', 'error');
    return;
  }
  const hasStandaloneResidenceCandidates = getResidenceProfilesForMap().length > 0;
  if(!state.lastMapScenario && !shouldShowResidenceIncidentLine() && hasStandaloneResidenceCandidates){
    const residenceInput = el('showTargetResidence');
    const lineInput = el('showResidenceIncidentLine');
    if(residenceInput) residenceInput.checked = true;
    if(lineInput) lineInput.checked = true;
    syncMapLayerButtons();
    renderResidenceOnlyMap();
    return;
  }
  if(!shouldShowTargetResidence()){
    const residenceInput = el('showTargetResidence');
    if(residenceInput) residenceInput.checked = true;
  }
  toggleMapCheckbox('showResidenceIncidentLine');
}
function clearNearIncidentTowersLayer(){
  if(state.nearIncidentTowersLayer){
    try{ state.nearIncidentTowersLayer.remove(); }catch(e){}
    state.nearIncidentTowersLayer = null;
  }
}
function clearNearSurveillanceTowersLayer(){
  if(state.nearSurveillanceTowersLayer){
    try{ state.nearSurveillanceTowersLayer.remove(); }catch(e){}
    state.nearSurveillanceTowersLayer = null;
  }
  state.lastNearSurveillanceTowersRows = [];
}
function addSectorIndicatorToLayerGroup(layerGroup, lat, lon, angle, color, company = ''){
  const directionValue = parseBoreValue(angle);
  if(directionValue == null || !layerGroup) return;
  const stroke = color || (company === 'زين' ? '#2563eb' : '#dc2626');
  const fillOpacity = company === 'زين' ? 0.14 : 0.12;
  const polygon = buildSectorPolygonPoints(lat, lon, directionValue, 220, 60);
  L.polygon(polygon, {
    color: stroke,
    weight: 2,
    opacity: 0.95,
    fillColor: stroke,
    fillOpacity,
    interactive: false
  }).addTo(layerGroup);
  const target = destinationPoint(lat, lon, directionValue, 220);
  L.polyline([[lat, lon], target], {
    color: stroke,
    weight: 1.5,
    opacity: 0.9,
    interactive: false
  }).addTo(layerGroup);
}
function getIncidentNearbyTowerRows(incident, radiusM = getNearIncidentTowersDistance()){
  if(!incident || incident.lat == null || incident.lon == null) return [];
  const seen = new Set();
  const out = [];
  const collect = (company, tower) => {
    if(!tower) return;
    const coords = normalizeCoordinatePair(tower.lat, tower.lon);
    if(!isValidMapCoordinate(coords.lat, coords.lon)) return;
    const distanceM = haversineMeters(incident.lat, incident.lon, coords.lat, coords.lon);
    if(distanceM == null || distanceM > radiusM) return;
    const sector = String(tower.bore || tower.azimuth || '').trim();
    const key = [
      company,
      normalizeSiteKey(tower.siteKey || ''),
      normalizeLooseText(tower.siteName || ''),
      coords.lat.toFixed(6),
      coords.lon.toFixed(6),
      sector
    ].join('|');
    if(seen.has(key)) return;
    seen.add(key);
    out.push({
      company,
      siteId: normalizeSiteKey(tower.siteKey || ''),
      siteName: String(tower.siteName || '').trim(),
      lat: coords.lat,
      lon: coords.lon,
      bore: String(tower.bore || '').trim(),
      azimuth: String(tower.azimuth || '').trim(),
      distanceM
    });
  };
  for(const tower of state.zainTowerMap.values()) collect('زين', tower);
  for(const tower of state.asiaTowerMap.values()) collect('آسيا سيل', tower);
  return out.sort((a, b) => a.distanceM - b.distanceM || a.company.localeCompare(b.company));
}
function getNearbyTowerRowsFromPoints(points, radiusM){
  const validPoints = (points || []).filter(point => isValidMapCoordinate(point?.lat, point?.lon));
  if(!validPoints.length) return [];
  const lat0 = validPoints.reduce((sum, point) => sum + point.lat, 0) / validPoints.length;
  const metersPerDegLat = 111320;
  const metersPerDegLon = Math.max(1, 111320 * Math.cos(lat0 * Math.PI / 180));
  const toXY = point => ({
    x: point.lon * metersPerDegLon,
    y: point.lat * metersPerDegLat
  });
  const fromXY = point => ({
    lat: point.y / metersPerDegLat,
    lon: point.x / metersPerDegLon
  });
  const segmentMeta = [];
  for(let i = 1; i < validPoints.length; i += 1){
    const start = validPoints[i - 1];
    const end = validPoints[i];
    const a = toXY(start);
    const b = toXY(end);
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len2 = dx * dx + dy * dy;
    if(len2 <= 0) continue;
    segmentMeta.push({
      start,
      end,
      a,
      b,
      dx,
      dy,
      len2
    });
  }
  const seen = new Set();
  const out = [];
  const collect = (company, tower) => {
    if(!tower) return;
    const coords = normalizeCoordinatePair(tower.lat, tower.lon);
    if(!isValidMapCoordinate(coords.lat, coords.lon)) return;
    const towerXY = toXY(coords);
    let nearest = null;
    segmentMeta.forEach(segment => {
      const px = towerXY.x - segment.a.x;
      const py = towerXY.y - segment.a.y;
      const tRaw = (px * segment.dx + py * segment.dy) / segment.len2;
      const t = Math.max(0, Math.min(1, tRaw));
      const projX = segment.a.x + t * segment.dx;
      const projY = segment.a.y + t * segment.dy;
      const dx = towerXY.x - projX;
      const dy = towerXY.y - projY;
      const distanceM = Math.hypot(dx, dy);
      if(distanceM > radiusM) return;
      if(!nearest || distanceM < nearest.distanceM){
        const projected = fromXY({x: projX, y: projY});
        nearest = {
          distanceM,
          point: t <= 0.5 ? segment.start : segment.end,
          segmentStartSeq: segment.start?.seq ?? null,
          segmentEndSeq: segment.end?.seq ?? null,
          projectedLat: projected.lat,
          projectedLon: projected.lon
        };
      }
    });
    if(!nearest){
      validPoints.forEach(point => {
        const distanceM = haversineMeters(point.lat, point.lon, coords.lat, coords.lon);
        if(distanceM == null || distanceM > radiusM) return;
        if(!nearest || distanceM < nearest.distanceM){
          nearest = {
            distanceM,
            point,
            segmentStartSeq: point?.seq ?? null,
            segmentEndSeq: point?.seq ?? null,
            projectedLat: point.lat,
            projectedLon: point.lon
          };
        }
      });
    }
    if(!nearest) return;
    const sector = String(tower.bore || tower.azimuth || '').trim();
    const key = [
      company,
      normalizeSiteKey(tower.siteKey || ''),
      normalizeLooseText(tower.siteName || ''),
      coords.lat.toFixed(6),
      coords.lon.toFixed(6),
      sector
    ].join('|');
    if(seen.has(key)) return;
    seen.add(key);
    out.push({
      company,
      siteId: normalizeSiteKey(tower.siteKey || ''),
      siteName: String(tower.siteName || '').trim(),
      lat: coords.lat,
      lon: coords.lon,
      bore: String(tower.bore || '').trim(),
      azimuth: String(tower.azimuth || '').trim(),
      distanceM: nearest.distanceM,
      routeSeq: nearest.point?.seq ?? null,
      routeLabel: nearest.point?.label || '',
      segmentStartSeq: nearest.segmentStartSeq,
      segmentEndSeq: nearest.segmentEndSeq,
      projectedLat: nearest.projectedLat ?? null,
      projectedLon: nearest.projectedLon ?? null
    });
  };
  for(const tower of state.zainTowerMap.values()) collect('زين', tower);
  for(const tower of state.asiaTowerMap.values()) collect('آسيا سيل', tower);
  return out.sort((a, b) => a.distanceM - b.distanceM || a.company.localeCompare(b.company));
}
function renderNearIncidentTowersLayer(map, incident = parseIncidentPoint()){
  clearNearIncidentTowersLayer();
  if(!map || !shouldShowNearIncidentTowers() || !incident || incident.lat == null || incident.lon == null) return [];
  const rows = getIncidentNearbyTowerRows(incident, getNearIncidentTowersDistance());
  const layer = L.layerGroup().addTo(map);
  rows.forEach(row => {
    const point = [row.lat, row.lon];
    const colors = markerColor(row.company);
    const marker = L.circleMarker(point, {
      radius: 7,
      color: colors.stroke,
      weight: 2,
      fillColor: row.company === 'زين' ? '#1d4ed8' : '#dc2626',
      fillOpacity: 0.95
    }).addTo(layer).bindPopup(buildMapPopupHtml({
      title: 'برج قريب من الحادث',
      company: row.company,
      number: row.siteId || row.siteName || 'برج',
      location: row.siteName || '-',
      siteId: row.siteId || '',
      bore: row.bore || '',
      azimuth: row.azimuth || '',
      lat: row.lat,
      lon: row.lon,
      distanceM: row.distanceM
    }));
    attachMarkerLabel(marker, row.siteName || row.siteId || `${row.company} برج`);
    addSectorIndicatorToLayerGroup(layer, row.lat, row.lon, row.bore || row.azimuth || '', colors.fill, row.company);
  });
  state.nearIncidentTowersLayer = layer;
  return rows;
}
function renderNearSurveillanceTowersLayer(map, routePoints = []){
  clearNearSurveillanceTowersLayer();
  if(!map || !shouldShowNearSurveillanceTowers()) return [];
  const rows = getNearbyTowerRowsFromPoints(routePoints, getNearSurveillanceTowersDistance());
  state.lastNearSurveillanceTowersRows = rows.map(row => ({...row}));
  const layer = L.layerGroup().addTo(map);
  rows.forEach(row => {
    const point = [row.lat, row.lon];
    const colors = markerColor(row.company);
    const marker = L.circleMarker(point, {
      radius: 7,
      color: colors.stroke,
      weight: 2,
      fillColor: row.company === 'زين' ? '#1d4ed8' : '#dc2626',
      fillOpacity: 0.95
    }).addTo(layer).bindPopup(buildMapPopupHtml({
      title: 'برج قريب من خط السير',
      company: row.company,
      number: row.siteId || row.siteName || 'برج',
      location: row.siteName || '-',
      siteId: row.siteId || '',
      bore: row.bore || '',
      azimuth: row.azimuth || '',
      lat: row.lat,
      lon: row.lon,
      distanceM: row.distanceM,
      routeInfo: row.segmentStartSeq != null && row.segmentEndSeq != null && row.segmentStartSeq !== row.segmentEndSeq
        ? `قريب من مقطع خط السير بين كام${row.segmentStartSeq} وكام${row.segmentEndSeq}`
        : (row.routeSeq != null ? `قريب من نقطة الكاميرا ${row.routeSeq}` : 'قريب من خط السير')
    }));
    attachMarkerLabel(marker, row.siteName || row.siteId || `${row.company} برج`);
    if(isValidMapCoordinate(row.projectedLat, row.projectedLon)){
      L.polyline([[row.lat, row.lon], [row.projectedLat, row.projectedLon]], {
        color: row.company === 'زين' ? '#2563eb' : '#dc2626',
        weight: 1.5,
        opacity: 0.85,
        interactive: false
      }).addTo(layer);
    }
    addSectorIndicatorToLayerGroup(layer, row.lat, row.lon, row.bore || row.azimuth || '', colors.fill, row.company);
  });
  state.nearSurveillanceTowersLayer = layer;
  return rows;
}
function appendNearIncidentTowersNote(baseText, towerRows){
  const count = Array.isArray(towerRows) ? towerRows.length : 0;
  const loadedRefs = (state.zainTowerMap?.size || 0) + (state.asiaTowerMap?.size || 0);
  if(!count){
    if(!loadedRefs){
      return `${baseText} لا يوجد مرجع أبراج محمّل حاليًا لعرض الأبراج القريبة.`;
    }
    return `${baseText} لم يتم العثور على أبراج ضمن مسافة ${getNearIncidentTowersDistance()} م من موقع الحادث.`;
  }
  return `${baseText} كما تم إظهار ${count} برجًا قريبًا من موقع الحادث ضمن مسافة ${getNearIncidentTowersDistance()} م.`;
}
function appendNearSurveillanceTowersNote(baseText, towerRows){
  const count = Array.isArray(towerRows) ? towerRows.length : 0;
  const loadedRefs = (state.zainTowerMap?.size || 0) + (state.asiaTowerMap?.size || 0);
  if(!count){
    if(!loadedRefs){
      return `${baseText} لا يوجد مرجع أبراج محمّل حاليًا لعرض الأبراج القريبة من خط السير.`;
    }
    return `${baseText} لم يتم العثور على أبراج ضمن مسافة ${getNearSurveillanceTowersDistance()} م من خط سير الكاميرات.`;
  }
  return `${baseText} كما تم إظهار ${count} برجًا قريبًا من خط سير الكاميرات ضمن مسافة ${getNearSurveillanceTowersDistance()} م.`;
}
function renderNearIncidentTowersOnlyMap(){
  const incident = parseIncidentPoint();
  if(!incident){
    setAnalysisFeedback('أدخل إحداثيات الحادث أولًا لإظهار الأبراج القريبة.', 'error');
    return;
  }
  const map = ensureMap();
  if(!map) return;
  state.lastMapScenario = {mode: 'nearIncidentTowersOnly', incident};
  const incidentPoint = [incident.lat, incident.lon];
  const incidentColor = targetMarkerColor();
  const bounds = [incidentPoint];
  if(shouldShowAnalysisRadius()){
    L.circle(incidentPoint, {
      radius: getAnalysisDistance(),
      color: incidentColor.fill,
      fillColor: incidentColor.fill,
      fillOpacity: 0.05,
      weight: 2,
      interactive: false
    }).addTo(map);
  }
  const incidentMarker = L.circleMarker(incidentPoint, {
    radius: 10,
    color: incidentColor.stroke,
    weight: 3,
    fillColor: incidentColor.fill,
    fillOpacity: 1
  }).addTo(map).bindPopup(buildMapPopupHtml({
    title: 'موقع الحادث',
    number: 'الحادث',
    location: incident.label || 'موقع الحادث',
    lat: incident.lat,
    lon: incident.lon,
    isCenter: true
  }));
  attachMarkerLabel(incidentMarker, 'الحادث');
  const towerRows = renderNearIncidentTowersLayer(map, incident);
  towerRows.forEach(row => bounds.push([row.lat, row.lon]));
  const preservedViewApplied = applyMapViewOverride(map);
  if(!preservedViewApplied && bounds.length > 1){
    map.fitBounds(bounds, {padding: [24, 24]});
    setTimeout(() => { try{ map.invalidateSize(); }catch(e){} }, 120);
  }else if(!preservedViewApplied){
    map.setView(incidentPoint, 15);
  }
  el('unifiedMapNote').textContent = appendNearIncidentTowersNote('تم عرض الأبراج القريبة من موقع الحادث على الخريطة.', towerRows);
}
function toggleNearIncidentTowersLayer(){
  const incident = parseIncidentPoint();
  const input = el('showNearIncidentTowers');
  if(!input) return;
  if(!incident && !input.checked){
    setAnalysisFeedback('أدخل إحداثيات الحادث أولًا لإظهار الأبراج القريبة.', 'error');
    return;
  }
  if(state.map) setMapViewOverrideFromCurrent();
  input.checked = !input.checked;
  syncMapLayerButtons();
  if(input.checked){
    if(state.lastMapScenario?.mode === 'preview' && incident){
      renderPointPreview(incident.lat, incident.lon, incident.label || 'موقع الحادث');
      return;
    }
    if(!state.lastMapScenario && incident){
      renderNearIncidentTowersOnlyMap();
      return;
    }
    rerenderLastMapScenario(true);
    return;
  }
  restoreIndependentMapLayersOrClear();
}
function toggleNearSurveillanceTowersLayer(){
  const last = state.lastMapScenario;
  const input = el('showNearSurveillanceTowers');
  if(!input) return;
  if(!last || last.mode !== 'surveillance'){
    setAnalysisFeedback('اعرض خط سير الكاميرات أولًا لإظهار الأبراج القريبة منه.', 'error');
    return;
  }
  if(state.map) setMapViewOverrideFromCurrent();
  input.checked = !input.checked;
  syncMapLayerButtons();
  rerenderLastMapScenario(true);
}
function restoreIndependentMapLayersOrClear(){
  if(shouldShowNearSurveillanceTowers() && state.lastMapScenario?.mode === 'surveillance'){
    setMapViewOverrideFromCurrent();
    rerenderLastMapScenario(true);
    return;
  }
  if(shouldShowNearIncidentTowers() && parseIncidentPoint()){
    setMapViewOverrideFromCurrent();
    renderNearIncidentTowersOnlyMap();
    return;
  }
  if(shouldShowTargetResidence() && getResidenceProfilesForMap().length){
    setMapViewOverrideFromCurrent();
    renderResidenceOnlyMap();
    return;
  }
  clearUnifiedMap();
}
function initializeMapLayerControls(){
  syncMapLayerButtons();
  dom.toggleSurveillanceRouteLineBtn?.addEventListener('click', toggleSurveillanceRouteLineLayer);
  dom.toggleMapRadiusBtn?.addEventListener('click', () => toggleMapCheckbox('showAnalysisRadius'));
  dom.toggleMapNearestIncidentBtn?.addEventListener('click', () => toggleMapCheckbox('showNearestIncidentPoints'));
  dom.toggleMapResidenceBtn?.addEventListener('click', toggleMapResidenceLayer);
  dom.toggleMapResidenceIncidentLineBtn?.addEventListener('click', toggleResidenceIncidentLineLayer);
  dom.toggleNearIncidentTowersBtn?.addEventListener('click', toggleNearIncidentTowersLayer);
  dom.toggleNearSurveillanceTowersBtn?.addEventListener('click', toggleNearSurveillanceTowersLayer);
  dom.nearIncidentTowersDistanceM?.addEventListener('change', () => {
    if(shouldShowNearIncidentTowers()){
      setMapViewOverrideFromCurrent();
      rerenderLastMapScenario(true);
    }
  });
  dom.nearSurveillanceTowersDistanceM?.addEventListener('change', () => {
    if(shouldShowNearSurveillanceTowers() && state.lastMapScenario?.mode === 'surveillance'){
      setMapViewOverrideFromCurrent();
      rerenderLastMapScenario(true);
    }
  });
  dom.mapResidenceScope?.addEventListener('change', () => {
    syncMapLayerButtons();
    if(shouldShowTargetResidence()) rerenderLastMapScenario(true);
  });
  dom.mapResidenceCustomNumbers?.addEventListener('change', () => {
    if(getMapResidenceScope() === 'custom' && shouldShowTargetResidence()) rerenderLastMapScenario(true);
  });
}
function getMapFocusPoint(){
  const incident = parseIncidentPoint();
  if(incident) return {lat: incident.lat, lon: incident.lon, label: incident.label};
  const last = state.lastMapScenario;
  if(last?.mode === 'preview') return {lat: last.lat, lon: last.lon, label: last.label || 'النقطة الحالية'};
  if(state.map){
    const center = state.map.getCenter?.();
    if(center) return {lat: center.lat, lon: center.lng, label: 'مركز الخريطة الحالي'};
  }
  return null;
}
function findNearestEventToIncident(profile, incident, from = null, to = null){
  if(!profile || !incident) return null;
  let best = null;
  for(const event of getProfileCoordEvents(profile, from, to)){
    const distanceM = haversineMeters(incident.lat, incident.lon, event.lat, event.lon);
    if(distanceM == null) continue;
    if(!best || distanceM < best.distanceM || (distanceM === best.distanceM && (event.ts ?? Infinity) < (best.event.ts ?? Infinity))){
      best = {profile, event, distanceM};
    }
  }
  return best;
}
function buildNearestIncidentPointsForProfiles(profiles, incident, from = null, to = null){
  if(!incident || !shouldShowNearestIncidentPoints()) return [];
  const out = [];
  for(const profile of profiles || []){
    const best = findNearestEventToIncident(profile, incident, from, to);
    if(best) out.push(best);
  }
  return out.sort((a, b) => a.distanceM - b.distanceM || a.profile.number.localeCompare(b.profile.number));
}
function renderNearestIncidentMarkers(map, nearestPoints = []){
  if(!map || !nearestPoints.length) return;
  nearestPoints.slice(0, 20).forEach((item, index) => {
    const latLng = [item.event.lat, item.event.lon];
    const color = item.profile.company === 'زين' ? '#2563eb' : '#dc2626';
    const marker = L.circleMarker(latLng, {
      radius: 7,
      color: '#f59e0b',
      weight: 3,
      fillColor: color,
      fillOpacity: 1
    }).addTo(map).bindPopup(buildMapPopupHtml({
      title: `أقرب نقطة للحادث ${index + 1}`,
      company: item.profile.company,
      number: item.profile.number,
      location: item.event.__locationLabel || '-',
      time: item.event.date,
      siteId: item.event.siteId || '',
      bore: item.event.bore || '',
      lat: item.event.lat,
      lon: item.event.lon,
      distanceM: item.distanceM,
      routeInfo: 'أقرب نقطة للحادث'
    }));
    marker.bindTooltip(`أقرب ${item.profile.number}`, {
      permanent: true,
      direction: 'top',
      offset: [0, -1],
      className: 'map-nearest-tag'
    });
  });
}
function toggleMapSize(){
  const panel = el('unifiedMapPanel');
  if(!panel) return;
  panel.classList.toggle('is-expanded');
  if(dom.toggleMapSizeBtn){
    dom.toggleMapSizeBtn.textContent = panel.classList.contains('is-expanded') ? 'إغلاق التوسيع' : 'توسيع الخريطة';
  }
  setTimeout(() => {
    try{ state.map?.invalidateSize(); }catch(e){}
  }, 140);
}
function openCurrentPointInGoogleMaps(){
  const point = getMapFocusPoint();
  if(!point){
    setAnalysisFeedback('لا توجد نقطة حالية صالحة لفتحها في Google Maps.', 'warn');
    return;
  }
  const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${point.lat},${point.lon}`)}`;
  window.open(url, '_blank', 'noopener');
  setAnalysisFeedback(`تم فتح ${point.label} في Google Maps.`, 'success');
}
function buildStandaloneMapHtml(payload){
  const data = JSON.stringify(payload).replace(/</g, '\\u003c');
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>الخريطة الموسعة</title>
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"><\/script>
<style>
body{margin:0;font-family:Tahoma,Arial,sans-serif;background:#f3f4f6}
#map{height:100vh;width:100vw}
.note{position:fixed;right:12px;left:12px;bottom:12px;background:rgba(255,255,255,.96);border:1px solid #d1d5db;border-radius:12px;padding:10px 12px;font-size:13px;color:#111827;z-index:9999}
</style>
</head>
<body>
<div id="map"></div>
<div class="note" id="note"></div>
<script>
const payload=${data};
function formatDateTime(value){
  if(!value) return '-';
  const dt = new Date(value);
  if(isNaN(dt)) return String(value);
  const y = dt.getFullYear();
  const m = String(dt.getMonth()+1).padStart(2,'0');
  const d = String(dt.getDate()).padStart(2,'0');
  const hh = String(dt.getHours()).padStart(2,'0');
  const mm = String(dt.getMinutes()).padStart(2,'0');
  return y+'-'+m+'-'+d+' '+hh+':'+mm;
}
function markerColor(company){
  if(company === 'آسيا سيل') return {stroke:'#ffffff', fill:'#dc2626'};
  if(company === 'زين') return {stroke:'#ffffff', fill:'#2563eb'};
  return {stroke:'#ffffff', fill:'#f59e0b'};
}
function targetMarkerColor(){
  return {stroke:'#111827', fill:'#facc15'};
}
function buildMapPopupHtml(data){
  return [
    '<div><strong>'+(data.title||'-')+'</strong></div>',
    data.company ? '<div><strong>الشركة:</strong> '+data.company+'</div>' : '',
    data.number ? '<div><strong>'+(data.isCenter ? 'الهدف/النقطة' : 'الرقم')+':</strong> '+data.number+'</div>' : '',
    data.routeInfo ? '<div><strong>خط السير:</strong> '+data.routeInfo+'</div>' : '',
    data.location ? '<div><strong>الموقع:</strong> '+data.location+'</div>' : '',
    data.siteId ? '<div><strong>Site ID:</strong> '+data.siteId+'</div>' : '',
    data.bore ? '<div><strong>Bore:</strong> '+data.bore+'</div>' : '',
    data.azimuth ? '<div><strong>Azimuth:</strong> '+data.azimuth+'</div>' : '',
    data.timeLabel ? '<div><strong>الوقت:</strong> '+data.timeLabel+'</div>' : '',
    data.time ? '<div><strong>الوقت:</strong> '+formatDateTime(data.time)+'</div>' : '',
    (data.lat != null && data.lon != null) ? '<div><strong>الإحداثية:</strong> '+Number(data.lat).toFixed(6)+', '+Number(data.lon).toFixed(6)+'</div>' : '',
    data.mgrs ? '<div><strong>MGRS:</strong> '+data.mgrs+'</div>' : '',
    (data.distanceM !== null && data.distanceM !== undefined) ? '<div><strong>المسافة:</strong> '+data.distanceM+' م</div>' : '',
    (data.diffMin !== null && data.diffMin !== undefined) ? '<div><strong>الفرق الزمني:</strong> '+data.diffMin+' د</div>' : ''
  ].filter(Boolean).join('');
}
function attachMarkerLabel(marker, text){
  if(!text) return marker;
  marker.bindTooltip(text, {permanent:true, direction:'top', offset:[0,-1]});
  return marker;
}
function destinationPoint(lat, lon, bearingDeg, distanceM){
  const R = 6371000;
  const toRad = d => d * Math.PI / 180;
  const toDeg = r => r * 180 / Math.PI;
  const bearing = toRad(bearingDeg);
  const lat1 = toRad(lat);
  const lon1 = toRad(lon);
  const angDist = (distanceM || 180) / R;
  const lat2 = Math.asin(Math.sin(lat1) * Math.cos(angDist) + Math.cos(lat1) * Math.sin(angDist) * Math.cos(bearing));
  const lon2 = lon1 + Math.atan2(Math.sin(bearing) * Math.sin(angDist) * Math.cos(lat1), Math.cos(angDist) - Math.sin(lat1) * Math.sin(lat2));
  return [toDeg(lat2), toDeg(lon2)];
}
function buildSectorPolygonPoints(lat, lon, angleDeg, radiusM = 220, spreadDeg = 60){
    const points = [[lat, lon]];
    const start = angleDeg - (spreadDeg / 2);
    const end = angleDeg + (spreadDeg / 2);
    const steps = 8;
    for(let i = 0; i <= steps; i++){
      const current = start + ((end - start) * (i / steps));
      points.push(destinationPoint(lat, lon, current, radiusM));
    }
    points.push([lat, lon]);
    return points;
  }
  function renderBoreIndicator(map, lat, lon, bore, color, company){
    const angleValue = parseBoreValue(bore);
    if(angleValue == null) return;
    const stroke = color || (company === 'زين' ? '#2563eb' : '#dc2626');
    const polygon = buildSectorPolygonPoints(lat, lon, angleValue, 220, 60);
    L.polygon(polygon, {color: stroke, weight: 2, opacity: 0.95, fillColor: stroke, fillOpacity: company === 'زين' ? 0.14 : 0.12, interactive: false}).addTo(map);
    const target = destinationPoint(lat, lon, angleValue, 220);
    L.polyline([[lat, lon], target], {color: stroke, weight: 1.5, opacity: 0.9, interactive: false}).addTo(map);
  }
function midpointLatLon(lat1, lon1, lat2, lon2){
  return [(lat1 + lat2) / 2, (lon1 + lon2) / 2];
}
function computeBearingDeg(lat1, lon1, lat2, lon2){
  const toRad = d => d * Math.PI / 180;
  const toDeg = r => r * 180 / Math.PI;
  const phi1 = toRad(lat1);
  const phi2 = toRad(lat2);
  const lambda1 = toRad(lon1);
  const lambda2 = toRad(lon2);
  const y = Math.sin(lambda2 - lambda1) * Math.cos(phi2);
  const x = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(lambda2 - lambda1);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}
const map=L.map('map').setView([33.3152,44.3661],11);
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{attribution:'Tiles © Esri'}).addTo(map);
const bounds=[];
const addPoint=(lat,lon,options={})=>{
  bounds.push([lat,lon]);
  const marker=L.circleMarker([lat,lon],{radius:options.radius||8,color:options.stroke||'#fff',weight:options.weight||2,fillColor:options.fill||'#16a34a',fillOpacity:1}).addTo(map);
  if(options.popup) marker.bindPopup(options.popup);
  if(options.label) marker.bindTooltip(options.label,{permanent:true,direction:'top',offset:[0,-1]});
  return marker;
};
const mode=payload?.scenario?.mode;
if(mode==='preview'){
  addPoint(payload.scenario.lat,payload.scenario.lon,{
    fill:'#facc15',
    stroke:'#111827',
    radius:10,
    label:payload.scenario.label||'النقطة',
    popup: buildMapPopupHtml({title:payload.scenario.label||'النقطة', number:payload.scenario.label||'النقطة', location:(payload.scenario.lat+', '+payload.scenario.lon), lat:payload.scenario.lat, lon:payload.scenario.lon, isCenter:true})
  });
}
if(mode==='movement'){
  const pts=(payload.scenario.points||[]).filter(p=>p.lat!=null&&p.lon!=null);
  const line=pts.map(p=>[p.lat,p.lon]);
  const color = payload.scenario.company==='زين'?'#2563eb':'#dc2626';
  pts.forEach((p,i)=>{
    const marker = addPoint(p.lat,p.lon,{
      fill:color,
      radius:i===0?10:8,
      label:String(i+1),
        popup:buildMapPopupHtml({
          title:'نقطة الحركة '+(i+1),
          company:payload.scenario.company,
          number:payload.scenario.profileNumber,
          location:p.label||'-',
          time:p.date,
          siteId:p.siteId && p.siteId !== '-' ? p.siteId : '',
          bore:p.bore && p.bore !== '-' ? p.bore : '',
          azimuth:p.azimuth && p.azimuth !== '-' ? p.azimuth : '',
          lat:p.lat,
          lon:p.lon,
          distanceM:p.distanceFromPrev,
          diffMin:p.minutesFromPrev,
          routeInfo:'المسار الزمني '+(i+1)
        })
      });
      renderBoreIndicator(map, p.lat, p.lon, p.bore || p.azimuth || '', color, payload.scenario.company);
  });
  if(line.length>1){
    L.polyline(line,{color,weight:4,opacity:0.85}).addTo(map);
    for(let i=1;i<pts.length;i++){
      const prev = pts[i-1], curr = pts[i];
      const mid = midpointLatLon(prev.lat, prev.lon, curr.lat, curr.lon);
      const bearing = computeBearingDeg(prev.lat, prev.lon, curr.lat, curr.lon);
      L.marker(mid,{
        interactive:false,
        icon:L.divIcon({className:'', html:'<div style="transform:rotate('+bearing+'deg);color:'+color+';font-size:16px;line-height:1">➜</div>', iconSize:[18,18], iconAnchor:[9,9]})
      }).addTo(map);
    }
  }
  if(payload.scenario.incident?.lat!=null&&payload.scenario.incident?.lon!=null){
    if(payload.options?.showRadius){
      L.circle([payload.scenario.incident.lat,payload.scenario.incident.lon],{radius:payload.options?.analysisDistance || 500,color:'#facc15',fillColor:'#facc15',fillOpacity:0.08,weight:2,interactive:false}).addTo(map);
    }
    addPoint(payload.scenario.incident.lat,payload.scenario.incident.lon,{
      fill:'#facc15',
      stroke:'#111827',
      radius:10,
      label:'الحادث',
      popup:buildMapPopupHtml({title:'موقع الحادث',number:'الحادث',location:(payload.scenario.incident.label||'موقع الحادث'),lat:payload.scenario.incident.lat,lon:payload.scenario.incident.lon,isCenter:true})
    });
  }
}
if(mode==='surveillance'){
  const route=(payload.scenario.routePoints||[]).filter(p=>p.lat!=null&&p.lon!=null);
  const routeLine=route.map(p=>[p.lat,p.lon]);
  const showRouteLine = payload.options?.showSurveillanceRouteLine !== false;
  if(showRouteLine){
    route.forEach(p=>addPoint(p.lat,p.lon,{
      fill:'#16a34a',
      label:'كام'+p.seq,
      popup:buildMapPopupHtml({
        title:'نقطة كاميرا '+p.seq,
        number:'كام'+p.seq,
        location:p.label||'-',
        time:p.date,
        timeLabel:p.timeLabel || '',
        lat:p.lat,
        lon:p.lon,
        mgrs:p.mgrs || '-',
        routeInfo:'خط سير الكاميرات'
      })
    }));
    if(routeLine.length>1) L.polyline(routeLine,{color:'#16a34a',weight:4}).addTo(map);
  }
  (payload.scenario.comparedProfiles||[]).forEach(item=>{
    const color=item.company==='زين'?'#2563eb':'#dc2626';
    const pts=(item.movementRows||[]).filter(p=>p.lat!=null&&p.lon!=null);
    if(pts.length>1) L.polyline(pts.map(p=>[p.lat,p.lon]),{color,weight:3}).addTo(map);
    pts.slice(0,12).forEach((p,i)=>{
      addPoint(p.lat,p.lon,{
        fill:color,
        label:i===0?item.number+' بداية':(i===pts.length-1?item.number+' نهاية':''),
          popup:buildMapPopupHtml({
            title:'مسار '+item.number,
            company:item.company,
            number:item.number,
            location:p.label||'-',
            time:p.date,
            siteId:p.siteId && p.siteId !== '-' ? p.siteId : '',
            bore:p.bore && p.bore !== '-' ? p.bore : '',
            azimuth:p.azimuth && p.azimuth !== '-' ? p.azimuth : '',
            lat:p.lat,
            lon:p.lon,
            distanceM:p.distanceFromPrev,
            diffMin:p.minutesFromPrev,
            routeInfo:'خط سير الهدف '+item.number
          })
        });
        renderBoreIndicator(map, p.lat, p.lon, p.bore || p.azimuth || '', color, item.company);
    });
    (item.matches||[]).slice(0,8).forEach((match, index)=>{
      addPoint(match.event.lat, match.event.lon, {
        fill:color,
        radius:7,
        label:index===0 ? item.number : '',
          popup:buildMapPopupHtml({
            title:'تطابق مع '+item.number,
            company:item.company,
            number:item.number,
            location:match.event.__locationLabel || '-',
            time:match.event.date,
            siteId:match.event.siteId || '',
            bore:match.event.bore || '',
            azimuth:match.event.azimuth || '',
            lat:match.event.lat,
            lon:match.event.lon,
            distanceM:match.distanceM,
            diffMin:match.diffMin,
            routeInfo:'مطابق لنقطة الكاميرا '+match.routePoint.seq
        })
      });
    });
  });
  if(payload.scenario.incident?.lat!=null&&payload.scenario.incident?.lon!=null){
    if(payload.options?.showRadius){
      L.circle([payload.scenario.incident.lat,payload.scenario.incident.lon],{radius:payload.options?.analysisDistance || 500,color:'#facc15',fillColor:'#facc15',fillOpacity:0.08,weight:2,interactive:false}).addTo(map);
    }
    addPoint(payload.scenario.incident.lat,payload.scenario.incident.lon,{
      fill:'#facc15',
      stroke:'#111827',
      radius:10,
      label:'الحادث',
      popup:buildMapPopupHtml({title:'موقع الحادث',number:'الحادث',location:(payload.scenario.incident.label||'موقع الحادث'),lat:payload.scenario.incident.lat,lon:payload.scenario.incident.lon,isCenter:true})
    });
  }
  let renderedSurveillanceTowers = 0;
  (payload.scenario.nearSurveillanceTowers||[]).forEach(row=>{
    try{
      if(row.lat==null||row.lon==null) return;
      const colors = markerColor(row.company);
      addPoint(row.lat,row.lon,{
        fill:row.company==='زين'?'#2563eb':'#dc2626',
        stroke:colors.stroke,
        radius:7,
        popup:buildMapPopupHtml({
          title:'برج قريب من خط السير',
          company:row.company,
          number:row.siteId||row.siteName||'برج',
          location:row.siteName||'-',
          siteId:row.siteId||'',
          bore:row.bore||'',
          azimuth:row.azimuth||'',
          lat:row.lat,
          lon:row.lon,
          distanceM:row.distanceM,
          routeInfo:row.segmentStartSeq != null && row.segmentEndSeq != null && row.segmentStartSeq !== row.segmentEndSeq
            ? 'قريب من مقطع خط السير بين كام'+row.segmentStartSeq+' وكام'+row.segmentEndSeq
            : (row.routeSeq != null ? 'قريب من نقطة الكاميرا '+row.routeSeq : 'قريب من خط السير')
        }),
        label:row.siteName||row.siteId||((row.company||'')+' برج')
      });
      if(row.projectedLat!=null && row.projectedLon!=null){
        L.polyline([[row.lat,row.lon],[row.projectedLat,row.projectedLon]],{
          color:row.company==='زين'?'#2563eb':'#dc2626',
          weight:1.5,
          opacity:0.85,
          interactive:false
        }).addTo(map);
        bounds.push([row.projectedLat,row.projectedLon]);
      }
      renderBoreIndicator(map, row.lat, row.lon, row.bore || row.azimuth || '', colors.fill, row.company);
      renderedSurveillanceTowers += 1;
    }catch(e){}
  });
  if(renderedSurveillanceTowers){
    const currentNote = document.getElementById('note');
    if(currentNote) currentNote.textContent = (payload.note || '') + ' | أبراج خط السير في هذه الصفحة: ' + renderedSurveillanceTowers;
  }
}
if(mode!=='preview'&&mode!=='movement'&&mode!=='surveillance'){
  const samples=(payload.scenario.samples||[]).filter(s=>s.centerLat!=null&&s.centerLon!=null&&s.otherLat!=null&&s.otherLon!=null);
  samples.forEach((s,i)=>{
    if(payload.options?.showRadius){
      L.circle([s.centerLat,s.centerLon],{radius:payload.options?.analysisDistance || payload.scenario.distanceM || 500,color:'#facc15',fillColor:'#facc15',fillOpacity:0.08,weight:2,interactive:false}).addTo(map);
    }
    addPoint(s.centerLat,s.centerLon,{
      fill:'#facc15',
      stroke:'#111827',
      radius:10,
      label:i===0?'الهدف/الحادث':'',
      popup:buildMapPopupHtml({
        title: payload.scenario.mode === 'incident' ? 'موقع الحادث' : 'نقطة الهدف',
        company:s.centerCompany,
        number:s.centerNumber,
        location:s.centerName,
        time:s.centerTime,
        bore:s.centerBore,
        azimuth:s.centerAzimuth,
        lat:s.centerLat,
        lon:s.centerLon,
        isCenter:true
      })
    });
    addPoint(s.otherLat,s.otherLon,{
      fill:s.otherCompany==='زين'?'#2563eb':'#dc2626',
      label:i===0?(s.otherNumber||''):'',
      popup:buildMapPopupHtml({
        title:'الرقم المرتبط',
        company:s.otherCompany,
        number:s.otherNumber,
        location:s.otherName,
        time:s.otherTime,
        bore:s.otherBore,
        azimuth:s.otherAzimuth,
        lat:s.otherLat,
        lon:s.otherLon,
        distanceM:s.distanceM,
        diffMin:s.diffMin
      })
    });
    L.polyline([[s.centerLat,s.centerLon],[s.otherLat,s.otherLon]],{color:'#f59e0b',weight:3}).addTo(map);
  });
  if(payload.scenario.incident?.lat!=null&&payload.scenario.incident?.lon!=null){
    addPoint(payload.scenario.incident.lat,payload.scenario.incident.lon,{
      fill:'#facc15',
      stroke:'#111827',
      radius:10,
      label:'الحادث',
      popup:buildMapPopupHtml({title:'موقع الحادث',number:'الحادث',location:(payload.scenario.incident.label||'موقع الحادث'),lat:payload.scenario.incident.lat,lon:payload.scenario.incident.lon,isCenter:true})
    });
  }
}
if(bounds.length) map.fitBounds(bounds,{padding:[24,24]});
if(!document.getElementById('note').textContent){
  document.getElementById('note').textContent=payload.note||'';
}
</script>
</body>
</html>`;
}
function openMapInNewWindow(){
  if(!state.lastMapScenario){
    setAnalysisFeedback('لا توجد خريطة حالية لفتحها في صفحة ثانية.', 'warn');
    return;
  }
  const scenario = JSON.parse(JSON.stringify(state.lastMapScenario));
  if(scenario?.mode === 'surveillance' && shouldShowNearSurveillanceTowers()){
    const recomputedRows = getNearbyTowerRowsFromPoints(scenario.routePoints || [], getNearSurveillanceTowersDistance());
    const mergedRows = [...recomputedRows, ...state.lastNearSurveillanceTowersRows]
      .filter(Boolean)
      .reduce((acc, row) => {
        const key = [
          row.company || '',
          row.siteId || '',
          row.siteName || '',
          row.lat != null ? Number(row.lat).toFixed(6) : '',
          row.lon != null ? Number(row.lon).toFixed(6) : '',
          row.projectedLat != null ? Number(row.projectedLat).toFixed(6) : '',
          row.projectedLon != null ? Number(row.projectedLon).toFixed(6) : ''
        ].join('|');
        if(!acc.map.has(key)) acc.map.set(key, {...row});
        return acc;
      }, {map: new Map()});
    scenario.nearSurveillanceTowers = [...mergedRows.map.values()];
  }
  const payload = {
    scenario,
    note: el('unifiedMapNote')?.textContent || '',
    options: {
      showRadius: shouldShowAnalysisRadius(),
      showNearest: shouldShowNearestIncidentPoints(),
      analysisDistance: getAnalysisDistance(),
      showSurveillanceRouteLine: shouldShowSurveillanceRouteLine()
    }
  };
  const html = buildStandaloneMapHtml(payload);
  const blob = new Blob([html], {type: 'text/html;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const win = window.open(url, '_blank');
  if(!win){
    URL.revokeObjectURL(url);
    setAnalysisFeedback('تعذر فتح نافذة جديدة للخريطة.', 'error');
    return;
  }
  setTimeout(() => {
    try{ URL.revokeObjectURL(url); }catch(e){}
  }, 60000);
  setAnalysisFeedback('تم فتح الخريطة في صفحة ثانية.', 'success');
}
function parseBoreValue(value){
  const num = Number(String(value ?? '').trim());
  return Number.isFinite(num) ? num : null;
}
function isValidMapCoordinate(lat, lon){
  const latNum = Number(lat);
  const lonNum = Number(lon);
  if(!Number.isFinite(latNum) || !Number.isFinite(lonNum)) return false;
  if(Math.abs(latNum) < 0.000001 && Math.abs(lonNum) < 0.000001) return false;
  if(latNum < -90 || latNum > 90 || lonNum < -180 || lonNum > 180) return false;
  return true;
}
function movementDistanceLabel(value){
  return value == null ? '-' : `${value} م`;
}
function movementMinutesLabel(value){
  return value == null ? '-' : `${value} د`;
}
function computeBearingDeg(lat1, lon1, lat2, lon2){
  const toRad = d => d * Math.PI / 180;
  const toDeg = r => r * 180 / Math.PI;
  const phi1 = toRad(lat1);
  const phi2 = toRad(lat2);
  const lambda1 = toRad(lon1);
  const lambda2 = toRad(lon2);
  const y = Math.sin(lambda2 - lambda1) * Math.cos(phi2);
  const x = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(lambda2 - lambda1);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}
function midpointLatLon(lat1, lon1, lat2, lon2){
  return [(lat1 + lat2) / 2, (lon1 + lon2) / 2];
}

function ensureProfile(number, company){
  if(!state.profiles.has(number)){
    state.profiles.set(number, {
      number, company,
      caseLayers: new Set(),
      sourceFiles: new Set(),
      records: 0,
      imeis: new Set(),
      imeiCounts: new Map(),
      locations: new Set(),
      contacts: new Set(),
      contactCounts: new Map(),
      timeBuckets: new Set(),
      siteIds: new Set(),
      callLocations: new Set(),
      siteNames: new Set(),
      zainSplitStats: {ownerRows: 0, otherRows: 0, callerRows: 0},
      zainCallerLocationEvents: [],
      zainCallerLocationEventKeys: new Set(),
      events: [],
      eventKeys: new Set(),
      first: null,
      last: null
    });
  }
  return state.profiles.get(number);
}
function tagProfileLayer(profile, layer){
  if(!profile) return;
  profile.caseLayers.add(layer === 'secondary' ? 'secondary' : 'primary');
}

function addDateSpan(profile, dt){
  if(!dt) return;
  if(!profile.first || dt < profile.first) profile.first = dt;
  if(!profile.last || dt > profile.last) profile.last = dt;
}
function addTimeBucket(profile, dt){
  if(!dt) return;
  profile.timeBuckets.add(`${dt.getDay()}|${dt.getHours()}`);
}
function addImei(profile, imei){
  const value = onlyDigits(imei);
  if(!value || value === '0') return;
  profile.imeis.add(value);
  profile.imeiCounts.set(value, (profile.imeiCounts.get(value) || 0) + 1);
}
function addLocation(profile, value){
  const loc = String(value || '').trim();
  if(!loc) return;
  profile.locations.add(loc);
}
function addContact(profile, phone){
  const value = displayPhone(phone);
  if(!isRealPhone(value) || value === profile.number) return;
  profile.contacts.add(value);
  profile.contactCounts.set(value, (profile.contactCounts.get(value) || 0) + 1);
}
function getEventLocationKey(ev){
  const siteId = normalizeSiteKey(ev?.siteId || '');
  if(siteId) return `id:${siteId}`;
  const text = normalizeLocationText(ev?.callLocation || ev?.siteName || ev?.towerName || ev?.location || '');
  return text ? `txt:${text}` : '';
}
function getEventLocationLabel(ev){
  return ev?.siteName || ev?.callLocation || ev?.towerName || ev?.location || ev?.siteId || '-';
}
function addEvent(profile, event){
  if(event && (event.lat != null || event.lon != null)){
    const normalizedCoords = normalizeCoordinatePair(event.lat, event.lon);
    event.lat = Number.isFinite(normalizedCoords.lat) ? normalizedCoords.lat : null;
    event.lon = Number.isFinite(normalizedCoords.lon) ? normalizedCoords.lon : null;
  }
  const key = [
    event.type || '', event.file || '', event.siteId || '', event.location || '',
    event.imei || '', event.other || '', event.date ? event.date.toISOString() : ''
  ].join('|');
  if(profile.eventKeys.has(key)) return;
  profile.eventKeys.add(key);
  event.ts = event.date ? event.date.getTime() : null;
  event.__locationKey = getEventLocationKey(event);
  event.__locationLabel = getEventLocationLabel(event);
  event.__normName = normalizeLooseText(event.callLocation || event.siteName || event.towerName || '');
  profile.events.push(event);
}
function addZainCallerLocationEvent(profile, event){
  const callerNumber = displayPhone(event?.callerNumber || '');
  if(!isRealPhone(callerNumber) || callerNumber === profile.number) return;
  const key = [
    callerNumber,
    event.file || '',
    event.siteId || '',
    event.location || '',
    event.date ? event.date.toISOString() : ''
  ].join('|');
  if(profile.zainCallerLocationEventKeys.has(key)) return;
  profile.zainCallerLocationEventKeys.add(key);
  event.callerNumber = callerNumber;
  event.ts = event.date ? event.date.getTime() : null;
  event.__locationLabel = getEventLocationLabel(event);
  profile.zainCallerLocationEvents.push(event);
}

function detectFromFilename(name){
  const all = String(name || '').match(/\d+/g) || [];
  for(const part of all){
    const p = displayPhone(part);
    if(isRealPhone(p)) return p;
  }
  return '';
}
function getZainLocationOwnerNumber(split, callingNumber, calledNumber){
  const a = displayPhone(callingNumber);
  const b = displayPhone(calledNumber);
  if(split === '2' || split === '3') return isRealPhone(a) ? a : '';
  if(split === '1' || split === '4') return isRealPhone(b) ? b : '';
  return '';
}
function detectZainSubject(metaRows, rows, mode, fileName){
  for(const row of metaRows){
    for(const cell of row){
      const text = String(cell ?? '');
      let m = text.match(/(?:Subscriber\s*No|Subno)\s*:?\s*(\d{10,15})/i);
      if(m){
        const p = displayPhone(m[1]);
        if(isRealPhone(p)) return p;
      }
      m = text.match(/\b(\d{10,15})\b/);
      if(m){
        const p = displayPhone(m[1]);
        if(isRealPhone(p)) return p;
      }
    }
  }
  const fromName = detectFromFilename(fileName);
  if(fromName) return fromName;
  const counter = new Map();
  for(const row of rows){
    const a = displayPhone(row.CALLING_NUMBER);
    const b = displayPhone(row.CALLED_NUMBER);
    if(mode === 'cdr'){
      const split = String(row.SPLIT || '').trim();
      const owner = getZainLocationOwnerNumber(split, a, b);
      if(isRealPhone(owner)) counter.set(owner, (counter.get(owner) || 0) + 1);
    }else{
      const ai = onlyDigits(row.CALLING_IMEI || row['CALLING IMEI']);
      const bi = onlyDigits(row.CALLED_IMEI || row['CALLED IMEI']);
      if(isRealPhone(a) && ai) counter.set(a, (counter.get(a) || 0) + 1);
      if(isRealPhone(b) && bi) counter.set(b, (counter.get(b) || 0) + 1);
    }
  }
  return [...counter.entries()].sort((x, y) => y[1] - x[1])[0]?.[0] || '';
}
function detectAsiaSubject(rows, fileName){
  const fromName = detectFromFilename(fileName);
  if(fromName) return fromName;
  const counter = new Map();
  for(const row of rows){
    const a = displayPhone(row.CALLER_NUMBER);
    const b = displayPhone(row.CALLED_NUMBER);
    const im = onlyDigits(row.CHARGED_MOBILE_USER_IMEI);
    if(isRealPhone(a)) counter.set(a, (counter.get(a) || 0) + (im ? 2 : 1));
    if(isRealPhone(b)) counter.set(b, (counter.get(b) || 0) + 1);
  }
  return [...counter.entries()].sort((x, y) => y[1] - x[1])[0]?.[0] || '';
}

function findHeaderRow(rows, expected){
    const wanted = expected.map(normalizeHeader);
    for(let i = 0; i < Math.min(60, rows.length); i++){
      const current = rows[i].map(normalizeHeader);
      const hits = wanted.filter(v => current.includes(v)).length;
      if(hits >= Math.max(2, Math.ceil(wanted.length * 0.5))) return i;
    }
    return -1;
  }
  function hasHeaderAlias(headers, aliases){
    const normalized = headers.map(normalizeHeader);
    return aliases.some(alias => normalized.includes(normalizeHeader(alias)));
  }
  function getFirstHeaderValue(row, aliases){
    for(const alias of aliases){
      const value = row[normalizeHeader(alias)];
      if(value !== undefined && String(value ?? '').trim() !== '') return value;
    }
    return '';
  }
  function findHeaderRowByAliasGroups(rows, aliasGroups){
    for(let i = 0; i < Math.min(60, rows.length); i++){
      const current = (rows[i] || []).map(normalizeHeader);
      const hits = aliasGroups.filter(group => hasHeaderAlias(current, group)).length;
      if(hits >= Math.max(3, aliasGroups.length - 1)) return i;
    }
    return -1;
  }
  async function parseSheetWithHeaders(file, expected){
    const buf = await file.arrayBuffer();
    const wb = XLSX.read(buf, {type: 'array', cellDates: true});
    const sheet = wb.Sheets[wb.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(sheet, {header: 1, defval: ''});
  const headerIndex = findHeaderRow(rows, expected);
  if(headerIndex === -1) throw new Error(`تعذر العثور على صف العناوين في الملف: ${file.name}`);
  const headers = rows[headerIndex].map(normalizeHeader);
  const data = rows.slice(headerIndex + 1).filter(r => r.some(v => String(v ?? '').trim() !== '')).map(r => {
    const obj = {};
    headers.forEach((h, i) => { obj[h] = r[i] ?? ''; });
    return obj;
  });
  return {metaRows: rows.slice(0, headerIndex), data};
}
async function parseWorkbookSheetsWithHeaders(file, expected){
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, {type: 'array', cellDates: true});
  const parsedSheets = [];
  for(const sheetName of wb.SheetNames){
    const sheet = wb.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(sheet, {header: 1, defval: ''});
    const headerIndex = findHeaderRow(rows, expected);
    if(headerIndex === -1) continue;
    const headers = rows[headerIndex].map(normalizeHeader);
    const data = rows.slice(headerIndex + 1).filter(r => r.some(v => String(v ?? '').trim() !== '')).map(r => {
      const obj = {};
      headers.forEach((h, i) => { obj[h] = r[i] ?? ''; });
      return obj;
    });
    parsedSheets.push({
      sheetName,
      metaRows: rows.slice(0, headerIndex),
      data
    });
  }
  if(!parsedSheets.length) throw new Error(`تعذر العثور على صفوف عناوين صالحة في أي ورقة من الملف: ${file.name}`);
  return parsedSheets;
}
async function parseZainTowerFile(file){
  const parsed = await parseSheetWithHeaders(file, ['LAC_Cell ID/ECGI', 'Site Name', 'lat', 'Long', 'Bore']);
  const map = new Map();
  for(const row of parsed.data){
    const key = normalizeSiteKey(row['LAC_CELL_ID/ECGI'] ?? row['LAC_CELL_ID_ECGI'] ?? row['LAC_CELL ID/ECGI']);
    if(!key) continue;
    const coords = normalizeCoordinatePair(row.LAT, row.LONG);
    map.set(key, {
      siteKey: key,
      siteName: String(row.SITE_NAME ?? '').trim(),
      lat: coords.lat,
      lon: coords.lon,
      bore: String(row.BORE ?? '').trim()
    });
  }
  return map;
}
async function parseAsiaTowerFile(file){
    const buf = await file.arrayBuffer();
    const wb = XLSX.read(buf, {type: 'array', cellDates: true});
    const aliases = {
      siteId: ['SITE_ID', 'SITEID', 'SITE ID', 'NODEB_ID', 'ENODEB_ID'],
      siteName: ['SITE_NAME', 'SITENAME', 'SITE NAME', 'SITE', 'FULL_SITE_NAME', 'FULLSITENAME', 'FULL SITE NAME', 'CELL_NAME', 'CELLNAME', 'CELL NAME'],
      lat: ['LAT', 'LATITUDE', 'Y', 'SITE_LAT', 'SITE LAT', 'RFPLANLATITUDE', 'RFPLAN_LATITUDE', 'RFPLAN LATITUDE'],
      lon: ['LONG', 'LON', 'LONGITUDE', 'X', 'SITE_LON', 'SITE LON', 'RFPLANLONGITUDE', 'RFPLAN_LONGITUDE', 'RFPLAN LONGITUDE'],
      tech: ['TECH', 'SYSTEM', 'TECHNOLOGY'],
      azimuth: ['AZIMUTH', 'AZIMUTH(DEGREE)', 'AZIMUTH (DEGREE)']
    };
    const map = new Map();
    for(const sheetName of wb.SheetNames){
      const sheet = wb.Sheets[sheetName];
      const rows = XLSX.utils.sheet_to_json(sheet, {header: 1, defval: ''});
      const headerIndex = findHeaderRowByAliasGroups(rows, [aliases.siteId, aliases.siteName, aliases.lat, aliases.lon]);
      if(headerIndex === -1) continue;
      const headers = rows[headerIndex].map(normalizeHeader);
      const data = rows.slice(headerIndex + 1).filter(r => r.some(v => String(v ?? '').trim() !== '')).map(r => {
        const obj = {};
        headers.forEach((h, i) => { obj[h] = r[i] ?? ''; });
        return obj;
      });
      for(const row of data){
        const key = normalizeSiteKey(getFirstHeaderValue(row, aliases.siteId));
        const siteName = String(getFirstHeaderValue(row, aliases.siteName) || '').trim();
        const normalizedName = normalizeLooseText(siteName);
        if(!key && !normalizedName) continue;
        const coords = normalizeCoordinatePair(getFirstHeaderValue(row, aliases.lat), getFirstHeaderValue(row, aliases.lon));
        const nameVariants = [
          siteName,
          String(row.CELL_NAME || row.CELLNAME || row['CELL NAME'] || '').trim(),
          String(row.FULL_SITE_NAME || row.FULLSITENAME || row['FULL SITE NAME'] || '').trim(),
          String(row.SITE_NAME || row.SITENAME || row['SITE NAME'] || '').trim()
        ].filter(Boolean);
        const uniqueKey = [key || 'nosite', normalizedName || 'noname', sheetName, map.size + 1].join('|');
        map.set(uniqueKey, {
          siteKey: key,
          siteName,
          nameVariants: [...new Set(nameVariants)],
          lat: coords.lat,
          lon: coords.lon,
          tech: String(getFirstHeaderValue(row, aliases.tech) || sheetName || '').trim(),
          azimuth: String(getFirstHeaderValue(row, aliases.azimuth) || '').trim(),
          file: file.name,
          sheet: sheetName
        });
      }
    }
    if(!map.size) throw new Error(`تعذر العثور على صف العناوين في الملف: ${file.name}`);
    return map;
  }
async function readRawSheetRows(file){
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, {type: 'array', cellDates: true});
  const sheet = wb.Sheets[wb.SheetNames[0]];
  return XLSX.utils.sheet_to_json(sheet, {header: 1, defval: ''});
}
function findSurveillanceHeaderRow(rows){
  const coordHeaders = ['MGRS', 'GRID', 'MILITARY', 'COORD', 'COORDINATE', 'MGRS_GRID', 'MIL_GRID', 'COORDINATES', 'الاحداثيات', 'الإحداثيات', 'احداثيات', 'الاحداثيات_العسكريه', 'الإحداثيات_العسكرية'];
  const timeHeaders = ['DATETIME', 'DATE_TIME', 'DATE', 'TIME', 'TIMESTAMP', 'CAPTURE_TIME', 'الوقت', 'وقت', 'التوقيت'];
  for(let i = 0; i < Math.min(rows.length, 30); i++){
    const headers = (rows[i] || []).map(normalizeHeader);
    const hasCoord = coordHeaders.some(header => headers.includes(header));
    const hasTime = timeHeaders.some(header => headers.includes(header));
    if(hasCoord && hasTime) return i;
  }
  return -1;
}
function firstNonEmptyValue(row, keys){
  for(const key of keys){
    const value = row[key];
    if(String(value ?? '').trim()) return value;
  }
  return '';
}
function resolveCurrentLocationCompany(rawValue, forcedCompany = 'auto'){
  if(forcedCompany && forcedCompany !== 'auto') return forcedCompany;
  const text = normalizeLooseText(rawValue);
  if(!text) return '';
  if(text.includes('زين') || text.includes('zain')) return 'زين';
  if(text.includes('اسيا') || text.includes('asia') || text.includes('اسياسيل') || text.includes('asiacell')) return 'آسيا سيل';
  return '';
}
function findTowerReferenceByText(company, siteIdRaw, siteNameRaw){
  const siteKey = normalizeSiteKey(siteIdRaw);
  const rawName = String(siteNameRaw || '').trim();
  const normName = normalizeLooseText(rawName);
  const compactName = normName.replace(/\s+/g, '');
  const maps = [];
  if(company === 'زين') maps.push({company: 'زين', map: state.zainTowerMap});
  else if(company === 'آسيا سيل') maps.push({company: 'آسيا سيل', map: state.asiaTowerMap});
  else maps.push({company: 'زين', map: state.zainTowerMap}, {company: 'آسيا سيل', map: state.asiaTowerMap});

  if(normName){
    if(company === 'آسيا سيل'){
      const exact = state.asiaTowerByName.get(normName) || [];
      if(exact.length) return {...exact[0], company: 'آسيا سيل', matchedBy: 'siteName', matchedName: rawName};
      const compactMatches = state.asiaTowerByName.get(compactName) || [];
      if(compactMatches.length) return {...compactMatches[0], company: 'آسيا سيل', matchedBy: 'siteName', matchedName: rawName};
      if(siteKey){
        const directMatches = state.asiaTowerBySiteKey.get(siteKey) || [];
        if(directMatches.length){
          const preferred = directMatches.find(tower => {
            const variants = [...new Set([tower.siteName || '', ...(tower.nameVariants || [])])].filter(Boolean);
            return variants.some(variant => {
              const vn = normalizeLooseText(variant);
              return vn === normName || vn.replace(/\s+/g, '') === compactName;
            });
          }) || directMatches[0];
          return {...preferred, company: 'آسيا سيل', matchedBy: 'siteId'};
        }
      }
      return null;
    }
    for(const source of maps){
      for(const tower of source.map.values()){
        const variants = [...new Set([tower.siteName || '', ...(tower.nameVariants || [])])].filter(Boolean);
        for(const variant of variants){
          const towerName = normalizeLooseText(variant);
          if(!towerName) continue;
          if(towerName === normName){
            return {...tower, company: source.company, matchedBy: 'siteName', matchedName: variant};
          }
          if(compactName && towerName.replace(/\s+/g, '') === compactName){
            return {...tower, company: source.company, matchedBy: 'siteName', matchedName: variant};
          }
        }
      }
    }
  }
  if(siteKey){
    if(company === 'آسيا سيل'){
      const directMatches = state.asiaTowerBySiteKey.get(siteKey) || [];
      if(directMatches.length) return {...directMatches[0], company: 'آسيا سيل', matchedBy: 'siteId'};
    }
    for(const source of maps){
      for(const tower of source.map.values()){
        if(tower.siteKey === siteKey){
          return {...tower, company: source.company, matchedBy: 'siteId'};
        }
      }
    }
  }
  return null;
}
function rebuildAsiaTowerIndexes(){
  state.asiaTowerBySiteKey = new Map();
  state.asiaTowerByName = new Map();
  for(const tower of state.asiaTowerMap.values()){
    const key = normalizeSiteKey(tower.siteKey);
    if(key){
      if(!state.asiaTowerBySiteKey.has(key)) state.asiaTowerBySiteKey.set(key, []);
      state.asiaTowerBySiteKey.get(key).push(tower);
    }
    const variants = [...new Set([tower.siteName || '', ...(tower.nameVariants || [])])].filter(Boolean);
    variants.forEach(variant => {
      const norm = normalizeLooseText(variant);
      if(!norm) return;
      if(!state.asiaTowerByName.has(norm)) state.asiaTowerByName.set(norm, []);
      state.asiaTowerByName.get(norm).push(tower);
      const compact = norm.replace(/\s+/g, '');
      if(compact && compact !== norm){
        if(!state.asiaTowerByName.has(compact)) state.asiaTowerByName.set(compact, []);
        state.asiaTowerByName.get(compact).push(tower);
      }
    });
  }
}
async function parseCurrentLocationFile(file, companyMode = 'auto'){
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, {type: 'array', cellDates: true});
  const aliasGroups = {
    number: ['NUMBER', 'MSISDN', 'PHONE', 'PHONE_NUMBER', 'PHONE NUMBER', 'MOBILE', 'CALLING_NUMBER', 'CALLER_NUMBER', 'رقم', 'الرقم', 'رقم الهاتف'],
    company: ['COMPANY', 'NETWORK', 'OPERATOR', 'CARRIER', 'الشركة', 'المشغل'],
    siteId: ['SITE_ID', 'SITEID', 'SITE ID', 'CELL_ID', 'CELLID', 'CELL ID', 'ECGI', 'LAC_CELL ID/ECGI', 'LAC_CELL_ID/ECGI', 'LAC_CELL_ID_ECGI', 'TOWER_ID', 'TOWER ID', 'برج', 'رقم البرج'],
    siteName: ['SITE_NAME', 'SITENAME', 'SITE NAME', 'CELL_NAME', 'CELLNAME', 'CELL NAME', 'FULL_SITE_NAME', 'FULL SITE NAME', 'FULLSITENAME', 'LOCATION', 'LOCATION_NAME', 'TOWER_NAME', 'TOWER NAME', 'الموقع', 'اسم البرج', 'اسم الموقع'],
    lat: ['LAT', 'LATITUDE', 'Y', 'SITE_LAT', 'SITE LAT', 'RFPLANLATITUDE', 'RFPLAN_LATITUDE', 'خط_العرض', 'خط العرض'],
    lon: ['LON', 'LONG', 'LONGITUDE', 'X', 'SITE_LON', 'SITE LON', 'RFPLANLONGITUDE', 'RFPLAN_LONGITUDE', 'خط_الطول', 'خط الطول'],
    bore: ['BORE', 'AZIMUTH', 'AZIMUTH(DEGREE)', 'AZIMUTH (DEGREE)', 'SECTOR', 'SECTOR_AZIMUTH', 'الازموث', 'الاتجاه'],
    time: ['TIME', 'DATE', 'DATETIME', 'TIMESTAMP', 'CURRENT_TIME', 'CURRENT TIME', 'الوقت', 'التاريخ', 'الوقت_والتاريخ']
  };
  const rows = [];
  for(const sheetName of wb.SheetNames){
    const sheet = wb.Sheets[sheetName];
    const rawRows = XLSX.utils.sheet_to_json(sheet, {header: 1, defval: ''});
    let headerIndex = -1;
    for(let i = 0; i < Math.min(40, rawRows.length); i++){
      const current = (rawRows[i] || []).map(normalizeHeader);
      const hasNumber = hasHeaderAlias(current, aliasGroups.number);
      const hasCoords = hasHeaderAlias(current, aliasGroups.lat) && hasHeaderAlias(current, aliasGroups.lon);
      const hasTower = hasHeaderAlias(current, aliasGroups.siteId) || hasHeaderAlias(current, aliasGroups.siteName);
      if(hasNumber && (hasCoords || hasTower)){
        headerIndex = i;
        break;
      }
    }
    if(headerIndex === -1) continue;
    const headers = rawRows[headerIndex].map(normalizeHeader);
    const dataRows = rawRows.slice(headerIndex + 1)
      .filter(row => row.some(value => String(value ?? '').trim() !== ''))
      .map((row, index) => {
        const obj = {};
        headers.forEach((header, i) => { obj[header] = row[i] ?? ''; });
        obj.__sheetName = sheetName;
        obj.__sheetRowNumber = headerIndex + index + 2;
        return obj;
      });
    for(const row of dataRows){
      const number = displayPhone(firstNonEmptyValue(row, aliasGroups.number));
      const company = resolveCurrentLocationCompany(firstNonEmptyValue(row, aliasGroups.company), companyMode);
      const siteIdRaw = firstNonEmptyValue(row, aliasGroups.siteId);
      const siteNameRaw = firstNonEmptyValue(row, aliasGroups.siteName);
      const directCoords = normalizeCoordinatePair(firstNonEmptyValue(row, aliasGroups.lat), firstNonEmptyValue(row, aliasGroups.lon));
      const directSector = String(firstNonEmptyValue(row, aliasGroups.bore) || '').trim();
      const parsedDate = parseMaybeDate(firstNonEmptyValue(row, aliasGroups.time));
      const towerRef = (siteIdRaw || siteNameRaw)
        ? findTowerReferenceByText(company, siteIdRaw, siteNameRaw)
        : null;
      const finalCompany = company || towerRef?.company || '';
      const lat = isValidMapCoordinate(directCoords.lat, directCoords.lon) ? directCoords.lat : (towerRef?.lat ?? null);
      const lon = isValidMapCoordinate(directCoords.lat, directCoords.lon) ? directCoords.lon : (towerRef?.lon ?? null);
      const sectorValue = directSector || towerRef?.bore || towerRef?.azimuth || '';
      const sectorSource = directSector
        ? 'من ملف الموقع الآني'
        : (towerRef?.bore || towerRef?.azimuth
            ? `من مرجع الأبراج (${towerRef.matchedBy === 'siteId' ? 'Site ID' : 'اسم البرج/CellName'})`
            : '-');
      const hasDirectCoords = isValidMapCoordinate(directCoords.lat, directCoords.lon);
      const hasTowerIdentity = !!(normalizeSiteKey(siteIdRaw) || String(siteNameRaw || '').trim());
      const referenceStatus = towerRef
        ? `تمت المطابقة من ملف الأبراج${towerRef.matchedBy === 'siteName' ? ' (اسم البرج/CellName)' : ' (Site ID)'}`
        : (hasDirectCoords && hasTowerIdentity ? 'برج غير موجود في مرجع الأبراج - مرشح للإضافة' : (hasDirectCoords ? 'إحداثيات مباشرة فقط' : 'لم تتم المطابقة'));
      const status = isValidMapCoordinate(lat, lon)
        ? 'صالح'
        : (siteIdRaw || siteNameRaw ? 'لم يتم العثور على البرج' : 'لا توجد إحداثيات');
      rows.push({
        id: `${file.name}:${sheetName}:${row.__sheetRowNumber}:${number || siteIdRaw || siteNameRaw || rows.length}`,
        file: file.name,
        sheetName,
        sheetRowNumber: row.__sheetRowNumber,
        number,
        company: finalCompany,
        siteId: normalizeSiteKey(siteIdRaw) || towerRef?.siteKey || '',
        siteName: String(siteNameRaw || towerRef?.siteName || '').trim(),
        source: hasDirectCoords
          ? (towerRef
              ? `إحداثيات مباشرة من الملف + مرجع الأبراج (${towerRef.matchedBy === 'siteId' ? 'Site ID' : 'اسم البرج/CellName'})`
              : 'إحداثيات مباشرة من الملف')
          : (towerRef ? `مرجع الأبراج (${towerRef.matchedBy === 'siteId' ? 'Site ID' : 'اسم البرج/CellName'})` : 'بدون إحداثيات'),
        sector: sectorValue,
        sectorSource,
        bore: towerRef?.bore || '',
        azimuth: towerRef?.azimuth || '',
        lat,
        lon,
        time: parsedDate,
        timeLabel: parsedDate ? formatDateTime(parsedDate) : (String(firstNonEmptyValue(row, aliasGroups.time) || '').trim() || '-'),
        status,
        referenceStatus,
        isFromTowerReference: !!towerRef,
        isNewTowerCandidate: !towerRef && hasDirectCoords && hasTowerIdentity
      });
    }
  }
  if(!rows.length) throw new Error(`تعذر العثور على صف العناوين في ملف الموقع الآني: ${file.name}`);
  return rows;
}
function renderCurrentLocationTable(){
  const tbody = el('currentLocationTbody');
  const summary = el('currentLocationSummary');
  if(!tbody || !summary) return;
  const rows = state.currentLocationRows || [];
  const validCount = rows.filter(row => isValidMapCoordinate(row.lat, row.lon)).length;
  const referenceCount = rows.filter(row => row.isFromTowerReference).length;
  const candidateCount = rows.filter(row => row.isNewTowerCandidate).length;
  summary.textContent = rows.length
    ? `تمت قراءة ${rows.length} سجل موقع آني. السجلات ذات الإحداثيات الصالحة: ${validCount}. المطابق من مرجع الأبراج: ${referenceCount}. الأبراج الجديدة المرشحة للإضافة: ${candidateCount}.`
    : 'ارفع ملف الموقع الآني، ويمكن أن يحتوي على Site ID أو اسم البرج فقط، أو على إحداثيات مباشرة.';
  tbody.innerHTML = rows.map((row, index) => `
    <tr>
      <td>${row.number ? renderProfileNumberChip(row.number, true) : '-'}</td>
      <td>${row.company || '-'}</td>
      <td>${row.siteId || '-'}</td>
      <td>${row.siteName || '-'}</td>
      <td>${row.source}</td>
      <td>${row.sector || '-'}${row.sectorSource && row.sectorSource !== '-' ? `<div class="small">${row.sectorSource}</div>` : ''}</td>
      <td>${row.lat != null ? Number(row.lat).toFixed(6) : '-'}</td>
      <td>${row.lon != null ? Number(row.lon).toFixed(6) : '-'}</td>
      <td>${row.referenceStatus || '-'}</td>
      <td>${row.status}</td>
      <td><button class="ghost" onclick="showCurrentLocationRowOnMap(${index})">عرض</button></td>
    </tr>
  `).join('') || '<tr><td colspan="11">لا توجد نتائج للموقع الآني.</td></tr>';
}
function exportCurrentLocationCandidates(){
  const rows = (state.currentLocationRows || []).filter(row => row.isNewTowerCandidate);
  if(!rows.length){
    setStatus('لا توجد أبراج جديدة مرشحة للإضافة حاليا.', 'muted');
    return;
  }
  const sheetRows = rows.map(row => ({
    الرقم: row.number || '',
    الشركة: row.company || '',
    Site_ID: row.siteId || '',
    اسم_البرج: row.siteName || '',
    خط_العرض: row.lat ?? '',
    خط_الطول: row.lon ?? '',
    السكتر: row.sector || '',
    المصدر: row.source || '',
    ملاحظة: 'برج جديد غير موجود في مرجع الأبراج'
  }));
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(sheetRows), 'New_Tower_Candidates');
  XLSX.writeFile(wb, 'current_location_new_towers.xlsx');
  setStatus(`تم تصدير ${rows.length} برج/موقع جديد مرشح للإضافة إلى Excel.`, 'success');
}
async function ensureTowerReferencesForCurrentLocation(companyMode = 'auto'){
  const zainFiles = getFiles('zainTowerFiles');
  const asiaFiles = getFiles('asiaTowerFiles');
  const wantsZain = companyMode === 'auto' || companyMode === 'زين';
  const wantsAsia = companyMode === 'auto' || companyMode === 'آسيا سيل';
  if(wantsZain){
    state.zainTowerMap = new Map();
    if(zainFiles.length){
      for(const file of zainFiles){
        mergeTowerMaps(state.zainTowerMap, await parseZainTowerFile(file));
      }
    }
  }
  if(wantsAsia){
    state.asiaTowerMap = new Map();
    state.asiaTowerBySiteKey = new Map();
    state.asiaTowerByName = new Map();
    if(asiaFiles.length){
      for(const file of asiaFiles){
        mergeTowerMaps(state.asiaTowerMap, await parseAsiaTowerFile(file));
      }
    }
    rebuildAsiaTowerIndexes();
  }
}
function renderCurrentLocationMap(rows = state.currentLocationRows){
  const validRows = (rows || []).filter(row => isValidMapCoordinate(row.lat, row.lon));
  if(!validRows.length){
    initializeBaseMap('لا توجد نتائج موقع آني ذات إحداثيات صالحة للعرض على الخريطة.');
    return;
  }
  state.lastMapScenario = {
    mode: 'currentLocation',
    rows: validRows.map(row => ({
      number: row.number,
      company: row.company,
      siteId: row.siteId,
      siteName: row.siteName,
      source: row.source,
      sector: row.sector,
      bore: row.bore,
      azimuth: row.azimuth,
      lat: row.lat,
      lon: row.lon,
      timeLabel: row.timeLabel
    }))
  };
  const map = ensureMap();
  if(!map) return;
  const bounds = [];
  validRows.forEach((row, index) => {
    const point = offsetDisplayPoint(row.lat, row.lon, index);
    bounds.push(point);
    const color = markerColor(row.company);
    const marker = L.circleMarker(point, {
      radius: 9,
      color: color.stroke,
      weight: 2,
      fillColor: color.fill,
      fillOpacity: 1
    }).addTo(map).bindPopup(buildMapPopupHtml({
      title: 'الموقع الآني',
      company: row.company,
      number: row.number || row.siteId || row.siteName || 'غير معنون',
      location: row.siteName || row.source,
      siteId: row.siteId,
      bore: row.bore || '',
      azimuth: row.azimuth || '',
      timeLabel: row.timeLabel || '',
      lat: row.lat,
      lon: row.lon
    }));
    attachMarkerLabel(marker, row.number || row.siteId || `برج ${index + 1}`);
    renderBoreIndicator(map, point[0], point[1], row.bore || row.azimuth || row.sector || '', color.fill, row.company || '');
  });
  const preserved = applyMapViewOverride(map);
  if(!preserved){
    map.fitBounds(bounds, {padding: [24, 24]});
    setTimeout(() => {
      try{ map.invalidateSize(); }catch(e){}
    }, 120);
  }
  el('unifiedMapNote').textContent = `عرض ${validRows.length} سجل من نتائج الموقع الآني على الخريطة.${validRows.some(row => String(row.bore || row.azimuth || row.sector || '').trim()) ? ' تم إظهار اتجاه السكتر عند توفره.' : ''}`;
  el('unifiedMap')?.scrollIntoView({behavior: 'smooth', block: 'center'});
}
function clearCurrentLocationResults(){
  state.currentLocationRows = [];
  renderCurrentLocationTable();
  if(state.lastMapScenario?.mode === 'currentLocation'){
    restoreIndependentMapLayersOrClear();
  }
  setStatus('تم تصفير نتائج التحديث الآني وإزالة طبقتها من الخريطة.', 'success');
}
async function runCurrentLocationAnalysis(){
  try{
    const file = dom.currentLocationFile?.files?.[0];
    if(!file) throw new Error('اختر ملف الموقع الآني أولًا.');
    const companyMode = String(dom.currentLocationCompanyMode?.value || 'auto');
    setStatus('جار تحليل ملف الموقع الآني...', 'warn');
    await ensureTowerReferencesForCurrentLocation(companyMode);
    state.currentLocationRows = await parseCurrentLocationFile(file, companyMode);
    renderCurrentLocationTable();
    const matched = state.currentLocationRows.filter(row => row.isFromTowerReference).length;
    const candidates = state.currentLocationRows.filter(row => row.isNewTowerCandidate).length;
    setStatus(`تم تحليل ملف الموقع الآني بنجاح. عدد السجلات: ${state.currentLocationRows.length}. من مرجع الأبراج: ${matched}. أبراج جديدة مرشحة للإضافة: ${candidates}.`, 'success');
  }catch(error){
    setStatus(error.message || String(error), 'error');
  }
}
function showCurrentLocationRowOnMap(index){
  const row = state.currentLocationRows[index];
  if(!row) return;
  renderCurrentLocationMap([row]);
}
function normalizeMilitaryCoordText(value){
  let text = String(value ?? '').trim();
  if(!text) return '';
  const arabicDigits = '٠١٢٣٤٥٦٧٨٩';
  text = text.replace(/[٠-٩]/g, d => String(arabicDigits.indexOf(d)));
  text = text.replace(/[^\w\s]/g, ' ');
  text = text.replace(/\s+/g, ' ').trim().toUpperCase();
  const compact = text.replace(/\s+/g, '');
  const packed = compact.match(/^(\d{1,2})([C-HJ-NP-X])([A-HJ-NP-Z]{2})(\d+)$/i);
  if(packed){
    const zone = packed[1];
    const band = packed[2];
    const square = packed[3];
    const digits = packed[4];
    const half = Math.floor(digits.length / 2);
    if(half > 0 && digits.length % 2 === 0){
      return `${zone}${band} ${square} ${digits.slice(0, half)} ${digits.slice(half)}`;
    }
  }
  const spaced = text.match(/^(\d{1,2})([C-HJ-NP-X])\s*([A-HJ-NP-Z]{2})\s*(\d+)\s+(\d+)$/i);
  if(spaced){
    return `${spaced[1]}${spaced[2]} ${spaced[3]} ${spaced[4]} ${spaced[5]}`.toUpperCase();
  }
  return text;
}
function buildMilitaryCoordCandidates(value){
  const normalized = normalizeMilitaryCoordText(value);
  if(!normalized) return [];
  const candidates = [];
  const push = v => {
    const text = String(v || '').trim();
    if(text && !candidates.includes(text)) candidates.push(text);
  };
  push(normalized);
  push(normalized.replace(/\s+/g, ''));
  const parts = normalized.split(/\s+/).filter(Boolean);
  if(parts.length >= 4){
    push(`${parts[0]}${parts[1]}${parts[2]}${parts[3]}`);
    push(`${parts[0]}${parts[1]} ${parts[2]}${parts[3]}`);
  }else if(parts.length === 3){
    push(`${parts[0]} ${parts[1]}${parts[2]}`);
  }
  return candidates;
}
function tryParseMilitaryCoord(value){
  if(typeof window.mgrs === 'undefined' || typeof window.mgrs.toPoint !== 'function'){
    throw new Error('مكتبة تحويل الإحداثيات العسكرية غير متاحة حاليا.');
  }
  const candidates = buildMilitaryCoordCandidates(value);
  let lastError = null;
  for(const candidate of candidates){
    try{
      const [lon, lat] = window.mgrs.toPoint(candidate);
      if(Number.isFinite(lat) && Number.isFinite(lon)){
        return {lat, lon, normalized: candidate, candidates};
      }
    }catch(error){
      lastError = error;
    }
  }
  return {lat: null, lon: null, normalized: candidates[0] || normalizeMilitaryCoordText(value), candidates, error: lastError};
}
async function inspectSurveillanceRouteFile(file){
  const rows = await readRawSheetRows(file);
  const headerIndex = findSurveillanceHeaderRow(rows);
  if(headerIndex === -1) throw new Error(`تعذر العثور على أعمدة الإحداثية العسكرية والوقت في ملف المسار: ${file.name}`);
  const headers = rows[headerIndex].map(normalizeHeader);
  const data = rows.slice(headerIndex + 1)
    .filter(row => row.some(value => String(value ?? '').trim() !== ''))
    .map((row, rowIndex) => {
      const obj = {};
      headers.forEach((header, index) => { obj[header] = row[index] ?? ''; });
      obj.__sheetRowNumber = headerIndex + rowIndex + 2;
      return obj;
    });
  if(typeof window.mgrs === 'undefined' || typeof window.mgrs.toPoint !== 'function'){
    throw new Error('مكتبة تحويل الإحداثيات العسكرية غير متاحة حاليا.');
  }
  const inspections = [];
  for(const row of data){
    const rawMgrsText = firstNonEmptyValue(row, ['MGRS', 'GRID', 'MILITARY', 'COORD', 'COORDINATE', 'MGRS_GRID', 'MIL_GRID', 'COORDINATES', 'الاحداثيات', 'الإحداثيات', 'احداثيات', 'الاحداثيات_العسكريه', 'الإحداثيات_العسكرية']);
    const cleanedMgrs = normalizeMilitaryCoordText(rawMgrsText);
    const rawTime = firstNonEmptyValue(row, ['DATETIME', 'DATE_TIME', 'TIMESTAMP', 'CAPTURE_TIME', 'DATE', 'TIME', 'الوقت', 'وقت', 'التوقيت']);
    const parsedTime = parseTimeOnlyValue(rawTime);
    const entry = {
      rowNumber: row.__sheetRowNumber,
      rawTime: String(rawTime ?? '').trim(),
      timeLabel: parsedTime?.label || '-',
      rawMgrs: String(rawMgrsText ?? '').trim(),
      cleanedMgrs,
      valid: false,
      note: ''
    };
    if(!entry.rawMgrs){
      entry.note = 'لا توجد إحداثية في هذا الصف.';
      inspections.push(entry);
      continue;
    }
    try{
      const parsed = tryParseMilitaryCoord(rawMgrsText);
      if(Number.isFinite(parsed.lat) && Number.isFinite(parsed.lon)){
        entry.valid = true;
        entry.cleanedMgrs = parsed.normalized || cleanedMgrs;
        entry.note = `${parsed.lat.toFixed(6)}, ${parsed.lon.toFixed(6)}`;
      }else{
        entry.note = 'صيغة غير صالحة أو مربع MGRS غير قابل للتحويل.';
      }
    }catch(error){
      entry.note = 'صيغة غير صالحة أو مربع MGRS غير قابل للتحويل.';
    }
    inspections.push(entry);
  }
  return inspections;
}
async function parseSurveillanceRouteFile(file){
  const rows = await readRawSheetRows(file);
  const headerIndex = findSurveillanceHeaderRow(rows);
  if(headerIndex === -1) throw new Error(`تعذر العثور على أعمدة الإحداثية العسكرية والوقت في ملف المسار: ${file.name}`);
  const headers = rows[headerIndex].map(normalizeHeader);
  const data = rows.slice(headerIndex + 1)
    .filter(row => row.some(value => String(value ?? '').trim() !== ''))
    .map(row => {
      const obj = {};
      headers.forEach((header, index) => { obj[header] = row[index] ?? ''; });
      return obj;
    });
  if(typeof window.mgrs === 'undefined' || typeof window.mgrs.toPoint !== 'function'){
    throw new Error('مكتبة تحويل الإحداثيات العسكرية غير متاحة حاليا.');
  }
  const points = [];
  const invalidRows = [];
  for(let index = 0; index < data.length; index++){
    const row = data[index];
    const rawMgrsText = firstNonEmptyValue(row, ['MGRS', 'GRID', 'MILITARY', 'COORD', 'COORDINATE', 'MGRS_GRID', 'MIL_GRID', 'COORDINATES', 'الاحداثيات', 'الإحداثيات', 'احداثيات', 'الاحداثيات_العسكريه', 'الإحداثيات_العسكرية']);
    const mgrsText = normalizeMilitaryCoordText(rawMgrsText);
    if(!mgrsText) continue;
    const rawTime = firstNonEmptyValue(row, ['DATETIME', 'DATE_TIME', 'TIMESTAMP', 'CAPTURE_TIME', 'DATE', 'TIME', 'الوقت', 'وقت', 'التوقيت']);
    const parsedTime = parseTimeOnlyValue(rawTime);
    const dateTime = parseMaybeDate(firstNonEmptyValue(row, ['DATETIME', 'DATE_TIME', 'TIMESTAMP', 'CAPTURE_TIME']))
      || parseMaybeDate(`${firstNonEmptyValue(row, ['DATE'])} ${firstNonEmptyValue(row, ['TIME'])}`.trim())
      || parseMaybeDate(firstNonEmptyValue(row, ['DATE']));
    const label = String(firstNonEmptyValue(row, ['CAMERA', 'CAM', 'LOCATION', 'PLACE', 'POINT', 'DESCRIPTION', 'معلومات_الكامرا', 'معلومات_الكاميرا', 'الكامرا', 'الكاميرا', 'الوصف', 'موقع_الكامرا', 'موقع_الكاميرا']) || `كاميرا ${index + 1}`).trim();
    const parsedCoord = tryParseMilitaryCoord(rawMgrsText);
    const lon = parsedCoord.lon;
    const lat = parsedCoord.lat;
    if(!Number.isFinite(lat) || !Number.isFinite(lon)){
      invalidRows.push({rowNumber: index + 2, value: String(rawMgrsText || '').trim() || '-'});
      continue;
    }
    const effectiveMinutes = parsedTime?.minutes ?? (dateTime ? (dateTime.getHours() * 60 + dateTime.getMinutes()) : null);
    points.push({
      seq: index + 1,
      date: dateTime,
      timeMinutes: effectiveMinutes,
      timeLabel: parsedTime?.label ?? (dateTime ? formatClockMinutes(effectiveMinutes) : ''),
      label,
      mgrs: parsedCoord.normalized || mgrsText,
      lat,
      lon
    });
  }
  points.sort((a, b) => {
    const at = Number.isFinite(a.timeMinutes) ? a.timeMinutes : (a.date?.getTime?.() ?? Infinity);
    const bt = Number.isFinite(b.timeMinutes) ? b.timeMinutes : (b.date?.getTime?.() ?? Infinity);
    return at - bt || a.seq - b.seq;
  });
  return {
    points: points.map((point, index) => ({...point, seq: index + 1})),
    invalidRows
  };
}
async function classifyUploadedFile(file){
    const buf = await file.arrayBuffer();
    const wb = XLSX.read(buf, {type: 'array', cellDates: true});
  const headers = wb.SheetNames.flatMap(sheetName => {
    const sheet = wb.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(sheet, {header: 1, defval: ''});
    return rows.slice(0, 25).flat().map(normalizeHeader);
  });
  const fileName = normalizeLooseText(file.name);
  const has = value => headers.includes(normalizeHeader(value));
    if(has('CALLER_NUMBER') && has('CALL_INITIAL_TIME')) return 'asia_cdr';
    if(has('CALLING_IMEI') || has('CALLING IMEI') || has('CALLED_IMEI')) return 'zain_imei';
    if(has('CALL_LOCATION') && has('CALLING_NUMBER') && has('CALLED_NUMBER')) return 'zain_cdr';
    if((has('LAC_Cell ID/ECGI') || has('LAC_CELL_ID/ECGI')) && has('Site Name')) return 'zain_tower';
    const looksLikeAsiaTower =
      (has('SITE_ID') || has('SITEID') || has('SITENAME') || has('FULL_SITE_NAME') || has('FULLSITENAME')) &&
      (has('LAT') || has('LATITUDE') || has('LONGITUDE') || has('RFPLANLATITUDE')) &&
      (has('LONG') || has('LON') || has('LONGITUDE') || has('RFPLANLONGITUDE'));
    if(looksLikeAsiaTower){
      if(fileName.includes('asia') || fileName.includes('2g') || fileName.includes('3g') || fileName.includes('4g') || has('TECHNOLOGY') || has('AZIMUTH')) return 'asia_tower';
    }
    return '';
  }
function uniqueFiles(files){
  const seen = new Set();
  return files.filter(file => {
    const key = `${file.name}|${file.size}|${file.lastModified}`;
    if(seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
function uniqueLayeredFiles(entries){
  const seen = new Set();
  return entries.filter(entry => {
    const file = entry.file;
    const key = `${entry.layer}|${file.name}|${file.size}|${file.lastModified}`;
    if(seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
function mergeTowerMaps(target, incoming){
  for(const [key, value] of incoming) target.set(key, value);
}

async function analyzeFiles(){
  try{
    resetState(false);
    const primaryDataFiles = getFiles('allDataFiles').map(file => ({file, layer: 'primary'}));
    const secondaryDataFiles = getFiles('secondaryDataFiles').map(file => ({file, layer: 'secondary'}));
    const autoDataFiles = [...primaryDataFiles, ...secondaryDataFiles];
    const autoClassified = {zain_cdr: [], zain_imei: [], asia_cdr: [], zain_tower: [], asia_tower: []};
    for(const entry of autoDataFiles){
      const kind = await classifyUploadedFile(entry.file);
      if(kind) autoClassified[kind].push(entry);
    }
    const zainCdrFiles = uniqueLayeredFiles([...autoClassified.zain_cdr]);
    const zainImeiFiles = uniqueLayeredFiles([...autoClassified.zain_imei]);
    const asiaFiles = uniqueLayeredFiles([...autoClassified.asia_cdr]);
    const zainTowerFiles = uniqueFiles([...getFiles('zainTowerFiles'), ...autoClassified.zain_tower]);
    const asiaTowerFiles = uniqueFiles([...getFiles('asiaTowerFiles'), ...autoClassified.asia_tower]);
    const filesCount = zainCdrFiles.length + zainImeiFiles.length + asiaFiles.length + zainTowerFiles.length + asiaTowerFiles.length;
    if(!(zainCdrFiles.length + zainImeiFiles.length + asiaFiles.length)) throw new Error('اختر ملف CDR أو IMEI واحدا على الأقل.');

    dom.analyzeBtn.disabled = true;
    let processed = 0;
    const updateProgress = label => setStatus(`جار التحليل (${processed}/${filesCount}) ${label}`, 'warn');

    for(const file of zainTowerFiles){
      updateProgress(`تحميل مرجع أبراج زين: ${file.name}`);
      mergeTowerMaps(state.zainTowerMap, await parseZainTowerFile(file));
      state.fileMatches.push({file: file.name, company: 'زين', type: 'أبراج', subject: 'تم تحميل ملف الأبراج'});
      processed++;
      await yieldToUi();
    }
    for(const file of asiaTowerFiles){
      updateProgress(`تحميل مرجع أبراج آسيا سيل: ${file.name}`);
      mergeTowerMaps(state.asiaTowerMap, await parseAsiaTowerFile(file));
      state.fileMatches.push({file: file.name, company: 'آسيا سيل', type: 'أبراج', subject: 'تم تحميل ملف الأبراج'});
      processed++;
      await yieldToUi();
    }
    rebuildAsiaTowerIndexes();

    for(const entry of zainCdrFiles){
      const {file, layer} = entry;
      updateProgress(`قراءة ${getLayerLabel(layer)} ${file.name}`);
      const parsed = await parseSheetWithHeaders(file, ['DATE', 'CALL_TYPE', 'DURATION', 'CALLING_NUMBER', 'CALLED_NUMBER', 'CALL_LOCATION', 'SITE_ID', 'SPLIT']);
      const subject = detectZainSubject(parsed.metaRows, parsed.data, 'cdr', file.name);
      if(subject){
        const p = ensureProfile(subject, 'زين');
        tagProfileLayer(p, layer);
        p.sourceFiles.add(file.name);
        await processRowsInChunks(parsed.data, async row => {
          const dt = parseMaybeDate(row.DATE);
          const a = displayPhone(row.CALLING_NUMBER);
          const b = displayPhone(row.CALLED_NUMBER);
          const split = String(row.SPLIT || '').trim();
          const locationOwner = getZainLocationOwnerNumber(split, a, b);
          const subjectOwnsLocation = locationOwner === subject;
          const callerSideOther = (split === '2' || split === '3') && isRealPhone(a) && a !== subject;
          const siteId = normalizeSiteKey(row.SITE_ID);
          const tower = state.zainTowerMap.get(siteId);
          const callLocation = String(row.CALL_LOCATION || '').trim();
          const locValue = [callLocation, tower?.siteName || '', siteId].filter(Boolean).join(' | ');
          let other = '';
          if(a === subject) other = b;
          else if(b === subject) other = a;
          else if(split === '1' || split === '4') other = b;
          else if(split === '2' || split === '3') other = a;
          p.records++;
          addDateSpan(p, dt);
          addTimeBucket(p, dt);
          addContact(p, other);
          if(subjectOwnsLocation) p.zainSplitStats.ownerRows++;
          else if(locationOwner) p.zainSplitStats.otherRows++;
          if(callerSideOther){
            p.zainSplitStats.callerRows++;
            addZainCallerLocationEvent(p, {
              type: 'zain_caller',
              date: dt,
              file: file.name,
              callerNumber: a,
              location: locValue,
              siteId,
              callLocation,
              towerName: tower?.siteName || '',
              lat: tower?.lat ?? null,
              lon: tower?.lon ?? null,
              bore: tower?.bore ?? ''
            });
          }
          if(subjectOwnsLocation){
            addLocation(p, locValue);
            if(siteId) p.siteIds.add(siteId);
            if(callLocation) p.callLocations.add(normalizeLooseText(callLocation));
            if(callLocation) p.siteNames.add(normalizeLooseText(callLocation));
          }
          addEvent(p, {
            type: 'cdr',
            date: dt,
            file: file.name,
            location: subjectOwnsLocation ? locValue : '',
            siteId: subjectOwnsLocation ? siteId : '',
            callLocation: subjectOwnsLocation ? callLocation : '',
            towerName: subjectOwnsLocation ? (tower?.siteName || '') : '',
            lat: subjectOwnsLocation ? (tower?.lat ?? null) : null,
            lon: subjectOwnsLocation ? (tower?.lon ?? null) : null,
            bore: subjectOwnsLocation ? (tower?.bore ?? '') : '',
            other
          });
          if(subjectOwnsLocation && tower?.lat != null && tower?.lon != null) state.diagnostics.zainEventsWithCoords++;
          else if(subjectOwnsLocation) state.diagnostics.zainEventsWithoutCoords++;
        }, {
          chunkSize: 350,
          onProgress: (done, total) => updateProgress(`قراءة ${getLayerLabel(layer)} ${file.name} (${done}/${total})`)
        });
        state.fileMatches.push({file: file.name, company: 'زين', type: 'CDR', subject, layer: getLayerLabel(layer)});
      }else state.fileMatches.push({file: file.name, company: 'زين', type: 'CDR', subject: 'غير مستخرج', layer: getLayerLabel(layer)});
      processed++;
      await yieldToUi();
    }

    for(const entry of zainImeiFiles){
      const {file, layer} = entry;
      updateProgress(`قراءة ${getLayerLabel(layer)} ${file.name}`);
      const parsed = await parseSheetWithHeaders(file, ['DATE', 'CALLING_NUMBER', 'CALLED_NUMBER', 'CALLING_IMEI', 'CALLED_IMEI', 'CALLING IMEI', 'CALLED IMEI']);
      const subject = detectZainSubject(parsed.metaRows, parsed.data, 'imei', file.name);
      if(subject){
        const p = ensureProfile(subject, 'زين');
        tagProfileLayer(p, layer);
        p.sourceFiles.add(file.name);
        await processRowsInChunks(parsed.data, async row => {
          const dt = parseMaybeDate(row.DATE);
          const a = displayPhone(row.CALLING_NUMBER);
          const b = displayPhone(row.CALLED_NUMBER);
          const ai = row.CALLING_IMEI || row['CALLING IMEI'];
          const bi = row.CALLED_IMEI || row['CALLED IMEI'];
          p.records++;
          addDateSpan(p, dt);
          addTimeBucket(p, dt);
          if(a === subject){ addImei(p, ai); addContact(p, b); addEvent(p, {type: 'imei', date: dt, file: file.name, imei: onlyDigits(ai), other: b}); }
          if(b === subject){ addImei(p, bi); addContact(p, a); addEvent(p, {type: 'imei', date: dt, file: file.name, imei: onlyDigits(bi), other: a}); }
        }, {
          chunkSize: 400,
          onProgress: (done, total) => updateProgress(`قراءة ${getLayerLabel(layer)} ${file.name} (${done}/${total})`)
        });
        state.fileMatches.push({file: file.name, company: 'زين', type: 'IMEI', subject, layer: getLayerLabel(layer)});
      }else state.fileMatches.push({file: file.name, company: 'زين', type: 'IMEI', subject: 'غير مستخرج', layer: getLayerLabel(layer)});
      processed++;
      await yieldToUi();
    }

    for(const entry of asiaFiles){
      const {file, layer} = entry;
      updateProgress(`قراءة ${getLayerLabel(layer)} ${file.name}`);
      const parsedSheets = await parseWorkbookSheetsWithHeaders(file, ['E_REPORT', 'CALLER_NUMBER', 'CALLED_NUMBER', 'CALL_INITIAL_TIME', 'SITE_NAME', 'SITE_ID', 'CHARGED_MOBILE_USER_IMEI', 'LAT', 'LONG']);
      let extractedAny = false;
      for(const parsed of parsedSheets){
        const subject = detectAsiaSubject(parsed.data, `${file.name} ${parsed.sheetName}`);
        const sourceLabel = `${file.name} / ${parsed.sheetName}`;
        if(subject){
          extractedAny = true;
          const p = ensureProfile(subject, 'آسيا سيل');
          tagProfileLayer(p, layer);
          p.sourceFiles.add(sourceLabel);
          await processRowsInChunks(parsed.data, async row => {
            const dt = parseMaybeDate(row.CALL_INITIAL_TIME);
            const a = displayPhone(row.CALLER_NUMBER);
            const b = displayPhone(row.CALLED_NUMBER);
            const siteId = normalizeSiteKey(row.SITE_ID);
            const rowSiteName = String(row.SITE_NAME || '').trim();
            const towerRef = findTowerReferenceByText('آسيا سيل', siteId, rowSiteName);
            const siteName = String(rowSiteName || towerRef?.siteName || '').trim();
            const coords = normalizeCoordinatePair(
              row.LAT ?? row.LATITUDE ?? row.SITE_LAT ?? row.Y ?? towerRef?.lat ?? null,
              row.LONG ?? row.LON ?? row.LONGITUDE ?? row.SITE_LON ?? row.X ?? towerRef?.lon ?? null
            );
            const lat = coords.lat ?? null;
            const lon = coords.lon ?? null;
            const imei = onlyDigits(row.CHARGED_MOBILE_USER_IMEI);
            const locValue = [siteName, siteId].filter(Boolean).join(' | ');
            let other = '';
            if(a === subject) other = b;
            else if(b === subject) other = a;
            p.records++;
            addDateSpan(p, dt);
            addTimeBucket(p, dt);
            addLocation(p, locValue);
            if(siteId) p.siteIds.add(siteId);
            if(siteName) p.callLocations.add(normalizeLooseText(siteName));
            if(siteName) p.siteNames.add(normalizeLooseText(siteName));
            if(a === subject || b === subject) addImei(p, imei);
            addContact(p, other);
            addEvent(p, {type: 'asia', date: dt, file: sourceLabel, location: locValue, siteId, siteName, lat, lon, imei, other, azimuth: towerRef?.azimuth ?? ''});
            if(lat != null && lon != null) state.diagnostics.asiaEventsWithCoords++;
            else state.diagnostics.asiaEventsWithoutCoords++;
          }, {
            chunkSize: 350,
            onProgress: (done, total) => updateProgress(`قراءة ${getLayerLabel(layer)} ${sourceLabel} (${done}/${total})`)
          });
          state.fileMatches.push({file: sourceLabel, company: 'آسيا سيل', type: 'CDR', subject, layer: getLayerLabel(layer)});
        }else{
          state.fileMatches.push({file: sourceLabel, company: 'آسيا سيل', type: 'CDR', subject: 'غير مستخرج', layer: getLayerLabel(layer)});
        }
      }
      if(!extractedAny && !parsedSheets.length){
        state.fileMatches.push({file: file.name, company: 'آسيا سيل', type: 'CDR', subject: 'غير مستخرج', layer: getLayerLabel(layer)});
      }
      processed++;
      await yieldToUi();
    }

    setStatus('جار بناء النتائج التحليلية...', 'warn');
    buildPairResults();
    await renderAll();
    setStatus(`تم التحليل بنجاح. زين بإحداثيات: ${state.diagnostics.zainEventsWithCoords} | آسيا بإحداثيات: ${state.diagnostics.asiaEventsWithCoords}`, 'success');
  }catch(error){
    setStatus(error.message || String(error), 'error');
  }finally{
    dom.analyzeBtn.disabled = false;
  }
}

function getDangerImeiRows(){
  const usage = new Map();
  const threshold = Math.max(2, Number(el('dangerImeiThreshold').value || 3));
  for(const profile of state.profiles.values()){
    for(const imei of profile.imeis){
      if(!usage.has(imei)) usage.set(imei, new Set());
      usage.get(imei).add(profile.number);
    }
  }
  return [...usage.entries()].map(([imei, numbers]) => ({imei, numbers: [...numbers].sort(), count: numbers.size})).filter(row => row.count >= threshold).sort((a, b) => b.count - a.count || a.imei.localeCompare(b.imei));
}

function getSharedImeiRows(){
  const usage = new Map();
  const threshold = Math.max(2, Number(el('dangerImeiThreshold')?.value || 3));
  for(const profile of state.profiles.values()){
    for(const imei of (profile.imeis || [])){
      if(!usage.has(imei)) usage.set(imei, new Set());
      usage.get(imei).add(profile.number);
    }
  }
  return [...usage.entries()]
    .map(([imei, numbers]) => ({imei, numbers: [...numbers].sort(), count: numbers.size}))
    .filter(row => row.count >= 2)
    .sort((a, b) => b.count - a.count || a.imei.localeCompare(b.imei))
    .map(row => ({
      ...row,
      isDanger: row.count >= threshold
    }));
}

function computeRiskScores(){
  const dangerMap = new Map(getDangerImeiRows().map(row => [row.imei, row.count]));
  const pairByNumber = new Map();
  for(const pair of state.pairResults){
    if(!pairByNumber.has(pair.a)) pairByNumber.set(pair.a, []);
    if(!pairByNumber.has(pair.b)) pairByNumber.set(pair.b, []);
    pairByNumber.get(pair.a).push(pair);
    pairByNumber.get(pair.b).push(pair);
  }
  state.riskScores = new Map();
  for(const profile of state.profiles.values()){
    const relatedPairs = pairByNumber.get(profile.number) || [];
    const maxPairScore = relatedPairs.length ? Math.max(...relatedPairs.map(row => row.score || 0)) : 0;
    const strongLinks = relatedPairs.filter(row => (row.score || 0) >= 50).length;
    const dangerousImeiCounts = [...(profile.imeis || [])].map(imei => dangerMap.get(imei) || 0).filter(Boolean);
    const recordsScore = Math.min(20, Math.round((profile.records || 0) / 400));
    const contactsScore = Math.min(15, (profile.contacts?.size || 0) * 2);
    const imeiScore = Math.min(12, (profile.imeis?.size || 0) * 3);
    const pairScore = Math.min(22, Math.round(maxPairScore * 0.22) + strongLinks * 2);
    const dangerScore = Math.min(24, dangerousImeiCounts.reduce((sum, count) => sum + Math.max(4, (count - 1) * 3), 0));
    const spreadScore = Math.min(7, Math.max(0, (profile.locations?.size || 0) - 2));
    const score = Math.min(100, recordsScore + contactsScore + imeiScore + pairScore + dangerScore + spreadScore);
    const reasons = [];
    if(profile.records >= 1000) reasons.push(`نشاط مرتفع (${profile.records} سجل)`);
    if((profile.contacts?.size || 0) >= 5) reasons.push(`${profile.contacts.size} جهة اتصال`);
    if((profile.imeis?.size || 0) >= 2) reasons.push(`${profile.imeis.size} IMEI`);
    if(dangerousImeiCounts.length) reasons.push(`${dangerousImeiCounts.length} IMEI خطيرة`);
    if(maxPairScore >= 50) reasons.push(`ارتباط قوي حتى ${maxPairScore}/100`);
    if((profile.locations?.size || 0) >= 4) reasons.push(`${profile.locations.size} مواقع`);
    if(!reasons.length) reasons.push('نشاط اعتيادي');
    state.riskScores.set(profile.number, {
      number: profile.number,
      company: profile.company,
      layer: getProfileLayerLabel(profile),
      score,
      level: score >= 80 ? 'عال جدا' : score >= 60 ? 'عال' : score >= 40 ? 'متوسط' : 'منخفض',
      reasons
    });
  }
}
function computeCommunities(){
  const adjacency = new Map();
  for(const profile of state.profiles.values()) adjacency.set(profile.number, new Set());
  for(const pair of state.pairResults){
    if(!adjacency.has(pair.a)) adjacency.set(pair.a, new Set());
    if(!adjacency.has(pair.b)) adjacency.set(pair.b, new Set());
    adjacency.get(pair.a).add(pair.b);
    adjacency.get(pair.b).add(pair.a);
  }
  const visited = new Set();
  const rawCommunities = [];
  for(const number of adjacency.keys()){
    if(visited.has(number)) continue;
    const stack = [number];
    const members = [];
    visited.add(number);
    while(stack.length){
      const current = stack.pop();
      members.push(current);
      for(const next of adjacency.get(current) || []){
        if(visited.has(next)) continue;
        visited.add(next);
        stack.push(next);
      }
    }
    rawCommunities.push(members.sort());
  }
  rawCommunities.sort((a, b) => b.length - a.length || a[0].localeCompare(b[0]));
  const pairLookup = new Map();
  for(const pair of state.pairResults){
    pairLookup.set(`${pair.a}|${pair.b}`, pair.score || 0);
    pairLookup.set(`${pair.b}|${pair.a}`, pair.score || 0);
  }
  state.communities = rawCommunities.map((members, index) => {
    const risks = members.map(number => state.riskScores.get(number)?.score || 0);
    let strengthTotal = 0;
    let linkCount = 0;
    for(let i = 0; i < members.length; i++){
      for(let j = i + 1; j < members.length; j++){
        const score = pairLookup.get(`${members[i]}|${members[j]}`) || 0;
        if(score){
          strengthTotal += score;
          linkCount++;
        }
      }
    }
    const topNumber = [...members].sort((a, b) => (state.riskScores.get(b)?.score || 0) - (state.riskScores.get(a)?.score || 0) || a.localeCompare(b))[0] || '';
    return {
      id: `community-${index + 1}`,
      index,
      label: `C${index + 1}`,
      size: members.length,
      members,
      topNumber,
      avgRisk: risks.length ? Math.round(risks.reduce((sum, value) => sum + value, 0) / risks.length) : 0,
      avgLinkStrength: linkCount ? Math.round(strengthTotal / linkCount) : 0
    };
  });
  state.communityByNumber = new Map();
  state.communities.forEach(community => {
    community.members.forEach(number => state.communityByNumber.set(number, community));
  });
}

function buildPairResults(){
  const arr = [...state.profiles.values()];
  const useLocations = el('useLocations').checked;
  const useContacts = el('useContacts').checked;
  const useTime = el('useTime').checked;
  state.pairResults = [];
  for(let i = 0; i < arr.length; i++){
    for(let j = i + 1; j < arr.length; j++){
      const A = arr[i], B = arr[j];
      const sharedImei = intersectionValues(A.imeis, B.imeis);
      const sharedLoc = useLocations ? intersectionValues(A.locations, B.locations) : [];
      const sharedContacts = useContacts ? intersectionValues(A.contacts, B.contacts) : [];
      const sharedTime = useTime ? intersectionValues(A.timeBuckets, B.timeBuckets) : [];
      let score = 0;
      if(sharedImei.length) score += 40 + Math.min(20, (sharedImei.length - 1) * 10);
      if(sharedLoc.length) score += Math.min(20, sharedLoc.length * 3);
      if(sharedContacts.length) score += Math.min(20, sharedContacts.length * 2);
      if(sharedTime.length) score += Math.min(20, sharedTime.length * 2);
      if(score < 20) continue;
      state.pairResults.push({a: A.number, b: B.number, score, label: score >= 80 ? 'قوي جدا' : score >= 50 ? 'قوي' : score >= 30 ? 'متوسط' : 'ضعيف', sharedImei, sharedLoc, sharedContacts, sharedTime});
    }
  }
  state.pairResults.sort((x, y) => y.score - x.score || x.a.localeCompare(y.a));
  computeRiskScores();
  computeCommunities();
}

async function renderAll(){
  renderStats();
  renderFileMatches();
  renderDebugProfiles();
  renderNumbersTable();
  renderTargetSelectors();
  renderCommunityFilterOptions();
  renderLinksTable();
  renderRiskScoresTable();
  renderCommunitiesTable();
  renderDangerImeiTable();
  renderSharedImeiTable();
  await renderLocationTimeTable();
  await renderZainIntersectionTable();
  await renderAsiaIntersectionTable();
  await renderCrossIntersectionTable();
  renderGraph();
  if(!el('caseSummaryPanel')?.classList.contains('hidden')) renderCaseSummaryPanel();
}

function renderStats(){
  const danger = getDangerImeiRows();
  const uniqueImei = new Set();
  for(const p of state.profiles.values()) for(const i of p.imeis) uniqueImei.add(i);
  const primaryCount = [...state.profiles.values()].filter(p => p.caseLayers.has('primary') && !p.caseLayers.has('secondary')).length;
  const secondaryCount = [...state.profiles.values()].filter(p => p.caseLayers.has('secondary') && !p.caseLayers.has('primary')).length;
  const mixedCount = [...state.profiles.values()].filter(p => p.caseLayers.has('primary') && p.caseLayers.has('secondary')).length;
  const highRiskCount = [...state.riskScores.values()].filter(row => row.score >= 60).length;
  const items = [['الملفات المحللة', state.fileMatches.length], ['الأرقام المستهدفة', state.profiles.size], ['رئيسية فقط', primaryCount], ['ثانوية فقط', secondaryCount], ['رئيسية + ثانوية', mixedCount], ['IMEI الفريدة', uniqueImei.size], ['روابط الأرقام', state.pairResults.length], ['IMEI الخطيرة', danger.length], ['أرقام عالية المخاطر', highRiskCount], ['أبراج زين', state.zainTowerMap.size], ['أبراج آسيا سيل', state.asiaTowerMap.size], ['أحداث زين بإحداثيات', state.diagnostics.zainEventsWithCoords], ['أحداث آسيا بإحداثيات', state.diagnostics.asiaEventsWithCoords]];
  el('stats').innerHTML = items.map(([label, value]) => `<div class="stat-card"><div class="value">${value}</div><div class="label">${label}</div></div>`).join('');
}
function renderFileMatches(){
  el('fileMatches').innerHTML = state.fileMatches.length ? state.fileMatches.map(x => `<div><strong>${x.file}</strong> - ${x.layer ? x.layer + ' - ' : ''}${x.company} - ${x.type} - ${x.subject}</div>`).join('') : 'لا توجد ملفات.';
}
function renderDebugProfiles(){
  const rows = [...state.profiles.values()].sort((a, b) => a.number.localeCompare(b.number));
  el('debugProfiles').innerHTML = rows.length ? rows.map(p => {
    const zainDiag = p.company === 'زين'
      ? `<br>تشخيص Split زين: موقع الهدف ${p.zainSplitStats.ownerRows} | موقع للطرف الآخر ${p.zainSplitStats.otherRows} | مواقع متصلين قابلة للفحص ${p.zainCallerLocationEvents.length}`
      : '';
    return `<div><strong>${p.number}</strong> - ${p.company} - ${getProfileLayerLabel(p)}<br>الملفات: ${[...p.sourceFiles].join(' | ') || '-'}<br>IMEI: ${shortJoin([...p.imeis], 8)}<br>المواقع: ${shortJoin([...p.locations], 5)}${zainDiag}</div>`;
  }).join('<hr>') : 'لا توجد بيانات.';
}
function renderNumbersTable(){
  const rows = [...state.profiles.values()].sort((a, b) => b.records - a.records || a.number.localeCompare(b.number));
  const imeiUsage = new Map();
  for(const profile of state.profiles.values()) for(const imei of profile.imeis){ if(!imeiUsage.has(imei)) imeiUsage.set(imei, new Set()); imeiUsage.get(imei).add(profile.number); }
  el('numbersTbody').innerHTML = rows.map(p => `<tr><td>${renderProfileNumberChip(p.number, false)}</td><td>${getProfileLayerLabel(p)}</td><td>${p.company}</td><td>${p.sourceFiles.size}</td><td>${p.records}</td><td>${[...p.imeis].slice(0, 6).map(imei => renderImeiChip(imei, (imeiUsage.get(imei)?.size || 0) > 1)).join(' ') || '-'}</td><td>${shortJoin([...p.locations], 4)}</td><td>${p.contacts.size}</td><td>${formatDateTime(p.first)}</td><td>${formatDateTime(p.last)}</td></tr>`).join('') || '<tr><td colspan="10">لا توجد بيانات.</td></tr>';
}
function renderLinksTable(){
  el('linksTbody').innerHTML = state.pairResults.map(r => `<tr><td><button class="ghost" onclick="focusNumberInGraph('${r.a}')">${renderProfileNumberChip(r.a, true)}</button></td><td><button class="ghost" onclick="focusNumberInGraph('${r.b}')">${renderProfileNumberChip(r.b, true)}</button></td><td>${r.score}/100</td><td>${scoreBadge(r.score)}</td><td>${r.sharedImei.slice(0, 6).map(imei => renderImeiChip(imei, true)).join(' ') || '-'}</td><td>${shortJoin(r.sharedLoc, 4)}</td><td>${r.sharedContacts.length || '-'}</td><td>${r.sharedTime.length || '-'}</td></tr>`).join('') || '<tr><td colspan="8">لا توجد روابط.</td></tr>';
}
function renderRiskScoresTable(){
  const rows = [...state.riskScores.values()].sort((a, b) => b.score - a.score || a.number.localeCompare(b.number));
  el('riskScoresTbody').innerHTML = rows.map(row => `<tr><td><button class="ghost" onclick="focusNumberInGraph('${row.number}')">${renderProfileNumberChip(row.number, row.score >= 60)}</button></td><td>${row.layer}</td><td>${row.company}</td><td>${row.score}/100</td><td>${riskBadge(row.score)}</td><td>${row.reasons.join(' | ')}</td></tr>`).join('') || '<tr><td colspan="6">لا توجد درجات مخاطر حاليا.</td></tr>';
}
function renderCommunityFilterOptions(){
  const select = el('communityFilter');
  if(!select) return;
  const current = select.value;
  select.innerHTML = `<option value="">كل المجتمعات</option>${state.communities.map(community => `<option value="${community.id}">${community.label} - ${community.size} رقم</option>`).join('')}`;
  if(current && state.communities.some(community => community.id === current)) select.value = current;
}
function renderCommunitiesTable(){
  const tbody = el('communitiesTbody');
  if(!tbody) return;
  tbody.innerHTML = state.communities.map(community => `
    <tr>
      <td>${communityBadge(community.index)}</td>
      <td>${community.size}</td>
      <td>${community.avgRisk}/100</td>
      <td><button class="ghost" onclick="focusNumberInGraph('${community.topNumber}')">${renderProfileNumberChip(community.topNumber, true)}</button></td>
      <td>${community.members.slice(0, 8).map(number => renderProfileNumberChip(number, true)).join(' ') || '-'}</td>
      <td><button class="ghost" onclick="filterGraphByCommunity('${community.id}')">عرض في الرسم</button></td>
    </tr>
  `).join('') || '<tr><td colspan="6">لا توجد مجتمعات مكتشفة حاليا.</td></tr>';
}
function renderDangerImeiTable(){
  const rows = getDangerImeiRows();
  el('dangerImeiTbody').innerHTML = rows.map(r => `<tr><td>${renderImeiChip(r.imei, true)}</td><td>${r.count}</td><td>${r.numbers.map(number => renderProfileNumberChip(number, true)).join(' | ')}</td><td>${r.count >= 5 ? 'عال جدا' : r.count >= 4 ? 'عال' : 'متوسط'}</td></tr>`).join('') || '<tr><td colspan="4">لا توجد IMEI خطيرة.</td></tr>';
}

function renderSharedImeiTable(){
  const rows = getSharedImeiRows();
  el('sharedImeiTbody').innerHTML = rows.map(r => `<tr><td>${renderImeiChip(r.imei, true)}</td><td>${r.count}</td><td>${r.numbers.map(number => renderProfileNumberChip(number, true)).join(' | ')}</td><td>${r.isDanger ? 'خطيرة وفق العتبة الحالية' : 'مشتركة فقط'}</td></tr>`).join('') || '<tr><td colspan="4">لا توجد IMEI مشتركة بين رقمين أو أكثر.</td></tr>';
}

async function renderLocationTimeTable(){
  const filter = normalizeLocationText(el('locationMatchFilter').value || '');
  const windowMs = Math.max(1, Number(el('timeWindowMin').value || 30)) * 60000;
  const groups = new Map();
  for(const profile of state.profiles.values()){
    for(const ev of profile.events){
      if(ev.ts === null || !ev.__locationKey) continue;
      if(filter && !ev.__locationKey.includes(filter) && !normalizeLocationText(ev.__locationLabel).includes(filter)) continue;
      if(!groups.has(ev.__locationKey)) groups.set(ev.__locationKey, {label: ev.__locationLabel, items: new Map()});
      const bucket = groups.get(ev.__locationKey).items;
      if(!bucket.has(profile.number)) bucket.set(profile.number, []);
      bucket.get(profile.number).push(ev);
    }
  }
  const rows = [];
  for(const group of groups.values()){
    const numbers = [...group.items.keys()].sort();
    for(let i = 0; i < numbers.length; i++){
      for(let j = i + 1; j < numbers.length; j++){
        const a = numbers[i], b = numbers[j];
        const A = group.items.get(a).sort((x, y) => x.ts - y.ts);
        const B = group.items.get(b).sort((x, y) => x.ts - y.ts);
        let left = 0;
        let count = 0;
        const samples = [];
        for(const evA of A){
          while(left < B.length && evA.ts - B[left].ts > windowMs) left++;
          for(let k = left; k < B.length; k++){
            const diff = Math.abs(evA.ts - B[k].ts);
            if(diff > windowMs && B[k].ts > evA.ts) break;
            if(diff <= windowMs){
              count++;
              if(samples.length < 5) samples.push({location: group.label, dateA: evA.date, dateB: B[k].date, diffMin: Math.round(diff / 60000)});
            }
          }
        }
        if(count) rows.push({a, b, count, samples});
      }
    }
    await yieldToUi();
  }
  rows.sort((x, y) => y.count - x.count || x.a.localeCompare(y.a));
  el('locationTimeTbody').innerHTML = rows.map(r => `<tr><td>${r.a}</td><td>${r.b}</td><td>${r.count}</td><td>${r.samples.map(s => `${s.location}<br>${formatDateTime(s.dateA)} ↔ ${formatDateTime(s.dateB)} (${s.diffMin} د)`).join('<hr>')}</td></tr>`).join('') || '<tr><td colspan="4">لا توجد مطابقات.</td></tr>';
}

function buildBaseIntraRows(company, useSiteNameField){
  const arr = [...state.profiles.values()].filter(p => p.company === company);
  return arr.flatMap((A, i) => arr.slice(i + 1).map(B => ({a: A.number, b: B.number, sharedSiteIds: intersectionValues(A.siteIds, B.siteIds).sort(), sharedNames: intersectionValues(useSiteNameField ? A.siteNames : A.callLocations, useSiteNameField ? B.siteNames : B.callLocations).sort()})));
}

async function renderZainIntersectionTable(){
  const rows = buildBaseIntraRows('زين', false).map(row => ({...row, sharedSiteIdCount: row.sharedSiteIds.length, sharedSitePercent: safePercent(row.sharedSiteIds.length, state.profiles.get(row.a).siteIds.size, state.profiles.get(row.b).siteIds.size), sharedLocCount: row.sharedNames.length, sharedLocPercent: safePercent(row.sharedNames.length, state.profiles.get(row.a).callLocations.size, state.profiles.get(row.b).callLocations.size)})).sort((x, y) => y.sharedSiteIdCount - x.sharedSiteIdCount || y.sharedLocCount - x.sharedLocCount);
  state.currentZainRows = rows;
  el('zainSiteIntersectTbody').innerHTML = rows.map((r, idx) => `<tr><td>${r.a}</td><td>${r.b}</td><td>${r.sharedSiteIdCount}</td><td>${r.sharedSitePercent}%</td><td>${r.sharedLocCount}</td><td>${r.sharedLocPercent}%</td><td><button class="secondary" onclick="showZainPairDetails(${idx})">عرض</button></td></tr>`).join('') || '<tr><td colspan="7">لا توجد بيانات كافية.</td></tr>';
  el('zainIntersectDetails').innerHTML = 'اختر زوجا لعرض الأحداث المشتركة.';
}
async function renderAsiaIntersectionTable(){
  const rows = buildBaseIntraRows('آسيا سيل', true).map(row => ({...row, sharedSiteIdCount: row.sharedSiteIds.length, sharedSitePercent: safePercent(row.sharedSiteIds.length, state.profiles.get(row.a).siteIds.size, state.profiles.get(row.b).siteIds.size), sharedNameCount: row.sharedNames.length, sharedNamePercent: safePercent(row.sharedNames.length, state.profiles.get(row.a).siteNames.size, state.profiles.get(row.b).siteNames.size)})).sort((x, y) => y.sharedSiteIdCount - x.sharedSiteIdCount || y.sharedNameCount - x.sharedNameCount);
  state.currentAsiaRows = rows;
  el('asiaSiteIntersectTbody').innerHTML = rows.map((r, idx) => `<tr><td>${r.a}</td><td>${r.b}</td><td>${r.sharedSiteIdCount}</td><td>${r.sharedSitePercent}%</td><td>${r.sharedNameCount}</td><td>${r.sharedNamePercent}%</td><td><button class="secondary" onclick="showAsiaPairDetails(${idx})">عرض</button></td></tr>`).join('') || '<tr><td colspan="7">لا توجد بيانات كافية.</td></tr>';
  el('asiaIntersectDetails').innerHTML = 'اختر زوجا لعرض التفاصيل.';
}
async function renderCrossIntersectionTable(){
  const zain = [...state.profiles.values()].filter(p => p.company === 'زين');
  const asia = [...state.profiles.values()].filter(p => p.company === 'آسيا سيل');
  const radius = Math.max(50, Number(el('crossDistanceM').value || 500));
  const rows = [];
  for(const Z of zain){
    for(const A of asia){
      const sharedNames = [];
      for(const zn of Z.callLocations) for(const an of A.siteNames) if(textSimilarityLoose(zn, an)) sharedNames.push(`${zn} ↔ ${an}`);
      let geoCount = 0;
      let minDistance = null;
      for(const e1 of Z.events.filter(e => e.type === 'cdr' && e.lat != null && e.lon != null)){
        for(const e2 of A.events.filter(e => e.type === 'asia' && e.lat != null && e.lon != null)){
          const dist = haversineMeters(e1.lat, e1.lon, e2.lat, e2.lon);
          if(dist !== null && dist <= radius){ geoCount++; minDistance = minDistance === null ? dist : Math.min(minDistance, dist); }
        }
      }
      rows.push({zainNumber: Z.number, asiaNumber: A.number, sharedNameCount: new Set(sharedNames).size, geoCount, minDistance});
      await yieldToUi();
    }
  }
  rows.sort((x, y) => y.geoCount - x.geoCount || y.sharedNameCount - x.sharedNameCount);
  state.currentCrossRows = rows;
  el('crossCompanyIntersectTbody').innerHTML = rows.map((r, idx) => `<tr><td>${r.zainNumber}</td><td>${r.asiaNumber}</td><td>${r.sharedNameCount}</td><td>${r.geoCount}</td><td>${r.minDistance !== null ? r.minDistance + ' م' : '-'}</td><td><button class="secondary" onclick="showCrossPairDetails(${idx})">عرض</button></td></tr>`).join('') || '<tr><td colspan="6">لا توجد بيانات كافية.</td></tr>';
  el('crossCompanyIntersectDetails').innerHTML = 'اختر زوجا لعرض التفاصيل.';
}

async function computeTimedPairDetails(row, company){
  const A = state.profiles.get(row.a), B = state.profiles.get(row.b);
  const windowMs = Math.max(1, Number(el('timeWindowMin').value || 30)) * 60000;
  const samples = [];
  let count = 0;
  const filterType = company === 'زين' ? 'cdr' : 'asia';
  const aEvents = A.events.filter(e => e.type === filterType);
  const bEvents = B.events.filter(e => e.type === filterType);
  for(const e1 of aEvents){
    for(const e2 of bEvents){
      const sameSite = e1.siteId && e2.siteId && normalizeSiteKey(e1.siteId) === normalizeSiteKey(e2.siteId);
      const sameName = normalizeLooseText(e1.callLocation || e1.siteName || '') === normalizeLooseText(e2.callLocation || e2.siteName || '');
      if(!(sameSite || sameName) || e1.ts == null || e2.ts == null) continue;
      const diff = Math.abs(e1.ts - e2.ts);
      if(diff > windowMs) continue;
      count++;
      if(samples.length < 20) samples.push({siteId: normalizeSiteKey(e1.siteId || e2.siteId), label: e1.callLocation || e1.siteName || e2.callLocation || e2.siteName || '-', aTime: e1.date, bTime: e2.date, diffMin: Math.round(diff / 60000), aLat: e1.lat ?? null, aLon: e1.lon ?? null, bLat: e2.lat ?? null, bLon: e2.lon ?? null});
    }
    await yieldToUi();
  }
  return {count, samples};
}

function renderDetailList(titleA, titleB, row, details){
  const geoCount = details.samples.filter(s => s.aLat != null && s.aLon != null && s.bLat != null && s.bLon != null).length;
  return `<div><strong>${titleA}:</strong> ${row.a || row.zainNumber}</div><div><strong>${titleB}:</strong> ${row.b || row.asiaNumber}</div><div><strong>عدد الأحداث المشتركة:</strong> ${details.count}</div><div><strong>أحداث صالحة للخريطة:</strong> ${geoCount}</div><div style="margin-top:8px">${details.samples.length ? details.samples.map(s => `${s.label} | ${s.siteId || '-'}<br>${formatDateTime(s.aTime)} ↔ ${formatDateTime(s.bTime)} (${s.diffMin} د)`).join('<hr>') : 'لا توجد أحداث مشتركة ضمن النافذة الزمنية.'}</div>`;
}
async function showZainPairDetails(index){
  const row = state.currentZainRows[index];
  if(!row) return;
  el('zainIntersectDetails').innerHTML = 'جار حساب التفاصيل...';
  const details = await computeTimedPairDetails(row, 'زين');
  el('zainIntersectDetails').innerHTML = renderDetailList('الرقم A', 'الرقم B', row, details);
  renderPairMap(row.a, row.b, details.samples, 'زين', 'زين');
}
async function showAsiaPairDetails(index){
  const row = state.currentAsiaRows[index];
  if(!row) return;
  el('asiaIntersectDetails').innerHTML = 'جار حساب التفاصيل...';
  const details = await computeTimedPairDetails(row, 'آسيا سيل');
  el('asiaIntersectDetails').innerHTML = renderDetailList('الرقم A', 'الرقم B', row, details);
  renderPairMap(row.a, row.b, details.samples, 'آسيا سيل', 'آسيا سيل');
}
async function showCrossPairDetails(index){
  const row = state.currentCrossRows[index];
  if(!row) return;
  const Z = state.profiles.get(row.zainNumber), A = state.profiles.get(row.asiaNumber);
  const radius = Math.max(50, Number(el('crossDistanceM').value || 500));
  const windowMs = Math.max(1, Number(el('timeWindowMin').value || 30)) * 60000;
  const samples = [];
  let count = 0;
  for(const e1 of Z.events.filter(e => e.type === 'cdr')){
    for(const e2 of A.events.filter(e => e.type === 'asia')){
      const textMatch = textSimilarityLoose(e1.callLocation || e1.towerName || '', e2.siteName || '');
      const dist = haversineMeters(e1.lat, e1.lon, e2.lat, e2.lon);
      const geoMatch = dist !== null && dist <= radius;
      if(!(textMatch || geoMatch) || e1.ts == null || e2.ts == null) continue;
      const diff = Math.abs(e1.ts - e2.ts);
      if(diff > windowMs) continue;
      count++;
      if(samples.length < 20) samples.push({label: `${e1.callLocation || e1.towerName || '-'} ↔ ${e2.siteName || '-'}`, siteId: e1.siteId || e2.siteId || '', aTime: e1.date, bTime: e2.date, diffMin: Math.round(diff / 60000), aLat: e1.lat ?? null, aLon: e1.lon ?? null, bLat: e2.lat ?? null, bLon: e2.lon ?? null});
    }
    await yieldToUi();
  }
  el('crossCompanyIntersectDetails').innerHTML = renderDetailList('رقم زين', 'رقم آسيا', {a: row.zainNumber, b: row.asiaNumber}, {count, samples});
  renderPairMap(row.zainNumber, row.asiaNumber, samples, 'زين', 'آسيا سيل');
}

function ensureMap(){
  const mapBox = el('unifiedMap');
  if(typeof L === 'undefined'){
    el('unifiedMapNote').textContent = 'تعذر تحميل مكتبة الخرائط.';
    return null;
  }
  if(state.map){ state.map.remove(); state.map = null; }
  mapBox.innerHTML = '';
  state.map = L.map(mapBox, {preferCanvas: true, zoomControl: true});
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {attribution: 'Tiles © Esri'}).addTo(state.map);
  setTimeout(() => {
    try{ state.map.invalidateSize(); }catch(e){}
  }, 80);
  return state.map;
}

function initializeBaseMap(noteText = 'اختر أي زوج من جداول التشخيص لعرض التفاصيل على الخريطة.'){
  const map = ensureMap();
  if(!map) return;
  try{
    map.setView([33.3152, 44.3661], 6);
    map.invalidateSize();
  }catch(e){}
  el('unifiedMapNote').textContent = noteText;
}
function clearUnifiedMap(){
  state.lastMapScenario = null;
  clearNearIncidentTowersLayer();
  clearNearSurveillanceTowersLayer();
  initializeBaseMap('تم تفريغ الخريطة.');
  setAnalysisFeedback('تم تفريغ الخريطة.', 'muted');
}

function markerColor(company){
  if(company === 'آسيا سيل') return {stroke: '#ffffff', fill: '#dc2626'};
  if(company === 'زين') return {stroke: '#ffffff', fill: '#2563eb'};
  return {stroke: '#ffffff', fill: '#f59e0b'};
}
function targetMarkerColor(){
  return {stroke: '#111827', fill: '#facc15'};
}

function buildMapPopupHtml({title, company, number, location, time, timeLabel, distanceM, diffMin, siteId, bore, azimuth, lat, lon, mgrs, routeInfo, isCenter = false}){
  return [
    `<div><strong>${title}</strong></div>`,
    company ? `<div><strong>الشركة:</strong> ${company}</div>` : '',
    number ? `<div><strong>${isCenter ? 'الهدف/النقطة' : 'الرقم'}:</strong> ${number}</div>` : '',
    routeInfo ? `<div><strong>خط السير:</strong> ${routeInfo}</div>` : '',
    location ? `<div><strong>الموقع:</strong> ${location}</div>` : '',
    siteId ? `<div><strong>Site ID:</strong> ${siteId}</div>` : '',
    bore ? `<div><strong>Bore:</strong> ${bore}</div>` : '',
    azimuth ? `<div><strong>Azimuth:</strong> ${azimuth}</div>` : '',
    timeLabel ? `<div><strong>الوقت:</strong> ${timeLabel}</div>` : '',
    time ? `<div><strong>الوقت:</strong> ${formatDateTime(time)}</div>` : '',
    lat != null && lon != null ? `<div><strong>الإحداثية:</strong> ${Number(lat).toFixed(6)}, ${Number(lon).toFixed(6)}</div>` : '',
    mgrs ? `<div><strong>MGRS:</strong> ${mgrs}</div>` : '',
    distanceM !== null && distanceM !== undefined ? `<div><strong>المسافة:</strong> ${distanceM} م</div>` : '',
    diffMin !== null && diffMin !== undefined ? `<div><strong>الفرق الزمني:</strong> ${diffMin} د</div>` : ''
  ].filter(Boolean).join('');
}

function offsetDisplayPoint(lat, lon, index){
  if(index <= 0) return [lat, lon];
  const angle = (index % 8) * (Math.PI / 4);
  const radius = 0.00018 * (1 + Math.floor(index / 8) * 0.45);
  return [
    lat + (Math.sin(angle) * radius),
    lon + (Math.cos(angle) * radius)
  ];
}
function markerLabelText(number, isCenter = false){
  if(isCenter) return 'الهدف';
  return number || '';
}
function attachMarkerLabel(marker, text){
  if(!text) return marker;
  marker.bindTooltip(text, {
    permanent: true,
    direction: 'top',
    offset: [0, -1],
    className: 'map-number-tag'
  });
  return marker;
}
function destinationPoint(lat, lon, bearingDeg, distanceM = 160){
  const R = 6371000;
  const toRad = d => d * Math.PI / 180;
  const toDeg = r => r * 180 / Math.PI;
  const bearing = toRad(bearingDeg);
  const lat1 = toRad(lat);
  const lon1 = toRad(lon);
  const angDist = distanceM / R;
  const lat2 = Math.asin(Math.sin(lat1) * Math.cos(angDist) + Math.cos(lat1) * Math.sin(angDist) * Math.cos(bearing));
  const lon2 = lon1 + Math.atan2(Math.sin(bearing) * Math.sin(angDist) * Math.cos(lat1), Math.cos(angDist) - Math.sin(lat1) * Math.sin(lat2));
  return [toDeg(lat2), toDeg(lon2)];
}
function buildSectorPolygonPoints(lat, lon, angleDeg, radiusM = 220, spreadDeg = 60){
  const points = [[lat, lon]];
  const start = angleDeg - (spreadDeg / 2);
  const end = angleDeg + (spreadDeg / 2);
  const steps = 8;
  for(let i = 0; i <= steps; i++){
    const current = start + ((end - start) * (i / steps));
    points.push(destinationPoint(lat, lon, current, radiusM));
  }
  points.push([lat, lon]);
  return points;
}
function renderSectorIndicator(map, lat, lon, angle, color, company = ''){
  const directionValue = parseBoreValue(angle);
  if(directionValue == null) return;
  const stroke = color || (company === 'زين' ? '#2563eb' : '#dc2626');
  const fillOpacity = company === 'زين' ? 0.14 : 0.12;
  const polygon = buildSectorPolygonPoints(lat, lon, directionValue, 220, 60);
  L.polygon(polygon, {
    color: stroke,
    weight: 2,
    opacity: 0.95,
    fillColor: stroke,
    fillOpacity,
    interactive: false
  }).addTo(map);
  const target = destinationPoint(lat, lon, directionValue, 220);
  L.polyline([[lat, lon], target], {
    color: stroke,
    weight: 1.5,
    opacity: 0.9,
    interactive: false
  }).addTo(map);
}
function renderBoreIndicator(map, lat, lon, bore, color, company = ''){
  renderSectorIndicator(map, lat, lon, bore, color, company);
}
function renderPointPreview(lat, lon, label = 'النقطة المحددة'){
  const map = ensureMap();
  if(!map) return;
  state.lastMapScenario = {mode: 'preview', lat, lon, label};
  const point = [lat, lon];
  const color = targetMarkerColor();
  const bounds = [point];
  L.circleMarker(point, {
    radius: 10,
    color: color.stroke,
    weight: 3,
    fillColor: color.fill,
    fillOpacity: 1
  }).addTo(map).bindPopup(buildMapPopupHtml({title: label, number: label, location: `${lat}, ${lon}`, lat, lon, isCenter: true})).openPopup();
  const {from, to} = getCurrentAnalysisRange();
  const residenceMarkers = renderResidenceMarkersForScope(map, getSelectedAnalysisTargetProfile(), from, to);
  residenceMarkers.forEach(item => bounds.push(item.point));
  const residenceIncidentLines = renderResidenceIncidentLinks(map, residenceMarkers, {lat, lon, label});
  const nearIncidentTowers = renderNearIncidentTowersLayer(map, {lat, lon, label});
  nearIncidentTowers.forEach(row => bounds.push([row.lat, row.lon]));
  if(shouldShowAnalysisRadius()){
    L.circle(point, {
      radius: getAnalysisDistance(),
      color: color.fill,
      fillColor: color.fill,
      fillOpacity: 0.05,
      weight: 2,
      interactive: false
    }).addTo(map);
  }
  map.fitBounds(bounds, {padding: [24, 24]});
  setTimeout(() => {
    try{ map.invalidateSize(); }catch(e){}
  }, 120);
  el('unifiedMapNote').textContent = appendNearIncidentTowersNote(
    `تم تحويل الإحداثيات العسكرية وعرضها مباشرة على الخريطة: ${label}.${residenceMarkers.length ? ` كما تم إبقاء ${residenceMarkers.length === 1 ? 'مكان المبيت' : 'أماكن المبيت'} ظاهرًا.` : ''}${residenceIncidentLines.length ? ' كما تم رسم خط المسافة بين مكان المبيت وموقع الحادث.' : ''}`,
    nearIncidentTowers
  );
}
function rerenderLastMapScenario(preserveView = false){
  if(preserveView) setMapViewOverrideFromCurrent();
  const last = state.lastMapScenario;
  if(!last) return;
  if(last.mode === 'nearIncidentTowersOnly'){
    renderNearIncidentTowersOnlyMap();
    return;
  }
  if(last.mode === 'preview'){
    renderPointPreview(last.lat, last.lon, last.label);
    return;
  }
  if(last.mode === 'movement'){
    renderMovementMap(last.profileNumber, [...(last.points || [])], last.company, last.incident || null);
    return;
  }
  if(last.mode === 'surveillance'){
    renderSurveillanceRouteMap([...(last.routePoints || [])], [...(last.comparedProfiles || [])], last.incident || null);
    return;
  }
  if(last.mode === 'residence'){
    renderResidenceOnlyMap();
    return;
  }
  if(last.mode === 'currentLocation'){
    renderCurrentLocationMap([...(last.rows || [])]);
    return;
  }
  renderScenarioMap({
    ...last,
    samples: [...(last.samples || [])]
  });
}
function convertMilitaryCoordInput(){
  try{
    const rawText = String(el('incidentMilitaryCoord')?.value || '').trim();
    const text = normalizeMilitaryCoordText(rawText);
    if(!text) throw new Error('أدخل الإحداثيات العسكرية أولاً.');
    const parsed = tryParseMilitaryCoord(rawText);
    const lon = parsed.lon;
    const lat = parsed.lat;
    if(!Number.isFinite(lat) || !Number.isFinite(lon)) throw new Error('تعذر تحويل الإحداثيات العسكرية.');
    if(el('incidentMilitaryCoord')) el('incidentMilitaryCoord').value = parsed.normalized || text;
    el('incidentLat').value = lat.toFixed(6);
    el('incidentLon').value = lon.toFixed(6);
  renderPointPreview(lat, lon, `MGRS ${parsed.normalized || text}`);
    setAnalysisFeedback(`تم تحويل الإحداثيات العسكرية إلى خط عرض/طول: ${lat.toFixed(6)}, ${lon.toFixed(6)}`, 'success');
  }catch(error){
    setAnalysisFeedback(error.message || String(error), 'error');
  }
}

function renderScenarioMap(config){
  state.lastMapScenario = {
    ...config,
    samples: [...(config.samples || [])],
    nearestIncidentPoints: [...(config.nearestIncidentPoints || [])],
    incident: config.incident || null
  };
  const valid = (config.samples || []).filter(sample => sample.centerLat != null && sample.centerLon != null && sample.otherLat != null && sample.otherLon != null);
  if(!valid.length){
    el('unifiedMap').innerHTML = '<div style="padding:16px">لا توجد إحداثيات كافية لعرض هذا التحليل على الخريطة.</div>';
    el('unifiedMapNote').textContent = 'لا توجد إحداثيات كافية لعرض هذا التحليل على الخريطة.';
    return;
  }

  const map = ensureMap();
  if(!map) return;

  const bounds = [];
  const centerColor = config.mode === 'target' ? targetMarkerColor() : markerColor(config.centerCompany);
  const drawnCenters = new Map();
  valid.forEach((sample, index) => {
    const centerPoint = [sample.centerLat, sample.centerLon];
    const overlapsCenter = Math.abs(sample.centerLat - sample.otherLat) < 0.000001 && Math.abs(sample.centerLon - sample.otherLon) < 0.000001;
    const otherPoint = overlapsCenter ? offsetDisplayPoint(sample.otherLat, sample.otherLon, index + 1) : [sample.otherLat, sample.otherLon];
    const otherColor = markerColor(sample.otherCompany);
    bounds.push(centerPoint, otherPoint);

    const centerKey = config.mode === 'target'
      ? `${sample.centerLat.toFixed(5)}|${sample.centerLon.toFixed(5)}`
      : `${sample.centerLat.toFixed(6)}|${sample.centerLon.toFixed(6)}|${sample.centerNumber || ''}|${sample.centerName || ''}`;
    let renderedCenterPoint = drawnCenters.get(centerKey);
    if(!renderedCenterPoint){
      renderedCenterPoint = centerPoint;
      drawnCenters.set(centerKey, renderedCenterPoint);
      if(shouldShowAnalysisRadius()){
        L.circle(renderedCenterPoint, {
          radius: config.distanceM,
          color: centerColor.fill,
          fillColor: centerColor.fill,
          fillOpacity: 0.08,
          weight: 2,
          interactive: false
        }).addTo(map);
      }

      const centerMarker = L.circleMarker(renderedCenterPoint, {
        radius: 10,
        color: centerColor.stroke,
        weight: 3,
        fillColor: centerColor.fill,
        fillOpacity: 1
      }).addTo(map).bindPopup(buildMapPopupHtml({
        title: config.mode === 'incident' ? 'موقع الحادث' : 'نقطة الهدف',
        company: sample.centerCompany,
        number: sample.centerNumber,
        location: sample.centerName,
        time: sample.centerTime,
        bore: sample.centerBore,
        azimuth: sample.centerAzimuth,
        lat: renderedCenterPoint[0],
        lon: renderedCenterPoint[1],
        isCenter: true
      }));
      attachMarkerLabel(centerMarker, markerLabelText(sample.centerNumber, true));
      renderBoreIndicator(map, renderedCenterPoint[0], renderedCenterPoint[1], sample.centerBore || sample.centerAzimuth || '', centerColor.stroke, sample.centerCompany);
    }

    if(sample.presenceOnly){
      return;
    }

    const otherMarker = L.circleMarker(otherPoint, {
      radius: 9,
      color: otherColor.stroke,
      weight: 2,
      fillColor: otherColor.fill,
      fillOpacity: 1
    }).addTo(map).bindPopup(buildMapPopupHtml({
      title: 'الرقم المرتبط',
      company: sample.otherCompany,
      number: sample.otherNumber,
      location: sample.otherName,
      time: sample.otherTime,
      bore: sample.otherBore,
      azimuth: sample.otherAzimuth,
      lat: otherPoint[0],
      lon: otherPoint[1],
      distanceM: sample.distanceM,
      diffMin: sample.diffMin
    }));
    attachMarkerLabel(otherMarker, markerLabelText(sample.otherNumber, false));
    renderBoreIndicator(map, otherPoint[0], otherPoint[1], sample.otherBore || sample.otherAzimuth || '', otherColor.fill, sample.otherCompany);

    const tooltipParts = [`${sample.distanceM} م`];
    if(sample.diffMin !== null && sample.diffMin !== undefined) tooltipParts.push(`${sample.diffMin} د`);
    L.polyline([renderedCenterPoint, otherPoint], {color: '#f59e0b', weight: 3, opacity: 0.9})
      .addTo(map)
      .bindTooltip(tooltipParts.join(' | '), {permanent: true, direction: 'center', className: 'map-tooltip'});
  });
  if(config.incident && config.incident.lat != null && config.incident.lon != null){
    const incidentPoint = [config.incident.lat, config.incident.lon];
    bounds.push(incidentPoint);
    const incidentColor = targetMarkerColor();
    if(shouldShowAnalysisRadius()){
      L.circle(incidentPoint, {
        radius: config.distanceM,
        color: incidentColor.fill,
        fillColor: incidentColor.fill,
        fillOpacity: 0.05,
        weight: 2,
        interactive: false
      }).addTo(map);
    }
    const incidentMarker = L.circleMarker(incidentPoint, {
      radius: 10,
      color: incidentColor.stroke,
      weight: 3,
      fillColor: incidentColor.fill,
      fillOpacity: 1
    }).addTo(map).bindPopup(buildMapPopupHtml({
      title: 'موقع الحادث',
      number: 'الحادث',
      location: config.incident.label || 'موقع الحادث',
      lat: config.incident.lat,
      lon: config.incident.lon,
      isCenter: true
    }));
    attachMarkerLabel(incidentMarker, 'الحادث');
  }
  renderNearestIncidentMarkers(map, config.nearestIncidentPoints || []);
  const residenceProfile =
    (config.mode === 'target' && valid[0]?.centerNumber && state.profiles.has(valid[0].centerNumber))
      ? state.profiles.get(valid[0].centerNumber)
      : getSelectedAnalysisTargetProfile();
  const {from: residenceFrom, to: residenceTo} = getCurrentAnalysisRange();
  const residenceMarkers = renderResidenceMarkersForScope(map, residenceProfile, residenceFrom, residenceTo);
  residenceMarkers.forEach(item => bounds.push(item.point));
  const residenceIncidentLines = renderResidenceIncidentLinks(map, residenceMarkers, config.incident || null);

  const preservedViewApplied = applyMapViewOverride(map);
  if(!preservedViewApplied){
    map.fitBounds(bounds, {padding: [24, 24]});
    setTimeout(() => {
      try{ map.invalidateSize(); }catch(e){}
    }, 120);
  }

  const note = config.mode === 'incident'
    ? `عرض جغرافي للمرور قرب الحادث. تم رسم دائرة نصف قطرها ${config.distanceM} م حول موقع الحادث، مع خطوط تبين المسافات إلى الأرقام القريبة.`
    : `عرض جغرافي لقرب الأرقام من الهدف. تم رسم دائرة نصف قطرها ${config.distanceM} م حول موقع الهدف، مع خطوط تبين المسافة لكل اقتراب.`;
  el('unifiedMapNote').textContent = `${note}${(config.nearestIncidentPoints || []).length ? ' كما تم إظهار أقرب نقطة للحادث للأهداف الظاهرة.' : ''}${residenceMarkers.length ? ` كما تم إظهار ${residenceMarkers.length === 1 ? 'مكان مبيت الهدف' : 'أماكن مبيت الأهداف المحددة'} على الخريطة.` : ''}${residenceIncidentLines.length ? ' كما تم رسم خط المسافة بين مكان المبيت وموقع الحادث.' : ''}`;
  el('unifiedMap')?.scrollIntoView({behavior: 'smooth', block: 'center'});
}

function renderMovementMap(profileNumber, points, company, incident = null){
  state.lastMapScenario = {mode: 'movement', profileNumber, company, points: [...(points || [])], incident: incident || null};
  const valid = (points || []).filter(point => point.lat != null && point.lon != null);
  if(!valid.length){
    el('unifiedMap').innerHTML = '<div style="padding:16px">لا توجد إحداثيات كافية لعرض مسار الحركة على الخريطة.</div>';
    el('unifiedMapNote').textContent = 'لا توجد إحداثيات كافية لعرض مسار الحركة على الخريطة.';
    return;
  }
  const map = ensureMap();
  if(!map) return;
  const bounds = [];
  const color = company === 'زين' ? '#2563eb' : '#dc2626';
  const line = [];
  valid.forEach((point, index) => {
    const latLng = [point.lat, point.lon];
    bounds.push(latLng);
    line.push(latLng);
    const marker = L.circleMarker(latLng, {
      radius: index === 0 ? 10 : 8,
      color: '#ffffff',
      weight: 2,
      fillColor: color,
      fillOpacity: 1
    }).addTo(map).bindPopup(buildMapPopupHtml({
      title: `نقطة الحركة ${index + 1}`,
      company,
      number: profileNumber,
      location: point.label || '-',
      time: point.date,
      siteId: point.siteId && point.siteId !== '-' ? point.siteId : '',
      bore: point.bore && point.bore !== '-' ? point.bore : '',
      azimuth: point.azimuth && point.azimuth !== '-' ? point.azimuth : '',
      lat: point.lat,
      lon: point.lon,
      distanceM: point.distanceFromPrev,
      diffMin: point.minutesFromPrev,
      routeInfo: `المسار الزمني ${index + 1}`
    }));
    attachMarkerLabel(marker, String(index + 1));
    renderBoreIndicator(map, point.lat, point.lon, point.bore || point.azimuth || '', color, company);
  });
  if(line.length >= 2){
    L.polyline(line, {color, weight: 4, opacity: 0.85}).addTo(map);
    for(let i = 1; i < valid.length; i++){
      const prev = valid[i - 1];
      const curr = valid[i];
      const [midLat, midLon] = midpointLatLon(prev.lat, prev.lon, curr.lat, curr.lon);
      const bearing = computeBearingDeg(prev.lat, prev.lon, curr.lat, curr.lon);
      L.marker([midLat, midLon], {
        interactive: false,
        icon: L.divIcon({
          className: 'map-direction-arrow',
          html: `<div class="map-direction-arrow__inner" style="transform: rotate(${bearing}deg); color:${color}">➜</div>`,
          iconSize: [18, 18],
          iconAnchor: [9, 9]
        })
      }).addTo(map);
    }
  }
  if(incident && incident.lat != null && incident.lon != null){
    const incidentPoint = [incident.lat, incident.lon];
    bounds.push(incidentPoint);
    const incidentColor = targetMarkerColor();
    if(shouldShowAnalysisRadius()){
      L.circle(incidentPoint, {
        radius: getAnalysisDistance(),
        color: incidentColor.fill,
        fillColor: incidentColor.fill,
        fillOpacity: 0.08,
        weight: 2,
        interactive: false
      }).addTo(map);
    }
    const incidentMarker = L.circleMarker(incidentPoint, {
      radius: 10,
      color: incidentColor.stroke,
      weight: 3,
      fillColor: incidentColor.fill,
      fillOpacity: 1
    }).addTo(map).bindPopup(buildMapPopupHtml({
      title: 'موقع الحادث',
      number: 'الحادث',
      location: `${incident.lat}, ${incident.lon}`,
      lat: incident.lat,
      lon: incident.lon,
      isCenter: true
    }));
    attachMarkerLabel(incidentMarker, 'الحادث');
    if(shouldShowNearestIncidentPoints()){
      const targetProfile = state.profiles.get(profileNumber);
      renderNearestIncidentMarkers(map, targetProfile ? buildNearestIncidentPointsForProfiles([targetProfile], incident) : []);
    }
  }
  const targetProfile = state.profiles.get(profileNumber);
  const {from: residenceFrom, to: residenceTo} = getCurrentAnalysisRange();
  const residenceMarkers = renderResidenceMarkersForScope(map, targetProfile, residenceFrom, residenceTo);
  residenceMarkers.forEach(item => bounds.push(item.point));
  const residenceIncidentLines = renderResidenceIncidentLinks(map, residenceMarkers, incident);
  const preservedViewApplied = applyMapViewOverride(map);
  if(!preservedViewApplied){
    map.fitBounds(bounds, {padding: [24, 24]});
    setTimeout(() => {
      try{ map.invalidateSize(); }catch(e){}
    }, 120);
  }
  el('unifiedMapNote').textContent = incident && incident.lat != null && incident.lon != null
    ? `عرض مسار الحركة للرقم ${profileNumber} مع موقع الحادث. ترتيب النقاط مرقّم زمنيًا على الخريطة من الأقدم إلى الأحدث.${shouldShowNearestIncidentPoints() ? ' كما تم إظهار أقرب نقطة للحادث لهذا الهدف.' : ''}${residenceMarkers.length ? ` كما تم إظهار ${residenceMarkers.length === 1 ? 'مكان مبيت الهدف' : 'أماكن مبيت الأهداف المحددة'}.` : ''}${residenceIncidentLines.length ? ' كما تم رسم خط المسافة بين مكان المبيت وموقع الحادث.' : ''}`
    : `عرض مسار الحركة للرقم ${profileNumber}. ترتيب النقاط مرقّم زمنيًا على الخريطة من الأقدم إلى الأحدث.${residenceMarkers.length ? ` كما تم إظهار ${residenceMarkers.length === 1 ? 'مكان مبيت الهدف' : 'أماكن مبيت الأهداف المحددة'}.` : ''}`;
  el('unifiedMap')?.scrollIntoView({behavior: 'smooth', block: 'center'});
}

function renderResidenceOnlyMap(){
  const {from, to} = getCurrentAnalysisRange();
  const fallbackProfile = getSelectedAnalysisTargetProfile();
  const profiles = getResidenceProfilesForMap(fallbackProfile);
  if(!profiles.length){
    el('unifiedMap').innerHTML = '<div style="padding:16px">لا توجد أهداف صالحة لاستخراج مكان المبيت.</div>';
    el('unifiedMapNote').textContent = 'اختر هدفًا أو حدد أرقامًا/نطاقًا صالحًا لإظهار مكان المبيت.';
    return;
  }
  state.lastMapScenario = {
    mode: 'residence',
    scope: getMapResidenceScope(),
    profileNumbers: profiles.map(profile => profile.number),
    from,
    to
  };
  const map = ensureMap();
  if(!map) return;
  const bounds = [];
  const markers = renderResidenceMarkersForScope(map, fallbackProfile, from, to);
  markers.forEach(item => bounds.push(item.point));
  const incident = parseIncidentPoint();
  if(incident && incident.lat != null && incident.lon != null){
    const incidentPoint = [incident.lat, incident.lon];
    bounds.push(incidentPoint);
    const incidentColor = targetMarkerColor();
    if(shouldShowAnalysisRadius()){
      L.circle(incidentPoint, {
        radius: getAnalysisDistance(),
        color: incidentColor.fill,
        fillColor: incidentColor.fill,
        fillOpacity: 0.05,
        weight: 2,
        interactive: false
      }).addTo(map);
    }
    const incidentMarker = L.circleMarker(incidentPoint, {
      radius: 10,
      color: incidentColor.stroke,
      weight: 3,
      fillColor: incidentColor.fill,
      fillOpacity: 1
    }).addTo(map).bindPopup(buildMapPopupHtml({
      title: 'موقع الحادث',
      number: 'الحادث',
      location: incident.label || 'موقع الحادث',
      lat: incident.lat,
      lon: incident.lon,
      isCenter: true
    }));
    attachMarkerLabel(incidentMarker, 'الحادث');
  }
  const residenceIncidentLines = renderResidenceIncidentLinks(map, markers, incident);
  if(!markers.length){
    el('unifiedMap').innerHTML = '<div style="padding:16px">لا توجد بيانات كافية لاستخراج مكان المبيت للأهداف المحددة.</div>';
    el('unifiedMapNote').textContent = 'تعذر استخراج مكان المبيت من السجل للأهداف المحددة.';
    return;
  }
  const preservedViewApplied = applyMapViewOverride(map);
  if(!preservedViewApplied){
    map.fitBounds(bounds, {padding: [24, 24]});
    setTimeout(() => {
      try{ map.invalidateSize(); }catch(e){}
    }, 120);
  }
  const scope = getMapResidenceScope();
  const scopeText = scope === 'all' ? 'كل الأهداف' : (scope === 'custom' ? 'الأرقام المحددة' : 'الهدف المختار');
  el('unifiedMapNote').textContent = `تم عرض أماكن المبيت المستخرجة من السجل لـ ${scopeText} على الخريطة.${markers.length === 1 ? '' : ` عدد الأهداف المعروضة: ${markers.length}.`}${residenceIncidentLines.length ? ' كما تم رسم خط المسافة بين مكان المبيت وموقع الحادث.' : ''}`;
  el('unifiedMap')?.scrollIntoView({behavior: 'smooth', block: 'center'});
}

function renderPairMap(a, b, samples, companyA, companyB){
  const valid = samples.filter(s => s.aLat != null && s.aLon != null && s.bLat != null && s.bLon != null);
  if(!valid.length){
    el('unifiedMap').innerHTML = '<div style="padding:16px">لا توجد إحداثيات كافية لعرض هذه الحالة على الخريطة.</div>';
    el('unifiedMapNote').textContent = 'لا توجد إحداثيات كافية لعرض هذه الحالة على الخريطة.';
    return;
  }
  const map = ensureMap();
  if(!map) return;
  const bounds = [];
  const colorA = markerColor(companyA);
  const colorB = markerColor(companyB);
  const radius = Math.max(50, Number(el('crossDistanceM').value || 500));
  for(const s of valid){
    const pa = [s.aLat, s.aLon], pb = [s.bLat, s.bLon];
    bounds.push(pa, pb);
    L.circle(pa, {radius, color: colorA.fill, fillColor: colorA.fill, fillOpacity: 0.08, weight: 2, interactive: false}).addTo(map);
    L.circle(pb, {radius, color: colorB.fill, fillColor: colorB.fill, fillOpacity: 0.08, weight: 2, interactive: false}).addTo(map);
    const markerA = L.circleMarker(pa, {radius: 9, color: colorA.stroke, weight: 2, fillColor: colorA.fill, fillOpacity: 1}).addTo(map).bindPopup(buildMapPopupHtml({title: 'الطرف A', company: companyA, number: a, location: s.label, time: s.aTime, siteId: s.siteId, lat: s.aLat, lon: s.aLon}));
    const markerB = L.circleMarker(pb, {radius: 9, color: colorB.stroke, weight: 2, fillColor: colorB.fill, fillOpacity: 1}).addTo(map).bindPopup(buildMapPopupHtml({title: 'الطرف B', company: companyB, number: b, location: s.label, time: s.bTime, siteId: s.siteId, lat: s.bLat, lon: s.bLon}));
    attachMarkerLabel(markerA, markerLabelText(a, false));
    attachMarkerLabel(markerB, markerLabelText(b, false));
    const distance = haversineMeters(s.aLat, s.aLon, s.bLat, s.bLon);
    const tooltip = [`${distance ?? '-'} م`, `${s.diffMin} د`].join(' | ');
    L.polyline([pa, pb], {color: '#f59e0b', weight: 3, opacity: 0.9}).addTo(map).bindTooltip(tooltip, {permanent: true, direction: 'center', className: 'map-tooltip'});
  }
  const preservedViewApplied = applyMapViewOverride(map);
  if(!preservedViewApplied){
    map.fitBounds(bounds, {padding: [24, 24]});
    setTimeout(() => {
      try{ map.invalidateSize(); }catch(e){}
    }, 120);
  }
  el('unifiedMapNote').textContent = `عرض مكاني للزوج ${a} ↔ ${b}. عدد النقاط المعروضة: ${valid.length}.`;
  el('unifiedMap')?.scrollIntoView({behavior: 'smooth', block: 'center'});
}

function getGraphMode(){ return String(el('graphMode')?.value || 'free'); }
function getGraphLayerScope(){ return 'all'; }
function getGraphMinInteraction(){ return Math.max(1, Number(el('graphMinInteraction')?.value || 1)); }
function getCommunityFilter(){ return String(el('communityFilter')?.value || ''); }
function isCommunityColoringEnabled(){ return !!el('colorByCommunity')?.checked; }
function matchesCommunityFilter(number, communityId){
  if(!communityId) return true;
  return state.communityByNumber.get(number)?.id === communityId;
}
function getGraphFilterToggles(){
  return {
    showCalls: !!el('showGraphCallLinks')?.checked,
    showImeiLinks: !!el('showGraphImeiLinks')?.checked,
    showLocationLinks: !!el('showGraphLocationLinks')?.checked
  };
}
function getProfileRiskMeta(number){
  return state.riskScores.get(number) || {score: 0, level: 'منخفض'};
}
function applyRiskStylingToPhoneNode(node, profile, options = {}){
  if(!profile) return node;
  const risk = getProfileRiskMeta(profile.number);
  node.riskScore = risk.score;
  const community = state.communityByNumber.get(profile.number);
  if(community && isCommunityColoringEnabled() && !options.isTarget){
    const communityColor = getCommunityColor(community.index);
    node.color = {
      ...(node.color || {}),
      background: communityColor.bg,
      border: communityColor.border,
      highlight: {background: communityColor.bg, border: communityColor.border},
      hover: {background: communityColor.bg, border: communityColor.border}
    };
    node.font = {...(node.font || {}), color: communityColor.text};
    node.communityId = community.id;
  }
  if(risk.score >= 80){
    node.shadow = {enabled: true, color: 'rgba(185,28,28,.35)', size: 22, x: 0, y: 0};
    node.borderWidth = Math.max(node.borderWidth || 1, options.isTarget ? 4 : 3);
    node.size = Math.min(42, (node.size || 24) + 3);
    if(!options.isTarget && node.color) node.color = {...node.color, border: '#991b1b'};
  }else if(risk.score >= 60){
    node.shadow = {enabled: true, color: 'rgba(245,158,11,.28)', size: 16, x: 0, y: 0};
    node.borderWidth = Math.max(node.borderWidth || 1, 3);
    if(!options.isTarget && node.color) node.color = {...node.color, border: '#d97706'};
  }
  return node;
}
function captureNodeBase(node){
  node.baseColor = JSON.parse(JSON.stringify(node.color || {}));
  node.baseFont = JSON.parse(JSON.stringify(node.font || {}));
  node.baseSize = node.size;
  return node;
}
function captureEdgeBase(edge){
  edge.baseColor = JSON.parse(JSON.stringify(edge.color || {}));
  edge.baseFont = JSON.parse(JSON.stringify(edge.font || {}));
  edge.baseWidth = edge.width;
  edge.baseDashes = !!edge.dashes;
  return edge;
}
function applyCommunityColoringToGraphNodes(nodes = []){
  if(!isCommunityColoringEnabled()) return nodes;
  return nodes.map(node => {
    if(!node?.id || !String(node.id).startsWith('num:')) return node;
    const number = String(node.id).slice(4);
    const community = state.communityByNumber.get(number);
    if(!community) return node;
    const color = getCommunityColor(community.index);
    const isTargetStyled = node.color?.border === '#b91c1c' || node.color?.background === '#fee2e2';
    if(isTargetStyled) return {...node, communityId: community.id};
    const mergedColor = {
      ...(node.color || {}),
      background: color.bg,
      border: color.border,
      highlight: {background: color.bg, border: color.border},
      hover: {background: color.bg, border: color.border}
    };
    return {
      ...node,
      color: mergedColor,
      font: {...(node.font || {}), color: color.text},
      communityId: community.id
    };
  });
}
function normalizeGraphIdPart(value){
  return String(value || '')
    .replace(/\s+/g, '_')
    .replace(/[^\w\u0600-\u06FF-]/g, '')
    .slice(0, 80);
}
function getGraphEditorMode(){
  return String(dom.graphEditorMode?.value || 'auto');
}
function getManualChartStorageKey(){
  return 'telecom-manual-chart-state-v1';
}
function iconSvgDataUri(kind = 'default', color = '#1f2937'){
  const stroke = encodeURIComponent(color);
  const svg = kind === 'person'
    ? `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"><circle cx="24" cy="14" r="8" fill="${color}"/><path d="M10 38c2-8 9-12 14-12s12 4 14 12" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round"/></svg>`
    : kind === 'phone'
    ? `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"><rect x="14" y="6" width="20" height="36" rx="4" ry="4" fill="none" stroke="${color}" stroke-width="4"/><circle cx="24" cy="34" r="2.5" fill="${color}"/><line x1="19" y1="12" x2="29" y2="12" stroke="${color}" stroke-width="3" stroke-linecap="round"/></svg>`
    : `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"><circle cx="24" cy="24" r="12" fill="none" stroke="${color}" stroke-width="4"/><path d="M24 16v16M16 24h16" stroke="${color}" stroke-width="4" stroke-linecap="round"/></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
function defaultIconForEntityType(type){
  if(type === 'phone' || type === 'contact') return 'phone';
  return 'default';
}
function buildAvailableGraphEntities(){
  const items = [];
  const added = new Set();
  const push = entity => {
    if(added.has(entity.id)) return;
    added.add(entity.id);
    items.push(entity);
  };
  for(const profile of state.profiles.values()){
    push({
      id: `num:${profile.number}`,
      type: 'phone',
      value: profile.number,
      label: profile.number,
      subtitle: `${profile.company} - ${getProfileLayerLabel(profile)}`,
      count: profile.records,
      iconType: defaultIconForEntityType('phone')
    });
    for(const imei of profile.imeis || []){
      push({
        id: `imei:${imei}`,
        type: 'imei',
        value: imei,
        label: imei,
        subtitle: 'IMEI',
        count: profile.imeiCounts?.get(imei) || 0,
        iconType: 'default'
      });
    }
    for(const location of profile.locations || []){
      push({
        id: `loc:${location}`,
        type: 'location',
        value: location,
        label: location,
        subtitle: 'موقع',
        count: profile.locationCounts?.get(location) || 0,
        iconType: 'default'
      });
    }
    for(const contact of profile.contacts || []){
      push({
        id: state.profiles.has(contact) ? `num:${contact}` : `contact:${contact}`,
        type: state.profiles.has(contact) ? 'phone' : 'contact',
        value: contact,
        label: contact,
        subtitle: state.profiles.has(contact) ? `ملف موجود - ${state.profiles.get(contact).company}` : 'جهة اتصال',
        count: profile.contactCounts?.get(contact) || 0,
        iconType: defaultIconForEntityType(state.profiles.has(contact) ? 'phone' : 'contact')
      });
    }
  }
  return items.sort((a, b) => a.label.localeCompare(b.label));
}
function getManualEntitySettings(entity){
  const saved = state.manualChart.savedSelections.get(entity.id);
  return {
    selected: !!saved?.selected,
    iconType: saved?.iconType || entity.iconType || defaultIconForEntityType(entity.type),
    customLabel: saved?.customLabel || '',
    color: saved?.color || (entity.type === 'phone' ? '#1f2937' : entity.type === 'imei' ? '#1d4ed8' : '#15803d'),
    textColor: saved?.textColor || saved?.color || (entity.type === 'phone' ? '#1f2937' : entity.type === 'imei' ? '#1d4ed8' : '#15803d')
  };
}
function saveManualEntitySettings(entityId, patch){
  const current = state.manualChart.savedSelections.get(entityId) || {};
  state.manualChart.savedSelections.set(entityId, {...current, ...patch});
}
function getEntityDisplayLabel(entityId){
  const saved = state.manualChart.savedSelections.get(entityId);
  if(saved?.customLabel) return saved.customLabel;
  if(entityId.startsWith('num:')) return entityId.slice(4);
  if(entityId.startsWith('contact:')) return entityId.slice(8);
  if(entityId.startsWith('imei:')) return entityId.slice(5);
  if(entityId.startsWith('loc:')) return entityId.slice(4);
  return entityId;
}
function buildManualNodeFromEntityId(entityId){
  const existing = state.manualChart.nodes.get(entityId);
  if(existing) return existing;
  const entity = buildAvailableGraphEntities().find(item => item.id === entityId);
  if(!entity) return null;
  const settings = getManualEntitySettings(entity);
  return {
    id: entity.id,
    entityType: entity.type,
    originalValue: entity.value,
    label: getEntityDisplayLabel(entity.id),
    iconType: settings.iconType,
    color: settings.color,
    textColor: settings.color,
    iconSize: entity.type === 'phone' || entity.type === 'contact' ? 28 : 24,
    textSize: 13,
    labelBackground: true,
    notes: '',
    showNotes: false,
    hidden: false,
    x: null,
    y: null,
    fixed: false
  };
}
function upsertManualNode(entityId){
  const node = buildManualNodeFromEntityId(entityId);
  if(!node) return null;
  state.manualChart.nodes.set(entityId, {...node, ...(state.manualChart.nodes.get(entityId) || {})});
  return state.manualChart.nodes.get(entityId);
}
function createBlankManualNode(){
  if(getGraphEditorMode() !== 'manual'){
    if(dom.graphEditorMode) dom.graphEditorMode.value = 'manual';
  }
  const id = `custom:${Date.now()}`;
  const view = state.network?.getViewPosition?.() || {x: 0, y: 0};
  const node = {
    id,
    entityType: 'custom',
    originalValue: '',
    label: '',
    iconType: 'default',
    color: '#1f2937',
    textColor: '#1f2937',
    iconSize: 28,
    textSize: 13,
    labelBackground: true,
    notes: '',
    showNotes: false,
    hidden: false,
    x: Number.isFinite(view.x) ? view.x : 0,
    y: Number.isFinite(view.y) ? view.y : 0,
    fixed: false
  };
  state.manualChart.nodes.set(id, node);
  state.manualChart.hiddenNodes.delete(id);
  state.manualChart.seeded = true;
  populateManualSelectors();
  renderGraph();
  setTimeout(() => {
    if(state.network){
      try{
        state.network.selectNodes([id]);
        renderNodeDetails(id);
        renderManualNodeEditor(id);
      }catch(e){}
    }
  }, 50);
  setGraphStatus('تمت إضافة عقدة فارغة جديدة إلى المخطط اليدوي.', 'success');
}
function manualLinkLabelText(link){
  if(link.customText) return link.customText;
  const map = {relative:'relative', call:'call', sms:'sms', shared_imei:'shared IMEI', co_location:'co-location', custom:'custom'};
  return map[link.labelType] || 'Link';
}
function seedManualChartFromAuto(){
  const previousMode = dom.graphEditorMode?.value || 'auto';
  if(dom.graphEditorMode) dom.graphEditorMode.value = 'auto';
  const auto = buildGraphData();
  if(dom.graphEditorMode) dom.graphEditorMode.value = previousMode;
  state.manualChart.nodes.clear();
  state.manualChart.links.clear();
  state.manualChart.hiddenNodes.clear();
  auto.nodes.forEach(node => {
    const manualNode = {
      id: node.id,
      entityType: node.nodeType || (String(node.id).startsWith('num:') ? 'phone' : String(node.id).startsWith('imei:') ? 'imei' : String(node.id).startsWith('loc:') ? 'location' : 'contact'),
      originalValue: getEntityDisplayLabel(node.id),
      label: getEntityDisplayLabel(node.id),
      iconType: defaultIconForEntityType(node.nodeType || 'default'),
      color: node.baseColor?.border || '#1f2937',
      textColor: node.baseColor?.border || '#1f2937',
      iconSize: node.size || 28,
      textSize: node.font?.size || 13,
      labelBackground: true,
      notes: '',
      showNotes: false,
      hidden: false,
      x: node.x ?? null,
      y: node.y ?? null,
      fixed: false
    };
    state.manualChart.nodes.set(node.id, manualNode);
  });
  auto.edges.forEach((edge, index) => {
    const id = edge.id || `manual:auto:${index}`;
    state.manualChart.links.set(id, {
      id,
      from: edge.from,
      to: edge.to,
      labelType: edge.relationType || 'custom',
      customText: edge.label || '',
      style: edge.dashes ? 'dashed' : 'solid',
      color: edge.baseColor?.color || '#64748b',
      hidden: false
    });
  });
  state.manualChart.seeded = true;
  populateManualSelectors();
}
function resetManualChart(){
  state.manualChart.nodes.clear();
  state.manualChart.links.clear();
  state.manualChart.hiddenNodes.clear();
  state.manualChart.seeded = false;
  state.manualChart.mouseLinkMode = false;
  state.manualChart.linkDraftSource = '';
  if(dom.manualMouseLinkBtn) dom.manualMouseLinkBtn.textContent = 'ربط بالماوس';
  populateManualSelectors();
}
function populateManualEntityList(){
  const box = el('manualEntityList');
  if(!box) return;
  const term = normalizeLooseText(dom.manualEntitySearch?.value || '');
  const entities = buildAvailableGraphEntities().filter(entity => {
    if(!term) return true;
    return normalizeLooseText(`${entity.label} ${entity.subtitle} ${entity.value}`).includes(term);
  });
  box.innerHTML = entities.map(entity => {
    const settings = getManualEntitySettings(entity);
    const visible = state.manualChart.nodes.has(entity.id) && !state.manualChart.hiddenNodes.has(entity.id);
    return `<div class="manual-entity-row">
      <input type="checkbox" data-manual-entity-check="${entity.id}" ${visible || settings.selected ? 'checked' : ''}>
      <div class="manual-entity-main">
        <div class="manual-entity-title">${entity.label}</div>
        <div class="manual-entity-meta">${entity.subtitle} ${entity.count ? `- ${entity.count}` : ''}</div>
        <div class="manual-entity-tools">
          <input data-manual-entity-label="${entity.id}" placeholder="تسمية مخصصة" value="${settings.customLabel || ''}">
          <select data-manual-entity-icon="${entity.id}">
            <option value="default" ${settings.iconType === 'default' ? 'selected' : ''}>افتراضي</option>
            <option value="person" ${settings.iconType === 'person' ? 'selected' : ''}>شخص</option>
            <option value="phone" ${settings.iconType === 'phone' ? 'selected' : ''}>هاتف</option>
          </select>
          <input data-manual-entity-color="${entity.id}" type="color" value="${settings.color || '#1f2937'}" title="لون الأيقونة">
        </div>
        <div class="manual-entity-tools">
          <input data-manual-entity-text-color="${entity.id}" type="color" value="${settings.textColor || settings.color || '#1f2937'}" title="لون النص">
          <span class="graph-transparent-note">لون النص</span>
          <span></span>
        </div>
      </div>
    </div>`;
  }).join('') || '<div class="graph-transparent-note">لا توجد كيانات مطابقة للبحث الحالي.</div>';
}
function populateManualSelectors(){
  populateManualEntityList();
  const visibleNodes = [...state.manualChart.nodes.values()].filter(node => !state.manualChart.hiddenNodes.has(node.id));
  const options = ['<option value="">اختر عقدة مرئية</option>']
    .concat(visibleNodes.map(node => `<option value="${node.id}">${node.label}</option>`))
    .join('');
  if(dom.manualLinkSource) dom.manualLinkSource.innerHTML = options;
  if(dom.manualLinkTarget) dom.manualLinkTarget.innerHTML = options;
  const hiddenOptions = [...state.manualChart.hiddenNodes].map(id => `<option value="${id}">${getEntityDisplayLabel(id)}</option>`).join('');
  if(dom.manualHiddenNodesSelect) dom.manualHiddenNodesSelect.innerHTML = hiddenOptions ? `<option value="">اختر عنصرًا مخفيًا</option>${hiddenOptions}` : '<option value="">لا توجد عناصر مخفية</option>';
}
function renderManualSelectionDetails(content){
  const box = el('graphSelectionDetails');
  if(box) box.innerHTML = content;
}
function createManualLink(){
  const from = dom.manualLinkSource?.value || '';
  const to = dom.manualLinkTarget?.value || '';
  if(!from || !to || from === to){
    setGraphStatus('اختر مصدرًا وهدفًا مختلفين للرابط اليدوي.', 'warn');
    return;
  }
  const labelType = dom.manualLinkType?.value || 'custom';
  const customText = dom.manualLinkText?.value?.trim() || '';
  if(labelType === 'custom' && !customText){
    setGraphStatus('عند اختيار custom يجب كتابة نص مخصص للرابط.', 'warn');
    return;
  }
  if(!state.manualChart.nodes.has(from)) upsertManualNode(from);
  if(!state.manualChart.nodes.has(to)) upsertManualNode(to);
  const id = `manual-link:${normalizeGraphIdPart(from)}:${normalizeGraphIdPart(to)}:${Date.now()}`;
  state.manualChart.links.set(id, {
    id,
    from,
    to,
    labelType,
    customText,
    style: dom.manualLinkStyle?.value || 'solid',
    color: dom.manualLinkColor?.value || '#6b7280',
    hidden: false
  });
  populateManualSelectors();
  renderGraph();
}
function saveManualStateLocal(){
  const payload = JSON.stringify({
    mode: state.manualChart.mode,
    nodes: [...state.manualChart.nodes.values()],
    links: [...state.manualChart.links.values()],
    hiddenNodes: [...state.manualChart.hiddenNodes],
    savedSelections: [...state.manualChart.savedSelections.entries()]
  });
  localStorage.setItem(getManualChartStorageKey(), payload);
  setGraphStatus('تم حفظ المخطط اليدوي محليًا.', 'success');
}
function loadManualStateLocal(){
  const raw = localStorage.getItem(getManualChartStorageKey());
  if(!raw){
    setGraphStatus('لا يوجد مخطط محفوظ محليًا.', 'warn');
    return;
  }
  applyManualStateObject(JSON.parse(raw));
  renderGraph();
  setGraphStatus('تمت استعادة المخطط اليدوي المحفوظ.', 'success');
}
function exportManualStateJson(){
  const payload = JSON.stringify({
    mode: 'manual',
    nodes: [...state.manualChart.nodes.values()],
    links: [...state.manualChart.links.values()],
    hiddenNodes: [...state.manualChart.hiddenNodes],
    savedSelections: [...state.manualChart.savedSelections.entries()]
  }, null, 2);
  const blob = new Blob([payload], {type: 'application/json;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'manual_chart_state.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function applyManualStateObject(obj){
  state.manualChart.nodes = new Map((obj.nodes || []).map(node => [node.id, node]));
  state.manualChart.links = new Map((obj.links || []).map(link => [link.id, link]));
  state.manualChart.hiddenNodes = new Set(obj.hiddenNodes || []);
  state.manualChart.savedSelections = new Map(obj.savedSelections || []);
  state.manualChart.mode = 'manual';
  state.manualChart.seeded = true;
  state.manualChart.mouseLinkMode = false;
  state.manualChart.linkDraftSource = '';
  if(dom.manualMouseLinkBtn) dom.manualMouseLinkBtn.textContent = 'ربط بالماوس';
  if(dom.graphEditorMode) dom.graphEditorMode.value = 'manual';
  populateManualSelectors();
}
function matchesGraphLayerScope(profile, scope){
  if(!profile) return false;
  if(!scope || scope === 'all') return true;
  const layers = profile.caseLayers || new Set();
  if(scope === 'primary') return layers.has('primary') && !layers.has('secondary');
  if(scope === 'secondary') return layers.has('secondary') && !layers.has('primary');
  if(scope === 'mixed') return layers.has('primary') && layers.has('secondary');
  return true;
}
function buildGraphData(){
  const mode = getGraphMode();
  const layerScope = getGraphLayerScope();
  const communityFilter = getCommunityFilter();
  const selectedGraphNumber = displayPhone(el('graphTargetNumber')?.value || '');
  const numberFilter = displayPhone(el('numberFilter').value) || selectedGraphNumber;
  const imeiLimit = Number(el('imeiLimit').value || 20);
  const locationLimit = Number(el('locationLimit').value || 20);
  const contactLimit = Number(el('contactLimit')?.value || 40);
  const minInteraction = getGraphMinInteraction();
  const excludedContacts = parseExcludedContactNumbers(el('excludedContactNumbers')?.value || '');
  const showImei = el('useImei').checked;
  const showLocations = el('useLocations').checked;
  const showContactGraphLinks = !!el('showContactGraphLinks')?.checked;
  const toggles = getGraphFilterToggles();
  const pairs = state.pairResults.filter(p => !numberFilter || p.a === numberFilter || p.b === numberFilter);
  const visibleNumbers = new Set();
  pairs.forEach(p => { visibleNumbers.add(p.a); visibleNumbers.add(p.b); });
  const allScopedProfiles = [...state.profiles.values()].filter(p => matchesGraphLayerScope(p, layerScope) && matchesCommunityFilter(p.number, communityFilter));
  if(numberFilter){
    const selectedProfile = allScopedProfiles.find(p => p.number === numberFilter);
    if(selectedProfile){
      for(const candidate of allScopedProfiles){
        if(candidate.number === numberFilter) continue;
        const sharedImei = intersectionValues(selectedProfile.imeis || new Set(), candidate.imeis || new Set());
        if(sharedImei.length) visibleNumbers.add(candidate.number);
      }
    }
  }
  const profiles = allScopedProfiles.filter(p => !numberFilter || p.number === numberFilter || visibleNumbers.has(p.number));
  const visibleProfileNumbers = new Set(profiles.map(p => p.number));
  const imeiUsage = new Map(), locUsage = new Map(), contactUsage = new Map(), directContactPairs = new Map();
  for(const p of profiles){
    for(const i of p.imeis){ if(!imeiUsage.has(i)) imeiUsage.set(i, []); imeiUsage.get(i).push(p.number); }
    for(const loc of p.locations){ if(!locUsage.has(loc)) locUsage.set(loc, []); locUsage.get(loc).push(p.number); }
    for(const contact of p.contacts){
      const count = p.contactCounts.get(contact) || 1;
      if(!contactUsage.has(contact)) contactUsage.set(contact, []);
      contactUsage.get(contact).push({owner: p.number, count});
      if(visibleProfileNumbers.has(contact)){
        const key = pairKey(p.number, contact);
        if(!directContactPairs.has(key)) directContactPairs.set(key, {aToB: 0, bToA: 0});
        const pair = directContactPairs.get(key);
        const [left, right] = key.split('|');
        if(p.number === left && contact === right) pair.aToB += count;
        else if(p.number === right && contact === left) pair.bToA += count;
      }
    }
  }
  const dangerSet = new Set(getDangerImeiRows().map(x => x.imei));
  const nodes = [];
  const edges = [];
  const meta = {mode, sharedImeiGroups: [], sharedLocationGroups: []};

  if(getGraphEditorMode() === 'manual'){
    const visibleNodes = [...state.manualChart.nodes.values()].filter(node => !state.manualChart.hiddenNodes.has(node.id) && !node.hidden);
    const visibleNodeIds = new Set(visibleNodes.map(node => node.id));
    visibleNodes.forEach(node => {
      const color = node.color || '#1f2937';
      const textColor = node.textColor || color || '#111827';
      const visibleLabel = Object.prototype.hasOwnProperty.call(node, 'label')
        ? String(node.label ?? '')
        : String(node.originalValue || getEntityDisplayLabel(node.id) || '');
      const noteText = node.showNotes && node.notes ? String(node.notes).trim() : '';
      const finalLabel = [visibleLabel, noteText].filter(Boolean).join('\n');
      const iconSize = Number(node.iconSize) > 0 ? Number(node.iconSize) : (node.entityType === 'phone' || node.entityType === 'contact' ? 28 : 24);
      const textSize = Number(node.textSize) > 0 ? Number(node.textSize) : (noteText ? 12 : 13);
      const labelBackground = node.labelBackground !== false;
      const imageUri = node.iconType === 'custom' && node.customImage
        ? node.customImage
        : iconSvgDataUri(node.iconType || defaultIconForEntityType(node.entityType), color);
      nodes.push(captureNodeBase({
        id: node.id,
        label: finalLabel,
        shape: 'image',
        image: imageUri,
        brokenImage: iconSvgDataUri('default', color),
        nodeType: node.entityType || 'phone',
        size: iconSize,
        font: {face: 'Tahoma', color: textColor, size: textSize, multi: 'md', background: finalLabel && labelBackground ? 'rgba(255,255,255,0.88)' : 'rgba(255,255,255,0)', strokeWidth: 0},
        chosen: {node: false, label: true},
        color: {
          background: 'rgba(255,255,255,0.01)',
          border: color,
          highlight: {background: 'rgba(255,255,255,0.08)', border: color},
          hover: {background: 'rgba(255,255,255,0.04)', border: color}
        },
        x: Number.isFinite(node.x) ? node.x : undefined,
        y: Number.isFinite(node.y) ? node.y : undefined,
        fixed: node.fixed ? {x: true, y: true} : {x: false, y: false},
        physics: !node.fixed
      }));
    });
    [...state.manualChart.links.values()]
      .filter(link => !link.hidden && visibleNodeIds.has(link.from) && visibleNodeIds.has(link.to))
      .forEach(link => {
        edges.push(captureEdgeBase({
          id: link.id,
          from: link.from,
          to: link.to,
          label: manualLinkLabelText(link),
          color: {color: link.color || '#6b7280'},
          width: 2.2,
          dashes: link.style === 'dashed',
          relationType: link.labelType || 'custom',
          font: {face: 'Tahoma', color: '#475569', align: 'middle', size: 11},
          smooth: false
        }));
      });
    return {nodes, edges, meta: {...meta, mode: 'manual'}};
  }

  if(mode === 'hierud'){
    const analysisTargetNumber = displayPhone(el('analysisTargetNumber')?.value || '');
    const targetNumber = numberFilter || analysisTargetNumber || (profiles.sort((a, b) => b.records - a.records)[0]?.number || '');
    const targetProfile = profiles.find(p => p.number === targetNumber) || profiles.sort((a, b) => b.records - a.records)[0];
    if(!targetProfile) return {nodes: [], edges: [], meta};

    const addedNodeIds = new Set();
    const addedEdgeIds = new Set();
    const pushNode = node => {
      if(addedNodeIds.has(node.id)) return;
      addedNodeIds.add(node.id);
      nodes.push(captureNodeBase(node));
    };
    const pushEdge = edge => {
      if(addedEdgeIds.has(edge.id)) return;
      addedEdgeIds.add(edge.id);
      edges.push(captureEdgeBase(edge));
    };
    const totalCalls = [...(targetProfile.contactCounts || new Map()).values()].reduce((sum, count) => sum + count, 0);
    const rootId = `num:${targetProfile.number}`;

    pushNode({
      id: rootId,
      label: `${targetProfile.number}\n${targetProfile.company} - ${getProfileLayerLabel(targetProfile)}\n${targetProfile.records} سجل\n${totalCalls} اتصال`,
      shape: 'box',
      nodeType: 'phone',
      level: 1,
      size: 30,
      margin: {top: 12, right: 14, bottom: 12, left: 14},
      widthConstraint: {minimum: 220, maximum: 260},
      color: {background: '#fee2e2', border: '#b91c1c'},
      font: {face: 'Tahoma', color: '#111827', size: 15, multi: 'md'},
      borderWidth: 3
    });

    const directContacts = [...(targetProfile.contactCounts || new Map()).entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, Math.min(contactLimit, 12));

    const directNumbers = new Set();
    directContacts.forEach(([contact, count], idx) => {
      const uploaded = state.profiles.get(contact);
      const nodeId = uploaded ? `num:${contact}` : `contact:${contact}`;
      directNumbers.add(contact);
      pushNode({
        id: nodeId,
        label: uploaded
          ? `${contact}\n${uploaded.company} - مباشر\n${count} اتصال\n${getProfileLayerLabel(uploaded)}`
          : `${contact}\nجهة مباشرة\n${count} اتصال`,
        shape: 'box',
        nodeType: uploaded ? 'phone' : 'contact',
        level: 2,
        size: 24,
        margin: {top: 10, right: 12, bottom: 10, left: 12},
        widthConstraint: {minimum: 170, maximum: 210},
        color: uploaded
          ? {background: '#eff6ff', border: '#2563eb'}
          : {background: '#fdf2f8', border: '#db2777'},
        font: {face: 'Tahoma', color: '#111827', size: 12, multi: 'md'}
      });
      pushEdge({
        id: `edge:hierud:root:${normalizeGraphIdPart(targetProfile.number)}:${normalizeGraphIdPart(contact)}:${idx}`,
        from: rootId,
        to: nodeId,
        label: 'Link',
        color: {color: '#4338ca'},
        width: Math.min(8, 2 + Math.round(count / 2)),
        dashes: count <= 2,
        relationType: uploaded ? 'direct' : 'indirect',
        contactCount: count,
        directionText: `${targetProfile.number} ↔ ${contact}`,
        font: {face: 'Tahoma', color: '#312e81', align: 'middle', size: 11}
      });
    });

    const secondarySeen = new Set([targetProfile.number]);
    directContacts.forEach(([contact], directIdx) => {
      const uploaded = state.profiles.get(contact);
      if(!uploaded) return;
      const secondaries = [...(uploaded.contactCounts || new Map()).entries()]
        .filter(([candidate]) => candidate !== targetProfile.number && !directNumbers.has(candidate))
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .slice(0, 3);
      secondaries.forEach(([secondary, count], secIdx) => {
        const secondaryProfile = state.profiles.get(secondary);
        const nodeId = secondaryProfile ? `num:${secondary}` : `contact:${secondary}`;
        if(!secondarySeen.has(secondary)){
          secondarySeen.add(secondary);
          pushNode({
            id: nodeId,
            label: secondaryProfile
              ? `${secondary}\n${secondaryProfile.company} - ثانوي\n${count} اتصال\n${getProfileLayerLabel(secondaryProfile)}`
              : `${secondary}\nصلة ثانوية\n${count} اتصال`,
            shape: 'box',
            nodeType: secondaryProfile ? 'phone' : 'contact',
            level: 3,
            size: 20,
            margin: {top: 9, right: 11, bottom: 9, left: 11},
            widthConstraint: {minimum: 160, maximum: 200},
            color: secondaryProfile
              ? {background: '#ecfeff', border: '#0891b2'}
              : {background: '#f8fafc', border: '#94a3b8'},
            font: {face: 'Tahoma', color: '#111827', size: 11, multi: 'md'}
          });
        }
        pushEdge({
          id: `edge:hierud:secondary:${normalizeGraphIdPart(contact)}:${normalizeGraphIdPart(secondary)}:${directIdx}:${secIdx}`,
          from: `num:${contact}`,
          to: nodeId,
          label: 'Link',
          color: {color: '#06b6d4'},
          width: Math.min(6, 1 + Math.round(count / 2)),
          dashes: count <= 2,
          relationType: secondaryProfile ? 'direct' : 'indirect',
          contactCount: count,
          directionText: `${contact} ↔ ${secondary}`,
          font: {face: 'Tahoma', color: '#0f766e', align: 'middle', size: 10}
        });
      });
    });

    return {nodes, edges, meta};
  }

  if(mode === 'i2hier'){
    const analysisTargetNumber = displayPhone(el('analysisTargetNumber')?.value || '');
    const targetNumber = numberFilter || analysisTargetNumber || (profiles.sort((a, b) => b.records - a.records)[0]?.number || '');
    const targetProfile = profiles.find(p => p.number === targetNumber) || profiles.sort((a, b) => b.records - a.records)[0];
    if(!targetProfile) return {nodes: [], edges: [], meta};
    const rootId = `case:${targetProfile.number}`;
    const targetContactCounts = targetProfile.contactCounts || new Map();
    const targetImeiCounts = targetProfile.imeiCounts || new Map();
    const targetLocationCounts = targetProfile.locationCounts || new Map();
    const targetImeis = targetProfile.imeis || new Set();
    const targetLocations = targetProfile.locations || new Set();
    const totalCalls = [...targetContactCounts.values()].reduce((sum, count) => sum + count, 0);
    const topImei = [...targetImeiCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, Math.min(imeiLimit, 4));
    const topLocations = [...targetLocationCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, Math.min(locationLimit, 4));
    const topContacts = [...targetContactCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, Math.min(contactLimit, 8));
    const contactsSectionId = `section:contacts:${targetProfile.number}`;
    const addedHierNodeIds = new Set();
    const pushHierNode = node => {
      if(addedHierNodeIds.has(node.id)) return;
      addedHierNodeIds.add(node.id);
      nodes.push(captureNodeBase(node));
    };
    const addedHierEdgeIds = new Set();
    const pushHierEdge = edge => {
      if(addedHierEdgeIds.has(edge.id)) return;
      addedHierEdgeIds.add(edge.id);
      edges.push(captureEdgeBase(edge));
    };
    const ensureHierImeiNode = (imei, count = 0, preferredIndex = null) => {
      const nodeId = `imei:${imei}`;
      if(!addedHierNodeIds.has(nodeId)){
        const titleIndex = preferredIndex != null ? preferredIndex + 1 : (topImei.findIndex(([value]) => value === imei) + 1 || '');
        pushHierNode({
          id: nodeId,
          label: `${titleIndex ? `IMEI-${titleIndex}` : 'IMEI'}\n${imei}\n${count} ظهور`,
          shape: 'box',
          nodeType: 'imei',
          level: 2,
          margin: 12,
          color: {background: '#dbeafe', border: '#1d4ed8'},
          font: {face: 'Tahoma', color: '#0f172a', size: 13, multi: 'md'}
        });
      }
      return nodeId;
    };
    const sharedImeiProfiles = profiles
      .filter(p => p.number !== targetProfile.number)
      .map(p => ({
        profile: p,
        shared: intersectionValues(targetImeis, p.imeis || new Set())
      }))
      .filter(entry => entry.shared.length)
      .sort((a, b) => b.shared.length - a.shared.length || b.profile.records - a.profile.records)
      .slice(0, 8);

    pushHierNode({
      id: rootId,
      label: `الهدف الرئيسي\nرقم: ${targetProfile.number}\nمجموع النشاط: ${targetProfile.records} سجل / ${totalCalls} اتصال\nأول ظهور: ${formatDateTime(targetProfile.first).slice(0, 16)}\nآخر ظهور: ${formatDateTime(targetProfile.last).slice(0, 16)}`,
      shape: 'box',
      nodeType: 'case',
      level: 1,
      margin: 14,
      widthConstraint: {minimum: 320, maximum: 360},
      color: {background: '#fff5f5', border: '#b91c1c'},
      font: {face: 'Tahoma', color: '#111827', size: 16, multi: 'md'},
      borderWidth: 3
    });

    topImei.forEach(([imei, count], idx) => {
      const nodeId = ensureHierImeiNode(imei, count, idx);
      pushHierEdge({
        id: `edge:case-imei:${targetProfile.number}:${normalizeGraphIdPart(imei)}`,
        from: rootId,
        to: nodeId,
        label: 'IMEI',
        color: {color: '#2563eb'},
        width: Math.min(6, 1 + count),
        relationType: 'number_imei',
        strength: count,
        font: {face: 'Tahoma', color: '#1e3a8a', align: 'middle', size: 11}
      });
    });

    topLocations.forEach(([loc, count], idx) => {
      const nodeId = `loc:${loc}`;
      pushHierNode({
        id: nodeId,
        label: `${idx === 0 ? 'موقع رئيسي' : 'موقع'}\n${loc.length > 46 ? `${loc.slice(0, 46)}...` : loc}\n${count} ظهور`,
        shape: 'diamond',
        nodeType: 'location',
        level: 2,
        color: {background: '#dcfce7', border: '#15803d'},
        font: {face: 'Tahoma', color: '#0f172a', size: 12, multi: 'md'}
      });
      pushHierEdge({
        id: `edge:case-loc:${targetProfile.number}:${normalizeGraphIdPart(loc)}:${idx}`,
        from: rootId,
        to: nodeId,
        label: 'SITE',
        color: {color: '#15803d'},
        width: Math.min(6, 1 + count),
        relationType: 'number_location',
        strength: count,
        font: {face: 'Tahoma', color: '#14532d', align: 'middle', size: 11}
      });
    });

    if(sharedImeiProfiles.length){
      sharedImeiProfiles.forEach((entry, idx) => {
        const p = entry.profile;
        const nodeId = `num:${p.number}`;
        pushHierNode({
          id: nodeId,
          label: `${p.number}\n${entry.shared.length} IMEI مشتركة\n${getProfileLayerLabel(p)}`,
          shape: 'circle',
          nodeType: 'phone',
          level: 3,
          size: Math.max(18, Math.min(28, 14 + entry.shared.length * 2)),
          color: {background: '#fff7ed', border: '#c2410c'},
          font: {face: 'Tahoma', color: '#111827', size: 12, multi: 'md'}
        });
        pushHierEdge({
          id: `edge:case-shared-imei:${targetProfile.number}:${normalizeGraphIdPart(p.number)}:${idx}`,
          from: rootId,
          to: nodeId,
          label: `${entry.shared.length} IMEI`,
          color: {color: '#2563eb'},
          width: Math.min(7, 1 + entry.shared.length),
          relationType: 'shared_imei',
          sharedImei: entry.shared,
          strength: entry.shared.length,
          font: {face: 'Tahoma', color: '#1e3a8a', align: 'top', size: 11}
        });
        entry.shared.forEach((imei, sharedIdx) => {
          const imeiCount = targetImeiCounts.get(imei) || (p.imeiCounts?.get(imei) || 0);
          const imeiNodeId = ensureHierImeiNode(imei, imeiCount);
          pushHierEdge({
            id: `edge:shared-imei-number:${normalizeGraphIdPart(p.number)}:${normalizeGraphIdPart(imei)}:${sharedIdx}`,
            from: nodeId,
            to: imeiNodeId,
            label: 'SHARED IMEI',
            color: {color: '#2563eb'},
            width: Math.min(7, 2 + entry.shared.length),
            dashes: false,
            relationType: 'shared_imei',
            sharedImei: [imei],
            strength: entry.shared.length,
            font: {face: 'Tahoma', color: '#1e3a8a', align: 'middle', size: 10}
          });
        });
      });
    }

    pushHierNode({
      id: contactsSectionId,
      label: 'الأرقام الأكثر اتصالًا',
      shape: 'box',
      nodeType: 'section',
      level: 3,
      margin: 12,
      color: {background: '#f8fafc', border: '#475569'},
      font: {face: 'Tahoma', color: '#0f172a', size: 15}
    });
    pushHierEdge({
      id: `edge:case-section:${targetProfile.number}`,
      from: rootId,
      to: contactsSectionId,
      color: {color: '#475569'},
      width: 2,
      relationType: 'section'
    });

    topContacts.forEach(([contact, count], idx) => {
      const uploaded = state.profiles.get(contact);
      const sharedImeiCount = uploaded ? intersectionValues(targetImeis, uploaded.imeis || new Set()).length : 0;
      const sharedLocCount = uploaded ? intersectionValues(targetLocations, uploaded.locations || new Set()).length : 0;
      const note = sharedImeiCount ? 'مشترك IMEI' : sharedLocCount ? 'مشترك موقع' : 'اتصالات فقط';
      const nodeId = uploaded ? `num:${contact}` : `contact:${contact}`;
      pushHierNode({
        id: nodeId,
        label: `${contact}\n${count} اتصال\n${note}`,
        shape: uploaded ? 'circle' : 'ellipse',
        nodeType: uploaded ? 'phone' : 'contact',
        level: 4,
        size: uploaded ? Math.max(18, Math.min(28, 12 + count)) : 20,
        color: uploaded ? {background: '#fff7ed', border: '#c2410c'} : {background: '#fce7f3', border: '#db2777'},
        font: {face: 'Tahoma', color: '#111827', size: 12, multi: 'md'}
      });
      pushHierEdge({
        id: `edge:section-contact:${targetProfile.number}:${normalizeGraphIdPart(contact)}:${idx}`,
        from: contactsSectionId,
        to: nodeId,
        label: `${count} اتصال`,
        color: {color: uploaded ? '#b91c1c' : '#ec4899'},
        width: Math.min(8, 1 + count),
        dashes: count <= 2,
        relationType: uploaded ? 'call' : 'indirect',
        contactCount: count,
        directionText: `${targetProfile.number} ↔ ${contact}`,
        strength: count,
        font: {face: 'Tahoma', color: uploaded ? '#7f1d1d' : '#9f1239', align: 'top', size: 11}
      });
    });
    return {nodes, edges, meta};
  }

  if(mode !== 'i2'){
    profiles
      .filter(p => !excludedContacts.has(p.number))
      .forEach(p => nodes.push(captureNodeBase({id: `num:${p.number}`, label: p.number, shape: 'dot', size: 22, level: 1, nodeType: 'phone', color: {background: '#10b981', border: '#047857'}, font: {face: 'Tahoma', color: '#111'}})));
    if(showImei){
      [...imeiUsage.entries()].sort((a, b) => b[1].length - a[1].length).slice(0, imeiLimit).forEach(([imei, numbers]) => {
        const danger = dangerSet.has(imei);
        nodes.push(captureNodeBase({id: `imei:${imei}`, label: danger ? `⚠ ${imei}` : imei, shape: 'box', level: 2, nodeType: 'imei', color: danger ? {background: '#fee2e2', border: '#b42318'} : {background: '#fff7ed', border: '#c2410c'}, font: {face: 'Tahoma', color: '#111'}}));
        numbers.filter(number => !excludedContacts.has(number)).forEach(number => edges.push(captureEdgeBase({from: `num:${number}`, to: `imei:${imei}`, color: {color: danger ? '#b42318' : '#c2410c'}, width: danger ? 3 : 2, relationType: 'number_imei'})));
      });
    }
    if(showLocations){
      [...locUsage.entries()].filter(([, nums]) => nums.length >= 2).sort((a, b) => b[1].length - a[1].length).slice(0, locationLimit).forEach(([loc, numbers]) => {
        nodes.push(captureNodeBase({id: `loc:${loc}`, label: loc.length > 28 ? `${loc.slice(0, 28)}...` : loc, shape: 'diamond', level: 3, nodeType: 'location', color: {background: '#eff6ff', border: '#1d4ed8'}, font: {face: 'Tahoma', color: '#111'}}));
        numbers.filter(number => !excludedContacts.has(number)).forEach(number => edges.push(captureEdgeBase({from: `num:${number}`, to: `loc:${loc}`, dashes: true, color: {color: '#1d4ed8'}, relationType: 'number_location'})));
      });
    }
    if(showContactGraphLinks){
      const contactEntries = [...contactUsage.entries()].filter(([, owners]) => owners.length >= 1).sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0])).slice(0, contactLimit);
      for(const [contact, owners] of contactEntries){
        if(excludedContacts.has(contact)) continue;
        if(visibleProfileNumbers.has(contact)) continue;
        nodes.push(captureNodeBase({id: `contact:${contact}`, label: contact, shape: 'box', level: 2, nodeType: 'contact', color: {background: '#f8fafc', border: '#94a3b8'}, font: {face: 'Tahoma', color: '#0f172a'}}));
        owners.filter(entry => !excludedContacts.has(entry.owner)).forEach(entry => edges.push(captureEdgeBase({
          id: `edge:contact:${entry.owner}:${contact}`, from: `num:${entry.owner}`, to: `contact:${contact}`, color: {color: '#fb7185'}, width: 2, smooth: {type: 'dynamic'},
          label: `${entry.count} اتصال`, font: {face: 'Tahoma', color: '#9f1239', align: 'middle'}, relationType: 'indirect', directionText: `${entry.owner} اتصل بـ ${contact}`, contactCount: entry.count
        })));
      }
      for(const [key, weight] of directContactPairs.entries()){
        const [a, b] = key.split('|');
        if(excludedContacts.has(a) || excludedContacts.has(b)) continue;
        if(!visibleProfileNumbers.has(a) || !visibleProfileNumbers.has(b)) continue;
        const total = weight.aToB + weight.bToA;
        const directionText = [];
        if(weight.aToB) directionText.push(`${a} -> ${b}: ${weight.aToB}`);
        if(weight.bToA) directionText.push(`${b} -> ${a}: ${weight.bToA}`);
        edges.push(captureEdgeBase({id: `edge:direct:${a}:${b}`, from: `num:${a}`, to: `num:${b}`, color: {color: '#e11d48'}, width: Math.min(6, 1 + total), smooth: {type: 'curvedCW', roundness: 0.18}, label: `${total} اتصال`, font: {face: 'Tahoma', color: '#9f1239', align: 'middle'}, relationType: 'direct', directionText: directionText.join(' | '), contactCount: total}));
      }
    }
    return {nodes, edges, meta};
  }

  if(numberFilter){
    const targetProfile = profiles.find(p => p.number === numberFilter);
    if(targetProfile){
      const addedNodeIds = new Set();
      const addedEdgeIds = new Set();
      const pushNode = node => {
        if(addedNodeIds.has(node.id)) return;
        addedNodeIds.add(node.id);
        nodes.push(captureNodeBase(node));
      };
      const pushEdge = edge => {
        if(addedEdgeIds.has(edge.id)) return;
        addedEdgeIds.add(edge.id);
        edges.push(captureEdgeBase(edge));
      };

      const targetId = `num:${targetProfile.number}`;
      const directContacts = [...(targetProfile.contactCounts || new Map()).entries()]
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .slice(0, Math.min(contactLimit, 8));
      const topImeis = [...(targetProfile.imeiCounts || new Map()).entries()]
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .slice(0, Math.min(imeiLimit, 6));
      const topLocations = showLocations
        ? [...(targetProfile.locationCounts || new Map()).entries()]
          .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
          .slice(0, Math.min(locationLimit, 3))
        : [];

      pushNode(captureNodeBase({
        id: targetId,
        label: targetProfile.number,
        shape: 'circle',
        nodeType: 'phone',
        size: 34,
        color: {background: '#b91c1c', border: '#7f1d1d'},
        font: {face: 'Tahoma', color: '#ffffff', size: 15}
      }));

      if(showImei && toggles.showImeiLinks){
        topImeis.forEach(([imei, count], idx) => {
          const imeiNodeId = `imei:${imei}`;
          pushNode(captureNodeBase({
            id: imeiNodeId,
            label: imei,
            shape: 'box',
            size: 20,
            nodeType: 'imei',
            color: {background: '#dbeafe', border: '#1d4ed8'},
            font: {face: 'Tahoma', color: '#0f172a', size: 11}
          }));
          pushEdge(captureEdgeBase({
            id: `edge:i2:number-imei:${targetProfile.number}:${normalizeGraphIdPart(imei)}:${idx}`,
            from: targetId,
            to: imeiNodeId,
            label: 'IMEI',
            color: {color: '#2563eb'},
            width: Math.min(6, 1 + count),
            dashes: false,
            relationType: 'number_imei',
            strength: count,
            font: {face: 'Tahoma', color: '#1e3a8a', align: 'middle', size: 10}
          }));

          const sharedProfiles = profiles
            .filter(p => p.number !== targetProfile.number && !excludedContacts.has(p.number) && (p.imeis || new Set()).has(imei))
            .sort((a, b) => (b.imeiCounts?.get(imei) || 0) - (a.imeiCounts?.get(imei) || 0) || b.records - a.records)
            .slice(0, 3);

          if(sharedProfiles.length > 0){
            meta.sharedImeiGroups.push({nodeId: imeiNodeId, numbers: [targetProfile.number, ...sharedProfiles.map(p => p.number)]});
          }

          sharedProfiles.forEach((profile, sharedIdx) => {
            const profileNodeId = `num:${profile.number}`;
            pushNode(captureNodeBase(applyRiskStylingToPhoneNode({
              id: profileNodeId,
              label: profile.number,
              shape: 'circle',
              nodeType: 'phone',
              size: 24,
              color: {background: '#f8fafc', border: '#475569'},
              font: {face: 'Tahoma', color: '#0f172a', size: 12}
            }, profile)));
            pushEdge(captureEdgeBase({
              id: `edge:i2:shared-imei:${normalizeGraphIdPart(targetProfile.number)}:${normalizeGraphIdPart(profile.number)}:${normalizeGraphIdPart(imei)}:${sharedIdx}`,
              from: profileNodeId,
              to: imeiNodeId,
              label: 'SHARED IMEI',
              color: {color: '#2563eb'},
              width: 2.5,
              dashes: false,
              relationType: 'shared_imei',
              sharedImei: [imei],
              strength: 1,
              font: {face: 'Tahoma', color: '#1e3a8a', align: 'top', size: 10}
            }));
          });
        });
      }

      if(showLocations && toggles.showLocationLinks){
        topLocations.forEach(([loc, count], idx) => {
          const locNodeId = `loc:${loc}`;
          pushNode(captureNodeBase({
            id: locNodeId,
            label: loc.length > 28 ? `${loc.slice(0, 28)}...` : loc,
            shape: 'diamond',
            size: 18,
            nodeType: 'location',
            color: {background: '#dcfce7', border: '#15803d'},
            font: {face: 'Tahoma', color: '#0f172a', size: 10}
          }));
          pushEdge(captureEdgeBase({
            id: `edge:i2:number-loc:${targetProfile.number}:${normalizeGraphIdPart(loc)}:${idx}`,
            from: targetId,
            to: locNodeId,
            label: 'CO-LOCATION',
            color: {color: '#15803d'},
            width: Math.min(5, 1 + count),
            dashes: false,
            relationType: 'number_location',
            strength: count,
            font: {face: 'Tahoma', color: '#14532d', align: 'middle', size: 10}
          }));
        });
      }

      if(toggles.showCalls || toggles.showNumberLinks || showContactGraphLinks){
        directContacts.forEach(([contact, count], idx) => {
          if(excludedContacts.has(contact)) return;
          const uploaded = state.profiles.get(contact);
          const nodeId = uploaded ? `num:${contact}` : `contact:${contact}`;
            pushNode(captureNodeBase(applyRiskStylingToPhoneNode({
              id: nodeId,
              label: contact,
              shape: uploaded ? 'circle' : 'ellipse',
              nodeType: uploaded ? 'phone' : 'contact',
              size: uploaded ? 23 : 20,
              color: uploaded ? {background: '#f8fafc', border: '#475569'} : {background: '#fce7f3', border: '#e11d48'},
              font: {face: 'Tahoma', color: uploaded ? '#0f172a' : '#4c0519', size: 11}
            }, uploaded)));
          pushEdge(captureEdgeBase({
            id: `edge:i2:call:${normalizeGraphIdPart(targetProfile.number)}:${normalizeGraphIdPart(contact)}:${idx}`,
            from: targetId,
            to: nodeId,
            label: 'CALL',
            color: {color: '#b91c1c'},
            width: Math.min(7, 1 + count),
            dashes: count <= 2,
            relationType: uploaded ? 'call' : 'indirect',
            contactCount: count,
            strength: count,
            directionText: `${targetProfile.number} ↔ ${contact}`,
            font: {face: 'Tahoma', color: '#7f1d1d', align: 'top', size: 11}
          }));
        });
      }

      return {nodes, edges, meta};
    }
  }

  const degreeMap = new Map();
  const pairMap = new Map(pairs.map(pair => [pairKey(pair.a, pair.b), pair]));
  const registerDegree = number => degreeMap.set(number, (degreeMap.get(number) || 0) + 1);
  const addPairEdge = edge => {
    edges.push(captureEdgeBase(edge));
    if(edge.from?.startsWith('num:')) registerDegree(edge.from.slice(4));
    if(edge.to?.startsWith('num:')) registerDegree(edge.to.slice(4));
  };

  if(showImei && toggles.showImeiLinks){
    [...imeiUsage.entries()].sort((a, b) => b[1].length - a[1].length).slice(0, imeiLimit).forEach(([imei, numbers]) => {
      const uniqueNumbers = [...new Set(numbers)].filter(number => !excludedContacts.has(number));
      nodes.push(captureNodeBase({id: `imei:${imei}`, label: imei, shape: 'box', size: Math.min(24, 14 + uniqueNumbers.length * 2), nodeType: 'imei', color: {background: '#dbeafe', border: '#1d4ed8'}, font: {face: 'Tahoma', color: '#0f172a', size: 12}}));
      uniqueNumbers.forEach(number => edges.push(captureEdgeBase({id: `edge:number-imei:${number}:${imei}`, from: `num:${number}`, to: `imei:${imei}`, label: 'IMEI', color: {color: '#2563eb'}, width: uniqueNumbers.length >= 3 ? 3 : 2, dashes: uniqueNumbers.length <= 1, relationType: 'number_imei', strength: uniqueNumbers.length, font: {face: 'Tahoma', color: '#1e3a8a', align: 'middle', size: 11}})));
      if(uniqueNumbers.length > 1){
        meta.sharedImeiGroups.push({nodeId: `imei:${imei}`, numbers: uniqueNumbers});
        for(let i = 0; i < uniqueNumbers.length; i++){
          for(let j = i + 1; j < uniqueNumbers.length; j++){
            const a = uniqueNumbers[i], b = uniqueNumbers[j];
            const pair = pairMap.get(pairKey(a, b));
            const sharedCount = pair?.sharedImei?.length || 1;
            if(sharedCount < minInteraction) continue;
            addPairEdge({id: `edge:shared-imei:${a}:${b}:${normalizeGraphIdPart(imei)}:${i}:${j}`, from: `num:${a}`, to: `num:${b}`, label: `SHARED IMEI`, title: imei, color: {color: '#2563eb'}, width: Math.min(7, 1 + sharedCount), dashes: sharedCount <= 1, smooth: {type: 'curvedCCW', roundness: 0.12}, relationType: 'shared_imei', sharedImei: [imei], strength: sharedCount, font: {face: 'Tahoma', color: '#1e3a8a', align: 'top', size: 11}});
          }
        }
      }
    });
  }
  if(showLocations && toggles.showLocationLinks){
    [...locUsage.entries()].filter(([, nums]) => nums.length >= 2).sort((a, b) => b[1].length - a[1].length).slice(0, locationLimit).forEach(([loc, numbers]) => {
      const uniqueNumbers = [...new Set(numbers)].filter(number => !excludedContacts.has(number));
      nodes.push(captureNodeBase({id: `loc:${loc}`, label: loc.length > 28 ? `${loc.slice(0, 28)}...` : loc, shape: 'diamond', size: Math.min(22, 12 + uniqueNumbers.length * 2), nodeType: 'location', color: {background: '#dcfce7', border: '#15803d'}, font: {face: 'Tahoma', color: '#0f172a', size: 12}}));
      uniqueNumbers.forEach(number => edges.push(captureEdgeBase({id: `edge:number-loc:${number}:${loc}`, from: `num:${number}`, to: `loc:${loc}`, label: 'SITE', color: {color: '#15803d'}, width: uniqueNumbers.length >= 3 ? 3 : 2, dashes: uniqueNumbers.length <= 1, relationType: 'number_location', strength: uniqueNumbers.length, font: {face: 'Tahoma', color: '#14532d', align: 'middle', size: 11}})));
      if(uniqueNumbers.length > 1){
        meta.sharedLocationGroups.push({nodeId: `loc:${loc}`, numbers: uniqueNumbers});
        for(let i = 0; i < uniqueNumbers.length; i++){
          for(let j = i + 1; j < uniqueNumbers.length; j++){
            const a = uniqueNumbers[i], b = uniqueNumbers[j];
            const pair = pairMap.get(pairKey(a, b));
            const sharedCount = pair?.sharedLoc?.length || 1;
            if(sharedCount < minInteraction) continue;
            addPairEdge({id: `edge:co-location:${a}:${b}:${normalizeGraphIdPart(loc)}:${i}:${j}`, from: `num:${a}`, to: `num:${b}`, label: `CO-LOCATION`, title: loc, color: {color: '#15803d'}, width: Math.min(7, 1 + sharedCount), dashes: sharedCount <= 1, smooth: {type: 'curvedCW', roundness: 0.08}, relationType: 'co_location', sharedLocation: loc, strength: sharedCount, font: {face: 'Tahoma', color: '#14532d', align: 'top', size: 11}});
          }
        }
      }
    });
  }
  if(showContactGraphLinks && toggles.showCalls){
    const contactEntries = [...contactUsage.entries()].filter(([, owners]) => owners.length >= 1).sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0])).slice(0, contactLimit);
    for(const [contact, owners] of contactEntries){
      if(excludedContacts.has(contact)) continue;
      if(visibleProfileNumbers.has(contact)) continue;
      const total = owners.reduce((sum, entry) => sum + (entry.count || 0), 0);
      if(total < minInteraction) continue;
      nodes.push(captureNodeBase({id: `contact:${contact}`, label: contact, shape: 'ellipse', size: Math.min(22, 12 + owners.length * 2), nodeType: 'contact', color: {background: '#fce7f3', border: '#e11d48'}, font: {face: 'Tahoma', color: '#4c0519', size: 11}}));
      owners.filter(entry => !excludedContacts.has(entry.owner)).forEach(entry => edges.push(captureEdgeBase({id: `edge:contact:${entry.owner}:${contact}`, from: `num:${entry.owner}`, to: `contact:${contact}`, color: {color: '#f472b6'}, width: Math.min(6, 1 + entry.count), dashes: entry.count <= 2, smooth: {type: 'dynamic'}, label: `CALL ${entry.count}`, font: {face: 'Tahoma', color: '#9f1239', align: 'middle', size: 11}, relationType: 'indirect', directionText: `${entry.owner} اتصل بـ ${contact}`, contactCount: entry.count, strength: entry.count})));
    }
    for(const [key, weight] of directContactPairs.entries()){
      const [a, b] = key.split('|');
      if(excludedContacts.has(a) || excludedContacts.has(b)) continue;
      if(!visibleProfileNumbers.has(a) || !visibleProfileNumbers.has(b)) continue;
      const total = weight.aToB + weight.bToA;
      if(total < minInteraction) continue;
      const directionText = [];
      if(weight.aToB) directionText.push(`${a} -> ${b}: ${weight.aToB}`);
      if(weight.bToA) directionText.push(`${b} -> ${a}: ${weight.bToA}`);
      addPairEdge({id: `edge:direct:${a}:${b}`, from: `num:${a}`, to: `num:${b}`, color: {color: '#b91c1c'}, width: Math.min(8, 1 + total), dashes: total <= 2, smooth: {type: 'straightCross'}, label: 'CALL', font: {face: 'Tahoma', color: '#7f1d1d', align: 'top', size: 12}, relationType: 'call', directionText: directionText.join(' | '), contactCount: total, strength: total});
    }
  }

      profiles.filter(p => !excludedContacts.has(p.number)).forEach(p => {
      const activity = p.records + (p.contacts?.size || 0) * 3 + (degreeMap.get(p.number) || 0) * 6;
      const isTarget = !!numberFilter && p.number === numberFilter;
      const highActivity = !isTarget && activity >= 80;
      nodes.push(captureNodeBase(applyRiskStylingToPhoneNode({
        id: `num:${p.number}`,
        label: p.number,
        shape: 'circle',
        nodeType: 'phone',
        size: isTarget ? 34 : Math.max(18, Math.min(34, 14 + Math.round(activity / 8))),
        color: isTarget ? {background: '#b91c1c', border: '#7f1d1d'} : highActivity ? {background: '#fb923c', border: '#c2410c'} : {background: '#f8fafc', border: '#475569'},
        font: {face: 'Tahoma', color: isTarget || highActivity ? '#ffffff' : '#0f172a', size: isTarget ? 15 : 13}
      }, p, {isTarget})));
    });
  return {nodes, edges, meta};
}
function fadeGraphColor(input, alpha = 0.15){
  const raw = typeof input === 'string' ? input : (input?.background || input?.color || '#94a3b8');
  const hex = String(raw).replace('#', '');
  const full = hex.length === 3 ? hex.split('').map(ch => ch + ch).join('') : hex.padEnd(6, '0');
  return `rgba(${parseInt(full.slice(0, 2), 16)}, ${parseInt(full.slice(2, 4), 16)}, ${parseInt(full.slice(4, 6), 16)}, ${alpha})`;
}
function restoreGraphVisuals(){
  if(!state.network) return;
  state.network.body.data.nodes.get().forEach(node => {
    state.network.body.data.nodes.update({id: node.id, color: node.baseColor || node.color, font: node.baseFont || node.font, size: node.baseSize || node.size});
  });
  state.network.body.data.edges.get().forEach(edge => {
    if(shouldUseOrthogonalRouting()){
      state.network.body.data.edges.update({
        id: edge.id,
        drawColor: edge.baseColor || edge.color,
        drawFont: edge.baseFont || edge.font,
        drawWidth: edge.baseWidth || edge.width,
        drawDashes: edge.baseDashes || false,
        color: makeTransparentEdgeColor(),
        font: {...(edge.baseFont || edge.font || {}), color: 'rgba(15,23,42,0)'},
        width: Math.max(10, (edge.baseWidth || edge.width || 2) + 6),
        dashes: false
      });
    }else{
      state.network.body.data.edges.update({id: edge.id, color: edge.baseColor || edge.color, font: edge.baseFont || edge.font, width: edge.baseWidth || edge.width, dashes: edge.baseDashes || false});
    }
  });
}
function applyGraphFocus(nodeIds, edgeIds){
  if(!state.network) return;
  restoreGraphVisuals();
  const nodeSet = new Set(nodeIds || []);
  const edgeSet = new Set(edgeIds || []);
  state.network.body.data.nodes.get().forEach(node => {
    if(nodeSet.has(node.id)) return;
    state.network.body.data.nodes.update({id: node.id, color: {background: fadeGraphColor(node.baseColor?.background, 0.12), border: fadeGraphColor(node.baseColor?.border, 0.22)}, font: {...(node.baseFont || {}), color: 'rgba(15,23,42,0.24)'}});
  });
  state.network.body.data.edges.get().forEach(edge => {
    if(edgeSet.has(edge.id)){
      if(shouldUseOrthogonalRouting()){
        state.network.body.data.edges.update({
          id: edge.id,
          drawColor: edge.baseColor || edge.color,
          drawFont: edge.baseFont || edge.font,
          drawWidth: edge.baseWidth || edge.width,
          drawDashes: edge.baseDashes || false
        });
      }
      return;
    }
    if(shouldUseOrthogonalRouting()){
      state.network.body.data.edges.update({
        id: edge.id,
        drawColor: {color: fadeGraphColor(edge.baseColor?.color, 0.12)},
        drawFont: {...(edge.baseFont || {}), color: 'rgba(30,41,59,0.18)'},
        drawWidth: Math.max(1, (edge.baseWidth || edge.width || 1) * 0.8),
        drawDashes: true
      });
    }else{
      state.network.body.data.edges.update({id: edge.id, color: {color: fadeGraphColor(edge.baseColor?.color, 0.12)}, font: {...(edge.baseFont || {}), color: 'rgba(30,41,59,0.18)'}});
    }
  });
}
function shouldUseOrthogonalRouting(mode = getGraphMode(), editorMode = getGraphEditorMode()){
  return false;
}
function makeTransparentEdgeColor(){
  return {
    color: 'rgba(15,23,42,0.01)',
    highlight: 'rgba(15,23,42,0.01)',
    hover: 'rgba(15,23,42,0.01)',
    inherit: false,
    opacity: 0.01
  };
}
function hideNativeEdgesForRouting(){
  if(!state.network) return;
  state.network.body.data.edges.get().forEach(edge => {
    state.network.body.data.edges.update({
      id: edge.id,
      drawColor: edge.drawColor || edge.baseColor || edge.color,
      drawFont: edge.drawFont || edge.baseFont || edge.font,
      drawWidth: edge.drawWidth || edge.baseWidth || edge.width || 2,
      drawDashes: typeof edge.drawDashes === 'boolean' ? edge.drawDashes : !!(edge.baseDashes || edge.dashes),
      color: makeTransparentEdgeColor(),
      font: {...(edge.baseFont || edge.font || {}), color: 'rgba(15,23,42,0)'},
      width: Math.max(10, (edge.baseWidth || edge.width || 2) + 6),
      smooth: false
    });
  });
}
function getOrthNodeBox(nodeId){
  if(!state.network?.body?.nodes?.[nodeId]) return null;
  const bodyNode = state.network.body.nodes[nodeId];
  const x = bodyNode.x ?? 0;
  const y = bodyNode.y ?? 0;
  const width = Math.max(42, Math.round(bodyNode.shape?.width || bodyNode.width || 64));
  const height = Math.max(28, Math.round(bodyNode.shape?.height || bodyNode.height || 42));
  return {
    id: nodeId,
    x,
    y,
    left: x - width / 2,
    right: x + width / 2,
    top: y - height / 2,
    bottom: y + height / 2,
    width,
    height
  };
}
function getOrthSide(fromBox, toBox){
  const dx = toBox.x - fromBox.x;
  const dy = toBox.y - fromBox.y;
  if(Math.abs(dx) >= Math.abs(dy)) return dx >= 0 ? 'right' : 'left';
  return dy >= 0 ? 'bottom' : 'top';
}
function getOrthAnchor(box, side, lane = 0){
  const spacing = 14;
  if(side === 'left') return {x: box.left, y: box.y + lane * spacing};
  if(side === 'right') return {x: box.right, y: box.y + lane * spacing};
  if(side === 'top') return {x: box.x + lane * spacing, y: box.top};
  return {x: box.x + lane * spacing, y: box.bottom};
}
function extendOrthPoint(point, side, distance){
  if(side === 'left') return {x: point.x - distance, y: point.y};
  if(side === 'right') return {x: point.x + distance, y: point.y};
  if(side === 'top') return {x: point.x, y: point.y - distance};
  return {x: point.x, y: point.y + distance};
}
function pointKey(point){
  return `${Math.round(point.x)}|${Math.round(point.y)}`;
}
function dedupeOrthPoints(points){
  const out = [];
  let last = null;
  for(const point of points){
    const key = pointKey(point);
    if(last === key) continue;
    out.push(point);
    last = key;
  }
  return out;
}
function buildOrthogonalRoute(edge, routingContext){
  const fromBox = getOrthNodeBox(edge.from);
  const toBox = getOrthNodeBox(edge.to);
  if(!fromBox || !toBox) return null;
  const leftToRight = toBox.x >= fromBox.x;
  const sideFrom = leftToRight ? 'right' : 'left';
  const sideTo = leftToRight ? 'left' : 'right';
  const laneFrom = routingContext.anchorOffsets.get(`${edge.from}:${sideFrom}:${edge.id}`) || 0;
  const laneTo = routingContext.anchorOffsets.get(`${edge.to}:${sideTo}:${edge.id}`) || 0;
  const start = getOrthAnchor(fromBox, sideFrom, laneFrom);
  const end = getOrthAnchor(toBox, sideTo, laneTo);
  const strength = edge.drawWidth || edge.baseWidth || edge.width || 2;
  const stub = 18 + Math.min(18, strength * 3);
  const startStub = extendOrthPoint(start, sideFrom, stub);
  const endStub = extendOrthPoint(end, sideTo, stub);
  const baseMidX = Math.round((fromBox.x + toBox.x) / 2);
  const laneBias = (routingContext.routeOffsets.get(edge.id) || 0) * 18;
  let midX = baseMidX + laneBias;
  const minClearance = 18;
  if(leftToRight){
    midX = Math.max(midX, startStub.x + minClearance);
    midX = Math.min(midX, endStub.x - minClearance);
  }else{
    midX = Math.min(midX, startStub.x - minClearance);
    midX = Math.max(midX, endStub.x + minClearance);
  }
  if(!Number.isFinite(midX) || Math.abs(endStub.x - startStub.x) < minClearance * 2){
    midX = Math.round((startStub.x + endStub.x) / 2);
  }
  const bend1 = {x: midX, y: startStub.y};
  const bend2 = {x: midX, y: endStub.y};
  return dedupeOrthPoints([start, startStub, bend1, bend2, endStub, end]);
}
function buildOrthogonalRoutingContext(edgeList){
  const descriptors = edgeList
    .map(edge => {
      const fromBox = getOrthNodeBox(edge.from);
      const toBox = getOrthNodeBox(edge.to);
      if(!fromBox || !toBox) return null;
      const leftToRight = toBox.x >= fromBox.x;
      return {edge, fromBox, toBox, sideFrom: leftToRight ? 'right' : 'left', sideTo: leftToRight ? 'left' : 'right'};
    })
    .filter(Boolean);
  const anchorGroups = new Map();
  descriptors.forEach(descriptor => {
    const fromKey = `${descriptor.edge.from}:${descriptor.sideFrom}`;
    const toKey = `${descriptor.edge.to}:${descriptor.sideTo}`;
    if(!anchorGroups.has(fromKey)) anchorGroups.set(fromKey, []);
    if(!anchorGroups.has(toKey)) anchorGroups.set(toKey, []);
    anchorGroups.get(fromKey).push(descriptor.edge.id);
    anchorGroups.get(toKey).push(descriptor.edge.id);
  });
  const anchorOffsets = new Map();
  anchorGroups.forEach((ids, key) => {
    const unique = [...new Set(ids)];
    unique.forEach((id, index) => {
      const spread = index - (unique.length - 1) / 2;
      anchorOffsets.set(`${key}:${id}`, spread);
    });
  });
  const routeGroups = new Map();
  descriptors.forEach(descriptor => {
    const baseMidX = Math.round((descriptor.fromBox.x + descriptor.toBox.x) / 2);
    const bandY = Math.round((descriptor.fromBox.y + descriptor.toBox.y) / 80);
    const bucket = `midX:${Math.round(baseMidX / 40)}:band:${bandY}`;
    if(!routeGroups.has(bucket)) routeGroups.set(bucket, []);
    routeGroups.get(bucket).push(descriptor.edge.id);
  });
  const routeOffsets = new Map();
  routeGroups.forEach(ids => {
    ids.forEach((id, index) => {
      routeOffsets.set(id, index - (ids.length - 1) / 2);
    });
  });
  return {anchorOffsets, routeOffsets};
}
function getOrthogonalLabelPoint(points){
  if(!points?.length) return null;
  let longest = -1;
  let labelPoint = null;
  for(let i = 1; i < points.length; i++){
    const a = points[i - 1];
    const b = points[i];
    const len = Math.abs(b.x - a.x) + Math.abs(b.y - a.y);
    if(len > longest){
      longest = len;
      labelPoint = {x: (a.x + b.x) / 2, y: (a.y + b.y) / 2};
    }
  }
  return labelPoint || points[Math.floor(points.length / 2)];
}
function drawOrthogonalPath(ctx, points, edge){
  if(!points || points.length < 2) return;
  const color = edge.drawColor?.color || edge.drawColor || edge.baseColor?.color || '#475569';
  const width = edge.drawWidth || edge.baseWidth || edge.width || 2;
  const dashed = typeof edge.drawDashes === 'boolean' ? edge.drawDashes : !!(edge.baseDashes || edge.dashes);
  ctx.save();
  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.setLineDash(dashed ? [8, 6] : []);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.moveTo(points[0].x, points[0].y);
  for(let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y);
  ctx.stroke();
  ctx.restore();
  const label = edge.label || edge.customText || '';
  if(label){
    const labelPoint = getOrthogonalLabelPoint(points);
    if(labelPoint){
      const fontSize = edge.drawFont?.size || edge.baseFont?.size || 11;
      const fontColor = edge.drawFont?.color || edge.baseFont?.color || '#334155';
      ctx.save();
      ctx.font = `${fontSize}px Tahoma`;
      const metrics = ctx.measureText(label);
      const padX = 6;
      const padY = 4;
      const widthBox = metrics.width + padX * 2;
      const heightBox = fontSize + padY * 2;
      ctx.fillStyle = 'rgba(255,255,255,0.94)';
      ctx.fillRect(labelPoint.x - widthBox / 2, labelPoint.y - heightBox / 2, widthBox, heightBox);
      ctx.fillStyle = fontColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, labelPoint.x, labelPoint.y + 1);
      ctx.restore();
    }
  }
}
function drawOrthogonalGraphEdges(ctx){
  if(!state.network || !shouldUseOrthogonalRouting()) return;
  const edgeItems = state.network.body.data.edges.get().filter(edge => edge.from && edge.to);
  if(!edgeItems.length) return;
  const routingContext = buildOrthogonalRoutingContext(edgeItems);
  edgeItems.forEach(edge => {
    const route = buildOrthogonalRoute(edge, routingContext);
    drawOrthogonalPath(ctx, route, edge);
  });
}
function renderGraph(){
  const container = el('entityGraph');
  try{
    const built = buildGraphData();
    const nodes = applyCommunityColoringToGraphNodes(built.nodes || []);
    const edges = built.edges || [];
    const meta = built.meta;
    state.graphMeta = meta || null;
    const editorMode = getGraphEditorMode();
    if(state.network){ state.network.destroy(); state.network = null; }
    if(!nodes.length){ container.innerHTML = '<div style="padding:16px">لا توجد بيانات للرسم.</div>'; setGraphStatus('لا توجد بيانات مطابقة للفلاتر الحالية في الرسم.', 'warn'); return; }
    container.innerHTML = '';
    const mode = getGraphMode();
    state.network = new vis.Network(container, {nodes: new vis.DataSet(nodes), edges: new vis.DataSet(edges)}, editorMode === 'manual'
      ? {
          autoResize: true,
          height: '680px',
          physics: {enabled: false},
          layout: {improvedLayout: false},
          interaction: {hover: true, dragNodes: true, dragView: true, zoomView: true, navigationButtons: true, selectConnectedEdges: false, multiselect: true},
          nodes: {shadow: false},
          edges: {smooth: false}
        }
      : mode === 'i2'
      ? {
          autoResize: true,
          height: '680px',
          physics: {enabled: true, stabilization: {iterations: 180}, barnesHut: {gravitationalConstant: -9000, springLength: 180, springConstant: 0.02, damping: 0.25}},
          layout: {improvedLayout: true},
          interaction: {hover: true, dragNodes: true, dragView: true, zoomView: true, navigationButtons: true, selectConnectedEdges: false, multiselect: true},
          nodes: {shadow: false},
          edges: {smooth: false}
        }
      : mode === 'i2hier'
      ? {
          autoResize: true,
          height: '680px',
          physics: {enabled: false},
          layout: {
            hierarchical: {
              enabled: true,
              direction: 'UD',
              sortMethod: 'directed',
              levelSeparation: 170,
              nodeSpacing: 150,
              treeSpacing: 180
            }
          },
          interaction: {hover: true, dragNodes: true, dragView: true, zoomView: true, navigationButtons: true, selectConnectedEdges: false, multiselect: true},
          nodes: {shadow: false},
          edges: {smooth: false}
        }
      : mode === 'hierud'
      ? {
          autoResize: true,
          height: '680px',
          physics: {enabled: false},
          layout: {
            hierarchical: {
              enabled: true,
              direction: 'UD',
              sortMethod: 'directed',
              levelSeparation: 120,
              nodeSpacing: 150,
              treeSpacing: 180,
              blockShifting: true,
              edgeMinimization: true,
              parentCentralization: true
            }
          },
          interaction: {hover: true, dragNodes: false, dragView: true, zoomView: true, navigationButtons: true, selectConnectedEdges: false, multiselect: true},
          nodes: {shadow: false},
          edges: {smooth: false}
        }
      : {
          autoResize: true,
          height: '680px',
          physics: {enabled: editorMode !== 'manual' && mode === 'free', barnesHut: {gravitationalConstant: -7000, springLength: 180}},
          layout: mode === 'hier' ? {hierarchical: {enabled: true, direction: 'LR', levelSeparation: 180, nodeSpacing: 160}} : {improvedLayout: true},
        interaction: {hover: true, dragNodes: true, dragView: true, zoomView: true, navigationButtons: true, selectConnectedEdges: false, multiselect: true}
      });
    if(mode === 'i2' || mode === 'i2hier' || mode === 'hierud'){
      state.network.once('stabilizationIterationsDone', () => {
        try{ state.network.fit({animation: true}); }catch(e){}
      });
    }
    if(shouldUseOrthogonalRouting(mode, editorMode)){
      hideNativeEdgesForRouting();
      state.network.on('afterDrawing', ctx => drawOrthogonalGraphEdges(ctx));
    }
  state.selectedNodeId = null;
  state.selectedEdgeId = null;
  setGraphStatus(
    editorMode === 'manual'
      ? 'وضع البناء اليدوي مفعل. يمكنك اختيار الكيانات، سحبها، وإضافة أو حذف الروابط يدويًا.'
      : mode === 'i2'
      ? 'وضع الرسم التحليلي i2 مفعل. اختر عقدة لإبراز الجوار المباشر.'
      : mode === 'i2hier'
      ? 'وضع النموذج الهرمي الاحترافي مفعل. يعرض الهدف الرئيسي ثم IMEI والمواقع ثم الأرقام الأكثر اتصالًا.'
      : mode === 'hierud'
      ? 'وضع توزيع هرمي أعلى أسفل مفعل. الهدف بالأعلى، الارتباطات المباشرة في الوسط، والثانوية في الأسفل.'
      : 'اختر عقدة أو رابطًا من الرسم لإظهار التفاصيل أو استبعاده.',
    'muted'
  );
  state.network.on('selectNode', params => {
    if(!params.nodes?.length) return;
    if(editorMode === 'manual' && tryCreateManualMouseLink(params.nodes[0])) return;
    if(params.nodes.length > 1){
      state.selectedNodeId = params.nodes[params.nodes.length - 1];
      state.selectedEdgeId = null;
      renderNodeDetails(state.selectedNodeId);
      renderMultiNodeDetails(params.nodes);
    }else{
      renderNodeDetails(params.nodes[0]);
    }
    if(editorMode === 'manual'){
      renderManualNodeEditor(params.nodes[params.nodes.length - 1]);
    }else if(mode === 'i2'){
      const focusNodeIds = new Set(params.nodes);
      const focusEdgeIds = new Set();
      params.nodes.forEach(nodeId => {
        (state.network.getConnectedNodes(nodeId) || []).forEach(id => focusNodeIds.add(id));
        (state.network.getConnectedEdges(nodeId) || []).forEach(id => focusEdgeIds.add(id));
      });
      applyGraphFocus([...focusNodeIds], [...focusEdgeIds]);
    }
  });
  state.network.on('selectEdge', params => {
    if(!params.edges?.length) return;
    renderEdgeDetails(params.edges[0]);
    if(editorMode === 'manual') renderManualLinkEditor(params.edges[0]);
  });
  state.network.on('deselectNode', params => {
    state.selectedNodeId = null;
    state.selectedNodeIds = [];
    if(el('graphMultiDetails')){
      el('graphMultiDetails').classList.add('hidden');
      el('graphMultiDetails').innerHTML = 'يمكنك تحديد أكثر من عقدة مع الضغط على Ctrl لعرض معلوماتها مجتمعة.';
    }
    if(mode === 'i2') restoreGraphVisuals();
  });
  state.network.on('deselectEdge', () => { state.selectedEdgeId = null; });
  if(editorMode === 'manual'){
    state.network.on('dragEnd', params => {
      (params.nodes || []).forEach(nodeId => {
        const pos = state.network.getPositions([nodeId])[nodeId];
        if(pos && state.manualChart.nodes.has(nodeId)){
          const node = state.manualChart.nodes.get(nodeId);
          state.manualChart.nodes.set(nodeId, {...node, x: pos.x, y: pos.y});
        }
      });
    });
  }
  state.network.on('click', params => {
    if(params.edges?.length){
      state.network.unselectAll();
      state.network.selectEdges([params.edges[0]]);
      renderEdgeDetails(params.edges[0]);
      return;
    }
    if(params.nodes?.length) return;
    state.selectedNodeId = null;
    state.selectedNodeIds = [];
    state.selectedEdgeId = null;
    if(el('graphMultiDetails')){
      el('graphMultiDetails').classList.add('hidden');
      el('graphMultiDetails').innerHTML = 'يمكنك تحديد أكثر من عقدة مع الضغط على Ctrl لعرض معلوماتها مجتمعة.';
    }
    if(mode === 'i2') restoreGraphVisuals();
    setGraphStatus('تم إلغاء التحديد من الرسم.', 'muted');
  });
  }catch(error){
    if(state.network){ try{ state.network.destroy(); }catch(e){} state.network = null; }
    container.innerHTML = `<div style="padding:16px;color:#991b1b;background:#fee2e2;border-radius:12px">تعذر عرض الرسم التحليلي i2: ${error.message || error}</div>`;
    setGraphStatus(`تعذر عرض الرسم التحليلي i2: ${error.message || error}`, 'error');
  }
}
function renderManualNodeEditor(nodeId){
  const node = state.manualChart.nodes.get(nodeId);
  if(!node){
    renderManualSelectionDetails('اختر عقدة مرئية لعرض إعداداتها اليدوية.');
    return;
  }
  renderManualSelectionDetails(`
    <div><strong>القيمة الأصلية:</strong> ${node.originalValue || 'عقدة يدوية فارغة'}</div>
    <div><strong>النوع:</strong> ${node.entityType || '-'}</div>
    <label>الاسم الظاهر<input id="manualNodeLabelEdit" value="${node.label || ''}"></label>
    <label>نوع الأيقونة
      <select id="manualNodeIconEdit">
        <option value="default" ${node.iconType === 'default' ? 'selected' : ''}>افتراضي</option>
        <option value="person" ${node.iconType === 'person' ? 'selected' : ''}>شخص</option>
        <option value="phone" ${node.iconType === 'phone' ? 'selected' : ''}>هاتف</option>
        <option value="custom" ${node.iconType === 'custom' ? 'selected' : ''}>صورة مخصصة</option>
      </select>
    </label>
    <label>صورة مخصصة<input id="manualNodeImageEdit" type="file" accept="image/*"></label>
    <label>لون الأيقونة<input id="manualNodeColorEdit" type="color" value="${node.color || '#1f2937'}"></label>
    <label>لون النص<input id="manualNodeTextColorEdit" type="color" value="${node.textColor || node.color || '#1f2937'}"></label>
    <label>حجم الأيقونة<input id="manualNodeIconSizeEdit" type="number" min="12" max="72" value="${node.iconSize || (node.entityType === 'phone' || node.entityType === 'contact' ? 28 : 24)}"></label>
    <label>حجم النص<input id="manualNodeTextSizeEdit" type="number" min="8" max="32" value="${node.textSize || 13}"></label>
    <label>ملاحظات<textarea id="manualNodeNotesEdit">${node.notes || ''}</textarea></label>
    <label><input id="manualNodeShowNotesEdit" type="checkbox" ${node.showNotes ? 'checked' : ''}> إظهار الملاحظة داخل العقدة</label>
    <label><input id="manualNodeLabelBackgroundEdit" type="checkbox" ${node.labelBackground !== false ? 'checked' : ''}> إظهار خلفية النص</label>
    <label><input id="manualNodeVisibleEdit" type="checkbox" ${!state.manualChart.hiddenNodes.has(node.id) ? 'checked' : ''}> مرئي في المخطط</label>
    <label><input id="manualNodeLockEdit" type="checkbox" ${node.fixed ? 'checked' : ''}> تثبيت الموقع</label>
    <div class="graph-side-actions">
      <button id="manualNodeSaveBtn" class="secondary">حفظ العقدة</button>
      <button id="manualNodeCloneBtn" class="ghost">نسخ العقدة</button>
      <button id="manualNodeDeleteBtn" class="ghost">حذف العقدة</button>
    </div>
  `);
  el('manualNodeSaveBtn')?.addEventListener('click', () => {
    saveManualNodeEdits(nodeId);
  });
  el('manualNodeCloneBtn')?.addEventListener('click', () => {
    saveManualNodeEdits(nodeId, {cloneAfterSave: true});
  });
  el('manualNodeDeleteBtn')?.addEventListener('click', () => {
    state.manualChart.nodes.delete(nodeId);
    state.manualChart.hiddenNodes.delete(nodeId);
    [...state.manualChart.links.entries()].forEach(([linkId, link]) => {
      if(link.from === nodeId || link.to === nodeId) state.manualChart.links.delete(linkId);
    });
    if(state.selectedNodeId === nodeId) state.selectedNodeId = null;
    state.selectedNodeIds = state.selectedNodeIds.filter(id => id !== nodeId);
    populateManualSelectors();
    renderGraph();
    renderManualSelectionDetails('تم حذف العقدة وروابطها من المخطط اليدوي.');
    setGraphStatus('تم حذف العقدة المحددة من المخطط اليدوي.', 'success');
  });
}
function saveManualNodeEdits(nodeId, options = {}){
  const node = state.manualChart.nodes.get(nodeId);
  if(!node) return;
  const applyUpdate = customImage => {
    const rawLabel = el('manualNodeLabelEdit')?.value ?? '';
    const updated = {
      ...node,
      label: rawLabel,
      iconType: el('manualNodeIconEdit')?.value || node.iconType,
      customImage: customImage !== undefined ? customImage : (node.customImage || ''),
      color: el('manualNodeColorEdit')?.value || node.color,
      textColor: el('manualNodeTextColorEdit')?.value || node.textColor || node.color,
      iconSize: Math.max(12, Math.min(72, Number(el('manualNodeIconSizeEdit')?.value || node.iconSize || 28))),
      textSize: Math.max(8, Math.min(32, Number(el('manualNodeTextSizeEdit')?.value || node.textSize || 13))),
      notes: el('manualNodeNotesEdit')?.value || '',
      showNotes: !!el('manualNodeShowNotesEdit')?.checked,
      labelBackground: !!el('manualNodeLabelBackgroundEdit')?.checked,
      fixed: !!el('manualNodeLockEdit')?.checked
    };
    state.manualChart.nodes.set(nodeId, updated);
    if(!el('manualNodeVisibleEdit')?.checked) state.manualChart.hiddenNodes.add(nodeId);
    else state.manualChart.hiddenNodes.delete(nodeId);
    if(options.cloneAfterSave){
      const cloneId = `${updated.entityType || 'custom'}:clone:${Date.now()}`;
      const clone = {
        ...updated,
        id: cloneId,
        x: Number.isFinite(updated.x) ? updated.x + 80 : 80,
        y: Number.isFinite(updated.y) ? updated.y + 50 : 50,
        fixed: false
      };
      state.manualChart.nodes.set(cloneId, clone);
      state.manualChart.hiddenNodes.delete(cloneId);
      state.selectedNodeId = cloneId;
      state.selectedNodeIds = [cloneId];
      populateManualSelectors();
      renderGraph();
      setTimeout(() => {
        try{
          state.network?.selectNodes([cloneId]);
          renderNodeDetails(cloneId);
          renderManualNodeEditor(cloneId);
        }catch(e){}
      }, 60);
      setGraphStatus('تم نسخ العقدة المحددة.', 'success');
      return;
    }
    populateManualSelectors();
    renderGraph();
    setGraphStatus('تم حفظ تعديلات العقدة.', 'success');
  };
  const file = el('manualNodeImageEdit')?.files?.[0];
  if(file){
    const reader = new FileReader();
    reader.onload = () => applyUpdate(String(reader.result || ''));
    reader.readAsDataURL(file);
    return;
  }
  applyUpdate();
}
function renderManualLinkEditor(edgeId){
  const edge = state.manualChart.links.get(edgeId);
  if(!edge){
    renderManualSelectionDetails('اختر رابطًا يدويًا لعرض خصائصه.');
    return;
  }
  renderManualSelectionDetails(`
    <div><strong>من:</strong> ${getEntityDisplayLabel(edge.from)}</div>
    <div><strong>إلى:</strong> ${getEntityDisplayLabel(edge.to)}</div>
    <div><strong>نوع الرابط:</strong> ${edge.labelType || '-'}</div>
    <label>النص الظاهر<input id="manualEdgeTextEdit" value="${edge.customText || ''}"></label>
    <label>نمط الخط
      <select id="manualEdgeStyleEdit">
        <option value="solid" ${edge.style === 'solid' ? 'selected' : ''}>متصل</option>
        <option value="dashed" ${edge.style === 'dashed' ? 'selected' : ''}>متقطع</option>
      </select>
    </label>
    <label>لون الخط<input id="manualEdgeColorEdit" type="color" value="${edge.color || '#6b7280'}"></label>
    <div class="graph-side-actions">
      <button id="manualEdgeSaveBtn" class="secondary">حفظ الرابط</button>
      <button id="manualEdgeDeleteBtn" class="ghost">حذف الرابط</button>
    </div>
  `);
  el('manualEdgeSaveBtn')?.addEventListener('click', () => {
    state.manualChart.links.set(edgeId, {
      ...edge,
      customText: el('manualEdgeTextEdit')?.value || '',
      style: el('manualEdgeStyleEdit')?.value || 'solid',
      color: el('manualEdgeColorEdit')?.value || edge.color || '#6b7280'
    });
    renderGraph();
  });
  el('manualEdgeDeleteBtn')?.addEventListener('click', () => {
    state.manualChart.links.delete(edgeId);
    renderGraph();
  });
}
function getGraphNodeInfoHtml(nodeId, connectedNodesOverride = null){
  const connectedNodes = connectedNodesOverride || (state.network?.getConnectedNodes?.(nodeId) || [])
    .map(id => {
      if(String(id).startsWith('num:')) return id.slice(4);
      if(String(id).startsWith('imei:')) return `IMEI: ${id.slice(5)}`;
      if(String(id).startsWith('loc:')) return `موقع: ${id.slice(4)}`;
      if(String(id).startsWith('contact:')) return `اتصال: ${id.slice(8)}`;
      return String(id);
    });
  if(nodeId.startsWith('num:')){
    const p = state.profiles.get(nodeId.slice(4));
    if(!p) return `<div><strong>رقم:</strong> ${nodeId.slice(4)}</div>`;
    const residence = getProfileResidenceInfo(p);
    const requestDate = getProfileRequestDate(p);
    const lastContact = getProfileLastContactInfo(p);
    const totalCalls = [...(p.contactCounts || new Map()).values()].reduce((sum, count) => sum + count, 0);
    return `
      <div><strong>رقم:</strong> ${p.number}</div>
      <div><strong>الشركة:</strong> ${p.company}</div>
      <div><strong>إجمالي الاتصالات:</strong> ${totalCalls}</div>
      <div><strong>فترة السجل:</strong> ${formatDateTime(p.first)} إلى ${formatDateTime(p.last)}</div>
      <div><strong>تاريخ طلب السجل:</strong> ${requestDate ? formatDateTime(requestDate).slice(0, 10) : 'غير ظاهر من اسم الملف'}</div>
      <div><strong>استقرار صاحب الرقم:</strong> ${residence ? residence.label : 'غير محدد'}</div>
      <div><strong>مؤشر الاستقرار:</strong> ${residence ? residence.confidence : '-'}</div>
      <div><strong>آخر اتصال:</strong> ${lastContact ? `${lastContact.other} | ${formatDateTime(lastContact.date)}` : 'غير متوفر'}</div>
      <div><strong>موقع آخر اتصال:</strong> ${lastContact ? lastContact.location : '-'}</div>
      <div><strong>IMEI:</strong> ${shortJoin([...(p.imeis || [])], 8)}</div>
      <div><strong>المواقع:</strong> ${shortJoin([...(p.locations || [])], 5)}</div>
      <div><strong>الجهات:</strong> ${shortJoin([...(p.contacts || [])], 10)}</div>
      <div><strong>العناصر المتصلة:</strong> ${shortJoin(connectedNodes, 20)}</div>
    `;
  }
  if(nodeId.startsWith('imei:')){
    const imei = nodeId.slice(5).replace(/^⚠\s*/, '');
    const numbers = [...state.profiles.values()].filter(p => p.imeis.has(imei)).map(p => p.number);
    return `<div><strong>IMEI:</strong> ${imei}</div><div><strong>الأرقام المرتبطة:</strong> ${shortJoin(numbers, 20)}</div><div><strong>العناصر المتصلة:</strong> ${shortJoin(connectedNodes, 20)}</div>`;
  }
  if(nodeId.startsWith('loc:')){
    const loc = nodeId.slice(4);
    const numbers = [...state.profiles.values()].filter(p => p.locations.has(loc)).map(p => p.number);
    return `<div><strong>موقع:</strong> ${loc}</div><div><strong>الأرقام المرتبطة:</strong> ${shortJoin(numbers, 20)}</div><div><strong>العناصر المتصلة:</strong> ${shortJoin(connectedNodes, 20)}</div>`;
  }
  if(nodeId.startsWith('contact:')){
    const contact = nodeId.slice(8);
    const owners = [...state.profiles.values()].filter(p => p.contacts.has(contact)).map(p => p.number);
    const isUploaded = state.profiles.has(contact);
    return `<div><strong>جهة اتصال:</strong> ${contact}</div><div><strong>مرتبطة بالأرقام:</strong> ${shortJoin(owners, 20)}</div><div><strong>موجودة ضمن الملفات الشخصية:</strong> ${isUploaded ? 'نعم' : 'لا'}</div><div><strong>العناصر المتصلة:</strong> ${shortJoin(connectedNodes, 20)}</div>`;
  }
  if(nodeId.startsWith('custom:')){
    const manualNode = state.manualChart.nodes.get(nodeId);
    return `
      <div><strong>عقدة يدوية:</strong> ${manualNode?.label || 'بدون اسم'}</div>
      <div><strong>الملاحظة:</strong> ${manualNode?.notes || '-'}</div>
      <div><strong>إظهار الملاحظة داخل العقدة:</strong> ${manualNode?.showNotes ? 'نعم' : 'لا'}</div>
      <div><strong>العناصر المتصلة:</strong> ${shortJoin(connectedNodes, 20)}</div>
    `;
  }
  return `<div><strong>العنصر:</strong> ${nodeId}</div><div><strong>العناصر المتصلة:</strong> ${shortJoin(connectedNodes, 20)}</div>`;
}
function renderMultiNodeDetails(nodeIds){
  const box = el('graphMultiDetails');
  if(!box) return;
  const selected = [...new Set((nodeIds || []).filter(Boolean))];
  state.selectedNodeIds = selected;
  if(selected.length <= 1){
    box.classList.add('hidden');
    box.innerHTML = 'يمكنك تحديد أكثر من عقدة مع الضغط على Ctrl لعرض معلوماتها مجتمعة.';
    return;
  }
  if(el('graphNodeDetails')){
    el('graphNodeDetails').innerHTML = `<div><strong>تم تحديد عدة عناصر:</strong> ${selected.length}</div><div>راجع البطاقات التفصيلية أدناه. تم إخفاء التفصيل الفردي لتجنب التكرار في التصدير.</div>`;
  }
  const cards = selected.map(nodeId => {
    const title = nodeId.startsWith('num:') ? nodeId.slice(4) : nodeId.startsWith('imei:') ? `IMEI ${nodeId.slice(5)}` : nodeId.startsWith('loc:') ? `موقع ${nodeId.slice(4)}` : nodeId.startsWith('contact:') ? `اتصال ${nodeId.slice(8)}` : nodeId;
    return `<div class="graph-multi-card"><h4>${title}</h4>${getGraphNodeInfoHtml(nodeId)}</div>`;
  }).join('');
  box.innerHTML = `<div><strong>العناصر المحددة:</strong> ${selected.length}</div><div class="graph-multi-list">${cards}</div>`;
  box.classList.remove('hidden');
}
function renderNodeDetails(nodeId){
  state.selectedNodeId = nodeId;
  state.selectedNodeIds = [nodeId];
  state.selectedEdgeId = null;
  setGraphStatus(`تم تحديد ${nodeId.startsWith('contact:') ? 'جهة اتصال' : nodeId.startsWith('num:') ? 'رقم' : 'عنصر'} من الرسم.`, 'success');
  el('graphNodeDetails').innerHTML = getGraphNodeInfoHtml(nodeId);
  renderMultiNodeDetails([nodeId]);
}
function renderEdgeDetails(edgeId){
  state.selectedEdgeId = edgeId;
  state.selectedNodeId = null;
  const edge = state.network?.body?.data?.edges?.get(edgeId);
  if(!edge) return;
  setGraphStatus('تم تحديد رابط من الرسم. يمكنك مراجعة تفاصيله في الصندوق أدناه.', 'success');
  if(edge.relationType === 'direct'){
    el('graphNodeDetails').innerHTML = `<div><strong>نوع الرابط:</strong> مباشر</div><div><strong>عدد مرات الاتصال:</strong> ${edge.contactCount || 0}</div><div><strong>من اتصل بمن:</strong> ${edge.directionText || '-'}</div><div><strong>هل الرابط مباشر أم غير مباشر:</strong> مباشر بين رقمين مرفوعين</div>`;
    return;
  }
  if(edge.relationType === 'indirect'){
    el('graphNodeDetails').innerHTML = `<div><strong>نوع الرابط:</strong> غير مباشر</div><div><strong>عدد مرات الاتصال:</strong> ${edge.contactCount || 0}</div><div><strong>من اتصل بمن:</strong> ${edge.directionText || '-'}</div><div><strong>هل الرابط مباشر أم غير مباشر:</strong> غير مباشر عبر جهة اتصال غير مرفوعة</div>`;
    return;
  }
  if(edge.relationType === 'call'){
    el('graphNodeDetails').innerHTML = `
      <div><strong>نوع الرابط:</strong> CALL</div>
      <div><strong>عدد التفاعلات:</strong> ${edge.strength || 0}</div>
      <div><strong>من:</strong> ${String(edge.from).replace(/^num:/,'')}</div>
      <div><strong>إلى:</strong> ${String(edge.to).replace(/^num:/,'')}</div>
      <div><strong>الوصف:</strong> اتصال مباشر بين رقمين ضمن الرسم التحليلي.</div>
    `;
    return;
  }
  if(edge.relationType === 'shared_imei'){
    el('graphNodeDetails').innerHTML = `
      <div><strong>نوع الرابط:</strong> SHARED IMEI</div>
      <div><strong>القوة:</strong> ${edge.strength || 0}</div>
      <div><strong>بين الرقمين:</strong> ${String(edge.from).replace(/^num:/,'')} ↔ ${String(edge.to).replace(/^num:/,'')}</div>
      <div><strong>الوصف:</strong> اشتراك في IMEI واحد أو أكثر.</div>
    `;
    return;
  }
  if(edge.relationType === 'co_location'){
    el('graphNodeDetails').innerHTML = `
      <div><strong>نوع الرابط:</strong> CO-LOCATION</div>
      <div><strong>القوة:</strong> ${edge.strength || 0}</div>
      <div><strong>بين الرقمين:</strong> ${String(edge.from).replace(/^num:/,'')} ↔ ${String(edge.to).replace(/^num:/,'')}</div>
      <div><strong>الوصف:</strong> تواجد مشترك في موقع أو أكثر.</div>
    `;
    return;
  }
  if(edge.relationType === 'number_imei'){
    el('graphNodeDetails').innerHTML = `
      <div><strong>نوع الرابط:</strong> IMEI</div>
      <div><strong>الرقم:</strong> ${String(edge.from).replace(/^num:/,'')}</div>
      <div><strong>IMEI:</strong> ${String(edge.to).replace(/^imei:/,'')}</div>
      <div><strong>التكرار:</strong> ${edge.strength || 0}</div>
    `;
    return;
  }
  if(edge.relationType === 'number_location'){
    el('graphNodeDetails').innerHTML = `
      <div><strong>نوع الرابط:</strong> SITE</div>
      <div><strong>الرقم:</strong> ${String(edge.from).replace(/^num:/,'')}</div>
      <div><strong>الموقع:</strong> ${String(edge.to).replace(/^loc:/,'')}</div>
      <div><strong>التكرار:</strong> ${edge.strength || 0}</div>
    `;
  }
}
function highlightGraphElements(nodeIds = [], edgeIds = [], message = 'تم إبراز العناصر المطلوبة في الرسم.'){
  if(!state.network) return;
  restoreGraphVisuals();
  const nodeSet = new Set(nodeIds);
  const edgeSet = new Set(edgeIds);
  const nodeUpdates = state.network.body.data.nodes.get().map(node => {
    if(nodeSet.has(node.id)){
      return {id: node.id, color: node.baseColor || node.color, font: node.baseFont || node.font, size: Math.max((node.baseSize || node.size || 18) + 4, 18)};
    }
    return {id: node.id, color: node.baseColor || node.color, font: node.baseFont || node.font, size: node.baseSize || node.size};
  });
  const edgeUpdates = state.network.body.data.edges.get().map(edge => {
    if(edgeSet.has(edge.id)){
      const colorObj = edge.baseColor || edge.color || {};
      return {id: edge.id, color: colorObj, width: Math.max((edge.baseWidth || edge.width || 1) + 1, 2), font: edge.baseFont || edge.font, dashes: edge.baseDashes};
    }
    return {id: edge.id, color: edge.baseColor || edge.color, width: edge.baseWidth || edge.width, font: edge.baseFont || edge.font, dashes: edge.baseDashes};
  });
  state.network.body.data.nodes.update(nodeUpdates);
  state.network.body.data.edges.update(edgeUpdates);
  setGraphStatus(message, 'success');
}
function runShortestPathHighlight(){
  if(!state.network || getGraphMode() !== 'i2'){
    setGraphStatus('فعّل أولاً وضع الرسم التحليلي i2 ثم أعد المحاولة.', 'warn');
    return;
  }
  const fromNumber = displayPhone(el('shortestPathFrom')?.value || '');
  const toNumber = displayPhone(el('shortestPathTo')?.value || '');
  if(!fromNumber || !toNumber){
    setGraphStatus('أدخل رقم البداية ورقم النهاية لحساب أقصر مسار.', 'warn');
    return;
  }
  const start = `num:${fromNumber}`;
  const goal = `num:${toNumber}`;
  const allNodes = new Set(state.network.body.data.nodes.getIds());
  if(!allNodes.has(start) || !allNodes.has(goal)){
    setGraphStatus('أحد الرقمين غير ظاهر حاليًا في الرسم بعد تطبيق الفلاتر.', 'warn');
    return;
  }
  const edges = state.network.body.data.edges.get();
  const adjacency = new Map();
  for(const edge of edges){
    const from = edge.from;
    const to = edge.to;
    if(!adjacency.has(from)) adjacency.set(from, []);
    if(!adjacency.has(to)) adjacency.set(to, []);
    adjacency.get(from).push({node: to, edgeId: edge.id});
    adjacency.get(to).push({node: from, edgeId: edge.id});
  }
  const queue = [start];
  const visited = new Set([start]);
  const previous = new Map();
  while(queue.length){
    const current = queue.shift();
    if(current === goal) break;
    for(const next of (adjacency.get(current) || [])){
      if(visited.has(next.node)) continue;
      visited.add(next.node);
      previous.set(next.node, {node: current, edgeId: next.edgeId});
      queue.push(next.node);
    }
  }
  if(!visited.has(goal)){
    setGraphStatus('لا يوجد مسار ظاهر بين الرقمين ضمن الرسم الحالي.', 'warn');
    return;
  }
  const pathNodes = [];
  const pathEdges = [];
  let cursor = goal;
  while(cursor){
    pathNodes.push(cursor);
    const prev = previous.get(cursor);
    if(!prev) break;
    pathEdges.push(prev.edgeId);
    cursor = prev.node;
  }
  highlightGraphElements(pathNodes, pathEdges, `تم إبراز أقصر مسار بين ${fromNumber} و${toNumber}.`);
  state.network.selectNodes(pathNodes);
  state.network.fit({nodes: pathNodes, animation: true});
}
function highlightSharedGroup(kind){
  if(!state.network || getGraphMode() !== 'i2'){
    setGraphStatus('فعّل أولاً وضع الرسم التحليلي i2 ثم أعد المحاولة.', 'warn');
    return;
  }
  const groups = kind === 'imei' ? (state.graphMeta?.sharedImeiGroups || []) : (state.graphMeta?.sharedLocationGroups || []);
  if(!groups.length){
    setGraphStatus(kind === 'imei' ? 'لا توجد مجموعات IMEI مشتركة ظاهرة حاليًا.' : 'لا توجد مجموعات تشارك مكاني ظاهرة حاليًا.', 'warn');
    return;
  }
  const sorted = [...groups].sort((a, b) => (b.strength || 0) - (a.strength || 0));
  const top = sorted[0];
  const edgeType = kind === 'imei' ? 'shared_imei' : 'co_location';
  const nodeIds = top.numbers.map(number => `num:${number}`);
  const edgeIds = state.network.body.data.edges.get()
    .filter(edge => edge.relationType === edgeType && nodeIds.includes(edge.from) && nodeIds.includes(edge.to))
    .map(edge => edge.id);
  highlightGraphElements(nodeIds, edgeIds, kind === 'imei' ? `تم إبراز مجموعة IMEI مشتركة (${top.key}) تربط ${top.numbers.length} رقم/أرقام.` : `تم إبراز مجموعة تشارك مكاني (${top.key}) تربط ${top.numbers.length} رقم/أرقام.`);
  state.network.selectNodes(nodeIds);
  state.network.fit({nodes: nodeIds, animation: true});
}
function clearGraphHighlight(){
  if(!state.network) return;
  restoreGraphVisuals();
  state.network.unselectAll();
  setGraphStatus('تم مسح الإبراز والعودة إلى العرض الأساسي للرسم.', 'muted');
}
function focusNumberInGraph(number){
  if(el('graphTargetNumber')) el('graphTargetNumber').value = number;
  el('numberFilter').value = number;
  renderGraph();
  setTimeout(() => {
    if(state.network){
      state.network.selectNodes([`num:${number}`]);
      state.network.focus(`num:${number}`, {scale: 1.2, animation: true});
    }
  }, 120);
}
function filterGraphByCommunity(communityId){
  if(el('communityFilter')) el('communityFilter').value = communityId || '';
  if(el('colorByCommunity')) el('colorByCommunity').checked = true;
  renderGraph();
}
function togglePinSelected(){
  if(!state.network || !state.selectedNodeId) return;
  const dataSet = state.network.body.data.nodes;
  const current = dataSet.get(state.selectedNodeId);
  const isFixed = !!(current.fixed && (current.fixed.x || current.fixed.y));
  dataSet.update({id: state.selectedNodeId, fixed: isFixed ? {x: false, y: false} : {x: true, y: true}});
}
function excludeSelectedFromGraph(){
  const selectedNode = state.selectedNodeId || state.network?.getSelectedNodes?.()?.[0] || '';
  if(!selectedNode){
    setStatus('اختر رقمًا أو جهة اتصال من الرسم أولاً ثم اضغط استبعاد المحدد.', 'warn');
    setGraphStatus('اختر رقمًا أو جهة اتصال من الرسم أولاً ثم اضغط استبعاد المحدد.', 'warn');
    return;
  }
  let number = '';
  if(selectedNode.startsWith('num:')) number = selectedNode.slice(4);
  else if(selectedNode.startsWith('contact:')) number = selectedNode.slice(8);
  else{
    setStatus('يمكن استبعاد الأرقام أو جهات الاتصال فقط، وليس IMEI أو المواقع.', 'warn');
    setGraphStatus('يمكن استبعاد الأرقام أو جهات الاتصال فقط، وليس IMEI أو المواقع.', 'warn');
    return;
  }
  if(!appendExcludedContactNumber(number)){
    setStatus('العقدة المحددة ليست رقم هاتف صالحًا للاستبعاد.', 'warn');
    setGraphStatus('تعذر إضافة العنصر المحدد إلى قائمة الاستبعاد.', 'warn');
    return;
  }
  renderGraph();
  el('graphNodeDetails').innerHTML = `<div><strong>تم الاستبعاد من الرسم:</strong> ${number}</div><div><strong>النوع:</strong> ${selectedNode.startsWith('contact:') ? 'جهة اتصال' : 'رقم مرفوع'}</div>`;
  setStatus(`تمت إضافة ${number} إلى قائمة الأرقام المستبعدة من الرسم.`, 'success');
  setGraphStatus(`تمت إضافة ${number} إلى قائمة الاستبعاد وإعادة رسم الشبكة.`, 'success');
}
function restoreLastExcludedFromGraph(){
  const removed = removeLastExcludedContactNumber();
  if(!removed){
    setStatus('لا توجد عناصر مستبعدة لاستعادتها.', 'warn');
    setGraphStatus('لا توجد عناصر مستبعدة لاستعادتها.', 'warn');
    return;
  }
  renderGraph();
  el('graphNodeDetails').innerHTML = `<div><strong>تمت استعادة آخر عنصر مستبعد:</strong> ${removed}</div>`;
  setStatus(`تمت استعادة ${removed} إلى الرسم.`, 'success');
  setGraphStatus(`تمت استعادة ${removed} وإعادة رسم الشبكة.`, 'success');
}
function resetGraphView(){
  if(el('graphTargetNumber')) el('graphTargetNumber').value = '';
  if(el('numberFilter')) el('numberFilter').value = '';
  if(el('graphMode')) el('graphMode').value = 'i2';
  if(el('imeiLimit')) el('imeiLimit').value = '20';
  if(el('locationLimit')) el('locationLimit').value = '20';
  if(el('contactLimit')) el('contactLimit').value = '40';
  if(el('graphMinInteraction')) el('graphMinInteraction').value = '1';
  if(el('excludedContactNumbers')) el('excludedContactNumbers').value = '';
  if(el('shortestPathFrom')) el('shortestPathFrom').value = '';
  if(el('shortestPathTo')) el('shortestPathTo').value = '';
  if(el('showGraphCallLinks')) el('showGraphCallLinks').checked = true;
  if(el('showGraphImeiLinks')) el('showGraphImeiLinks').checked = true;
  if(el('showGraphLocationLinks')) el('showGraphLocationLinks').checked = false;
  if(el('useImei')) el('useImei').checked = true;
  if(el('useLocations')) el('useLocations').checked = false;
  if(el('useContacts')) el('useContacts').checked = false;
  if(el('showContactGraphLinks')) el('showContactGraphLinks').checked = false;
  if(el('useTime')) el('useTime').checked = false;
  if(el('showNumberLinks')) el('showNumberLinks').checked = true;
  renderGraph();
  el('graphNodeDetails').textContent = 'اختر عقدة من الرسم لإظهار التفاصيل.';
  setStatus('تمت إعادة ضبط الرسم إلى حالته الأساسية.', 'success');
  setGraphStatus('تمت إعادة ضبط الرسم إلى حالته الأساسية.', 'success');
}
function addCheckedEntitiesToManualChart(rebuild = false){
  if(rebuild) resetManualChart();
  document.querySelectorAll('[data-manual-entity-check]').forEach(box => {
    const entityId = box.getAttribute('data-manual-entity-check');
    const selected = !!box.checked;
    saveManualEntitySettings(entityId, {selected});
    if(!selected) return;
    const labelInput = document.querySelector(`[data-manual-entity-label="${CSS.escape(entityId)}"]`);
    const iconInput = document.querySelector(`[data-manual-entity-icon="${CSS.escape(entityId)}"]`);
    const colorInput = document.querySelector(`[data-manual-entity-color="${CSS.escape(entityId)}"]`);
    const textColorInput = document.querySelector(`[data-manual-entity-text-color="${CSS.escape(entityId)}"]`);
    saveManualEntitySettings(entityId, {
      customLabel: labelInput?.value?.trim() || '',
      iconType: iconInput?.value || defaultIconForEntityType('default'),
      color: colorInput?.value || undefined,
      textColor: textColorInput?.value || undefined
    });
    upsertManualNode(entityId);
    state.manualChart.hiddenNodes.delete(entityId);
    const node = state.manualChart.nodes.get(entityId);
    const saved = state.manualChart.savedSelections.get(entityId);
    state.manualChart.nodes.set(entityId, {
      ...node,
      label: saved?.customLabel || node.label,
      iconType: saved?.iconType || node.iconType,
      color: saved?.color || node.color,
      textColor: saved?.textColor || node.textColor || saved?.color || node.color
    });
  });
  populateManualSelectors();
  renderGraph();
}
function hideSelectedManualNode(){
  if(getGraphEditorMode() !== 'manual' || !state.selectedNodeId) return;
  state.manualChart.hiddenNodes.add(state.selectedNodeId);
  populateManualSelectors();
  renderGraph();
}
function hideSelectedManualBranch(){
  if(getGraphEditorMode() !== 'manual' || !state.selectedNodeId || !state.network) return;
  const connected = state.network.getConnectedNodes(state.selectedNodeId) || [];
  [state.selectedNodeId, ...connected].forEach(id => state.manualChart.hiddenNodes.add(id));
  populateManualSelectors();
  renderGraph();
}
function isolateManualSelected(){
  if(getGraphEditorMode() !== 'manual' || !state.selectedNodeId) return;
  for(const id of state.manualChart.nodes.keys()){
    if(id !== state.selectedNodeId) state.manualChart.hiddenNodes.add(id);
    else state.manualChart.hiddenNodes.delete(id);
  }
  populateManualSelectors();
  renderGraph();
}
function showOnlyCurrentlySelectedNodes(){
  if(getGraphEditorMode() !== 'manual' || !state.network) return;
  const selected = new Set(state.network.getSelectedNodes() || []);
  if(!selected.size) return;
  for(const id of state.manualChart.nodes.keys()){
    if(selected.has(id)) state.manualChart.hiddenNodes.delete(id);
    else state.manualChart.hiddenNodes.add(id);
  }
  populateManualSelectors();
  renderGraph();
}
function restoreSelectedHiddenNode(){
  const id = dom.manualHiddenNodesSelect?.value || '';
  if(!id) return;
  state.manualChart.hiddenNodes.delete(id);
  populateManualSelectors();
  renderGraph();
}
function restoreAllHiddenNodes(){
  state.manualChart.hiddenNodes.clear();
  populateManualSelectors();
  renderGraph();
}
async function importManualStateFromFile(file){
  const text = await file.text();
  applyManualStateObject(JSON.parse(text));
  renderGraph();
  setGraphStatus('تم استيراد حالة المخطط اليدوي.', 'success');
}
function toggleManualMouseLinkMode(){
  if(getGraphEditorMode() !== 'manual'){
    setGraphStatus('فعّل وضع البناء اليدوي أولًا لاستخدام الربط بالماوس.', 'warn');
    return;
  }
  state.manualChart.mouseLinkMode = !state.manualChart.mouseLinkMode;
  state.manualChart.linkDraftSource = '';
  if(dom.manualMouseLinkBtn) dom.manualMouseLinkBtn.textContent = state.manualChart.mouseLinkMode ? 'إلغاء الربط بالماوس' : 'ربط بالماوس';
  setGraphStatus(state.manualChart.mouseLinkMode ? 'الربط بالماوس مفعل. انقر عقدة البداية ثم عقدة النهاية.' : 'تم إلغاء وضع الربط بالماوس.', state.manualChart.mouseLinkMode ? 'success' : 'muted');
}
function tryCreateManualMouseLink(targetNodeId){
  if(!state.manualChart.mouseLinkMode || getGraphEditorMode() !== 'manual') return false;
  if(!state.manualChart.linkDraftSource){
    state.manualChart.linkDraftSource = targetNodeId;
    setGraphStatus(`تم اختيار عقدة البداية: ${getEntityDisplayLabel(targetNodeId)}. اختر عقدة النهاية الآن.`, 'success');
    return true;
  }
  if(state.manualChart.linkDraftSource === targetNodeId){
    setGraphStatus('اختر عقدة مختلفة كنهاية للرابط.', 'warn');
    return true;
  }
  if(dom.manualLinkSource) dom.manualLinkSource.value = state.manualChart.linkDraftSource;
  if(dom.manualLinkTarget) dom.manualLinkTarget.value = targetNodeId;
  createManualLink();
  state.manualChart.linkDraftSource = '';
  state.manualChart.mouseLinkMode = false;
  if(dom.manualMouseLinkBtn) dom.manualMouseLinkBtn.textContent = 'ربط بالماوس';
  setGraphStatus('تم إنشاء الرابط اليدوي بالماوس.', 'success');
  return true;
}

function eventMatchesSearch(ev, company, siteIdFilter, locationText, from, to){
  if(!ev.date) return false;
  if(from && ev.date < from) return false;
  if(to && ev.date > to) return false;
  if(company === 'زين' && ev.type !== 'cdr' && ev.type !== 'imei') return false;
  if(company === 'آسيا سيل' && ev.type !== 'asia') return false;
  if(siteIdFilter && normalizeSiteKey(ev.siteId || '') !== siteIdFilter) return false;
  if(locationText){
    const text = normalizeLocationText(ev.callLocation || ev.siteName || ev.location || ev.towerName || '');
    if(!text.includes(locationText)) return false;
  }
  return true;
}
function searchByLocationWindow(){
  try{
    const company = el('searchCompany').value;
    const siteIdFilter = normalizeSiteKey(el('searchSiteId').value);
    const locationText = normalizeLocationText(el('searchLocationText').value);
    const from = el('searchTimeFrom').value ? new Date(el('searchTimeFrom').value) : null;
    const to = el('searchTimeTo').value ? new Date(el('searchTimeTo').value) : null;
    const targetNumber = displayPhone(el('searchTargetNumber').value);
    const onlyWithTarget = el('searchOnlyWithTarget').checked;
    if(!siteIdFilter && !locationText) throw new Error('أدخل Site ID أو اسم موقع على الأقل.');
    if(from && isNaN(from)) throw new Error('وقت البداية غير صالح.');
    if(to && isNaN(to)) throw new Error('وقت النهاية غير صالح.');
    if(from && to && to < from) throw new Error('وقت النهاية يجب أن يكون بعد البداية.');
    let targetEvents = [];
    if(onlyWithTarget){
      const targetProfile = state.profiles.get(targetNumber);
      if(!targetProfile) throw new Error('رقم الهدف غير موجود في النتائج.');
      targetEvents = targetProfile.events.filter(ev => eventMatchesSearch(ev, company, siteIdFilter, locationText, from, to));
    }
    const rows = [];
    const incident = parseIncidentPoint();
    for(const profile of state.profiles.values()){
      if(company && profile.company !== company) continue;
      if(onlyWithTarget && profile.number === targetNumber) continue;
      const matched = profile.events.filter(ev => eventMatchesSearch(ev, company, siteIdFilter, locationText, from, to));
      if(!matched.length) continue;
      matched.sort((a, b) => a.ts - b.ts);
      let minDiff = null, avgDiff = null;
      if(onlyWithTarget){
        const diffs = [];
        for(const ev of matched) for(const tg of targetEvents) if(ev.__locationKey && ev.__locationKey === tg.__locationKey && ev.ts != null && tg.ts != null) diffs.push(Math.round(Math.abs(ev.ts - tg.ts) / 60000));
        if(!diffs.length) continue;
        minDiff = Math.min(...diffs);
        avgDiff = Math.round(diffs.reduce((a, b) => a + b, 0) / diffs.length);
      }
      rows.push({number: profile.number, company: profile.company, count: matched.length, first: matched[0].date, last: matched[matched.length - 1].date, samples: matched.slice(0, 5), minDiff, avgDiff});
    }
    el('locationWindowTbody').innerHTML = rows.map(r => `<tr><td>${r.number}</td><td>${r.company}</td><td>${r.count}</td><td>${r.minDiff ?? '-'}</td><td>${r.avgDiff ?? '-'}</td><td>${formatDateTime(r.first)}</td><td>${formatDateTime(r.last)}</td><td>${r.samples.map(s => `${formatDateTime(s.date)}<br>${s.__locationLabel || '-'}`).join('<hr>')}</td></tr>`).join('') || '<tr><td colspan="8">لا توجد نتائج.</td></tr>';
    setStatus(rows.length ? `تم العثور على ${rows.length} نتيجة في البحث المكاني/الزمني.` : 'لم يتم العثور على نتائج ضمن شروط البحث.', rows.length ? 'success' : 'warn');
  }catch(error){
    setStatus(error.message || String(error), 'error');
  }
}

function searchByText(){
  const q = normalizeLooseText(el('generalTextSearch').value);
  if(!q){
    el('generalSearchResults').innerHTML = 'اكتب قيمة نصية ثم اضغط "بحث نصي".';
    return;
  }
  const results = [];
  for(const profile of state.profiles.values()){
    const hits = [];
    if(normalizeLooseText(profile.number).includes(q)) hits.push(`رقم: ${profile.number}`);
    for(const imei of profile.imeis) if(normalizeLooseText(imei).includes(q)) hits.push(`IMEI: ${imei}`);
    for(const loc of profile.locations) if(normalizeLooseText(loc).includes(q)) hits.push(`موقع: ${loc}`);
    for(const file of profile.sourceFiles) if(normalizeLooseText(file).includes(q)) hits.push(`ملف: ${file}`);
    for(const contact of profile.contacts) if(normalizeLooseText(contact).includes(q)) hits.push(`جهة: ${contact}`);
    if(hits.length){
      results.push({
        number: profile.number,
        company: profile.company,
        hits: [...new Set(hits)].slice(0, 12)
      });
    }
  }
  el('generalSearchResults').innerHTML = results.length
    ? results.map(r => `<div><strong>${r.number}</strong> - ${r.company}<br>${r.hits.join('<br>')}</div>`).join('<hr>')
    : 'لا توجد نتائج مطابقة للنص المدخل.';
  setStatus(results.length ? `تم العثور على ${results.length} نتيجة في البحث النصي.` : 'لا توجد نتائج في البحث النصي.', results.length ? 'success' : 'warn');
}

function setAnalysisSummary(html){
  el('analysisSummary').innerHTML = html;
}

function getDefaultAnalysisRange(profile = null){
  if(profile?.first && profile?.last) return {from: profile.first, to: profile.last};
  let from = null;
  let to = null;
  for(const item of state.profiles.values()){
    if(item.first && (!from || item.first < from)) from = item.first;
    if(item.last && (!to || item.last > to)) to = item.last;
  }
  return {from, to};
}

function setAnalysisRangeDefaults(profile = null, force = false){
  const fromInput = el('analysisTimeFrom');
  const toInput = el('analysisTimeTo');
  if(!fromInput || !toInput) return;
  const range = getDefaultAnalysisRange(profile);
  if((force || !fromInput.value) && range.from) fromInput.value = formatDateTimeLocalValue(range.from);
  if((force || !toInput.value) && range.to) toInput.value = formatDateTimeLocalValue(range.to);
}

function renderTargetSelectors(){
  const options = [...state.profiles.values()]
    .sort((a, b) => a.number.localeCompare(b.number))
    .map(profile => `<option value="${profile.number}">${profile.number} - ${profile.company} - ${getProfileLayerLabel(profile)} - ${profile.records} سجل</option>`)
    .join('');

  ['analysisTargetNumber', 'searchTargetNumber', 'graphTargetNumber'].forEach(id => {
    const select = el(id);
    if(!select) return;
    const current = select.value || '';
    const placeholder = id === 'analysisTargetNumber' ? 'اختر الملف الشخصي الهدف' : id === 'graphTargetNumber' ? 'اختر رقمًا للرسم' : 'اختر رقم الهدف';
    select.innerHTML = `<option value="">${placeholder}</option>${options}`;
    if(current && state.profiles.has(current)) select.value = current;
  });
  if(dom.mapResidenceCustomNumbers){
    const selected = new Set(getMapResidenceCustomNumbers());
    dom.mapResidenceCustomNumbers.innerHTML = [...state.profiles.values()]
      .sort((a, b) => a.number.localeCompare(b.number))
      .map(profile => `<option value="${profile.number}" ${selected.has(profile.number) ? 'selected' : ''}>${profile.number} - ${profile.company} - ${getProfileLayerLabel(profile)}</option>`)
      .join('');
  }
  const selectedTarget = displayPhone(el('analysisTargetNumber')?.value || '');
  setAnalysisRangeDefaults(state.profiles.get(selectedTarget) || null, true);
  populateManualSelectors();
}
function getZainCallerLocationRows(profile, from = null, to = null){
  if(!profile || profile.company !== 'زين') return [];
  const filtered = (profile.zainCallerLocationEvents || []).filter(ev => ev.date && ev.lat != null && ev.lon != null && (!from || ev.date >= from) && (!to || ev.date <= to));
  const grouped = new Map();
  for(const ev of filtered){
    const key = ev.callerNumber;
    if(!grouped.has(key)){
      grouped.set(key, {
        number: key,
        count: 0,
        first: ev.date,
        last: ev.date,
        events: [],
        nearestTargetDistance: null,
        nearestTargetDiff: null,
        nearestIncidentDistance: null,
        status: 'لم يُفحص بعد'
      });
    }
    const row = grouped.get(key);
    row.count++;
    if(ev.date < row.first) row.first = ev.date;
    if(ev.date > row.last) row.last = ev.date;
    row.events.push(ev);
  }
  return [...grouped.values()].sort((a, b) => b.count - a.count || a.number.localeCompare(b.number));
}
function renderZainCallerLocationsTable(rows){
  el('zainCallerLocationsTbody').innerHTML = rows.map(row => `<tr><td>${row.number}</td><td>${row.count}</td><td>${formatDateTime(row.first)}</td><td>${formatDateTime(row.last)}</td><td>${row.nearestTargetDistance != null ? row.nearestTargetDistance + ' م' : '-'}</td><td>${row.nearestTargetDiff != null ? row.nearestTargetDiff + ' د' : '-'}</td><td>${row.nearestIncidentDistance != null ? row.nearestIncidentDistance + ' م' : '-'}</td><td>${row.status || '-'}</td><td>${row.events.slice(0, 3).map(ev => `${formatDateTime(ev.date)}<br>${ev.__locationLabel || '-'}`).join('<hr>')}</td></tr>`).join('') || '<tr><td colspan="9">لا توجد مواقع متصلين صالحة لهذا الهدف ضمن الفترة الحالية.</td></tr>';
}

function formatEncounterSample(sample, includeTargetLabel = true){
  const left = includeTargetLabel ? `الهدف: ${formatDateTime(sample.targetTime)}<br>${sample.targetLabel || '-'}` : '';
  const right = `الطرف الآخر: ${formatDateTime(sample.otherTime)}<br>${sample.otherLabel || '-'}`;
  const meta = `المسافة: ${sample.distanceM} م | الفرق الزمني: ${sample.diffMin} د`;
  return [left, right, meta].filter(Boolean).join('<br>');
}
function compareEncounterQuality(a, b){
  if((a?.distanceM ?? Infinity) !== (b?.distanceM ?? Infinity)) return (a?.distanceM ?? Infinity) - (b?.distanceM ?? Infinity);
  if((a?.diffMin ?? Infinity) !== (b?.diffMin ?? Infinity)) return (a?.diffMin ?? Infinity) - (b?.diffMin ?? Infinity);
  const at = a?.otherTime?.getTime?.() ?? a?.targetTime?.getTime?.() ?? Infinity;
  const bt = b?.otherTime?.getTime?.() ?? b?.targetTime?.getTime?.() ?? Infinity;
  return at - bt;
}
function extractDateFromSourceLabel(label){
  const text = String(label || '').trim();
  if(!text) return null;
  const monthMap = {JAN:0,FEB:1,MAR:2,APR:3,MAY:4,JUN:5,JUL:6,AUG:7,SEP:8,OCT:9,NOV:10,DEC:11};
  let m = text.match(/(\d{1,2})(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)(\d{4})/i);
  if(m){
    return new Date(Number(m[3]), monthMap[m[2].toUpperCase()], Number(m[1]));
  }
  m = text.match(/(\d{4})[-_/](\d{1,2})[-_/](\d{1,2})/);
  if(m){
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  }
  m = text.match(/(\d{1,2})[-_/](\d{1,2})[-_/](\d{4})/);
  if(m){
    return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
  }
  return null;
}
function getProfileRequestDate(profile){
  const dates = [...(profile?.sourceFiles || [])]
    .map(extractDateFromSourceLabel)
    .filter(dt => dt && !isNaN(dt));
  if(!dates.length) return null;
  dates.sort((a, b) => a - b);
  return dates[0];
}
function getProfileResidenceInfo(profile){
  if(!profile?.events?.length) return null;
  const counts = new Map();
  const nightCounts = new Map();
  for(const ev of profile.events){
    const label = ev.__locationLabel || ev.location || '';
    if(!label) continue;
    const key = `${normalizeSiteKey(ev.siteId || '')}|${normalizeLooseText(label)}|${label}`;
    if(!counts.has(key)) counts.set(key, {label, count: 0, nightCount: 0});
    const item = counts.get(key);
    item.count++;
    const hour = ev.date?.getHours?.();
    if(Number.isFinite(hour) && hour >= 1 && hour <= 6){
      item.nightCount++;
      nightCounts.set(key, item);
    }
  }
  let best = null;
  for(const item of nightCounts.values()){
    if(!best || item.nightCount > best.nightCount || (item.nightCount === best.nightCount && item.count > best.count)) best = item;
  }
  if(!best){
    for(const item of counts.values()){
      if(!best || item.count > best.count) best = item;
    }
  }
  if(!best) return null;
  return {
    label: best.label,
    confidence: best.nightCount > 0 ? `ليلي (${best.nightCount} مرة)` : `تكرار عام (${best.count} مرة)`
  };
}
function getProfileResidencePoint(profile, from = null, to = null){
  const events = getProfileCoordEvents(profile, from, to);
  if(!events.length) return null;
  const counts = new Map();
  for(const ev of events){
    const label = ev.__locationLabel || ev.location || '';
    if(!label) continue;
    const normalized = normalizeCoordinatePair(ev.lat, ev.lon);
    if(!Number.isFinite(normalized.lat) || !Number.isFinite(normalized.lon)) continue;
    const key = `${normalizeSiteKey(ev.siteId || '')}|${normalizeLooseText(label)}|${label}`;
    if(!counts.has(key)){
      counts.set(key, {
        label,
        siteId: normalizeSiteKey(ev.siteId || ''),
        lat: normalized.lat,
        lon: normalized.lon,
        count: 0,
        nightCount: 0,
        bore: ev.bore ?? '',
        azimuth: ev.azimuth ?? '',
        lastDate: ev.date || null
      });
    }
    const item = counts.get(key);
    item.count++;
    if(ev.date && (!item.lastDate || ev.date > item.lastDate)) item.lastDate = ev.date;
    if(!item.bore && ev.bore) item.bore = ev.bore;
    if(!item.azimuth && ev.azimuth) item.azimuth = ev.azimuth;
    const hour = ev.date?.getHours?.();
    if(Number.isFinite(hour) && hour >= 1 && hour <= 6) item.nightCount++;
  }
  let best = null;
  for(const item of counts.values()){
    if(
      !best ||
      item.nightCount > best.nightCount ||
      (item.nightCount === best.nightCount && item.count > best.count) ||
      (item.nightCount === best.nightCount && item.count === best.count && (item.lastDate?.getTime?.() || 0) > (best.lastDate?.getTime?.() || 0))
    ){
      best = item;
    }
  }
  if(!best) return null;
  return {
    label: best.label,
    siteId: best.siteId,
    lat: best.lat,
    lon: best.lon,
    bore: best.bore,
    azimuth: best.azimuth,
    lastDate: best.lastDate,
    confidence: best.nightCount > 0 ? `ليلي (${best.nightCount} مرة)` : `تكرار عام (${best.count} مرة)`
  };
}
function getSelectedAnalysisTargetProfile(){
  const number = displayPhone(el('analysisTargetNumber')?.value || '');
  if(!isRealPhone(number)) return null;
  return state.profiles.get(number) || null;
}
function createResidenceMarkerForProfile(map, profile, from = null, to = null, isPrimary = false){
  if(!map || !profile) return null;
  const residence = getProfileResidencePoint(profile, from, to);
  if(!residence) return null;
  const point = [residence.lat, residence.lon];
  const marker = L.circleMarker(point, {
    radius: isPrimary ? 11 : 9,
    color: '#4c1d95',
    weight: 3,
    fillColor: '#a78bfa',
    fillOpacity: isPrimary ? 0.95 : 0.85
  }).addTo(map).bindPopup(buildMapPopupHtml({
    title: isPrimary ? 'مكان مبيت / استقرار الهدف' : 'مكان مبيت / استقرار رقم',
    company: profile.company,
    number: profile.number,
    location: residence.label,
    time: residence.lastDate,
    timeLabel: residence.confidence,
    siteId: residence.siteId || '',
    bore: residence.bore || '',
    azimuth: residence.azimuth || '',
    lat: residence.lat,
    lon: residence.lon,
    routeInfo: 'استقرار ليلي/مكاني'
  }));
  attachMarkerLabel(marker, isPrimary ? 'مبيت الهدف' : `مبيت ${profile.number}`);
  renderBoreIndicator(map, residence.lat, residence.lon, residence.bore || residence.azimuth || '', '#7c3aed', profile.company);
  return {marker, point, residence};
}
function renderResidenceMarkersForScope(map, fallbackProfile = null, from = null, to = null){
  if(!shouldShowTargetResidence() || !map) return [];
  const profiles = getResidenceProfilesForMap(fallbackProfile);
  const primaryNumber = fallbackProfile?.number || getSelectedAnalysisTargetProfile()?.number || '';
  const seen = new Set();
  const out = [];
  for(const profile of profiles){
    if(!profile?.number || seen.has(profile.number)) continue;
    seen.add(profile.number);
    const marker = createResidenceMarkerForProfile(map, profile, from, to, profile.number === primaryNumber);
    if(marker) out.push(marker);
  }
  return out;
}
function renderResidenceIncidentLinks(map, residenceMarkers = [], incident = null){
    if(!map || !incident || incident.lat == null || incident.lon == null || !shouldShowResidenceIncidentLine() || !residenceMarkers.length) return [];
    const incidentPoint = [incident.lat, incident.lon];
    const out = [];
    residenceMarkers.forEach(item => {
    const sourceLat = Number.isFinite(item?.residence?.lat) ? item.residence.lat : item?.point?.[0];
    const sourceLon = Number.isFinite(item?.residence?.lon) ? item.residence.lon : item?.point?.[1];
    if(!isValidMapCoordinate(sourceLat, sourceLon)) return;
    const sourcePoint = [sourceLat, sourceLon];
    const distanceM = haversineMeters(sourceLat, sourceLon, incident.lat, incident.lon);
    if(distanceM == null) return;
      const line = L.polyline([sourcePoint, incidentPoint], {
        color: '#7c3aed',
        weight: 4,
        opacity: 0.98,
        lineCap: 'round',
        lineJoin: 'round'
      }).addTo(map).bindTooltip(`${Math.round(distanceM)} م`, {
        permanent: true,
        direction: 'center',
        interactive: false,
        sticky: false,
        opacity: 1,
        className: 'residence-distance-tooltip'
      });
      try{ line.bringToFront(); }catch(e){}
      out.push({line, label: null, distanceM});
    });
    return out;
  }
function renderTargetResidenceMarker(map, profile, from = null, to = null){
  if(!map || !profile || !shouldShowTargetResidence()) return null;
  return createResidenceMarkerForProfile(map, profile, from, to, true);
}
function getProfileLastContactInfo(profile){
  if(!profile?.events?.length) return null;
  const events = profile.events
    .filter(ev => ev.date && ev.other)
    .sort((a, b) => b.ts - a.ts);
  const last = events[0];
  if(!last) return null;
  return {
    other: last.other,
    date: last.date,
    location: last.__locationLabel || last.location || '-'
  };
}
function pickBestSamplesPerNumber(samples, numberField = 'otherNumber', limit = 30){
  const byNumber = new Map();
  for(const sample of samples || []){
    const key = sample?.[numberField];
    if(!key) continue;
    const current = byNumber.get(key);
    if(!current || compareEncounterQuality(sample, current) < 0) byNumber.set(key, sample);
  }
  return [...byNumber.values()].sort(compareEncounterQuality).slice(0, limit);
}
function buildTargetMovementRows(targetProfile, from = null, to = null){
  const events = getProfileCoordEvents(targetProfile, from, to)
    .sort((a, b) => a.ts - b.ts);
  const rows = [];
  let previous = null;
  for(const event of events){
    const normalizedCoords = normalizeCoordinatePair(event.lat, event.lon);
    const lat = Number.isFinite(normalizedCoords.lat) ? normalizedCoords.lat : null;
    const lon = Number.isFinite(normalizedCoords.lon) ? normalizedCoords.lon : null;
    if(!isValidMapCoordinate(lat, lon)) continue;
    const distanceFromPrev = previous ? haversineMeters(previous.lat, previous.lon, lat, lon) : null;
    const minutesFromPrev = previous && previous.date && event.date ? Math.round(Math.abs(event.date - previous.date) / 60000) : null;
    rows.push({
      date: event.date,
      label: event.__locationLabel || '-',
      siteId: event.siteId || '-',
      bore: event.bore || '-',
      contact: event.other || '-',
      lat,
      lon,
      distanceFromPrev,
      minutesFromPrev
    });
    previous = {lat, lon, date: event.date};
  }
  return rows;
}
function analyzeSurveillanceMatchPattern(matches, routePointCount){
  const seqs = [...new Set((matches || []).map(match => match.routePoint?.seq).filter(Number.isFinite))].sort((a, b) => a - b);
  let longestStreak = 0;
  let currentStreak = 0;
  let prev = null;
  for(const seq of seqs){
    if(prev != null && seq === prev + 1) currentStreak += 1;
    else currentStreak = 1;
    if(currentStreak > longestStreak) longestStreak = currentStreak;
    prev = seq;
  }
  const nearestDistance = matches.length ? Math.min(...matches.map(match => match.distanceM ?? Infinity)) : null;
  const nearestDiff = matches.length ? Math.min(...matches.map(match => match.diffMin ?? Infinity)) : null;
  const avgDistance = matches.length ? Math.round(matches.reduce((sum, match) => sum + (match.distanceM ?? 0), 0) / matches.length) : null;
  const coverage = routePointCount ? Math.round((seqs.length / routePointCount) * 100) : 0;
  const score = Math.max(0, Math.round((seqs.length * 12) + (longestStreak * 14) + Math.max(0, 25 - Math.min(25, Math.round((avgDistance ?? 9999) / 100))) + Math.max(0, 20 - Math.min(20, nearestDiff ?? 9999))));
  return {
    matchedSeqs: seqs,
    longestStreak,
    coverage,
    avgDistance,
    nearestDistance,
    nearestDiff,
    score
  };
}
function compareProfileAgainstSurveillanceRoute(profile, routePoints, from = null, to = null, distanceM = getAnalysisDistance(), windowMs = getAnalysisTimeWindowMs()){
  const events = getProfileCoordEvents(profile, from, to).sort((a, b) => a.ts - b.ts);
  if(!events.length || !routePoints.length) return [];
  const matches = [];
  for(const point of routePoints){
    const pointHasAbsoluteDate = !!point.date;
    const pointHasTimeOnly = Number.isFinite(point.timeMinutes);
    if(!pointHasAbsoluteDate && !pointHasTimeOnly) continue;
    for(const event of events){
      let diffMs = Infinity;
      if(pointHasAbsoluteDate){
        diffMs = Math.abs((event.date?.getTime?.() ?? 0) - point.date.getTime());
      }else if(pointHasTimeOnly && event.date){
        const eventMinutes = event.date.getHours() * 60 + event.date.getMinutes();
        diffMs = Math.abs(eventMinutes - point.timeMinutes) * 60000;
      }
      if(diffMs > windowMs) continue;
      const dist = haversineMeters(point.lat, point.lon, event.lat, event.lon);
      if(dist === null || dist > distanceM) continue;
      matches.push({
        routePoint: point,
        event,
        distanceM: dist,
        diffMin: Math.round(diffMs / 60000)
      });
    }
  }
  return matches.sort((a, b) => a.distanceM - b.distanceM || a.diffMin - b.diffMin || (a.routePoint.seq - b.routePoint.seq));
}
function renderSurveillanceRouteMap(routePoints, comparedProfiles = [], incident = null){
  state.lastMapScenario = {
    mode: 'surveillance',
    routePoints: [...(routePoints || [])],
    comparedProfiles: [...(comparedProfiles || [])].map(item => ({
      number: item.number || item.profile?.number || '',
      company: item.company || item.profile?.company || '',
      matches: [...(item.matches || [])],
      movementRows: [...(item.movementRows || [])]
    })),
    incident: incident || null,
    nearSurveillanceTowers: []
  };
  const validRoute = (routePoints || []).filter(point => point.lat != null && point.lon != null);
  if(!validRoute.length){
    el('unifiedMap').innerHTML = '<div style="padding:16px">لا توجد إحداثيات كافية لعرض خط سير الكاميرات على الخريطة.</div>';
    el('unifiedMapNote').textContent = 'لا توجد إحداثيات كافية لعرض خط سير الكاميرات على الخريطة.';
    return;
  }
  const map = ensureMap();
  if(!map) return;
  const bounds = [];
  const routeLine = [];
  validRoute.forEach(point => {
    const latLng = [point.lat, point.lon];
    bounds.push(latLng);
    routeLine.push(latLng);
    if(!shouldShowSurveillanceRouteLine()) return;
    const marker = L.circleMarker(latLng, {
      radius: 8,
      color: '#ffffff',
      weight: 2,
      fillColor: '#16a34a',
      fillOpacity: 1
    }).addTo(map).bindPopup(buildMapPopupHtml({
      title: `نقطة كاميرا ${point.seq}`,
      number: `كام${point.seq}`,
      location: point.label || '-',
      timeLabel: formatSurveillancePointTime(point),
      lat: point.lat,
      lon: point.lon,
      mgrs: point.mgrs || '-',
      routeInfo: 'خط سير الكاميرات'
    }));
    attachMarkerLabel(marker, `كام${point.seq}`);
  });
  if(shouldShowSurveillanceRouteLine() && routeLine.length >= 2){
    L.polyline(routeLine, {color: '#16a34a', weight: 4, opacity: 0.9}).addTo(map);
  }
  if(incident && incident.lat != null && incident.lon != null){
    const incidentPoint = [incident.lat, incident.lon];
    bounds.push(incidentPoint);
    const incidentColor = targetMarkerColor();
    if(shouldShowAnalysisRadius()){
      L.circle(incidentPoint, {
        radius: getAnalysisDistance(),
        color: incidentColor.fill,
        fillColor: incidentColor.fill,
        fillOpacity: 0.08,
        weight: 2,
        interactive: false
      }).addTo(map);
    }
    const incidentMarker = L.circleMarker(incidentPoint, {
      radius: 10,
      color: incidentColor.stroke,
      weight: 3,
      fillColor: incidentColor.fill,
      fillOpacity: 1
    }).addTo(map).bindPopup(buildMapPopupHtml({title: 'موقع الحادث', number: 'الحادث', location: incident.label || 'موقع الحادث', lat: incident.lat, lon: incident.lon, isCenter: true}));
    attachMarkerLabel(incidentMarker, 'الحادث');
  }
  const compared = [...(comparedProfiles || [])];
  compared.forEach((item, profileIndex) => {
    const number = item.number || item.profile?.number || '';
    const company = item.company || item.profile?.company || '';
    const matches = item.matches || [];
    const color = company === 'زين' ? '#2563eb' : '#dc2626';
    matches.slice(0, 8).forEach((match, index) => {
      const latLng = [match.event.lat, match.event.lon];
      bounds.push(latLng);
      const marker = L.circleMarker(latLng, {
        radius: 7,
        color: '#ffffff',
        weight: 2,
        fillColor: color,
        fillOpacity: 1
      }).addTo(map).bindPopup(buildMapPopupHtml({
        title: `تقاطع مع خط السير - ${number}`,
        company,
        number,
        location: match.event.__locationLabel || '-',
        time: match.event.date,
        siteId: match.event.siteId || '',
        bore: match.event.bore || '',
        azimuth: match.event.azimuth || '',
        lat: match.event.lat,
        lon: match.event.lon,
        distanceM: match.distanceM,
        diffMin: match.diffMin,
        routeInfo: `تقاطع مع نقطة الكاميرا ${match.routePoint.seq}`
      }));
      renderBoreIndicator(map, match.event.lat, match.event.lon, match.event.bore || match.event.azimuth || '', color, company);
      if(index === 0) attachMarkerLabel(marker, number);
    });
  });
  if(incident && shouldShowNearestIncidentPoints()){
    const profileRefs = compared
      .map(item => state.profiles.get(item.number))
      .filter(Boolean);
    renderNearestIncidentMarkers(map, buildNearestIncidentPointsForProfiles(profileRefs, incident));
  }
  const {from: residenceFrom, to: residenceTo} = getCurrentAnalysisRange();
  const residenceMarkers = renderResidenceMarkersForScope(map, getSelectedAnalysisTargetProfile(), residenceFrom, residenceTo);
  residenceMarkers.forEach(item => bounds.push(item.point));
  const residenceIncidentLines = renderResidenceIncidentLinks(map, residenceMarkers, incident);
  const nearSurveillanceTowers = renderNearSurveillanceTowersLayer(map, validRoute);
  state.lastMapScenario.nearSurveillanceTowers = nearSurveillanceTowers.map(row => ({...row}));
  nearSurveillanceTowers.forEach(row => bounds.push([row.lat, row.lon]));
  if(!bounds.length){
    initializeBaseMap('تم تحميل خط سير الكاميرات لكن لا توجد طبقات إضافية صالحة للعرض.');
    return;
  }
  map.fitBounds(bounds, {padding: [24, 24]});
  setTimeout(() => {
    try{ map.invalidateSize(); }catch(e){}
  }, 120);
  const comparedText = compared.length ? `مع ${compared.length} هدف/أهداف مطابقة ضمن النطاق المختار.` : 'بدون أهداف مطابقة حاليا.';
  const incidentText = incident && incident.lat != null && incident.lon != null ? 'تم إبقاء موقع الحادث على الخريطة.' : '';
  const nearestText = incident && shouldShowNearestIncidentPoints() ? 'كما تم إظهار أقرب نقطة للحادث لكل هدف ظاهر.' : '';
  const residenceText = residenceMarkers.length ? `كما تم إظهار ${residenceMarkers.length === 1 ? 'مكان مبيت الهدف' : 'أماكن مبيت الأهداف المحددة'}.` : '';
  const residenceLineText = residenceIncidentLines.length ? 'كما تم رسم خط المسافة بين مكان المبيت وموقع الحادث.' : '';
  const surveillanceTowerText = nearSurveillanceTowers.length ? `كما تم إظهار ${nearSurveillanceTowers.length} برجًا قريبًا من خط السير.` : (shouldShowNearSurveillanceTowers() ? `لم يتم العثور على أبراج ضمن مسافة ${getNearSurveillanceTowersDistance()} م من خط السير.` : '');
  el('unifiedMapNote').textContent = `تم عرض خط سير الكاميرات على الخريطة ${comparedText} مع إظهار نقاط التقاطع مع خط السير فقط دون رسم مسار الأهداف. ${incidentText} ${nearestText} ${residenceText} ${residenceLineText} ${surveillanceTowerText}`.trim();
}
function buildContactPatternRows(targetProfile, from, to, beforeMin = 60, afterMin = 60){
  if(!from || !to) return [];
  const beforeMs = Math.max(1, Number(beforeMin || 60)) * 60000;
  const afterMs = Math.max(1, Number(afterMin || 60)) * 60000;
  const beforeFrom = new Date(from.getTime() - beforeMs);
  const afterTo = new Date(to.getTime() + afterMs);
  const grouped = new Map();
  const pushEvent = (bucket, event) => {
    const key = displayPhone(event.other) || String(event.other || '').trim();
    if(!key) return;
    if(!grouped.has(key)){
      grouped.set(key, {
        number: key,
        company: state.profiles.get(key)?.company || '-',
        before: [],
        during: [],
        after: []
      });
    }
    grouped.get(key)[bucket].push(event);
  };
  for(const event of getProfileContactEvents(targetProfile, beforeFrom, afterTo)){
    if(event.date >= from && event.date <= to) pushEvent('during', event);
    else if(event.date >= beforeFrom && event.date < from) pushEvent('before', event);
    else if(event.date > to && event.date <= afterTo) pushEvent('after', event);
  }
  return [...grouped.values()].map(row => {
    let status = 'نشاط متوازن';
    if(row.before.length >= 3 && row.after.length === 0) status = 'مكثف قبل الحادث وتوقف بعده';
    else if(row.before.length > row.after.length && row.after.length === 0) status = 'انخفض ثم توقف';
    else if(row.before.length > row.after.length) status = 'انخفض بعد الحادث';
    else if(row.before.length === 0 && row.during.length) status = 'ظهر أثناء الحادث';
    return {...row, status};
  }).filter(row => row.before.length || row.during.length || row.after.length)
    .sort((a, b) => (b.before.length - a.before.length) || (b.during.length - a.during.length) || a.number.localeCompare(b.number));
}
function countDirectCallsBetweenProfiles(targetProfile, otherNumber, from = null, to = null){
  return getProfileContactEvents(targetProfile, from, to).filter(ev => displayPhone(ev.other) === otherNumber).length;
}
function buildCaseRoleRows(targetProfile, from = null, to = null, incident = null){
  const distanceM = getAnalysisDistance();
  const windowMs = getAnalysisTimeWindowMs();
  const layerScope = getAnalysisLayerScope();
  const rows = [];
  for(const profile of state.profiles.values()){
    if(profile.number === targetProfile.number) continue;
    if(!matchesLayerScope(profile, layerScope, targetProfile)) continue;
    const nearTargetMatches = findNearEncountersBetweenProfiles(targetProfile, profile, from, to, distanceM, windowMs);
    const directCalls = countDirectCallsBetweenProfiles(targetProfile, profile.number, from, to);
    const sharedImei = intersectionValues(targetProfile.imeis, profile.imeis).length;
    const sharedLocations = intersectionValues(targetProfile.locations, profile.locations).length;
    const sharedContacts = intersectionValues(targetProfile.contacts, profile.contacts).length;
    let nearIncidentCount = 0;
    if(incident){
      nearIncidentCount = getProfileCoordEvents(profile, from, to).filter(ev => {
        const dist = haversineMeters(incident.lat, incident.lon, ev.lat, ev.lon);
        return dist !== null && dist <= distanceM;
      }).length;
    }
    const score = (nearTargetMatches.length * 5) + (nearIncidentCount * 5) + (directCalls * 4) + (sharedImei * 12) + (sharedLocations * 2) + (sharedContacts * 2);
    if(score <= 0) continue;
    rows.push({
      number: profile.number,
      company: profile.company,
      nearTarget: nearTargetMatches.length,
      nearIncident: nearIncidentCount,
      directCalls,
      sharedImei,
      sharedLocations,
      sharedContacts,
      score
    });
  }
  rows.sort((a, b) => b.score - a.score || b.directCalls - a.directCalls || b.nearTarget - a.nearTarget || a.number.localeCompare(b.number));
  rows.forEach((row, index) => {
    if(index === 0) row.role = 'شخص محوري محتمل';
    else if(index <= 4 && row.score >= 8) row.role = 'معاون محتمل';
    else row.role = 'ارتباط داعم';
    row.summary = [
      row.nearTarget ? `قرب من الهدف: ${row.nearTarget}` : '',
      row.nearIncident ? `قرب من الحادث: ${row.nearIncident}` : '',
      row.directCalls ? `اتصالات مباشرة: ${row.directCalls}` : '',
      row.sharedImei ? `IMEI مشتركة: ${row.sharedImei}` : '',
      row.sharedLocations ? `مواقع مشتركة: ${row.sharedLocations}` : '',
      row.sharedContacts ? `جهات مشتركة: ${row.sharedContacts}` : ''
    ].filter(Boolean).join(' | ') || '-';
  });
  return rows;
}
function renderTargetPresenceMap(targetProfile, from = null, to = null, distanceM = getAnalysisDistance()){
  const events = getProfileCoordEvents(targetProfile, from, to);
  if(!events.length){
    initializeBaseMap('لا توجد أحداث بإحداثيات لهذا الهدف ضمن الفترة الحالية.');
    return false;
  }

  const rawSamples = events.map(event => ({
    centerLat: event.lat,
    centerLon: event.lon,
    centerTime: event.date,
    centerName: event.__locationLabel,
    centerNumber: targetProfile.number,
    centerCompany: targetProfile.company,
    centerBore: event.bore ?? '',
    centerAzimuth: event.azimuth ?? '',
    otherLat: event.lat,
    otherLon: event.lon,
    otherTime: null,
    otherName: '',
    otherNumber: '',
    otherCompany: '',
    otherBore: '',
    otherAzimuth: '',
    presenceOnly: true,
    distanceM: 0,
    diffMin: 0
  }));

  const mapSamples = pickBestSamplesPerNumber(rawSamples, 'otherName', 20);
  renderScenarioMap({
    mode: 'target',
    centerLabel: `الهدف ${targetProfile.number}`,
    centerCompany: targetProfile.company,
    distanceM,
    samples: mapSamples
  });
  el('unifiedMapNote').textContent = `تم عرض مواقع الهدف ${targetProfile.number} مباشرة على الخريطة. ${targetProfile.company === 'زين' ? 'اتجاه Bore يظهر عندما تكون قيمته متوفرة في أبراج زين.' : ''}`;
  return true;
}
function buildCallerTargetMatches(targetProfile, callerRows, from = null, to = null, distanceM = getAnalysisDistance(), windowMs = getAnalysisTimeWindowMs()){
  const targetEvents = getProfileCoordEvents(targetProfile, from, to).sort((a, b) => a.ts - b.ts);
  const matches = [];
  if(!targetEvents.length) return matches;
  for(const row of callerRows){
    const callerEvents = [...row.events].sort((a, b) => a.ts - b.ts);
    let start = 0;
    for(const targetEvent of targetEvents){
      while(start < callerEvents.length && targetEvent.ts - callerEvents[start].ts > windowMs) start++;
      for(let idx = start; idx < callerEvents.length; idx++){
        const callerEvent = callerEvents[idx];
        const diff = Math.abs(targetEvent.ts - callerEvent.ts);
        if(diff > windowMs && callerEvent.ts > targetEvent.ts) break;
        if(diff > windowMs) continue;
        const dist = haversineMeters(targetEvent.lat, targetEvent.lon, callerEvent.lat, callerEvent.lon);
        if(dist === null || dist > distanceM) continue;
        matches.push({
          callerNumber: row.number,
          targetEvent,
          callerEvent,
          distanceM: dist,
          diffMin: Math.round(diff / 60000)
        });
      }
    }
  }
  return matches;
}
function runZainCallerNearTargetAnalysis(){
  try{
    showAnalysisBlock('zainCallerBlock');
    state.lastAnalysisViewKey = 'zainCallerTarget';
    syncAnalysisBlockToggles();
    const targetNumber = displayPhone(el('analysisTargetNumber').value);
    if(!isRealPhone(targetNumber)) throw new Error('اختر ملف زين الهدف أولاً.');
    const targetProfile = state.profiles.get(targetNumber);
    if(!targetProfile || targetProfile.company !== 'زين') throw new Error('هذا التحليل مخصص لأهداف زين فقط.');
    const {from, to} = getRequiredAnalysisRange();
    const distanceM = getAnalysisDistance();
    const callerRows = getZainCallerLocationRows(targetProfile, from, to);
    const matches = buildCallerTargetMatches(targetProfile, callerRows, from, to, distanceM, getAnalysisTimeWindowMs());
    const bestByCaller = new Map();
    for(const match of matches){
      const current = bestByCaller.get(match.callerNumber);
      if(!current || compareEncounterQuality({distanceM: match.distanceM, diffMin: match.diffMin, otherTime: match.callerEvent.date}, {distanceM: current.distanceM, diffMin: current.diffMin, otherTime: current.callerEvent.date}) < 0){
        bestByCaller.set(match.callerNumber, match);
      }
    }
    for(const row of callerRows){
      const best = bestByCaller.get(row.number);
      row.nearestTargetDistance = best ? best.distanceM : null;
      row.nearestTargetDiff = best ? best.diffMin : null;
      row.status = best ? 'كان قريبا من الهدف' : 'لم يثبت قربه من الهدف';
    }
    callerRows.sort((a, b) => (a.nearestTargetDistance ?? Infinity) - (b.nearestTargetDistance ?? Infinity) || b.count - a.count || a.number.localeCompare(b.number));
    renderZainCallerLocationsTable(callerRows);

    const mapSamples = pickBestSamplesPerNumber(matches.map(match => ({
      centerLat: match.targetEvent.lat,
      centerLon: match.targetEvent.lon,
      centerTime: match.targetEvent.date,
      centerName: match.targetEvent.__locationLabel,
      centerNumber: targetNumber,
      centerCompany: targetProfile.company,
      centerBore: match.targetEvent.bore ?? '',
      centerAzimuth: match.targetEvent.azimuth ?? '',
      otherLat: match.callerEvent.lat,
      otherLon: match.callerEvent.lon,
      otherTime: match.callerEvent.date,
      otherName: match.callerEvent.__locationLabel,
      otherNumber: match.callerNumber,
      otherCompany: 'زين',
      otherBore: match.callerEvent.bore ?? '',
      otherAzimuth: match.callerEvent.azimuth ?? '',
      distanceM: match.distanceM,
      diffMin: match.diffMin
    })), 'otherNumber', 30);
    if(mapSamples.length){
      renderScenarioMap({mode: 'target', centerLabel: `الهدف ${targetNumber}`, centerCompany: targetProfile.company, distanceM, samples: mapSamples});
    }
    setAnalysisSummary(`<strong>فحص مواقع المتصلين في زين قرب الهدف ${targetNumber}</strong><br>المتصلون ذوو الإحداثيات: <strong>${callerRows.length}</strong> | المطابقون قرب الهدف: <strong>${bestByCaller.size}</strong> ضمن <strong>${distanceM} م</strong>.`);
    setAnalysisFeedback(bestByCaller.size ? `تم العثور على ${bestByCaller.size} متصل/متصلين من زين قرب الهدف.` : 'لم يظهر أي متصل من زين قرب الهدف ضمن الشروط الحالية.', bestByCaller.size ? 'success' : 'warn');
  }catch(error){
    setAnalysisFeedback(error.message || String(error), 'error');
  }
}
function runZainCallerNearIncidentAnalysis(){
  try{
    showAnalysisBlock('zainCallerBlock');
    state.lastAnalysisViewKey = 'zainCallerIncident';
    syncAnalysisBlockToggles();
    const targetNumber = displayPhone(el('analysisTargetNumber').value);
    if(!isRealPhone(targetNumber)) throw new Error('اختر ملف زين الهدف أولاً.');
    const targetProfile = state.profiles.get(targetNumber);
    if(!targetProfile || targetProfile.company !== 'زين') throw new Error('هذا التحليل مخصص لأهداف زين فقط.');
    const incident = parseIncidentPoint();
    if(!incident) throw new Error('أدخل إحداثيات الحادث أولاً.');
    const {from, to} = getRequiredAnalysisRange();
    const distanceM = getAnalysisDistance();
    const callerRows = getZainCallerLocationRows(targetProfile, from, to);
    const matchedRows = [];
    for(const row of callerRows){
      let best = null;
      for(const ev of row.events){
        const dist = haversineMeters(incident.lat, incident.lon, ev.lat, ev.lon);
        if(dist === null || dist > distanceM) continue;
        if(!best || dist < best.distanceM) best = {event: ev, distanceM: dist};
      }
      row.nearestIncidentDistance = best ? best.distanceM : null;
      row.status = best ? 'كان قريبا من الحادث' : 'لم يثبت قربه من الحادث';
      if(best) matchedRows.push({row, best});
    }
    callerRows.sort((a, b) => (a.nearestIncidentDistance ?? Infinity) - (b.nearestIncidentDistance ?? Infinity) || b.count - a.count || a.number.localeCompare(b.number));
    renderZainCallerLocationsTable(callerRows);
    const mapSamples = pickBestSamplesPerNumber(matchedRows.map(item => ({
      centerLat: incident.lat,
      centerLon: incident.lon,
      centerTime: item.best.event.date,
      centerName: incident.label,
      centerNumber: '',
      centerCompany: null,
      centerBore: '',
      centerAzimuth: '',
      otherLat: item.best.event.lat,
      otherLon: item.best.event.lon,
      otherTime: item.best.event.date,
      otherName: item.best.event.__locationLabel,
      otherNumber: item.row.number,
      otherCompany: 'زين',
      otherBore: item.best.event.bore ?? '',
      otherAzimuth: item.best.event.azimuth ?? '',
      distanceM: item.best.distanceM,
      diffMin: null
    })), 'otherNumber', 30);
    if(mapSamples.length){
      renderScenarioMap({mode: 'incident', centerLabel: incident.label, centerCompany: null, distanceM, samples: mapSamples});
    }
    setAnalysisSummary(`<strong>فحص مواقع المتصلين في زين قرب الحادث</strong><br>الموقع: <strong>${incident.label}</strong> | المتصلون ذوو الإحداثيات: <strong>${callerRows.length}</strong> | المطابقون قرب الحادث: <strong>${matchedRows.length}</strong> ضمن <strong>${distanceM} م</strong>.`);
    setAnalysisFeedback(matchedRows.length ? `تم العثور على ${matchedRows.length} متصل/متصلين من زين قرب الحادث.` : 'لم يظهر أي متصل من زين قرب الحادث ضمن الشروط الحالية.', matchedRows.length ? 'success' : 'warn');
  }catch(error){
    setAnalysisFeedback(error.message || String(error), 'error');
  }
}

function findNearEncountersBetweenProfiles(targetProfile, otherProfile, from = null, to = null, distanceM = getAnalysisDistance(), windowMs = getAnalysisTimeWindowMs()){
  const targetEvents = getProfileCoordEvents(targetProfile, from, to).sort((a, b) => a.ts - b.ts);
  const otherEvents = getProfileCoordEvents(otherProfile).sort((a, b) => a.ts - b.ts);
  const matches = [];
  if(!targetEvents.length || !otherEvents.length) return matches;

  let start = 0;
  for(const targetEvent of targetEvents){
    while(start < otherEvents.length && targetEvent.ts - otherEvents[start].ts > windowMs) start++;
    for(let idx = start; idx < otherEvents.length; idx++){
      const otherEvent = otherEvents[idx];
      const diff = Math.abs(targetEvent.ts - otherEvent.ts);
      if(diff > windowMs && otherEvent.ts > targetEvent.ts) break;
      if(diff > windowMs) continue;
      const dist = haversineMeters(targetEvent.lat, targetEvent.lon, otherEvent.lat, otherEvent.lon);
      if(dist === null || dist > distanceM) continue;
      matches.push({
        targetEvent,
        otherEvent,
        distanceM: dist,
        diffMin: Math.round(diff / 60000),
        targetTime: targetEvent.date,
        otherTime: otherEvent.date,
        targetLabel: targetEvent.__locationLabel,
        otherLabel: otherEvent.__locationLabel
      });
    }
  }
  matches.sort((a, b) => a.distanceM - b.distanceM || a.diffMin - b.diffMin || a.targetTime - b.targetTime);
  return matches;
}

function buildIdentityCandidates(targetNumber){
  const targetProfile = state.profiles.get(targetNumber);
  if(!targetProfile) throw new Error('رقم الهدف غير موجود في النتائج الحالية.');

  const from = parseDateInputValue(el('analysisTimeFrom').value);
  const to = parseDateInputValue(el('analysisTimeTo').value);
  if(from && to && to < from) throw new Error('وقت النهاية يجب أن يكون بعد البداية.');

  const distanceM = getAnalysisDistance();
  const windowMs = getAnalysisTimeWindowMs();
  const layerScope = getAnalysisLayerScope();
  const rows = [];

  for(const profile of state.profiles.values()){
    if(profile.number === targetNumber) continue;
    if(!matchesLayerScope(profile, layerScope, targetProfile)) continue;
    const sharedImei = intersectionValues(targetProfile.imeis, profile.imeis);
    const sharedContacts = intersectionValues(targetProfile.contacts, profile.contacts);
    const sharedLocations = intersectionValues(targetProfile.locations, profile.locations);
    const encounters = findNearEncountersBetweenProfiles(targetProfile, profile, from, to, distanceM, windowMs);

    let score = 0;
    if(sharedImei.length) score += 55 + Math.min(20, (sharedImei.length - 1) * 10);
    if(sharedContacts.length) score += Math.min(15, sharedContacts.length * 3);
    if(sharedLocations.length) score += Math.min(15, sharedLocations.length * 2);
    if(encounters.length) score += Math.min(25, encounters.length * 4);
    if(score < 10) continue;

    rows.push({
      number: profile.number,
      company: profile.company,
      score: Math.min(score, 100),
      sharedImei,
      sharedContacts,
      sharedLocations,
      encounterCount: encounters.length,
      nearestDistance: encounters[0]?.distanceM ?? null,
      bestEncounter: encounters[0] || null
    });
  }

  rows.sort((a, b) => b.score - a.score || (a.nearestDistance ?? Infinity) - (b.nearestDistance ?? Infinity) || a.number.localeCompare(b.number));
  return {targetProfile, rows, from, to, distanceM, layerScope};
}

function runTargetIdentityAnalysis(){
  try{
    showAnalysisBlock('targetIdentityBlock');
    const targetNumber = displayPhone(el('analysisTargetNumber').value);
    if(!isRealPhone(targetNumber)) throw new Error('أدخل رقم الملف الشخصي الهدف بشكل صحيح لتحليل تشابه الملفات الشخصية.');
    const {targetProfile, rows, from, to, distanceM, layerScope} = buildIdentityCandidates(targetNumber);
    el('targetIdentityTbody').innerHTML = rows.map(row => `<tr><td>${renderProfileNumberChip(row.number, true)}</td><td>${row.company}</td><td>${row.score}/100</td><td>${row.sharedImei.slice(0, 4).map(imei => renderImeiChip(imei, true)).join(' ') || '-'}</td><td>${shortJoin(row.sharedContacts, 4)}</td><td>${shortJoin(row.sharedLocations, 3)}</td><td>${row.encounterCount}</td><td>${row.nearestDistance !== null ? row.nearestDistance + ' م' : '-'}</td></tr>`).join('') || '<tr><td colspan="8">لا توجد مؤشرات كافية لربط أرقام أخرى بالهدف حاليا.</td></tr>';
    const best = rows[0];
    const timeText = from || to ? ` ضمن الفترة ${from ? formatDateTime(from) : 'البداية المفتوحة'} إلى ${to ? formatDateTime(to) : 'النهاية المفتوحة'}` : '';
    setAnalysisSummary(`<strong>تحليل تشابه الملفات الشخصية للهدف ${targetProfile.number}</strong><br>فلتر الطبقة: <strong>${layerScope === 'all' ? 'الكل' : layerScope === 'primary' ? 'الرئيسية فقط' : layerScope === 'secondary' ? 'الثانوية فقط' : 'رئيسي ↔ ثانوي'}</strong><br>تم فحص IMEI والجهات والمواقع واللقاءات القريبة ضمن ${distanceM} م.${timeText}<br>${best ? `أعلى مرشح حاليا: <strong>${best.number}</strong> من ${best.company} بدرجة <strong>${best.score}/100</strong>.` : 'لم يظهر مرشح قوي في البيانات الحالية.'}`);
    setAnalysisFeedback(rows.length ? `تم بناء ${rows.length} مرشحا لتقييم هل الملفات الشخصية تعود لنفس الشخص.` : 'لم يظهر أي مرشح كاف في تحليل تشابه الملفات الشخصية.', rows.length ? 'success' : 'warn');
  }catch(error){
    setAnalysisFeedback(error.message || String(error), 'error');
  }
}

function runTargetCompanionsAnalysis(){
  try{
    showAnalysisBlock('targetCompanionsBlock');
    state.lastAnalysisViewKey = 'targetCompanions';
    syncAnalysisBlockToggles();
    const targetNumber = displayPhone(el('analysisTargetNumber').value);
    if(!isRealPhone(targetNumber)) throw new Error('أدخل رقم الملف الشخصي الهدف بشكل صحيح لتحليل من كان قربه.');
    const targetProfile = state.profiles.get(targetNumber);
    if(!targetProfile) throw new Error('رقم الهدف غير موجود في النتائج الحالية.');

    const {from, to} = getRequiredAnalysisRange();

    const distanceM = getAnalysisDistance();
    const windowMs = getAnalysisTimeWindowMs();
    const layerScope = getAnalysisLayerScope();
    const incident = parseIncidentPoint();
    const rows = [];

    for(const profile of state.profiles.values()){
      if(profile.number === targetNumber) continue;
      if(!matchesLayerScope(profile, layerScope, targetProfile)) continue;
      const matches = findNearEncountersBetweenProfiles(targetProfile, profile, from, to, distanceM, windowMs);
      if(!matches.length) continue;
      const firstTime = matches.reduce((m, item) => !m || item.otherTime < m ? item.otherTime : m, null);
      const lastTime = matches.reduce((m, item) => !m || item.otherTime > m ? item.otherTime : m, null);
      rows.push({
        number: profile.number,
        company: profile.company,
        count: matches.length,
        nearestDistance: matches[0].distanceM,
        nearestDiff: matches[0].diffMin,
        firstTime,
        lastTime,
        matches
      });
    }

    rows.sort((a, b) => b.count - a.count || a.nearestDistance - b.nearestDistance || a.number.localeCompare(b.number));
    el('targetCompanionsTbody').innerHTML = rows.map(row => `<tr><td>${renderProfileNumberChip(row.number, true)}</td><td>${row.company}</td><td>${row.count}</td><td>${row.count > 1 ? 'متكرر' : 'مرة واحدة'}</td><td>${row.nearestDistance} م</td><td>${row.nearestDiff} د</td><td>${row.matches.slice(0, 3).map(sample => formatEncounterSample(sample)).join('<hr>')}</td></tr>`).join('') || '<tr><td colspan="7">لا توجد أرقام ضمن المسافة والزمن المحددين حول الهدف.</td></tr>';

    const best = rows[0];
    if(best){
      const zainCount = rows.filter(row => row.company === 'زين').length;
      const asiaCount = rows.filter(row => row.company === 'آسيا سيل').length;
      const rawMapSamples = rows.flatMap(row => row.matches.map(match => ({
        centerLat: match.targetEvent.lat,
        centerLon: match.targetEvent.lon,
        centerTime: match.targetEvent.date,
        centerName: match.targetEvent.__locationLabel,
        centerNumber: targetNumber,
        centerCompany: targetProfile.company,
        centerBore: match.targetEvent.bore ?? '',
        centerAzimuth: match.targetEvent.azimuth ?? '',
        otherLat: match.otherEvent.lat,
        otherLon: match.otherEvent.lon,
        otherTime: match.otherEvent.date,
        otherName: match.otherEvent.__locationLabel,
        otherNumber: row.number,
        otherCompany: row.company,
        otherBore: match.otherEvent.bore ?? '',
        otherAzimuth: match.otherEvent.azimuth ?? '',
        distanceM: match.distanceM,
        diffMin: match.diffMin
      })));
      const mapSamples = pickBestSamplesPerNumber(rawMapSamples, 'otherNumber', 30);
      const nearestIncidentPoints = incident
        ? buildNearestIncidentPointsForProfiles([
            targetProfile,
            ...rows.map(row => state.profiles.get(row.number)).filter(Boolean)
          ], incident, from, to)
        : [];

      renderScenarioMap({
        mode: 'target',
        centerLabel: `الهدف ${targetNumber}`,
        centerCompany: targetProfile.company,
        distanceM,
        samples: mapSamples,
        nearestIncidentPoints,
        incident
      });
      const repeatedCount = rows.filter(row => row.count > 1).length;
      setAnalysisSummary(`<strong>تحليل قرب الأرقام من الهدف ${targetNumber}</strong><br>فلتر الطبقة: <strong>${layerScope === 'all' ? 'الكل' : layerScope === 'primary' ? 'الرئيسية فقط' : layerScope === 'secondary' ? 'الثانوية فقط' : 'رئيسي ↔ ثانوي'}</strong><br>المسافة المعتمدة: <strong>${distanceM} م</strong> | نافذة مطابقة الهدف: <strong>${Math.round(windowMs / 60000)} د</strong> | ${describeAnalysisWindow(from, to)}.<br>النتائج المطابقة: <strong>${rows.length}</strong> ملفا شخصيا، منها <strong>${zainCount}</strong> زين و<strong>${asiaCount}</strong> آسيا سيل.<br>تكرر وجود <strong>${repeatedCount}</strong> رقم/أرقام قرب الهدف داخل الفترة المحددة.<br>أقرب رقم ظاهر حاليا: <strong>${rows[0].number}</strong> من ${rows[0].company} بعدد لقاءات ${rows[0].count}.`);
    }else{
      const renderedTargetOnly = renderTargetPresenceMap(targetProfile, from, to, distanceM);
      setAnalysisSummary(`<strong>تحليل قرب الأرقام من الهدف ${targetNumber}</strong><br>المسافة المعتمدة: <strong>${distanceM} م</strong> | نافذة مطابقة الهدف: <strong>${Math.round(windowMs / 60000)} د</strong> | ${describeAnalysisWindow(from, to)}.<br>${renderedTargetOnly ? 'لم يظهر أي رقم قريب من الهدف ضمن الشروط الحالية، لذلك تم عرض مواقع الهدف نفسه على الخريطة.' : 'لم تظهر مواقع للهدف نفسه بإحداثيات ضمن الشروط الحالية.'}`);
    }
    setAnalysisFeedback(rows.length ? `تم العثور على ${rows.length} رقم/أرقام كانت قرب الهدف.` : 'لا يوجد أحد قرب الهدف ضمن الشروط الحالية.', rows.length ? 'success' : 'warn');
  }catch(error){
    setAnalysisFeedback(error.message || String(error), 'error');
  }
}

function runTargetMovementAnalysis(){
  try{
    showAnalysisBlock('targetMovementBlock');
    state.lastAnalysisViewKey = 'targetMovement';
    syncAnalysisBlockToggles();
    const targetNumber = displayPhone(el('analysisTargetNumber').value);
    if(!isRealPhone(targetNumber)) throw new Error('اختر الملف الشخصي الهدف أولاً لعرض مسار الحركة.');
    const targetProfile = state.profiles.get(targetNumber);
    if(!targetProfile) throw new Error('رقم الهدف غير موجود في النتائج الحالية.');
    const {from, to} = getRequiredAnalysisRange();
    const allTimedEvents = (targetProfile?.events || []).filter(event => event.date && (!from || event.date >= from) && (!to || event.date <= to));
    const rows = buildTargetMovementRows(targetProfile, from, to);
    const skippedInvalidCoords = Math.max(0, allTimedEvents.length - rows.length);
    const incident = parseIncidentPoint();
    el('targetMovementTbody').innerHTML = rows.map((row, index) => `<tr><td>${index + 1}</td><td>${formatDateTime(row.date)}</td><td>${row.label}</td><td>${row.siteId}</td><td>${row.bore}</td><td>${row.contact}</td><td>${movementDistanceLabel(row.distanceFromPrev)}</td><td>${movementMinutesLabel(row.minutesFromPrev)}</td></tr>`).join('') || '<tr><td colspan="8">لا توجد نقاط حركة بإحداثيات لهذا الهدف ضمن الفترة الحالية.</td></tr>';
    el('targetMovementSummary').innerHTML = rows.length
      ? `<strong>مسار حركة الهدف ${targetNumber}</strong><br>عدد نقاط الحركة: <strong>${rows.length}</strong> | ${describeAnalysisWindow(from, to)}.<br>تم ترتيب النقاط من الأقدم إلى الأحدث مع احتساب المسافة والزمن بين كل نقطتين متتاليتين.${incident ? '<br>سيتم أيضًا إظهار موقع الحادث على الخريطة إذا كانت إحداثياته مدخلة.' : ''}${skippedInvalidCoords ? `<br>تم استبعاد <strong>${skippedInvalidCoords}</strong> نقطة/نقاط بإحداثيات غير صالحة مثل 0,0.` : ''}`
      : 'لا توجد نقاط حركة بإحداثيات لهذا الهدف ضمن الفترة الحالية.';
    if(rows.length){
      renderMovementMap(targetNumber, rows, targetProfile.company, incident);
      setAnalysisFeedback(`تم عرض مسار حركة الهدف ${targetNumber} كتابة وعلى الخريطة.`, 'success');
    }else{
      initializeBaseMap('لا توجد نقاط حركة كافية لعرض مسار الهدف على الخريطة.');
      setAnalysisFeedback('لا توجد نقاط حركة بإحداثيات لهذا الهدف ضمن الفترة الحالية.', 'warn');
    }
  }catch(error){
    setAnalysisFeedback(error.message || String(error), 'error');
  }
}

async function runSurveillanceRouteAnalysis(){
  try{
    showAnalysisBlock('surveillanceBlock');
    const file = el('surveillanceRouteFile')?.files?.[0];
    if(!file) throw new Error('ارفع ملف Excel لخط سير الكاميرات أولاً.');
    const parsedRoute = await parseSurveillanceRouteFile(file);
    const routePoints = parsedRoute.points || [];
    const invalidRows = parsedRoute.invalidRows || [];
    const invalidNote = invalidRows.length ? `<br>تم تجاوز <strong>${invalidRows.length}</strong> صف/صفوف غير صالحة. أمثلة: ${invalidRows.slice(0, 3).map(row => `${row.rowNumber}: ${row.value}`).join(' | ')}.` : '';
    if(!routePoints.length && invalidRows.length){
      throw new Error(`تعذر استخراج أي نقطة صالحة من ملف الكاميرات. أمثلة صفوف مرفوضة: ${invalidRows.slice(0, 3).map(row => `${row.rowNumber}: ${row.value}`).join(' | ')}`);
    }
    state.surveillanceRoute = [...routePoints];
    el('surveillanceRouteTbody').innerHTML = routePoints.map(point => `<tr><td>${point.seq}</td><td>${formatSurveillancePointTime(point)}</td><td>${point.label || '-'}</td><td>${point.mgrs || '-'}</td><td>${point.lat.toFixed(6)}</td><td>${point.lon.toFixed(6)}</td></tr>`).join('') || '<tr><td colspan="6">لم يتم استخراج أي نقاط صالحة من ملف الكاميرات.</td></tr>';

    const {from, to} = getRequiredAnalysisRange();
    const distanceM = getAnalysisDistance();
    const windowMs = getAnalysisTimeWindowMs();
    const comparePool = getSurveillanceComparisonProfiles();
    const rows = [];
    for(const profile of comparePool.profiles){
      const matches = compareProfileAgainstSurveillanceRoute(profile, routePoints, from, to, distanceM, windowMs);
      if(!matches.length) continue;
      const movementRows = buildTargetMovementRows(profile, from, to);
      const pattern = analyzeSurveillanceMatchPattern(matches, routePoints.length);
      rows.push({
        number: profile.number,
        company: profile.company,
        matchCount: pattern.matchedSeqs.length,
        longestStreak: pattern.longestStreak,
        movementScore: pattern.score,
        nearestDistance: pattern.nearestDistance,
        nearestDiff: pattern.nearestDiff,
        bestPoint: matches[0].routePoint,
        matches,
        movementRows
      });
    }
    rows.sort((a, b) => b.movementScore - a.movementScore || b.longestStreak - a.longestStreak || b.matchCount - a.matchCount || a.nearestDistance - b.nearestDistance || a.nearestDiff - b.nearestDiff || a.number.localeCompare(b.number));
    el('surveillanceCompareTbody').innerHTML = rows.map(row => `<tr><td>${renderProfileNumberChip(row.number, true)}</td><td>${row.company}</td><td>${row.matchCount}</td><td>${row.longestStreak}</td><td>${row.movementScore}</td><td>${row.nearestDistance} م</td><td>${row.nearestDiff} د</td><td>${row.bestPoint ? `${row.bestPoint.seq} - ${row.bestPoint.label}` : '-'}</td><td>${row.matches.slice(0, 3).map(match => `كاميرا ${match.routePoint.seq}: ${formatSurveillancePointTime(match.routePoint)}<br>${match.routePoint.label}<br>الهدف: ${formatDateTime(match.event.date)}<br>${match.event.__locationLabel || '-'}<br>${match.distanceM} م | ${match.diffMin} د`).join('<hr>')}</td></tr>`).join('') || '<tr><td colspan="9">لا توجد أهداف لها تقاطع مع خط سير الكاميرات ضمن الفترة والمسافة المحددتين.</td></tr>';
    const comparedProfiles = rows.map(row => ({
      number: row.number,
      company: row.company,
      matches: row.matches,
      movementRows: row.movementRows
    }));
    const selectedTargetNumber = displayPhone(el('analysisTargetNumber')?.value || '');
    if(selectedTargetNumber && state.profiles.has(selectedTargetNumber) && !comparedProfiles.some(item => item.number === selectedTargetNumber)){
      const selectedProfile = state.profiles.get(selectedTargetNumber);
      const selectedMovementRows = buildTargetMovementRows(selectedProfile, from, to);
      if(selectedMovementRows.length){
        comparedProfiles.unshift({
          number: selectedProfile.number,
          company: selectedProfile.company,
          matches: [],
          movementRows: selectedMovementRows
        });
      }
    }
    const incident = parseIncidentPoint();
    if(el('showSurveillanceRouteLine')) el('showSurveillanceRouteLine').checked = true;
    syncMapLayerButtons();
    renderSurveillanceRouteMap(routePoints, comparedProfiles, incident);
    const lead = rows[0];
    const comparedNumbers = comparedProfiles.map(item => `<strong>${item.number}</strong>`).join('، ');
    const incidentText = incident ? '<br>تم إبقاء موقع الحادث ظاهرًا مع خط السير على الخريطة.' : '';
    const similarityText = lead ? `<br>أقرب حركة حاليًا: <strong>${lead.number}</strong> من ${lead.company} بدرجة تشابه <strong>${lead.movementScore}</strong> وأطول تسلسل <strong>${lead.longestStreak}</strong> نقطة.` : '';
    const selectedPathNote = selectedTargetNumber && comparedProfiles.some(item => item.number === selectedTargetNumber) ? `<br>تم إبقاء مسار الهدف المختار <strong>${selectedTargetNumber}</strong> ظاهرًا على الخريطة للمقارنة البصرية.` : '';
    const comparedText = comparedProfiles.length ? `<br>المعروض على الخريطة: ${comparedNumbers}.` : '';
    el('surveillanceRouteSummary').innerHTML = rows.length
      ? `<strong>تم تحليل خط سير الكاميرات</strong><br>نطاق المقارنة: <strong>${comparePool.label}</strong><br>عدد نقاط المسار: <strong>${routePoints.length}</strong> | الأهداف ذات التقاطع: <strong>${rows.length}</strong> | ${describeAnalysisWindow(from, to)}.${similarityText}${comparedText}${selectedPathNote}${incidentText}${invalidNote}`
      : `<strong>تم استخراج ${routePoints.length}</strong> نقطة من خط سير الكاميرات، لكن لم يظهر أي هدف له تقاطع مع خط السير ضمن نطاق <strong>${comparePool.label}</strong> والفترة والمسافة المحددتين.${selectedPathNote}${incident ? '<br>تم إبقاء موقع الحادث ظاهرًا على الخريطة.' : ''}${invalidNote}`;
    setAnalysisFeedback(rows.length ? `تمت مقارنة خط سير الكاميرات ضمن نطاق "${comparePool.label}" مع ${rows.length} هدف/أهداف لها تقاطع مع خط السير.` : `تم تحميل خط سير الكاميرات لكن لم يظهر تقاطع ضمن نطاق "${comparePool.label}".`, rows.length ? 'success' : 'warn');
  }catch(error){
    setAnalysisFeedback(error.message || String(error), 'error');
  }
}
async function runSurveillanceValidationAnalysis(){
  try{
    showAnalysisBlock('surveillanceBlock');
    const file = el('surveillanceRouteFile')?.files?.[0];
    if(!file) throw new Error('ارفع ملف Excel لخط سير الكاميرات أولاً.');
    const inspections = await inspectSurveillanceRouteFile(file);
    const validCount = inspections.filter(item => item.valid).length;
    const invalidCount = inspections.length - validCount;
    el('surveillanceValidateTbody').innerHTML = inspections.map(item => `
      <tr>
        <td>${item.rowNumber}</td>
        <td>${item.timeLabel !== '-' ? item.timeLabel : (item.rawTime || '-')}</td>
        <td>${item.rawMgrs || '-'}</td>
        <td>${item.cleanedMgrs || '-'}</td>
        <td>${item.valid ? '<span class="badge strong">صالح</span>' : '<span class="badge weak">مرفوض</span>'}</td>
        <td>${item.note || '-'}</td>
      </tr>`).join('') || '<tr><td colspan="6">لا توجد صفوف قابلة للفحص داخل الملف.</td></tr>';
    el('surveillanceValidateSummary').innerHTML = `<strong>فحص ملف الكاميرات</strong><br>إجمالي الصفوف المفحوصة: <strong>${inspections.length}</strong> | الصالح: <strong>${validCount}</strong> | المرفوض: <strong>${invalidCount}</strong>.`;
    setAnalysisFeedback(`تم فحص ملف الكاميرات: ${validCount} صالح و${invalidCount} مرفوض.`, invalidCount ? 'warn' : 'success');
  }catch(error){
    setAnalysisFeedback(error.message || String(error), 'error');
  }
}

function updateSurveillanceCompareUi(){
  const scope = getSurveillanceCompareScope();
  const textarea = el('surveillanceCompareNumbers');
  if(!textarea) return;
  const enabled = scope === 'listed';
  textarea.disabled = !enabled;
  textarea.placeholder = enabled ? 'رقم في كل سطر أو مفصول بفاصلة' : 'يتفعل هذا الحقل فقط عند اختيار "أهداف محددة"';
}

function runIncidentCallPatternAnalysis(){
  try{
    showAnalysisBlock('incidentCallPatternBlock');
    state.lastAnalysisViewKey = 'incidentCallPattern';
    syncAnalysisBlockToggles();
    const targetNumber = displayPhone(el('analysisTargetNumber').value);
    if(!isRealPhone(targetNumber)) throw new Error('اختر الملف الشخصي الهدف أولاً لتحليل الاتصالات قبل/بعد الحادث.');
    const targetProfile = state.profiles.get(targetNumber);
    if(!targetProfile) throw new Error('رقم الهدف غير موجود في النتائج الحالية.');
    const {incidentFrom: from, incidentTo: to, beforeMin, afterMin} = getIncidentCallConfig();
    if(!from || !to) throw new Error('حدد من وقت الحادث وإلى وقت الحادث قبل تحليل الاتصالات.');
    if(to < from) throw new Error('وقت النهاية يجب أن يكون بعد البداية.');
    const rows = buildContactPatternRows(targetProfile, from, to, beforeMin, afterMin);
    state.incidentCallPatternRows = rows.map(row => ({...row}));
    el('incidentCallPatternTbody').innerHTML = rows.map(row => `<tr><td>${row.number}</td><td>${row.company}</td><td>${row.before.length}</td><td>${row.during.length}</td><td>${row.after.length}</td><td>${row.status}</td><td>${[...row.before.slice(0, 2), ...row.during.slice(0, 1), ...row.after.slice(0, 1)].map(ev => `${formatDateTime(ev.date)}<br>${ev.other || '-'}<br>${ev.__locationLabel || '-'}`).join('<hr>')}</td></tr>`).join('') || '<tr><td colspan="7">لا توجد أنماط اتصالات كافية قبل/أثناء/بعد الحادث لهذا الهدف ضمن الفترة الحالية.</td></tr>';
    const stopped = rows.filter(row => row.after.length === 0 && row.before.length > 0);
    el('incidentCallPatternSummary').innerHTML = rows.length
      ? `<strong>تحليل الاتصالات قبل/بعد الحادث للهدف ${targetNumber}</strong><br>وقت الحادث: <strong>${formatDateTime(from)}</strong> إلى <strong>${formatDateTime(to)}</strong>.<br>فترة قبل الحادث: <strong>${beforeMin}</strong> د | فترة بعد الحادث: <strong>${afterMin}</strong> د.<br>عدد الجهات ذات النشاط قبل الحادث: <strong>${rows.filter(row => row.before.length > 0).length}</strong> | الجهات التي توقفت بعد الحادث: <strong>${stopped.length}</strong>.`
      : 'لا توجد أنماط اتصالات كافية قبل/أثناء/بعد الحادث لهذا الهدف ضمن الفترة الحالية.';
    setAnalysisFeedback(rows.length ? `تم تحليل ${rows.length} جهة اتصال قبل/أثناء/بعد الحادث.` : 'لا توجد بيانات اتصالات كافية لهذا التحليل ضمن الفترة الحالية.', rows.length ? 'success' : 'warn');
  }catch(error){
    state.incidentCallPatternRows = [];
    setAnalysisFeedback(error.message || String(error), 'error');
  }
}

function exportIncidentCallPatternExcel(){
  try{
    const rows = state.incidentCallPatternRows || [];
    if(!rows.length) throw new Error('نفذ تحليل الاتصالات قبل/بعد الحادث أولاً ليتم تصدير نتائجه.');
    const targetNumber = displayPhone(el('analysisTargetNumber')?.value || '') || '-';
    const {incidentFrom: from, incidentTo: to, beforeMin, afterMin} = getIncidentCallConfig();
    const exportRows = rows.map(row => ({
      الرقم_او_الجهة: row.number,
      الشركة: row.company,
      قبل_الحادث: row.before.length,
      اثناء_الحادث: row.during.length,
      بعد_الحادث: row.after.length,
      النمط: row.status,
      عينات: [...row.before.slice(0, 2), ...row.during.slice(0, 1), ...row.after.slice(0, 1)]
        .map(ev => `${formatDateTime(ev.date)} | ${ev.other || '-'} | ${ev.__locationLabel || '-'}`)
        .join(' || ')
    }));
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(exportRows);
    XLSX.utils.book_append_sheet(wb, ws, 'Incident_Call_Pattern');
    const fromText = from ? formatDateTime(from).replace(/[^\d]/g, '') : 'no_from';
    const toText = to ? formatDateTime(to).replace(/[^\d]/g, '') : 'no_to';
    XLSX.writeFile(wb, `incident_call_pattern_${targetNumber}_${fromText}_${toText}_${beforeMin}b_${afterMin}a.xlsx`);
    setAnalysisFeedback('تم تصدير جدول الاتصالات المكثفة قبل/بعد الحادث إلى Excel.', 'success');
  }catch(error){
    setAnalysisFeedback(error.message || String(error), 'error');
  }
}

function runCaseRolesAnalysis(){
  try{
    showAnalysisBlock('caseRolesBlock');
    const targetNumber = displayPhone(el('analysisTargetNumber').value);
    if(!isRealPhone(targetNumber)) throw new Error('اختر الملف الشخصي الهدف أولاً لتصنيف الأدوار المحتملة.');
    const targetProfile = state.profiles.get(targetNumber);
    if(!targetProfile) throw new Error('رقم الهدف غير موجود في النتائج الحالية.');
    const {from, to} = getRequiredAnalysisRange();
    const incident = parseIncidentPoint();
    const rows = buildCaseRoleRows(targetProfile, from, to, incident);
    el('caseRolesTbody').innerHTML = rows.map(row => `<tr><td>${renderProfileNumberChip(row.number, true)}</td><td>${row.company}</td><td>${row.role}</td><td>${row.score}</td><td>${row.nearTarget}</td><td>${row.nearIncident}</td><td>${row.directCalls}</td><td>${row.sharedImei}</td><td>${row.sharedLocations}</td><td>${row.sharedContacts}</td><td>${row.summary}</td></tr>`).join('') || '<tr><td colspan="11">لا توجد معطيات كافية لتصنيف الأدوار حول الهدف ضمن البيانات الحالية.</td></tr>';
    const pivot = rows[0];
    const assistants = rows.filter(row => row.role === 'معاون محتمل').length;
    const layerScope = getAnalysisLayerScope();
    el('caseRolesSummary').innerHTML = pivot
      ? `<strong>تصنيف الأدوار حول الهدف ${targetNumber}</strong><br>فلتر الطبقة: <strong>${layerScope === 'all' ? 'الكل' : layerScope === 'primary' ? 'الرئيسية فقط' : layerScope === 'secondary' ? 'الثانوية فقط' : 'رئيسي ↔ ثانوي'}</strong><br>الشخص المحوري المحتمل حاليًا: <strong>${pivot.number}</strong> من ${pivot.company} بدرجة <strong>${pivot.score}</strong>.<br>عدد المعاونين المحتملين: <strong>${assistants}</strong>. يعتمد الترتيب على القرب من الهدف والحادث والاتصالات المباشرة والتشابهات التحليلية.`
      : 'لا توجد معطيات كافية لتصنيف الأدوار حول الهدف ضمن البيانات الحالية.';
    setAnalysisFeedback(rows.length ? `تم تصنيف ${rows.length} رقم/أرقام إلى أدوار محتملة في القضية.` : 'لا توجد معطيات كافية لتصنيف الأدوار حاليًا.', rows.length ? 'success' : 'warn');
  }catch(error){
    setAnalysisFeedback(error.message || String(error), 'error');
  }
}

function runIncidentScanAnalysis(){
  try{
    showAnalysisBlock('incidentScanBlock');
    state.lastAnalysisViewKey = 'incidentScan';
    syncAnalysisBlockToggles();
    const incident = parseIncidentPoint();
    if(!incident) throw new Error('أدخل إحداثيات الحادث لتحليل من مر قربه.');
    const {from, to} = getRequiredAnalysisRange();

    const distanceM = getAnalysisDistance();
    const layerScope = getAnalysisLayerScope();
    const rows = [];
    const pool = [...state.profiles.values()].filter(profile => matchesLayerScope(profile, layerScope));

    for(const profile of pool){
      const hits = getProfileCoordEvents(profile, from, to).map(ev => {
        const dist = haversineMeters(incident.lat, incident.lon, ev.lat, ev.lon);
        return dist !== null && dist <= distanceM ? {event: ev, distanceM: dist} : null;
      }).filter(Boolean).sort((a, b) => a.distanceM - b.distanceM || a.event.ts - b.event.ts);
      if(!hits.length) continue;
      rows.push({
        number: profile.number,
        company: profile.company,
        count: hits.length,
        nearestDistance: hits[0].distanceM,
        firstTime: hits.reduce((m, item) => !m || item.event.date < m ? item.event.date : m, null),
        lastTime: hits.reduce((m, item) => !m || item.event.date > m ? item.event.date : m, null),
        hits
      });
    }

    rows.sort((a, b) => a.nearestDistance - b.nearestDistance || b.count - a.count || a.number.localeCompare(b.number));
    el('incidentScanTbody').innerHTML = rows.map(row => `<tr><td>${renderProfileNumberChip(row.number, true)}</td><td>${row.company}</td><td>${row.count}</td><td>${row.count > 1 ? 'متكرر' : 'مرة واحدة'}</td><td>${row.nearestDistance} م</td><td>${formatDateTime(row.firstTime)}</td><td>${formatDateTime(row.lastTime)}</td><td>${row.hits.slice(0, 3).map(hit => `${formatDateTime(hit.event.date)}<br>${hit.event.__locationLabel || '-'}<br>المسافة: ${hit.distanceM} م`).join('<hr>')}</td></tr>`).join('') || '<tr><td colspan="8">لا يوجد مرور قريب من موقع الحادث ضمن الشروط الحالية.</td></tr>';

    if(rows.length){
      const best = rows[0];
      const zainCount = rows.filter(row => row.company === 'زين').length;
      const asiaCount = rows.filter(row => row.company === 'آسيا سيل').length;
      const rawMapSamples = rows.flatMap(row => row.hits.map(hit => ({
        centerLat: incident.lat,
        centerLon: incident.lon,
        centerTime: null,
        centerName: incident.label,
        centerNumber: 'الحادث',
        centerCompany: null,
        centerBore: '',
        centerAzimuth: '',
        otherLat: hit.event.lat,
        otherLon: hit.event.lon,
        otherTime: hit.event.date,
        otherName: hit.event.__locationLabel,
        otherNumber: row.number,
        otherCompany: row.company,
        otherBore: hit.event.bore ?? '',
        otherAzimuth: hit.event.azimuth ?? '',
        distanceM: hit.distanceM,
        diffMin: null
      })));
      const mapSamples = pickBestSamplesPerNumber(rawMapSamples, 'otherNumber', 30);
      const nearestIncidentPoints = buildNearestIncidentPointsForProfiles(rows.map(row => state.profiles.get(row.number)).filter(Boolean), incident, from, to);

      renderScenarioMap({
        mode: 'incident',
        centerLabel: incident.label,
        centerCompany: null,
        distanceM,
        samples: mapSamples,
        nearestIncidentPoints
      });
      const repeatedCount = rows.filter(row => row.count > 1).length;
      setAnalysisSummary(`<strong>تحليل المرور قرب الحادث</strong><br>فلتر الطبقة: <strong>${layerScope === 'all' ? 'الكل' : layerScope === 'primary' ? 'الرئيسية فقط' : layerScope === 'secondary' ? 'الثانوية فقط' : 'رئيسي ↔ ثانوي'}</strong><br>الموقع: <strong>${incident.label}</strong> | المسافة المعتمدة: <strong>${distanceM} م</strong> | ${describeAnalysisWindow(from, to)}.<br>تم فحص الملفات الشخصية ضمن الفلتر المختار.<br>النتائج المطابقة: <strong>${rows.length}</strong> ملفا شخصيا، منها <strong>${zainCount}</strong> زين و<strong>${asiaCount}</strong> آسيا سيل.<br>تكرر وجود <strong>${repeatedCount}</strong> رقم/أرقام قرب الحادث داخل الفترة المحددة.<br>أقرب مرور كان للرقم <strong>${best.number}</strong> على بعد <strong>${best.nearestDistance} م</strong>.`);
    }else{
      initializeBaseMap('لا توجد نتائج حالية لعرضها على الخريطة في تحليل المرور قرب الحادث.');
      setAnalysisSummary(`<strong>تحليل المرور قرب الحادث</strong><br>فلتر الطبقة: <strong>${layerScope === 'all' ? 'الكل' : layerScope === 'primary' ? 'الرئيسية فقط' : layerScope === 'secondary' ? 'الثانوية فقط' : 'رئيسي ↔ ثانوي'}</strong><br>الموقع: <strong>${incident.label}</strong> | المسافة المعتمدة: <strong>${distanceM} م</strong> | ${describeAnalysisWindow(from, to)}.<br>تم فحص الملفات الشخصية ضمن الفلتر المختار.<br>لم يظهر أي مرور قريب من موقع الحادث ضمن الشروط الحالية.`);
    }
    setAnalysisFeedback(rows.length ? `تم العثور على ${rows.length} رقم/أرقام مرت قرب موقع الحادث.` : 'لا توجد أرقام مرت قرب الحادث ضمن الشروط الحالية.', rows.length ? 'success' : 'warn');
  }catch(error){
    setAnalysisFeedback(error.message || String(error), 'error');
  }
}

function autoRunTargetAnalyses(){
  const targetNumber = displayPhone(el('analysisTargetNumber')?.value || '');
  if(!isRealPhone(targetNumber) || !state.profiles.has(targetNumber)) return;
  const from = parseDateInputValue(el('analysisTimeFrom')?.value || '');
  const to = parseDateInputValue(el('analysisTimeTo')?.value || '');
  runTargetIdentityAnalysis();
  if(!from || !to){
    setAnalysisFeedback('تم تنفيذ تحليل تشابه الملفات الشخصية. حدّد الفترة الزمنية من/إلى لتشغيل تحليلات القرب والحركة تلقائيًا.', 'warn');
    return;
  }
  if(to < from){
    setAnalysisFeedback('وقت النهاية يجب أن يكون بعد البداية.', 'error');
    return;
  }
  runTargetCompanionsAnalysis();
  runCaseRolesAnalysis();
  if(el('incidentCallFrom')?.value && el('incidentCallTo')?.value){
    runIncidentCallPatternAnalysis();
  }else if(el('incidentCallPatternTbody')){
    el('incidentCallPatternTbody').innerHTML = '<tr><td colspan="7">حدد من وقت الحادث وإلى وقت الحادث ثم اضغط أو اختر الهدف لتحليل الاتصالات قبل/بعد الحادث.</td></tr>';
    el('incidentCallPatternSummary').innerHTML = 'يتطلب هذا التحليل تحديد الهدف ووقت الحادث من/إلى، ثم تحديد فترتي قبل الحادث وبعده بالدقائق لمعرفة من كانت اتصالاته مكثفة قبل الحادث وهل توقفت بعده.';
  }
  const targetProfile = state.profiles.get(targetNumber);
  if(targetProfile?.company === 'زين'){
    renderZainCallerLocationsTable(getZainCallerLocationRows(targetProfile, parseDateInputValue(el('analysisTimeFrom').value), parseDateInputValue(el('analysisTimeTo').value)));
  }else{
    renderZainCallerLocationsTable([]);
  }
}

function exportExcel(){
  const wb = XLSX.utils.book_new();
  const numbers = [...state.profiles.values()].map(p => ({الرقم: p.number, الطبقة: getProfileLayerLabel(p), الشركة: p.company, الملفات: [...p.sourceFiles].join(' | '), السجلات: p.records, IMEI: [...p.imeis].join(' | '), المواقع: [...p.locations].join(' | '), الجهات: [...p.contacts].join(' | '), اول_ظهور: formatDateTime(p.first), اخر_ظهور: formatDateTime(p.last)}));
  const links = state.pairResults.map(r => ({الرقم_A: r.a, الرقم_B: r.b, الدرجة: r.score, IMEI_مشتركة: r.sharedImei.join(' | '), مواقع_مشتركة: r.sharedLoc.join(' | ')}));
  const risk = [...state.riskScores.values()].map(r => ({الرقم: r.number, الطبقة: r.layer, الشركة: r.company, درجة_المخاطر: r.score, التصنيف: r.level, المؤشرات: r.reasons.join(' | ')}));
  const communities = state.communities.map(c => ({المجتمع: c.label, الحجم: c.size, متوسط_المخاطر: c.avgRisk, متوسط_قوة_الروابط: c.avgLinkStrength, أعلى_رقم: c.topNumber, الأعضاء: c.members.join(' | ')}));
  const danger = getDangerImeiRows().map(r => ({IMEI: r.imei, عدد_الارقام: r.count, الارقام: r.numbers.join(' | ')}));
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(numbers.length ? numbers : [{}]), 'Numbers');
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(links.length ? links : [{}]), 'Links');
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(risk.length ? risk : [{}]), 'Risk');
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(communities.length ? communities : [{}]), 'Communities');
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(danger.length ? danger : [{}]), 'DangerIMEI');
  XLSX.writeFile(wb, 'phone_entity_analysis.xlsx');
  setStatus('تم تصدير Excel.', 'success');
}
async function exportPdf(){
  try{
    const canvas = await html2canvas(document.body, {scale: 2, useCORS: true, backgroundColor: '#ffffff'});
    const {jsPDF} = window.jspdf;
    const pdf = new jsPDF('p', 'mm', 'a4');
    const width = 210;
    const height = canvas.height * width / canvas.width;
    const img = canvas.toDataURL('image/png');
    let remaining = height;
    let y = 0;
    pdf.addImage(img, 'PNG', 0, y, width, height);
    remaining -= 297;
    while(remaining > 0){
      y = remaining - height;
      pdf.addPage();
      pdf.addImage(img, 'PNG', 0, y, width, height);
      remaining -= 297;
    }
    pdf.save('phone_entity_analysis.pdf');
    setStatus('تم تصدير PDF.', 'success');
  }catch(error){
    setStatus(`فشل تصدير PDF: ${error.message || error}`, 'error');
  }
}

async function exportGraphPdf(){
  try{
    const stage = document.querySelector('.graph-stage');
    if(!stage) throw new Error('تعذر العثور على مساحة المخطط.');
    const canvas = await html2canvas(stage, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff'
    });
    const {jsPDF} = window.jspdf;
    const pdf = new jsPDF('l', 'mm', 'a4');
    const pageWidth = 297;
    const pageHeight = 210;
    const margin = 8;
    const maxWidth = pageWidth - (margin * 2);
    const maxHeight = pageHeight - (margin * 2);
    let renderWidth = maxWidth;
    let renderHeight = canvas.height * renderWidth / canvas.width;
    if(renderHeight > maxHeight){
      renderHeight = maxHeight;
      renderWidth = canvas.width * renderHeight / canvas.height;
    }
    const x = (pageWidth - renderWidth) / 2;
    const y = (pageHeight - renderHeight) / 2;
    pdf.addImage(canvas.toDataURL('image/png'), 'PNG', x, y, renderWidth, renderHeight);
    pdf.save('entity_graph_chart.pdf');
    setGraphStatus('تم تصدير المخطط إلى PDF.', 'success');
    setStatus('تم تصدير المخطط إلى PDF.', 'success');
  }catch(error){
    const message = `فشل تصدير المخطط PDF: ${error.message || error}`;
    setGraphStatus(message, 'error');
    setStatus(message, 'error');
  }
}

function haversineMeters(lat1, lon1, lat2, lon2){
  if([lat1, lon1, lat2, lon2].some(v => v == null || isNaN(v))) return null;
  const R = 6371000;
  const toRad = d => d * Math.PI / 180;
  const dLat = toRad(lat2 - lat1), dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return Math.round(R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))));
}

function resetState(clearInputs = true){
  state.profiles = new Map();
  state.fileMatches = [];
  state.pairResults = [];
  state.riskScores = new Map();
  state.communities = [];
  state.communityByNumber = new Map();
  state.zainTowerMap = new Map();
  state.asiaTowerMap = new Map();
  state.asiaTowerBySiteKey = new Map();
  state.asiaTowerByName = new Map();
  state.diagnostics = {zainEventsWithCoords: 0, zainEventsWithoutCoords: 0, asiaEventsWithCoords: 0, asiaEventsWithoutCoords: 0};
  state.incidentCallPatternRows = [];
  state.currentZainRows = [];
  state.currentAsiaRows = [];
  state.currentCrossRows = [];
  state.surveillanceRoute = [];
  state.currentLocationRows = [];
  resetManualChart();
  if(state.network){ state.network.destroy(); state.network = null; }
  if(state.map){ state.map.remove(); state.map = null; }
  ['numbersTbody', 'linksTbody', 'riskScoresTbody', 'communitiesTbody', 'dangerImeiTbody', 'sharedImeiTbody', 'locationTimeTbody', 'zainSiteIntersectTbody', 'asiaSiteIntersectTbody', 'crossCompanyIntersectTbody', 'locationWindowTbody', 'targetIdentityTbody', 'targetCompanionsTbody', 'targetMovementTbody', 'incidentCallPatternTbody', 'caseRolesTbody', 'zainCallerLocationsTbody', 'incidentScanTbody', 'stats', 'currentLocationTbody'].forEach(id => { if(el(id)) el(id).innerHTML = ''; });
  if(el('surveillanceRouteTbody')) el('surveillanceRouteTbody').innerHTML = '';
  if(el('surveillanceCompareTbody')) el('surveillanceCompareTbody').innerHTML = '';
  if(el('surveillanceValidateTbody')) el('surveillanceValidateTbody').innerHTML = '';
  if(el('currentLocationSummary')) el('currentLocationSummary').textContent = 'ارفع ملف الموقع الآني، ويمكن أن يحتوي على Site ID أو اسم البرج فقط، أو على إحداثيات مباشرة.';
  el('fileMatches').innerHTML = '';
  el('debugProfiles').innerHTML = '';
  el('graphNodeDetails').textContent = 'اختر عقدة من الرسم لإظهار التفاصيل.';
  if(el('graphMultiDetails')){
    el('graphMultiDetails').classList.add('hidden');
    el('graphMultiDetails').textContent = 'يمكنك تحديد أكثر من عقدة مع الضغط على Ctrl لعرض معلوماتها مجتمعة.';
  }
  el('zainIntersectDetails').textContent = '';
  el('asiaIntersectDetails').textContent = '';
  el('crossCompanyIntersectDetails').textContent = '';
  el('analysisSummary').innerHTML = 'أدخل رقم الملف الشخصي الهدف أو إحداثيات الحادث ثم اختر نوع التحليل المطلوب.';
  if(el('targetMovementSummary')) el('targetMovementSummary').innerHTML = 'اختر هدفًا وحدد فترة زمنية لعرض مسار حركته كتابة وعلى الخريطة.';
  if(el('surveillanceRouteSummary')) el('surveillanceRouteSummary').innerHTML = 'ارفع ملف Excel يحتوي إحداثيات عسكرية وأوقات رصد الكاميرات، ثم اختر نطاق المقارنة: كل الأهداف، الهدف المختار فقط، أو قائمة أهداف محددة. عند المقارنة ستبقى خطوط سير الكاميرات والأهداف وموقع الحادث معروضة معًا على الخريطة.';
  if(el('surveillanceValidateSummary')) el('surveillanceValidateSummary').innerHTML = 'يمكنك فحص ملف الكاميرات أولًا لمعرفة الصفوف الصالحة والمرفوضة قبل المقارنة.';
  if(el('incidentCallPatternSummary')) el('incidentCallPatternSummary').innerHTML = 'يتطلب هذا التحليل تحديد الهدف ووقت الحادث من/إلى، ثم تحديد فترتي قبل الحادث وبعده بالدقائق لمعرفة من كانت اتصالاته مكثفة قبل الحادث وهل توقفت بعده.';
  if(el('caseRolesSummary')) el('caseRolesSummary').innerHTML = 'هذا التحليل يرتب الأرقام حول الهدف اعتمادًا على القرب المكاني والاتصالات المباشرة والتشابهات التحليلية لتقدير الشخص المحوري ومعاونيه.';
  if(el('analysisStatus')) el('analysisStatus').className = 'detail-box context-status muted';
  if(el('analysisStatus')) el('analysisStatus').textContent = 'جاهز لتحليلات الهدف والحادث.';
  hideCaseSummaryPanel();
  if(el('caseSummaryContent')) el('caseSummaryContent').innerHTML = 'اضغط "تحليل القضية" لتوليد الملخص.';
  hideAnalysisBlocks();
  el('generalSearchResults').innerHTML = 'اكتب قيمة نصية ثم اضغط "بحث نصي".';
  if(el('analysisTargetNumber')) el('analysisTargetNumber').innerHTML = '<option value="">اختر الملف الشخصي الهدف</option>';
  if(el('searchTargetNumber')) el('searchTargetNumber').innerHTML = '<option value="">اختر رقم الهدف</option>';
  if(dom.mapResidenceCustomNumbers) dom.mapResidenceCustomNumbers.innerHTML = '';
  el('entityGraph').innerHTML = '';
  el('unifiedMap').innerHTML = '';
  el('unifiedMapNote').textContent = 'اختر أي زوج من جداول التشخيص لعرض التفاصيل على الخريطة.';
  el('unifiedMapPanel')?.classList.remove('is-expanded');
  if(dom.toggleMapSizeBtn) dom.toggleMapSizeBtn.textContent = 'توسيع الخريطة';
  if(clearInputs) ['allDataFiles', 'secondaryDataFiles', 'zainTowerFiles', 'asiaTowerFiles', 'currentLocationFile', 'numberFilter', 'graphTargetNumber', 'searchSiteId', 'searchLocationText', 'searchTargetNumber', 'analysisTargetNumber', 'analysisTimeFrom', 'analysisTimeTo', 'incidentLat', 'incidentLon', 'incidentMilitaryCoord', 'incidentCallFrom', 'incidentCallTo', 'surveillanceRouteFile', 'generalTextSearch', 'surveillanceCompareNumbers'].forEach(id => { if(el(id)) el(id).value = ''; });
  if(clearInputs && el('currentLocationCompanyMode')) el('currentLocationCompanyMode').value = 'auto';
  if(clearInputs && el('communityFilter')) el('communityFilter').value = '';
  if(clearInputs && el('colorByCommunity')) el('colorByCommunity').checked = false;
  if(clearInputs && el('analysisDistanceM')) el('analysisDistanceM').value = '500';
  if(clearInputs && el('showAnalysisRadius')) el('showAnalysisRadius').checked = true;
  if(clearInputs && el('showNearestIncidentPoints')) el('showNearestIncidentPoints').checked = false;
  if(clearInputs && el('showTargetResidence')) el('showTargetResidence').checked = false;
  if(clearInputs && el('showSurveillanceRouteLine')) el('showSurveillanceRouteLine').checked = true;
  if(clearInputs && el('showNearSurveillanceTowers')) el('showNearSurveillanceTowers').checked = false;
  if(clearInputs && dom.mapResidenceScope) dom.mapResidenceScope.value = 'selected';
  if(clearInputs && dom.mapResidenceCustomNumbers) dom.mapResidenceCustomNumbers.value = '';
  if(clearInputs && el('analysisLayerScope')) el('analysisLayerScope').value = 'all';
  if(clearInputs && el('incidentCallBeforeMin')) el('incidentCallBeforeMin').value = '60';
  if(clearInputs && el('incidentCallAfterMin')) el('incidentCallAfterMin').value = '60';
  if(clearInputs && el('surveillanceCompareScope')) el('surveillanceCompareScope').value = 'all';
  if(clearInputs && dom.graphEditorMode) dom.graphEditorMode.value = 'auto';
  updateSurveillanceCompareUi();
  syncMapLayerButtons();
  initializeBaseMap();
}

dom.analyzeBtn.addEventListener('click', analyzeFiles);
dom.resetBtn.addEventListener('click', () => { resetState(true); setStatus('تم التصفير.', 'muted'); });
dom.exportExcelBtn.addEventListener('click', exportExcel);
dom.exportPdfBtn.addEventListener('click', exportPdf);
dom.exportGraphPdfBtn?.addEventListener('click', exportGraphPdf);
dom.analyzeCurrentLocationBtn?.addEventListener('click', runCurrentLocationAnalysis);
dom.showCurrentLocationMapBtn?.addEventListener('click', () => renderCurrentLocationMap());
dom.clearCurrentLocationBtn?.addEventListener('click', clearCurrentLocationResults);
dom.exportCurrentLocationCandidatesBtn?.addEventListener('click', exportCurrentLocationCandidates);
dom.applyFilterBtn.addEventListener('click', renderGraph);
dom.pinSelectedBtn.addEventListener('click', togglePinSelected);
dom.excludeSelectedBtn?.addEventListener('click', excludeSelectedFromGraph);
dom.restoreLastExcludedBtn?.addEventListener('click', restoreLastExcludedFromGraph);
dom.resetGraphViewBtn?.addEventListener('click', resetGraphView);
dom.shortestPathBtn?.addEventListener('click', runShortestPathHighlight);
dom.highlightSharedImeiBtn?.addEventListener('click', () => highlightSharedGroup('imei'));
dom.highlightCoLocationBtn?.addEventListener('click', () => highlightSharedGroup('location'));
dom.clearGraphHighlightBtn?.addEventListener('click', clearGraphHighlight);
dom.graphEditorMode?.addEventListener('change', () => {
  if(getGraphEditorMode() === 'manual' && !state.manualChart.seeded) seedManualChartFromAuto();
  populateManualSelectors();
  renderGraph();
});
dom.manualSeedFromAutoBtn?.addEventListener('click', () => {
  seedManualChartFromAuto();
  if(dom.graphEditorMode) dom.graphEditorMode.value = 'manual';
  renderGraph();
  setGraphStatus('تم نسخ الرسم التلقائي إلى وضع البناء اليدوي.', 'success');
});
dom.manualClearChartBtn?.addEventListener('click', () => {
  resetManualChart();
  if(dom.graphEditorMode) dom.graphEditorMode.value = 'manual';
  renderGraph();
});
dom.manualSaveStateBtn?.addEventListener('click', saveManualStateLocal);
dom.manualLoadStateBtn?.addEventListener('click', loadManualStateLocal);
dom.manualExportStateBtn?.addEventListener('click', exportManualStateJson);
dom.manualImportStateBtn?.addEventListener('click', () => dom.manualImportStateFile?.click());
dom.manualImportStateFile?.addEventListener('change', async event => {
  const file = event.target.files?.[0];
  if(!file) return;
  await importManualStateFromFile(file);
});
dom.manualEntitySearch?.addEventListener('input', populateManualEntityList);
dom.manualAddSelectedBtn?.addEventListener('click', () => addCheckedEntitiesToManualChart(false));
dom.manualAddBlankNodeBtn?.addEventListener('click', createBlankManualNode);
dom.manualRebuildSelectionBtn?.addEventListener('click', () => addCheckedEntitiesToManualChart(true));
dom.manualCreateLinkBtn?.addEventListener('click', createManualLink);
dom.manualMouseLinkBtn?.addEventListener('click', toggleManualMouseLinkMode);
dom.manualDeleteLinkBtn?.addEventListener('click', () => {
  if(state.selectedEdgeId && state.manualChart.links.has(state.selectedEdgeId)){
    state.manualChart.links.delete(state.selectedEdgeId);
    renderGraph();
  }
});
dom.manualHideSelectedBtn?.addEventListener('click', hideSelectedManualNode);
dom.manualHideBranchBtn?.addEventListener('click', hideSelectedManualBranch);
dom.manualIsolateSelectedBtn?.addEventListener('click', isolateManualSelected);
dom.manualShowOnlySelectedBtn?.addEventListener('click', showOnlyCurrentlySelectedNodes);
dom.manualRestoreHiddenBtn?.addEventListener('click', restoreSelectedHiddenNode);
dom.manualRestoreAllHiddenBtn?.addEventListener('click', restoreAllHiddenNodes);
el('manualEntityList')?.addEventListener('input', event => {
  const target = event.target;
  if(!(target instanceof HTMLElement)) return;
  const checkId = target.getAttribute('data-manual-entity-check');
  const labelId = target.getAttribute('data-manual-entity-label');
  const iconId = target.getAttribute('data-manual-entity-icon');
  if(checkId) saveManualEntitySettings(checkId, {selected: !!target.checked});
  if(labelId) saveManualEntitySettings(labelId, {customLabel: target.value || ''});
  if(iconId) saveManualEntitySettings(iconId, {iconType: target.value || 'default'});
  const colorId = target.getAttribute('data-manual-entity-color');
  if(colorId) saveManualEntitySettings(colorId, {color: target.value || '#1f2937'});
  const textColorId = target.getAttribute('data-manual-entity-text-color');
  if(textColorId) saveManualEntitySettings(textColorId, {textColor: target.value || '#1f2937'});
});
dom.searchBtn.addEventListener('click', searchByLocationWindow);
dom.generalSearchBtn.addEventListener('click', searchByText);
dom.analyzeCaseBtn?.addEventListener('click', renderCaseSummaryPanel);
dom.closeCaseSummaryBtn?.addEventListener('click', hideCaseSummaryPanel);
dom.targetIdentityBtn.addEventListener('click', runTargetIdentityAnalysis);
dom.targetCompanionsBtn.addEventListener('click', runTargetCompanionsAnalysis);
dom.targetMovementBtn.addEventListener('click', runTargetMovementAnalysis);
dom.surveillanceValidateBtn.addEventListener('click', runSurveillanceValidationAnalysis);
dom.surveillanceRouteBtn.addEventListener('click', runSurveillanceRouteAnalysis);
dom.incidentCallPatternBtn.addEventListener('click', runIncidentCallPatternAnalysis);
dom.exportIncidentCallPatternBtn?.addEventListener('click', exportIncidentCallPatternExcel);
dom.caseRolesBtn.addEventListener('click', runCaseRolesAnalysis);
dom.zainCallerNearTargetBtn.addEventListener('click', runZainCallerNearTargetAnalysis);
dom.zainCallerNearIncidentBtn.addEventListener('click', runZainCallerNearIncidentAnalysis);
dom.incidentScanBtn.addEventListener('click', runIncidentScanAnalysis);
dom.convertMilitaryCoordBtn.addEventListener('click', convertMilitaryCoordInput);
dom.toggleMapSizeBtn?.addEventListener('click', toggleMapSize);
dom.openMapWindowBtn?.addEventListener('click', openMapInNewWindow);
dom.openGoogleMapsBtn?.addEventListener('click', openCurrentPointInGoogleMaps);
dom.clearUnifiedMapBtn?.addEventListener('click', clearUnifiedMap);
el('zainTowerFiles')?.addEventListener('change', async () => {
  if(dom.pinZainTowerFiles?.checked){
    await persistTowerFilesFromInput('zain');
    return;
  }
  updatePinnedTowerStatus('zain');
});
el('asiaTowerFiles')?.addEventListener('change', async () => {
  if(dom.pinAsiaTowerFiles?.checked){
    await persistTowerFilesFromInput('asia');
    return;
  }
  updatePinnedTowerStatus('asia');
});
dom.pinZainTowerFiles?.addEventListener('change', async event => {
  if(event.target.checked){
    await persistTowerFilesFromInput('zain');
    return;
  }
  await clearPinnedTowerFiles('zain');
  state.pinnedTowerFiles.zain = [];
  updatePinnedTowerStatus('zain');
  setStatus('تم إلغاء تثبيت مرجع أبراج زين.', 'muted');
});
dom.pinAsiaTowerFiles?.addEventListener('change', async event => {
  if(event.target.checked){
    await persistTowerFilesFromInput('asia');
    return;
  }
  await clearPinnedTowerFiles('asia');
  state.pinnedTowerFiles.asia = [];
  updatePinnedTowerStatus('asia');
  setStatus('تم إلغاء تثبيت مرجع أبراج آسيا سيل.', 'muted');
});
el('analysisTargetNumber').addEventListener('change', () => {
  const number = displayPhone(el('analysisTargetNumber')?.value || '');
  setAnalysisRangeDefaults(state.profiles.get(number) || null, true);
  autoRunTargetAnalyses();
});
el('graphTargetNumber')?.addEventListener('change', () => {
  const value = displayPhone(el('graphTargetNumber')?.value || '');
  if(el('numberFilter')) el('numberFilter').value = value;
  renderGraph();
});
el('analysisTimeFrom')?.addEventListener('change', autoRunTargetAnalyses);
el('analysisTimeTo')?.addEventListener('change', autoRunTargetAnalyses);
el('surveillanceCompareScope')?.addEventListener('change', updateSurveillanceCompareUi);
el('showAnalysisRadius').addEventListener('change', rerenderLastMapScenario);
el('showNearestIncidentPoints')?.addEventListener('change', rerenderLastMapScenario);
el('showTargetResidence')?.addEventListener('change', rerenderLastMapScenario);
el('showResidenceIncidentLine')?.addEventListener('change', rerenderLastMapScenario);
el('showSurveillanceRouteLine')?.addEventListener('change', rerenderLastMapScenario);
el('showNearIncidentTowers')?.addEventListener('change', rerenderLastMapScenario);
el('showNearSurveillanceTowers')?.addEventListener('change', rerenderLastMapScenario);
el('showAnalysisRadius')?.addEventListener('change', syncMapLayerButtons);
el('showNearestIncidentPoints')?.addEventListener('change', syncMapLayerButtons);
el('showTargetResidence')?.addEventListener('change', syncMapLayerButtons);
el('showResidenceIncidentLine')?.addEventListener('change', syncMapLayerButtons);
el('showSurveillanceRouteLine')?.addEventListener('change', syncMapLayerButtons);
el('showNearIncidentTowers')?.addEventListener('change', syncMapLayerButtons);
el('showNearSurveillanceTowers')?.addEventListener('change', syncMapLayerButtons);
el('graphMode').addEventListener('change', renderGraph);
el('graphMinInteraction')?.addEventListener('change', renderGraph);
el('communityFilter')?.addEventListener('change', renderGraph);
el('colorByCommunity')?.addEventListener('change', renderGraph);
el('showGraphCallLinks')?.addEventListener('change', renderGraph);
el('showGraphImeiLinks')?.addEventListener('change', renderGraph);
el('showGraphLocationLinks')?.addEventListener('change', renderGraph);
el('dangerImeiThreshold').addEventListener('change', () => { renderDangerImeiTable(); renderGraph(); renderStats(); });
el('showContactGraphLinks')?.addEventListener('change', renderGraph);
el('timeWindowMin').addEventListener('change', async () => { if(state.profiles.size){ await renderLocationTimeTable(); await renderZainIntersectionTable(); await renderAsiaIntersectionTable(); } });
initializeAnalysisBlockToggles();
initializeMapLayerControls();

window.focusNumberInGraph = focusNumberInGraph;
window.filterGraphByCommunity = filterGraphByCommunity;
window.showZainPairDetails = showZainPairDetails;
window.showAsiaPairDetails = showAsiaPairDetails;
window.showCrossPairDetails = showCrossPairDetails;
window.showCurrentLocationRowOnMap = showCurrentLocationRowOnMap;
updateSurveillanceCompareUi();
populateManualSelectors();
initializeBaseMap();
restorePinnedTowerReferences();

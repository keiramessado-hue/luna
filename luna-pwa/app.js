'use strict';

/* ── Data ──────────────────────────────────────────────── */
const PHASES = {
  menstrual:  { name: 'Menstrual phase', range: 'Days 1–5 · shedding & release', color: '#e8b4c8', arcColor: '#e8a0bc', desc: 'Estrogen and progesterone are at their lowest. Rest is productive — your body is doing significant work.', days: [1,5] },
  follicular: { name: 'Follicular phase', range: 'Days 6–13 · rising energy', color: '#8ecfb8', arcColor: '#7ac8b0', desc: 'Estrogen climbs steadily. You may feel sharper, more social, and physically strong. A great time to start new things.', days: [6,13] },
  ovulatory:  { name: 'Ovulatory phase', range: 'Days 13–16 · peak power', color: '#e8c97a', arcColor: '#dfc060', desc: 'Estrogen and testosterone peak. Communication, confidence, and physical performance are at their highest.', days: [13,16] },
  luteal:     { name: 'Luteal phase', range: 'Days 15–28 · winding down', color: '#c4a8f0', arcColor: '#a98fdb', desc: 'Progesterone peaks then falls. Embrace rest, reflection, and nourishing warmth.', days: [15,28] }
};

const HIGHLIGHTS = {
  luteal: [
    { icon: 'ti-salad', iconBg: 'rgba(142,207,184,0.18)', iconColor: '#8ecfb8', title: 'Magnesium first', text: 'Dark chocolate, pumpkin seeds, and spinach ease cramping and mood dips.' },
    { icon: 'ti-yoga', iconBg: 'rgba(196,168,240,0.18)', iconColor: '#c4a8f0', title: 'Move gently', text: 'Yoga or a brisk walk supports progesterone without overtaxing your adrenals.' },
    { icon: 'ti-moon', iconBg: 'rgba(232,201,122,0.18)', iconColor: '#e8c97a', title: 'Cool your room', text: 'Your core temperature is ~0.3°C higher now. Keep your bedroom cool for deeper sleep.' }
  ],
  follicular: [
    { icon: 'ti-run', iconBg: 'rgba(142,207,184,0.18)', iconColor: '#8ecfb8', title: 'Push harder', text: 'Rising estrogen boosts recovery and pain tolerance. A great week for PR attempts.' },
    { icon: 'ti-egg-fried', iconBg: 'rgba(232,201,122,0.18)', iconColor: '#e8c97a', title: 'Lean protein', text: 'Chicken, eggs, and legumes support new follicle development and muscle repair.' },
    { icon: 'ti-social', iconBg: 'rgba(196,168,240,0.18)', iconColor: '#c4a8f0', title: 'Socialize more', text: 'Estrogen boosts oxytocin sensitivity — connection feels more rewarding now.' }
  ],
  menstrual: [
    { icon: 'ti-heart', iconBg: 'rgba(232,180,200,0.18)', iconColor: '#e8b4c8', title: 'Prioritize rest', text: 'Your body is doing significant work. Light movement and warmth are your allies.' },
    { icon: 'ti-droplet', iconBg: 'rgba(142,207,184,0.18)', iconColor: '#8ecfb8', title: 'Replenish iron', text: 'Lentils, red meat, and dark leafy greens help offset iron lost during flow.' },
    { icon: 'ti-temperature', iconBg: 'rgba(232,201,122,0.18)', iconColor: '#e8c97a', title: 'Heat therapy', text: 'A warm compress on your lower abdomen can be as effective as ibuprofen for cramps.' }
  ],
  ovulatory: [
    { icon: 'ti-barbell', iconBg: 'rgba(232,201,122,0.18)', iconColor: '#e8c97a', title: 'Peak strength window', text: 'Testosterone and estrogen are both high — ideal for heavy lifts and high-intensity cardio.' },
    { icon: 'ti-apple', iconBg: 'rgba(142,207,184,0.18)', iconColor: '#8ecfb8', title: 'Antioxidant boost', text: 'Berries, cruciferous veg, and flaxseed support ovulation and estrogen metabolism.' },
    { icon: 'ti-bulb', iconBg: 'rgba(196,168,240,0.18)', iconColor: '#c4a8f0', title: 'Creative peak', text: 'Your verbal fluency and collaborative thinking are sharpest now. Schedule important talks.' }
  ]
};

const HORMONES = {
  luteal:     [{ label:'Estrogen', val:'Dropping ↓', color:'#e8b4c8' }, { label:'Progesterone', val:'Peaking ↑', color:'#c4a8f0' }, { label:'Energy', val:'Moderate', color:'#e8c97a' }, { label:'Next period', val:'~10 days', color:'#8ecfb8' }],
  follicular: [{ label:'Estrogen', val:'Rising ↑', color:'#8ecfb8' }, { label:'Progesterone', val:'Low', color:'#a898c8' }, { label:'Energy', val:'Building', color:'#e8c97a' }, { label:'Ovulation in', val:'~7 days', color:'#c4a8f0' }],
  menstrual:  [{ label:'Estrogen', val:'Very low', color:'#e8b4c8' }, { label:'Progesterone', val:'Very low', color:'#a898c8' }, { label:'Energy', val:'Lower', color:'#e8c97a' }, { label:'Phase ends', val:'~3 days', color:'#8ecfb8' }],
  ovulatory:  [{ label:'Estrogen', val:'Peaked ↑', color:'#e8c97a' }, { label:'LH surge', val:'Active', color:'#c4a8f0' }, { label:'Energy', val:'High', color:'#8ecfb8' }, { label:'Fertile window', val:'Now', color:'#e8b4c8' }]
};

const ARTICLES = [
  { phase:'luteal', tag:'Luteal · Hormones', tagBg:'rgba(196,168,240,0.15)', tagColor:'#c4a8f0', thumbBg:'rgba(196,168,240,0.12)', thumbIcon:'ti-brain', thumbColor:'#c4a8f0', title:'Why you feel different in the second half of your cycle', snippet:'Progesterone\'s calming yet sedating effect can make you feel reflective or foggy. Here\'s what\'s actually happening in your brain and how to work with it.' },
  { phase:'all', tag:'All phases · Mood', tagBg:'rgba(232,180,200,0.15)', tagColor:'#e8b4c8', thumbBg:'rgba(232,180,200,0.12)', thumbIcon:'ti-heart-rate-monitor', thumbColor:'#e8b4c8', title:'The estrogen–serotonin connection', snippet:'Estrogen boosts serotonin receptor sensitivity. This explains why your mood lifts in the follicular phase and dips before your period.' },
  { phase:'all', tag:'All phases · Exercise', tagBg:'rgba(142,207,184,0.15)', tagColor:'#8ecfb8', thumbBg:'rgba(142,207,184,0.12)', thumbIcon:'ti-run', thumbColor:'#8ecfb8', title:'Cycle syncing your workouts: the science', snippet:'Estrogen enhances muscle recovery and pain tolerance. Timing intense training to your follicular and ovulatory phases may genuinely improve results.' },
  { phase:'luteal', tag:'Luteal · Nutrition', tagBg:'rgba(232,201,122,0.15)', tagColor:'#e8c97a', thumbBg:'rgba(232,201,122,0.12)', thumbIcon:'ti-pizza', thumbColor:'#e8c97a', title:'Why your body craves carbs before your period', snippet:'Progesterone raises your metabolic rate slightly, increasing calorie needs by ~100–300 kcal/day. Your cravings are not weakness — they\'re biology.' },
  { phase:'follicular', tag:'Follicular · Energy', tagBg:'rgba(142,207,184,0.15)', tagColor:'#8ecfb8', thumbBg:'rgba(142,207,184,0.12)', thumbIcon:'ti-bolt', thumbColor:'#8ecfb8', title:'Making the most of your high-energy weeks', snippet:'The follicular phase offers a natural performance window. Here\'s how to structure work, workouts, and social commitments to match your biology.' },
  { phase:'ovulatory', tag:'Ovulatory · Body', tagBg:'rgba(232,201,122,0.15)', tagColor:'#e8c97a', thumbBg:'rgba(232,201,122,0.12)', thumbIcon:'ti-egg', thumbColor:'#e8c97a', title:'What actually happens during ovulation', snippet:'More than just an egg being released — ovulation triggers a cascade of hormonal events that affect your skin, voice, and even your sense of smell.' }
];

const DIET_DATA = {
  luteal: {
    rows: [
      { icon:'✅', text: '<strong>Prioritize magnesium</strong> — pumpkin seeds, dark chocolate (70%+), spinach, avocado ease PMS.' },
      { icon:'✅', text: '<strong>Complex carbs</strong> (sweet potato, oats) stabilize serotonin and reduce cravings.' },
      { icon:'✅', text: '<strong>Hydrate more</strong> — more water actually reduces water retention. Aim 2.5L.' },
      { icon:'🚫', text: '<strong>Reduce caffeine & alcohol</strong> — both amplify anxiety and disrupt progesterone-sensitive sleep.' }
    ],
    pills: ['Magnesium','B6','Complex carbs','Omega-3']
  }
};

const WORKOUT_DATA = {
  luteal: [
    { icon:'ti-yoga', iconBg:'rgba(142,207,184,0.15)', iconColor:'#8ecfb8', name:'Yoga flow', meta:'30–45 min · low intensity', intensity:2, badge:'ideal' },
    { icon:'ti-walk', iconBg:'rgba(196,168,240,0.15)', iconColor:'#c4a8f0', name:'Brisk walk', meta:'20–40 min · outdoors', intensity:3, badge:'good' },
    { icon:'ti-barbell', iconBg:'rgba(232,201,122,0.15)', iconColor:'#e8c97a', name:'Light strength', meta:'20–30 min · bodyweight', intensity:3, badge:'ok' },
    { icon:'ti-flame', iconBg:'rgba(220,80,80,0.12)', iconColor:'#e88', name:'HIIT / intense cardio', meta:'Cortisol spikes worsen PMS', intensity:5, badge:'avoid' }
  ]
};

const SELFCARE_DATA = {
  luteal: [
    { icon:'ti-moon', iconBg:'rgba(196,168,240,0.15)', iconColor:'#c4a8f0', name:'Wind down 30 min earlier', sub:'Progesterone raises body temp; a cool dark room = better sleep quality.' },
    { icon:'ti-steam', iconBg:'rgba(232,201,122,0.15)', iconColor:'#e8c97a', name:'Heat therapy for cramps', sub:'Warmth relaxes the uterine muscle — as effective as ibuprofen in some studies.' },
    { icon:'ti-notebook', iconBg:'rgba(142,207,184,0.15)', iconColor:'#8ecfb8', name:'Journal or reflect', sub:'The luteal phase is naturally introspective. Use it creatively.' }
  ]
};

/* ── State ─────────────────────────────────────────────── */
const state = {
  currentPhase: 'luteal',
  cycleDay: 18,
  totalDays: 28,
  currentTab: 'home',
  calYear: 2026,
  calMonth: 4,   // 0-indexed, 4 = May
  energy: 3,
  mood: 'good',
  symptoms: ['cramps','cravings'],
  flow: 'none'
};

/* ── Init ──────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    document.getElementById('main').classList.remove('hidden');
    document.getElementById('main').classList.add('visible');
    initAll();
  }, 2400);

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
});

function initAll() {
  setGreeting();
  buildHome();
  buildPlan();
  buildLearn();
  buildCal();
  bindNav();
  bindLog();
}

/* ── Greeting ──────────────────────────────────────────── */
function setGreeting() {
  const h = new Date().getHours();
  const part = h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening';
  document.getElementById('greeting-time').textContent = part;
  const opts = { weekday:'long', month:'long', day:'numeric' };
  const dateStr = new Date().toLocaleDateString('en-US', opts);
  document.getElementById('today-date').textContent = dateStr;
  document.getElementById('log-date').textContent = dateStr;
}

/* ── Home ──────────────────────────────────────────────── */
function buildHome() {
  const p = PHASES[state.currentPhase];
  document.getElementById('phase-name').textContent = p.name;
  document.getElementById('phase-range').textContent = p.range;
  document.getElementById('phase-desc').textContent = p.desc;
  document.getElementById('arc-day').textContent = state.cycleDay;

  // Arc fill
  const pct = state.cycleDay / state.totalDays;
  const arcLen = 267;
  document.getElementById('arc-fill').setAttribute('stroke-dashoffset', Math.round(arcLen * (1 - pct)));
  document.getElementById('arc-fill').style.stroke = p.arcColor;
  document.getElementById('arc-dot').style.fill = p.arcColor;

  // Arc dot position
  const angle = Math.PI * (1 - pct);
  const cx = 100 + 85 * Math.cos(angle);
  const cy = 95 - 85 * Math.sin(angle);
  document.getElementById('arc-dot').setAttribute('cx', cx.toFixed(1));
  document.getElementById('arc-dot').setAttribute('cy', cy.toFixed(1));

  // Highlights
  const hl = HIGHLIGHTS[state.currentPhase] || HIGHLIGHTS.luteal;
  document.getElementById('highlights').innerHTML = hl.map((h, i) => `
    <div class="hl-card" style="animation-delay:${i*0.07}s">
      <div class="hl-icon" style="background:${h.iconBg};color:${h.iconColor}">
        <i class="ti ${h.icon}" aria-hidden="true"></i>
      </div>
      <div>
        <div class="hl-text"><strong>${h.title}.</strong> ${h.text}</div>
      </div>
    </div>`).join('');

  // Hormones
  const hm = HORMONES[state.currentPhase];
  document.getElementById('hormone-grid').innerHTML = hm.map((h, i) => `
    <div class="hm-cell" style="animation-delay:${i*0.06}s">
      <div class="hm-label">${h.label}</div>
      <div class="hm-value" style="color:${h.color}">${h.val}</div>
    </div>`).join('');

  // Phase strip
  const phases = [
    { key:'menstrual', color:'rgba(232,180,200,0.5)', flex:1 },
    { key:'follicular', color:'rgba(142,207,184,0.5)', flex:1.5 },
    { key:'ovulatory', color:'rgba(232,201,122,0.5)', flex:0.5 },
    { key:'luteal', color:'rgba(196,168,240,0.5)', flex:2 }
  ];
  document.getElementById('phase-strip').innerHTML = phases.map(s => `
    <div class="ps-seg${s.key === state.currentPhase ? ' active' : ''}" style="background:${s.color};flex:${s.flex}"></div>`).join('');
}

/* ── Plan ──────────────────────────────────────────────── */
function buildPlan() {
  const d = DIET_DATA.luteal;
  document.getElementById('diet-card').innerHTML = `
    ${d.rows.map(r => `<div class="diet-row"><span class="diet-icon">${r.icon}</span><div class="diet-text">${r.text}</div></div>`).join('')}
    <div class="nutrient-pills">${d.pills.map(p => `<span class="n-pill">${p}</span>`).join('')}</div>`;

  const ws = WORKOUT_DATA.luteal;
  document.getElementById('workout-card').innerHTML = ws.map(w => {
    const segs = Array.from({length:5}, (_, i) =>
      `<div class="i-seg ${i < w.intensity ? (w.badge === 'avoid' ? 'bad' : 'on') : ''}"></div>`).join('');
    return `<div class="workout-row">
      <div class="wo-icon" style="background:${w.iconBg};color:${w.iconColor}"><i class="ti ${w.icon}" aria-hidden="true"></i></div>
      <div style="flex:1">
        <div class="wo-name">${w.name}</div>
        <div class="wo-meta">${w.meta}</div>
        <div class="intensity-bar">${segs}</div>
      </div>
      <span class="wo-badge ${w.badge}">${w.badge.charAt(0).toUpperCase()+w.badge.slice(1)}</span>
    </div>`;
  }).join('');

  const sc = SELFCARE_DATA.luteal;
  document.getElementById('selfcare-card').innerHTML = sc.map(s => `
    <div class="sc-row">
      <div class="sc-icon" style="background:${s.iconBg};color:${s.iconColor}"><i class="ti ${s.icon}" aria-hidden="true"></i></div>
      <div><div class="sc-name">${s.name}</div><div class="sc-sub">${s.sub}</div></div>
    </div>`).join('');
}

/* ── Learn ─────────────────────────────────────────────── */
function buildLearn(filter = 'luteal') {
  const filtered = ARTICLES.filter(a => filter === 'all' || a.phase === 'all' || a.phase === filter);
  document.getElementById('articles').innerHTML = filtered.map((a, i) => `
    <div class="article-card" style="animation-delay:${i*0.06}s" role="button" tabindex="0" aria-label="Read: ${a.title}">
      <div class="article-thumb" style="background:${a.thumbBg}">
        <i class="ti ${a.thumbIcon}" style="font-size:36px;color:${a.thumbColor}" aria-hidden="true"></i>
      </div>
      <div class="article-body">
        <span class="article-tag" style="background:${a.tagBg};color:${a.tagColor}">${a.tag}</span>
        <div class="article-title">${a.title}</div>
        <div class="article-snippet">${a.snippet}</div>
        <span class="article-read">Read article →</span>
      </div>
    </div>`).join('');

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      buildLearn(btn.dataset.f);
    });
  });
}

/* ── Calendar ──────────────────────────────────────────── */
function buildCal() {
  const { calYear: y, calMonth: m } = state;
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  document.getElementById('cal-month').textContent = `${months[m]} ${y}`;

  const firstDay = new Date(y, m, 1).getDay();
  const daysInMonth = new Date(y, m+1, 0).getDate();
  const today = new Date();
  const isCurrentMonth = today.getFullYear() === y && today.getMonth() === m;
  const todayDate = today.getDate();

  // Phase map for May 2026 (cycle started ~May 1)
  const phaseMap = (day) => {
    if (day <= 4)  return 'period';
    if (day <= 13) return 'follicular';
    if (day <= 16) return 'ovulatory';
    if (day <= 31) return 'luteal';
    return '';
  };

  let html = '';
  for (let i = 0; i < firstDay; i++) html += '<div class="cal-day empty"></div>';
  for (let d = 1; d <= daysInMonth; d++) {
    const isToday = isCurrentMonth && d === todayDate;
    const ph = isToday ? 'today' : phaseMap(d);
    html += `<div class="cal-day ${ph}" data-day="${d}" aria-label="May ${d}">${d}</div>`;
  }
  document.getElementById('cal-grid').innerHTML = html;

  document.getElementById('stats-grid').innerHTML = `
    <div class="stat-cell" style="animation-delay:0.05s"><div class="stat-label">Avg cycle length</div><div class="stat-value" style="color:#c4a8f0">28</div><div class="stat-sub">days · last 4 cycles</div></div>
    <div class="stat-cell" style="animation-delay:0.1s"><div class="stat-label">Avg period length</div><div class="stat-value" style="color:#e8b4c8">4</div><div class="stat-sub">days · normal range</div></div>
    <div class="stat-cell" style="animation-delay:0.15s"><div class="stat-label">Next period</div><div class="stat-value" style="color:#8ecfb8">~10</div><div class="stat-sub">days away</div></div>
    <div class="stat-cell" style="animation-delay:0.2s"><div class="stat-label">Cycles logged</div><div class="stat-value" style="color:#e8c97a">4</div><div class="stat-sub">months of data</div></div>`;

  document.getElementById('prev-month').onclick = () => {
    if (state.calMonth === 0) { state.calMonth = 11; state.calYear--; }
    else state.calMonth--;
    buildCal();
  };
  document.getElementById('next-month').onclick = () => {
    if (state.calMonth === 11) { state.calMonth = 0; state.calYear++; }
    else state.calMonth++;
    buildCal();
  };

  document.getElementById('log-period-btn').onclick = () => {
    switchTab('log');
  };
}

/* ── Nav ───────────────────────────────────────────────── */
function bindNav() {
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
}

function switchTab(tab) {
  const prev = document.getElementById('s-' + state.currentTab);
  const next = document.getElementById('s-' + tab);
  if (!next || tab === state.currentTab) return;

  prev.classList.remove('active');
  next.classList.add('active');
  state.currentTab = tab;

  document.querySelectorAll('.nav-item').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === tab);
  });

  // Rebuild learn filter bindings each time
  if (tab === 'learn') {
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        buildLearn(btn.dataset.f);
      });
    });
  }
}

/* ── Log Interactions ──────────────────────────────────── */
function bindLog() {
  // Mood
  document.querySelectorAll('.mood-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.mood = btn.dataset.mood;
    });
  });

  // Energy
  document.querySelectorAll('.e-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      const val = parseInt(dot.dataset.e);
      state.energy = val;
      document.querySelectorAll('.e-dot').forEach((d, i) => {
        d.classList.toggle('active', i < val);
      });
    });
  });

  // Symptoms
  document.querySelectorAll('.sym-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      const s = btn.dataset.s;
      if (state.symptoms.includes(s)) state.symptoms = state.symptoms.filter(x => x !== s);
      else state.symptoms.push(s);
    });
  });

  // Flow
  document.querySelectorAll('.flow-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.flow-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.flow = btn.dataset.f;
    });
  });

  // Save
  document.getElementById('save-btn').addEventListener('click', () => {
    const btn = document.getElementById('save-btn');
    const conf = document.getElementById('save-confirm');
    btn.textContent = '✓ Saved!';
    btn.style.background = 'rgba(142,207,184,0.3)';
    btn.style.color = '#8ecfb8';
    conf.classList.remove('hidden');
    setTimeout(() => {
      btn.innerHTML = '<i class="ti ti-check"></i> Save today\'s log';
      btn.style.background = '';
      btn.style.color = '';
    }, 2000);
  });
}

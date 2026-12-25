// ================== 专属康复方案数据 ==================
const EXERCISES = {
  1: {
    id: 1, name: '侧卧胸椎翻书 (Open Book)', target: '胸椎灵活性 · 胸前筋膜放松',
    sets: 2, reps: '每侧 8~10 次', holdSec: 0, restSec: 25,
    videos: [
      { label: '凯圣王详细讲解', url: 'https://www.bilibili.com/video/BV1k4YXznErX/' },
      { label: '46秒精简版', url: 'https://www.bilibili.com/video/BV1aM4y1378Y/' }
    ],
    rightFeel: '胸口和上背舒展旋转，呼吸变顺畅。',
    wrongFeel: '上方膝盖翘起离开地面（说明用腰代偿了），或肩膀强行压地出现刺痛。',
    tip: '双膝屈曲 90° 死死贴紧地面不动，吐气缓慢翻书打开，眼睛全程跟随指尖。'
  },
  2: {
    id: 2, name: '仰卧/靠墙收下巴 (Chin Tuck)', target: '颈深屈肌（保护 C4-C7，恢复曲度）',
    sets: 2, reps: '保持 5 秒 × 10~12 次', holdSec: 5, restSec: 30,
    videos: [
      { label: 'A光运动康复示范', url: 'https://www.bilibili.com/video/BV1i3YPzTE1u/' }
    ],
    rightFeel: '喉咙后方深处微微发酸，后脑勺向上拉长，后颈放松。',
    wrongFeel: '变成低头看胸口，或脖子表面青筋暴起、后颈发紧。',
    tip: '平躺屈膝最容易找感觉：下巴水平向后轻轻平移（挤出微双下巴），视线始终平视。'
  },
  3: {
    id: 3, name: 'YWTL 肩胛稳定训练', target: '中下斜方肌 · 菱形肌 · 肩袖肌群',
    sets: 2, reps: '每组 8~10 次（顶峰停 3 秒）', holdSec: 3, restSec: 35,
    phaseNote1: '🌱 第1-2周：请全程【徒手】练习，专注沉肩夹背！',
    phaseNote2: '💪 第3-4周进阶：可手握【1kg哑铃】做站姿微俯身或俯卧 YWTL。',
    videos: [
      { label: '山山是33跟练讲解', url: 'https://www.bilibili.com/video/BV1qy4y157JW/' }
    ],
    rightFeel: '两块肩胛骨中间（穿内衣后扣带附近）明显酸热，肩膀向后下方打开。',
    wrongFeel: '脖子两侧连着肩顶（红色上斜方肌）发紧发酸，说明耸肩代偿了。',
    tip: '大拇指朝上，肩膀远离耳朵往下压；俯卧时额头轻垫毛巾，不要抬头。'
  },
  4: {
    id: 4, name: '死虫式 (Dead Bug)', target: '腹横肌（360° 天然护腰带，护 L5-S1）',
    sets: 3, reps: '每侧交替 8~10 次', holdSec: 0, restSec: 35,
    videos: [
      { label: '首桐康复小周保姆级', url: 'https://www.bilibili.com/video/BV1rS411P75A/' },
      { label: '李款医生铂金版', url: 'https://www.bilibili.com/video/BV1zYL8zTEcV/' }
    ],
    rightFeel: '下腹深层像束紧腰带一样酸热，下腰全程严丝合缝贴紧地面。',
    wrongFeel: '伸腿时下腰拱起悬空、腰酸（说明幅度太大，请缩小幅度或只动腿点地）。',
    tip: '呼气时缓慢伸展对侧手脚，始终想象把肚脐向地面轻轻压实。'
  },
  5: {
    id: 5, name: '鸟狗式 (Bird Dog)', target: '多裂肌（锁稳腰椎节段）',
    sets: 2, reps: '每侧 8~10 次（顶峰停 3 秒）', holdSec: 3, restSec: 30,
    videos: [
      { label: '李款医生详解', url: 'https://www.bilibili.com/video/BV1bKKVzEEHP/' },
      { label: '2分钟精简版', url: 'https://www.bilibili.com/video/BV1dAZqYUEFX/' }
    ],
    rightFeel: '腰背深层和臀部微微发力，躯干与骨盆稳如泰山。',
    wrongFeel: '手脚抬太高导致塌腰，或骨盆左右歪斜晃动。',
    tip: '向远方拉长而不是向上抬高！想象腰背上放着一杯水不能洒。'
  },
  6: {
    id: 6, name: '1kg 哑铃单臂扶椅划船', target: '中下背 · 背阔肌（扶椅护腰）',
    sets: 3, reps: '每侧 15 次', holdSec: 0, restSec: 30,
    videos: [
      { label: '拿铁孙同学教学', url: 'https://www.bilibili.com/video/BV1M1421t7ez/' }
    ],
    rightFeel: '拉起时中下背与腋下后侧收紧发酸，腰部零负担。',
    wrongFeel: '抬头看镜子（挤压颈椎）、耸肩拉哑铃或弓背。',
    tip: '一手扶稳椅背撑住上半身，头背成直线看斜下方地面，手肘向裤兜方向后拉。'
  },
  7: {
    id: 7, name: '1kg 哑铃护脊手臂组合', target: '肱二头肌（锤式弯举）+ 肱三头肌（扶椅臂屈伸）',
    sets: 3, reps: '两个动作各 15 次', holdSec: 0, restSec: 30,
    videos: [
      { label: '锤式弯举教学', url: 'https://www.bilibili.com/video/BV1snhrebEzr/' },
      { label: '俯身臂屈伸/拜拜肉', url: 'https://www.bilibili.com/video/BV1vr4y1a7Wd/' }
    ],
    rightFeel: '只有大臂前侧与后侧（拜拜肉区）酸胀，脖子和腰完全放松。',
    wrongFeel: '身体前后晃动借力、耸肩，或俯身臂屈伸时大臂跟着上下甩。',
    tip: '锤式弯举掌心相对、大臂夹紧体侧；臂屈伸单手扶椅护腰，大臂固定不动只动小臂。'
  },
  8: {
    id: 8, name: '不腰酸版臀桥 (Glute Bridge)', target: '臀大肌 · 臀中肌（替 L5-S1 分担承重）',
    sets: 3, reps: '15 次（顶峰夹臀 2 秒）', holdSec: 2, restSec: 30,
    videos: [
      { label: '婷子超详细防腰酸', url: 'https://www.bilibili.com/video/BV17m4y1r7mW/' },
      { label: '詹sir腰突深度剖析', url: 'https://www.bilibili.com/video/BV1oqRNYsEZB/' }
    ],
    rightFeel: '整个臀部发紧酸胀，下腹微收，腰部毫无挤压感。',
    wrongFeel: '为了抬得很高而腰椎反弓（肋骨外翻），导致练完腰酸。',
    tip: '先微收腹部让腰贴地，用脚后跟发力把髋顶到“肩-髋-膝成直线”即可停住夹臀。'
  }
};

// 0=周日, 1=周一 ... 6=周六（已按周五起步整体平移 7 天循环）
const SCHEDULE = {
  5: { dow: '周五', title: '颈背 + 腰腹治本日', desc: '第1天起步！重点激活颈深屈肌、中下背与深层核心，约 20 分钟', list: [1, 2, 3, 4, 5] },
  6: { dow: '周六', title: '1kg哑铃塑形 + 护腰臀桥日', desc: '扶椅护腰练出紧致背与手臂线条，强化臀肌卸载腰压，约 20 分钟', list: [1, 6, 7, 8] },
  0: { dow: '周日', title: '颈背 + 腰腹治本日', desc: '巩固肩胛稳定与脊柱深层保护壳，约 20 分钟', list: [1, 2, 3, 4, 5] },
  1: { dow: '周一', title: '主动恢复日 🌿', desc: '快走 30 分钟或仰泳；在家也可只做 2 分钟收下巴和翻书', list: [1, 2] },
  2: { dow: '周二', title: '颈背 + 腰腹治本日', desc: '强化颈深屈肌与核心稳定性，缓解工作日伏案紧张，约 20 分钟', list: [1, 2, 3, 4, 5] },
  3: { dow: '周三', title: '1kg哑铃塑形 + 护腰臀桥日', desc: '雕刻上肢紧致线条与强壮臀肌，保护腰椎，约 20 分钟', list: [1, 6, 7, 8] },
  4: { dow: '周四', title: '完全休息日 ☁️', desc: '肌肉在休息中生长修复！今天好好放松，保持日常护脊姿势即可', list: [] }
};
const WEEK_ORDER = [5, 6, 0, 1, 2, 3, 4];

const HABITS = [
  '电脑屏幕上沿与眼睛齐平，手肘有桌面支撑',
  '刷手机举过胸口，拒绝低头当乌龟颈',
  '久坐每 40 分钟起身走 2 分钟 + 做 5 次收下巴',
  '仰睡枕头垫在颈后凹陷处 / 侧睡等肩宽'
];

const MOODS = [
  { id: 'great', emoji: '😌', label: '轻松舒展' },
  { id: 'good', emoji: '💪', label: '正常酸胀' },
  { id: 'stiff', emoji: '😐', label: '略感僵硬' },
  { id: 'warn', emoji: '⚠️', label: '出现不适' }
];

const RED_FLAGS = ['手臂/手指发麻', '过电样放射痛', '明显头晕恶心', '颈腰局部尖锐刺痛'];

// ================== 本地状态存储 ==================
const STORE_KEY = 'spine_guard_data_v1';
let state = loadState();
const todayStr = formatDate(new Date());
let activeDow = state.dayOverrides[todayStr] !== undefined ? state.dayOverrides[todayStr] : new Date().getDay();
let selectedMood = 'great';
let selectedRedFlags = [];
let pendingPhotoData = '';
let calYear = new Date().getFullYear();
let calMonth = new Date().getMonth();

function formatDate(d) {
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, '0'), day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return Object.assign({ phase: 1, logs: {}, setsDone: {}, habitsDone: {}, dayOverrides: {} }, parsed);
    }
  } catch (e) {}
  return { phase: 1, logs: {}, setsDone: {}, habitsDone: {}, dayOverrides: {} };
}

function saveState() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
  catch (e) { alert('本地存储空间不足，建议导出备份后清理部分旧照片。'); }
}

// ================== Web Audio 柔和提示音 ==================
function playDing(count = 1) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    for (let i = 0; i < count; i++) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(i === 0 ? 880 : 1174, ctx.currentTime + i * 0.22);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.22);
      gain.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + i * 0.22 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.22 + 0.45);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.22);
      osc.stop(ctx.currentTime + i * 0.22 + 0.5);
    }
  } catch (e) {}
}

// ================== Tab 切换 ==================
function switchTab(tab) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (tab === 'muscle' && window.Muscle3D) setTimeout(() => Muscle3D.init(), 50);
  if (tab === 'log') { renderStats(); renderCalendar(); drawTrendChart(); }
}

// ================== 渲染今日练 ==================
function renderToday() {
  const plan = SCHEDULE[activeDow];
  const now = new Date();
  const dowNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  document.getElementById('todayDateLabel').textContent = `${now.getFullYear()}年${now.getMonth()+1}月${now.getDate()}日 · 今天是${dowNames[now.getDay()]}`;
  document.getElementById('todayThemeTitle').textContent = plan.title;
  document.getElementById('todayThemeDesc').textContent = plan.desc;

  const logToday = state.logs[todayStr];
  const badge = document.getElementById('todayStatusBadge');
  if (logToday) {
    badge.textContent = logToday.paused ? '保护性暂停' : '今日已打卡 ✓';
    badge.className = logToday.paused ? 'badge badge-red' : 'badge badge-green';
  } else {
    badge.textContent = '待打卡';
    badge.className = 'badge badge-amber';
  }

  document.getElementById('phaseLabel').textContent = state.phase === 1
    ? '🌱 第1-2周：神经激活期（YWTL徒手）'
    : '💪 第3-4周：稳步强化期（YWTL可持1kg哑铃）';

  // 灵活调休条（从周五起步排序）
  document.getElementById('daySwitcher').innerHTML = WEEK_ORDER.map(d => {
    const isToday = d === new Date().getDay();
    return `<button class="day-chip ${d === activeDow ? 'active' : ''}" onclick="overrideDay(${d})">${SCHEDULE[d].dow}${isToday ? '(今)' : ''}</button>`;
  }).join('');

  // 今日动作卡片
  const setsMap = state.setsDone[todayStr] || {};
  const listEl = document.getElementById('todayExerciseList');
  if (!plan.list.length) {
    listEl.innerHTML = `<div class="card" style="text-align:center; padding:28px 16px;">
      <div style="font-size:34px; margin-bottom:6px;">☁️</div>
      <div style="font-weight:700; font-size:16px;">今天是完全休息日</div>
      <p style="font-size:13px; color:var(--muted); margin:6px 0 0;">肌肉与椎间盘在休息时完成修复。保持下方护脊小习惯，也可以直接点“完成今日打卡”记录休息日体感！</p>
    </div>`;
  } else {
    listEl.innerHTML = plan.list.map((id, idx) => {
      const ex = EXERCISES[id];
      const doneArr = setsMap[id] || [];
      const allDone = doneArr.length >= ex.sets;
      const phaseHint = id === 3 ? `<div style="margin-top:6px; padding:6px 9px; border-radius:8px; background:var(--accent-light); color:#8d5210; font-size:12px;">${state.phase === 1 ? ex.phaseNote1 : ex.phaseNote2}</div>` : '';

      const dotsHtml = Array.from({ length: ex.sets }, (_, sIdx) => {
        const isDone = doneArr.includes(sIdx);
        return `<button class="set-dot ${isDone ? 'done' : ''}" onclick="toggleSet(${id}, ${sIdx})">${isDone ? '✓ ' : ''}第${sIdx + 1}组</button>`;
      }).join('');

      const videoBtns = ex.videos.map(v => `<a class="btn" href="${v.url}" target="_blank" rel="noopener">🎬 ${v.label}</a>`).join('');

      return `
        <div class="ex-card ${allDone ? 'completed' : ''}">
          <div class="ex-header">
            <div style="display:flex; gap:10px; align-items:flex-start;">
              <span class="ex-num">${allDone ? '✓' : idx + 1}</span>
              <div>
                <div class="ex-name">${ex.name}</div>
                <div class="ex-meta">靶向：${ex.target} · ${ex.reps}</div>
              </div>
            </div>
            <button class="btn" style="padding:5px 9px;" onclick="toggleTip(${id})">要点 ▾</button>
          </div>
          ${phaseHint}
          <div class="ex-actions">
            <div class="sets-row">${dotsHtml}</div>
          </div>
          <div class="ex-actions" style="margin-top:9px;">
            ${ex.holdSec ? `<button class="btn btn-primary" onclick="startTimer('${ex.name} · 保持', ${ex.holdSec})">⏱️ ${ex.holdSec}秒保持</button>` : ''}
            <button class="btn btn-amber" onclick="startTimer('组间休息 · 放松肩颈', ${ex.restSec})">☕ 休${ex.restSec}秒</button>
            ${videoBtns}
          </div>
          <div id="tip-${id}" class="ex-tips">
            <p><strong>💡 动作要领：</strong>${ex.tip}</p>
            <p><strong style="color:var(--primary);">✅ 练对感觉：</strong>${ex.rightFeel}</p>
            <p><strong style="color:var(--danger);">❌ 避坑提醒：</strong>${ex.wrongFeel}</p>
          </div>
        </div>
      `;
    }).join('');
  }

  renderHabits();
  renderCheckinForm();
}

function overrideDay(dow) {
  activeDow = dow;
  state.dayOverrides[todayStr] = dow;
  saveState();
  renderToday();
}

function togglePhase() {
  state.phase = state.phase === 1 ? 2 : 1;
  saveState();
  renderToday();
}

function toggleTip(id) {
  const el = document.getElementById('tip-' + id);
  if (el) el.classList.toggle('open');
}

function toggleSet(exId, setIdx) {
  if (!state.setsDone[todayStr]) state.setsDone[todayStr] = {};
  const arr = state.setsDone[todayStr][exId] || [];
  const pos = arr.indexOf(setIdx);
  if (pos >= 0) arr.splice(pos, 1);
  else { arr.push(setIdx); playDing(1); }
  state.setsDone[todayStr][exId] = arr;
  saveState();
  renderToday();
}

// ================== 护脊微习惯 ==================
function renderHabits() {
  const done = state.habitsDone[todayStr] || [];
  document.getElementById('habitCountBadge').textContent = `${done.length}/${HABITS.length}`;
  document.getElementById('habitList').innerHTML = HABITS.map((text, i) => {
    const ck = done.includes(i);
    return `<div class="habit-item ${ck ? 'checked' : ''}" onclick="toggleHabit(${i})">
      <span class="habit-check">${ck ? '✓' : ''}</span>
      <span>${text}</span>
    </div>`;
  }).join('');
}

function toggleHabit(i) {
  const done = state.habitsDone[todayStr] || [];
  const pos = done.indexOf(i);
  if (pos >= 0) done.splice(pos, 1); else done.push(i);
  state.habitsDone[todayStr] = done;
  saveState();
  renderHabits();
}

// ================== 打卡表单与安全红线 ==================
function renderCheckinForm() {
  const existing = state.logs[todayStr];
  if (existing) {
    selectedMood = existing.mood || 'great';
    selectedRedFlags = existing.redFlags || [];
    document.getElementById('scoreRange').value = existing.score || 8;
    document.getElementById('scoreVal').textContent = (existing.score || 8) + ' / 10 分';
    document.getElementById('noteInput').value = existing.note || '';
    if (existing.photo) {
      pendingPhotoData = existing.photo;
      const img = document.getElementById('photoPreview');
      img.src = existing.photo; img.style.display = 'block';
    }
    document.getElementById('submitCheckinBtn').textContent = '更新今日打卡记录 ✓';
  }
  renderMoodAndRedFlags();
}

function renderMoodAndRedFlags() {
  document.getElementById('moodGrid').innerHTML = MOODS.map(m => `
    <div class="mood-btn ${selectedMood === m.id ? 'selected' : ''}" onclick="pickMood('${m.id}')">
      <span class="emoji">${m.emoji}</span>${m.label}
    </div>
  `).join('');

  document.getElementById('redflagList').innerHTML = RED_FLAGS.map(rf => `
    <button type="button" class="rf-chip ${selectedRedFlags.includes(rf) ? 'active' : ''}" onclick="toggleRedFlag('${rf}')">${rf}</button>
  `).join('');
}

function pickMood(id) { selectedMood = id; renderMoodAndRedFlags(); }

function toggleRedFlag(rf) {
  const idx = selectedRedFlags.indexOf(rf);
  if (idx >= 0) selectedRedFlags.splice(idx, 1);
  else {
    selectedRedFlags.push(rf);
    openModal(`
      <div style="text-align:center;">
        <div style="font-size:38px; margin-bottom:6px;">🚨</div>
        <h3 style="margin:0 0 8px; color:var(--danger);">安全红线触发：请立刻停止当前动作！</h3>
        <p style="font-size:13.5px; color:var(--text); text-align:left; line-height:1.6;">
          你勾选了 <strong>「${rf}」</strong>。由于你有 C4-C7 椎间盘突出及局部椎管略狭窄，出现神经放射麻木、过电感、明显头晕或尖锐刺痛时，<strong>绝对不要硬撑</strong>。
        </p>
        <p style="font-size:13px; color:var(--muted); text-align:left;">
          建议：立刻停止锻炼、平躺垫薄枕休息；若 24~48 小时不缓解或持续加重，请及时前往医院康复医学科或脊柱外科评估。本次打卡将自动标记为“保护性暂停”。
        </p>
        <button class="btn btn-danger btn-lg" style="margin-top:10px;" onclick="closeModal()">我知道了，立即保护休息</button>
      </div>
    `);
  }
  renderMoodAndRedFlags();
}

function handlePhotoUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const img = new Image();
    img.onload = () => {
      // 压缩至最大宽 640px，保护本地存储空间
      const maxW = 640, scale = Math.min(1, maxW / img.width);
      const c = document.createElement('canvas');
      c.width = img.width * scale; c.height = img.height * scale;
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      pendingPhotoData = c.toDataURL('image/jpeg', 0.72);
      const prev = document.getElementById('photoPreview');
      prev.src = pendingPhotoData; prev.style.display = 'block';
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function submitCheckin() {
  const score = Number(document.getElementById('scoreRange').value);
  const note = document.getElementById('noteInput').value.trim();
  const paused = selectedRedFlags.length > 0;
  state.logs[todayStr] = {
    date: todayStr,
    dowTitle: SCHEDULE[activeDow].title,
    mood: selectedMood,
    score,
    redFlags: [...selectedRedFlags],
    paused,
    note,
    photo: pendingPhotoData || '',
    habitsCount: (state.habitsDone[todayStr] || []).length,
    ts: Date.now()
  };
  saveState();
  playDing(2);
  renderToday();
  openModal(`
    <div style="text-align:center;">
      <div style="font-size:44px; margin-bottom:6px;">${paused ? '🛡️' : '🎉'}</div>
      <h3 style="margin:0 0 8px;">${paused ? '已记录今日保护性暂停' : '今日康复打卡成功！'}</h3>
      <p style="font-size:13.5px; color:var(--muted); margin:0 0 14px;">
        ${paused ? '懂得听从身体信号、及时刹车也是科学康复的重要一环，好好休息！' : `太棒了！你已累计守护脊柱 <strong>${Object.keys(state.logs).length}</strong> 天，离彻底告别颈椎复发又近了一步！`}
      </p>
      <button class="btn btn-primary btn-lg" onclick="closeModal()">开心收下</button>
    </div>
  `);
}

// ================== 悬浮动作/休息计时器 ==================
let timerInterval = null, timerRemain = 0, timerInitSec = 0;

function startTimer(title, sec) {
  clearInterval(timerInterval);
  timerInitSec = sec; timerRemain = sec;
  document.getElementById('timerTitle').textContent = title;
  document.getElementById('timerBar').classList.add('show');
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    timerRemain--;
    updateTimerDisplay();
    if (timerRemain <= 0) {
      clearInterval(timerInterval);
      playDing(2);
      document.getElementById('timerTitle').textContent = '✓ 计时完成！';
    }
  }, 1000);
}

function restartTimer() {
  if (timerInitSec > 0) startTimer(document.getElementById('timerTitle').textContent.replace('✓ 计时完成！', '再次计时'), timerInitSec);
}

function stopTimer() {
  clearInterval(timerInterval);
  document.getElementById('timerBar').classList.remove('show');
}

function updateTimerDisplay() {
  const m = String(Math.floor(Math.max(0, timerRemain) / 60)).padStart(2, '0');
  const s = String(Math.max(0, timerRemain) % 60).padStart(2, '0');
  document.getElementById('timerTime').textContent = `${m}:${s}`;
}

// ================== 办公 40 分钟久坐提醒 ==================
let sitInterval = null, sitRemain = 0;
function toggleSitReminder() {
  const btn = document.getElementById('sitRemindBtn');
  const txt = document.getElementById('sitRemindTxt');
  if (sitInterval) {
    clearInterval(sitInterval); sitInterval = null;
    btn.classList.remove('active'); txt.textContent = '久坐提醒';
    return;
  }
  sitRemain = 40 * 60;
  btn.classList.add('active');
  const tick = () => {
    const m = Math.floor(sitRemain / 60), s = String(sitRemain % 60).padStart(2, '0');
    txt.textContent = `${m}:${s}`;
  };
  tick();
  sitInterval = setInterval(() => {
    sitRemain--;
    tick();
    if (sitRemain <= 0) {
      playDing(2);
      sitRemain = 40 * 60;
      openModal(`
        <div style="text-align:center;">
          <div style="font-size:40px; margin-bottom:6px;">🌿</div>
          <h3 style="margin:0 0 8px;">已经坐满 40 分钟啦！</h3>
          <p style="font-size:13.5px; color:var(--muted);">快起身走动 2 分钟、喝口水，顺手做 <strong>5 次靠墙收下巴 + 扩胸</strong>，给 C4-C7 和 L5-S1 放个假！</p>
          <button class="btn btn-primary btn-lg" style="margin-top:10px;" onclick="closeModal()">好的，我立刻起身</button>
        </div>
      `);
    }
  }, 1000);
}

// ================== 渲染全方案 Tab ==================
function renderPlanTab() {
  document.getElementById('weekOverview').innerHTML = WEEK_ORDER.map(d => {
    const p = SCHEDULE[d];
    return `<div style="display:flex; justify-content:space-between; gap:10px; padding:8px 0; border-bottom:1px solid var(--border);">
      <strong style="width:42px; color:var(--primary);">${p.dow}</strong>
      <span style="flex:1;"><strong>${p.title}</strong><br/><span style="font-size:12px; color:var(--muted);">${p.list.length ? p.list.map(i => EXERCISES[i].name.split(' ')[0]).join(' → ') : '充分休息修复'}</span></span>
    </div>`;
  }).join('');

  document.getElementById('allExerciseLibrary').innerHTML = Object.values(EXERCISES).map(ex => `
    <div style="padding:11px 0; border-bottom:1px solid var(--border);">
      <div style="font-weight:700; font-size:14.5px;">${ex.id}. ${ex.name}</div>
      <div style="font-size:12px; color:var(--muted); margin:2px 0 6px;">靶向：${ex.target} ｜ 建议：${ex.sets}组 · ${ex.reps}</div>
      <div style="font-size:12.5px; margin-bottom:7px;">${ex.tip}</div>
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        ${ex.videos.map(v => `<a class="btn" href="${v.url}" target="_blank" rel="noopener">🎬 ${v.label}</a>`).join('')}
      </div>
    </div>
  `).join('');
}

// ================== 打卡录：统计 + 日历 + 趋势图 ==================
function renderStats() {
  const keys = Object.keys(state.logs).sort();
  document.getElementById('statTotal').textContent = keys.length;

  // 计算连胜天数
  let streak = 0;
  let d = new Date();
  if (!state.logs[formatDate(d)]) d.setDate(d.getDate() - 1);
  while (state.logs[formatDate(d)]) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  document.getElementById('statStreak').textContent = streak;

  // 近7次均分
  const recent = keys.slice(-7).map(k => state.logs[k].score).filter(Boolean);
  document.getElementById('statAvgScore').textContent = recent.length
    ? (recent.reduce((a, b) => a + b, 0) / recent.length).toFixed(1)
    : '-';
}

function changeMonth(delta) {
  calMonth += delta;
  if (calMonth < 0) { calMonth = 11; calYear--; }
  if (calMonth > 11) { calMonth = 0; calYear++; }
  renderCalendar();
}

function renderCalendar() {
  document.getElementById('calMonthLabel').textContent = `📅 ${calYear}年${calMonth + 1}月打卡日历`;
  const firstDow = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const headers = ['日', '一', '二', '三', '四', '五', '六'].map(x => `<div class="cal-dow">${x}</div>`).join('');
  let cells = Array(firstDow).fill('<div class="cal-day empty"></div>').join('');
  for (let day = 1; day <= daysInMonth; day++) {
    const ds = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const log = state.logs[ds];
    const cls = ['cal-day', ds === todayStr ? 'today' : '', log ? (log.paused ? 'paused' : 'checked') : ''].join(' ');
    cells += `<div class="${cls}" onclick="showDayLog('${ds}')">${day}</div>`;
  }
  document.getElementById('calGrid').innerHTML = headers + cells;
}

function showDayLog(ds) {
  const log = state.logs[ds];
  const box = document.getElementById('calDayDetail');
  if (!log) {
    box.innerHTML = `<div style="padding:10px; border-radius:10px; background:var(--bg); color:var(--muted);">${ds} 暂无打卡记录。</div>`;
    return;
  }
  const moodObj = MOODS.find(m => m.id === log.mood) || MOODS[0];
  box.innerHTML = `
    <div style="padding:12px; border-radius:12px; background:var(--bg); border:1px solid var(--border);">
      <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
        <strong>${ds} · ${log.dowTitle}</strong>
        <span class="badge ${log.paused ? 'badge-red' : 'badge-green'}">${log.paused ? '保护暂停' : moodObj.emoji + ' ' + moodObj.label}</span>
      </div>
      <div>颈腰舒适度：<strong>${log.score} / 10 分</strong> ｜ 护脊习惯：${log.habitsCount || 0}/4</div>
      ${log.redFlags && log.redFlags.length ? `<div style="color:var(--danger); margin-top:4px;">红线提示：${log.redFlags.join('、')}</div>` : ''}
      ${log.note ? `<div style="margin-top:6px; color:var(--muted);">笔记：${log.note}</div>` : ''}
      ${log.photo ? `<img src="${log.photo}" style="max-height:140px; border-radius:8px; margin-top:8px; cursor:zoom-in;" onclick="openImgModal(this.src)" />` : ''}
    </div>
  `;
}

function drawTrendChart() {
  const c = document.getElementById('trendCanvas');
  if (!c) return;
  const ctx = c.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = c.clientWidth || 340, h = 170;
  c.width = w * dpr; c.height = h * dpr;
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);

  const keys = Object.keys(state.logs).sort().slice(-14);
  if (!keys.length) {
    ctx.fillStyle = '#5c7267'; ctx.font = '13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('完成第一次打卡后，这里将绘制你的颈腰舒适度曲线 📈', w / 2, h / 2);
    return;
  }
  const padL = 28, padR = 16, padT = 18, padB = 26;
  const cw = w - padL - padR, ch = h - padT - padB;

  // 背景水平参考线
  ctx.strokeStyle = '#e5ece8'; ctx.lineWidth = 1;
  [2, 5, 8, 10].forEach(v => {
    const y = padT + ch - (v / 10) * ch;
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
    ctx.fillStyle = '#8aa095'; ctx.font = '11px sans-serif'; ctx.textAlign = 'right';
    ctx.fillText(v, padL - 6, y + 4);
  });

  const pts = keys.map((k, i) => ({
    x: padL + (keys.length === 1 ? cw / 2 : (i / (keys.length - 1)) * cw),
    y: padT + ch - ((state.logs[k].score || 5) / 10) * ch,
    label: k.slice(5)
  }));

  // 折线
  ctx.strokeStyle = '#2f7d65'; ctx.lineWidth = 2.5; ctx.beginPath();
  pts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
  ctx.stroke();

  // 圆点与日期
  pts.forEach((p, i) => {
    ctx.fillStyle = '#2f7d65'; ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
    if (keys.length <= 7 || i % 2 === 0 || i === keys.length - 1) {
      ctx.fillStyle = '#5c7267'; ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(p.label, p.x, h - 8);
    }
  });
}

// ================== 备份与恢复 ==================
function exportBackup() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `脊柱卫士打卡备份_${todayStr}.json`;
  a.click();
}

function importBackup(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const data = JSON.parse(ev.target.result);
      if (data && typeof data.logs === 'object') {
        state = Object.assign({ phase: 1, logs: {}, setsDone: {}, habitsDone: {}, dayOverrides: {} }, data);
        saveState();
        renderToday(); renderStats(); renderCalendar(); drawTrendChart();
        alert('打卡数据恢复成功！');
      }
    } catch (err) { alert('备份文件格式有误，请检查后重试。'); }
  };
  reader.readAsText(file);
}

// ================== 通用弹窗 ==================
function openModal(html) {
  document.getElementById('modalBox').innerHTML = html;
  document.getElementById('modalMask').classList.add('show');
}
function openImgModal(src) {
  openModal(`<img src="${src}" style="width:100%; border-radius:10px; display:block;" /><button class="btn btn-primary btn-lg" style="margin-top:12px;" onclick="closeModal()">关闭大图</button>`);
}
function closeModal() { document.getElementById('modalMask').classList.remove('show'); }

// ================== 初始化 ==================
renderToday();
renderPlanTab();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

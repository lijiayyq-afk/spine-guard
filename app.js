// ================== 专属康复方案数据 ==================
const EXERCISES = {
  9: {
    id: 9, name: '门框开胸拉伸 (Doorway Stretch)', target: '胸大肌 · 胸小肌（松解“前紧后弱”，防止肩膀被往前拽）',
    sets: 2, reps: '保持 30 秒 × 2 组（自然深呼吸）', restSec: 15,
    coach: { reps: 1, holdSec: 30, relaxSec: 5, holdCue: '前倾开胸，保持30秒', relaxCue: '缓慢收回放松' },
    videos: [
      { label: 'B站门框开胸拉伸合集', url: 'https://search.bilibili.com/all?keyword=%E9%97%A8%E6%A1%86%E6%8B%89%E4%BC%B8%E8%83%B8%E5%A4%A7%E8%82%8C%E8%83%B8%E5%B0%8F%E8%82%8C%E5%9C%86%E8%82%A9' }
    ],
    rightFeel: '胸口和肩膀前侧有温和舒适的拉开感，呼吸顺畅，肩颈完全放松。',
    wrongFeel: '耸肩、为了前倾而刻意挺肚子塌腰，或肩关节前侧出现刺痛/手麻。',
    tip: '双小臂贴门框两侧（手肘略低于肩防耸肩），一脚迈前半步，收紧核心整体缓慢前倾，切忌挺肚子塌腰。'
  },
  1: {
    id: 1, name: '侧卧胸椎翻书 (Open Book)', target: '胸椎灵活性 · 胸前筋膜放松',
    sets: 2, setLabels: ['左侧 8 次', '右侧 8 次'], reps: '左侧 8 次 + 右侧 8 次（打开4秒+收回3秒）', restSec: 20,
    coach: { reps: 8, holdSec: 4, relaxSec: 3, holdCue: '吐气打开', relaxCue: '吸气收回' },
    videos: [
      { label: '凯圣王详细讲解', url: 'https://www.bilibili.com/video/BV1k4YXznErX/' },
      { label: '46秒精简版', url: 'https://www.bilibili.com/video/BV1aM4y1378Y/' }
    ],
    rightFeel: '胸口和上背舒展旋转，呼吸变顺畅。',
    wrongFeel: '上方膝盖翘起离开地面（用腰代偿），或头下没垫枕头导致脖子歪斜悬空。',
    tip: '头下务必垫薄枕/折叠毛巾保持颈椎水平！双膝屈曲 90° 死死贴紧地面不动，吐气缓慢翻书，眼睛跟随指尖。'
  },
  2: {
    id: 2, name: '仰卧/靠墙收下巴 (Chin Tuck)', target: '颈深屈肌（保护 C4-C7，恢复曲度）',
    sets: 2, reps: '保持 5 秒 + 放松 3 秒 × 10 次（纯徒手）', restSec: 30,
    coach: { reps: 10, holdSec: 5, relaxSec: 3, holdCue: '轻柔收下巴', relaxCue: '放松' },
    videos: [
      { label: '靠墙收下巴·精炼示范', url: 'https://www.bilibili.com/video/BV1gZJ7zKE8r/' },
      { label: '深层颈屈肌训练详解', url: 'https://www.bilibili.com/video/BV1HTP4zMEJL/' }
    ],
    rightFeel: '喉咙后方深处微微发酸，手轻摸脖子前面表层肌肉是软的，后脑勺向上拉长。',
    wrongFeel: '用蛮力死命挤双下巴导致表层肌肉绷硬、低头看胸口，或诱发头晕。',
    tip: '只需 20%~30% 的轻柔力道（像微微点头+水平后缩），无需任何器械！视线始终平视，保持自然呼吸。'
  },
  3: {
    id: 3, name: 'YWTL 肩胛稳定训练', target: '中下斜方肌 · 菱形肌 · 肩袖肌群',
    sets: 2, reps: '每组 Y-T-W-L 循环 3 轮（保持5秒+放下3秒）', restSec: 35,
    coach: {
      reps: 12, holdSec: 5, relaxSec: 3,
      cueList: ['Y字，保持', 'T字，保持', 'W字，保持', 'L字，保持'],
      holdCue: '沉肩夹背', relaxCue: '放下'
    },
    phaseNote1: '🌱 第1-2周：全程【徒手】且俯卧胸口绝不离地！若做 Y 字时脖子发紧，先只练 T 和 W。',
    phaseNote2: '💪 第3-4周进阶：可手握【1kg哑铃】做站姿微俯身或俯卧 YWTL（仍保持不抬头不抬胸）。',
    videos: [
      { label: '欧阳春晓·5分钟YTWL跟练', url: 'https://www.bilibili.com/video/BV1VaR6Y1E3R/' }
    ],
    rightFeel: '两块肩胛骨中间（穿内衣后扣带附近）明显酸热，肩膀向后下方打开。',
    wrongFeel: '俯卧时抬头挺胸（挤压 C4-C7 和腰椎），或脖子两侧连着肩顶（上斜方肌）发紧。',
    tip: '俯卧时额头始终贴在折叠毛巾上、胸口不要离地、只抬手臂夹背！若直接跟欧阳春晓视频练，可不用开语音计时。'
  },
  4: {
    id: 4, name: '死虫式 (Dead Bug)', target: '腹横肌（360° 天然护腰带，护 L5-S1）',
    sets: 3, reps: '左右交替 12 次（伸展4秒+收回3秒）', restSec: 35,
    coach: {
      reps: 12, holdSec: 4, relaxSec: 3,
      cueList: ['左腿右手', '右腿左手'],
      holdCue: '呼气伸展', relaxCue: '收回'
    },
    videos: [
      { label: '首桐康复小周保姆级', url: 'https://www.bilibili.com/video/BV1rS411P75A/' },
      { label: '李款医生铂金版', url: 'https://www.bilibili.com/video/BV1zYL8zTEcV/' }
    ],
    rightFeel: '下腹深层像束紧腰带一样酸热，腰椎稳稳锁定在自然中立位不晃动。',
    wrongFeel: '伸腿时塌腰拱起悬空，或刻意死命卷尾骨把腰压平（腰椎已变直者勿过度卷平）。',
    tip: '保持腰椎自然中立（腰底可留极微自然缝隙，绝不拱起也不死命压扁）；前2周若腰晃请改用【屈膝脚跟点地】退阶版。'
  },
  5: {
    id: 5, name: '鸟狗式 (Bird Dog)', target: '多裂肌（锁稳腰椎节段）',
    sets: 2, reps: '左右交替 12 次（伸展保持5秒+换边3秒）', restSec: 30,
    coach: {
      reps: 12, holdSec: 5, relaxSec: 3,
      cueList: ['左手右腿', '右手左腿'],
      holdCue: '对侧伸展', relaxCue: '换边'
    },
    videos: [
      { label: '李款医生详解', url: 'https://www.bilibili.com/video/BV1bKKVzEEHP/' },
      { label: '2分钟精简版', url: 'https://www.bilibili.com/video/BV1dAZqYUEFX/' }
    ],
    rightFeel: '腰背深层和臀部微微发力，躯干与骨盆稳如泰山。',
    wrongFeel: '手脚抬太高导致塌腰、骨盆歪斜，或抬头看镜子/手机挤压颈椎。',
    tip: '视线看两手前方垫子保持头背一条直线，向远方拉长而不是向上抬高！想象腰背上放着一杯水不能洒。'
  },
  6: {
    id: 6, name: '1kg 哑铃单臂扶椅划船', target: '中下背 · 背阔肌（扶椅护腰）',
    sets: 4, setLabels: ['左手第1组', '右手第1组', '左手第2组', '右手第2组'], reps: '左右手各 2 组 × 12 次（拉起3秒+下放3秒）', restSec: 20,
    coach: { reps: 12, holdSec: 3, relaxSec: 3, holdCue: '拉起夹背', relaxCue: '缓慢下放' },
    videos: [
      { label: '拿铁孙同学教学', url: 'https://www.bilibili.com/video/BV1M1421t7ez/' }
    ],
    rightFeel: '拉起时中下背与腋下后侧收紧发酸，腰部零负担。',
    wrongFeel: '抬头看镜子（挤压颈椎）、耸肩拉哑铃或弓背。',
    tip: '一手扶稳椅背撑住上半身，头背成直线看斜下方地面，手肘向裤兜方向后拉。'
  },
  7: {
    id: 7, name: '1kg 哑铃护脊手臂组合', target: '肱二头肌（锤式弯举）+ 肱三头肌（扶椅臂屈伸）',
    sets: 6, setLabels: ['弯举1', '左臂屈伸1', '右臂屈伸1', '弯举2', '左臂屈伸2', '右臂屈伸2'], reps: '2 轮完整循环 × 12 次（举起3秒+下放3秒）', restSec: 20,
    coach: { reps: 12, holdSec: 3, relaxSec: 3, holdCue: '举起收缩', relaxCue: '缓慢下放' },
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
    sets: 3, reps: '12 次（顶起夹臀 4 秒 + 逐节下放 3 秒）', restSec: 30,
    coach: { reps: 12, holdSec: 4, relaxSec: 3, holdCue: '顶起夹臀', relaxCue: '逐节下放' },
    videos: [
      { label: '婷子超详细防腰酸', url: 'https://www.bilibili.com/video/BV17m4y1r7mW/' },
      { label: '詹sir腰突深度剖析', url: 'https://www.bilibili.com/video/BV1oqRNYsEZB/' }
    ],
    rightFeel: '整个臀部发紧酸胀，核心微收，腰椎保持中立无挤压感。',
    wrongFeel: '为了抬得很高而腰椎反弓（肋骨外翻），导致练完腰酸。',
    tip: '保持脊柱自然中立（不塌腰也不刻意过度卷尾骨），用脚后跟发力把髋顶到“肩-髋-膝成直线”停住夹臀。'
  }
};

// 0=周日, 1=周一 ... 6=周六（已按周五起步整体平移 7 天循环，含门框开胸热身）
const SCHEDULE = {
  5: { dow: '周五', title: '颈背 + 腰腹治本日', desc: '第1天起步！先开胸1分钟，再激活颈深屈肌、中下背与核心，约 20 分钟', list: [9, 1, 2, 3, 4, 5] },
  6: { dow: '周六', title: '1kg哑铃塑形 + 护腰臀桥日', desc: '开胸热身后扶椅护腰练背与手臂，强化臀肌卸载腰压，约 20 分钟', list: [9, 1, 6, 7, 8] },
  0: { dow: '周日', title: '颈背 + 腰腹治本日', desc: '巩固肩胛稳定与脊柱深层保护壳，约 20 分钟', list: [9, 1, 2, 3, 4, 5] },
  1: { dow: '周一', title: '主动恢复日 🌿', desc: '快走 30 分钟或仰泳；在家也可做 3 分钟开胸、翻书和收下巴', list: [9, 1, 2] },
  2: { dow: '周二', title: '颈背 + 腰腹治本日', desc: '强化颈深屈肌与核心稳定性，缓解工作日伏案紧张，约 20 分钟', list: [9, 1, 2, 3, 4, 5] },
  3: { dow: '周三', title: '1kg哑铃塑形 + 护腰臀桥日', desc: '雕刻上肢紧致线条与强壮臀肌，保护腰椎，约 20 分钟', list: [9, 1, 6, 7, 8] },
  4: { dow: '周四', title: '完全休息日 ☁️', desc: '肌肉在休息中生长修复！今天好好放松，保持日常护脊姿势即可', list: [] }
};
const WEEK_ORDER = [5, 6, 0, 1, 2, 3, 4];

const HABITS = [
  '抱 9 月男宝先屈膝贴胸站起，不用单侧顶胯抱（多用腰凳）',
  '摇低晾衣架到胸口高度再晾衣，严禁踮脚仰头挤压颈椎',
  '换尿布/给大宝穿鞋/收玩具时坐小凳或跪姿，不弯腰硬扛',
  '洗碗做饭轮流单脚踩小矮踏减腰压，刷手机举过胸口不低头',
  '仰睡颈后垫枕+膝下垫薄枕给 L5-S1 卸压 / 侧睡双膝夹枕'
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
      return Object.assign({ planVersion: 'v2', phase: 1, momLite: false, logs: {}, setsDone: {}, habitsDone: {}, snacksDone: {}, dayOverrides: {} }, parsed);
    }
  } catch (e) {}
  return { planVersion: 'v2', phase: 1, momLite: false, logs: {}, setsDone: {}, habitsDone: {}, snacksDone: {}, dayOverrides: {} };
}

function getActiveExercises() {
  return (state.planVersion === 'v2' && window.DATA_V2) ? DATA_V2.exercises : EXERCISES;
}

function getActiveSchedule() {
  return (state.planVersion === 'v2' && window.DATA_V2) ? DATA_V2.schedule : SCHEDULE;
}

function findExerciseById(id) {
  return (window.DATA_V2 && DATA_V2.exercises[id]) || EXERCISES[id];
}

function togglePlanVersion() {
  stopCoach();
  state.planVersion = state.planVersion === 'v2' ? 'v1' : 'v2';
  saveState();
  renderToday();
  renderPlanTab();
  openModal(`
    <div style="text-align:center;">
      <div style="font-size:40px; margin-bottom:6px;">${state.planVersion === 'v2' ? '🛡️' : '💪'}</div>
      <h3 style="margin:0 0 8px;">已切换至「${state.planVersion === 'v2' ? '专家防呆安全版（新版）' : '经典进阶版（旧版）'}」</h3>
      <p style="font-size:13px; color:var(--muted); margin:0 0 12px;">
        ${state.planVersion === 'v2'
          ? '6 大物理卡尺防呆动作 + 国家队/PT 核验零器械视频，零门槛防代偿，最适合独自一拖二起步！'
          : '已为你切回原来的 9 动作经典进阶版（含死虫式、鸟狗式、YWTL 与 1kg 哑铃塑形）。'}
        <br/><br/>你的所有历史打卡记录 100% 完整保留，随时可以无损来回切换！
      </p>
      <button class="btn btn-primary btn-lg" onclick="closeModal()">我知道了</button>
    </div>
  `);
}

function saveState() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
  catch (e) { alert('本地存储空间不足，建议导出备份后清理部分旧照片。'); }
}

// ================== Web Audio 柔和音效 + 闹钟铃声 + 中文语音 ==================
let sharedAudioCtx = null;
function getAudioCtx() {
  try {
    if (!sharedAudioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === 'suspended') sharedAudioCtx.resume();
    return sharedAudioCtx;
  } catch (e) { return null; }
}

function playTone(freq = 880, dur = 0.22, vol = 0.22, delay = 0, type = 'sine') {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(vol, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
  osc.connect(gain); gain.connect(ctx.destination);
  osc.start(now); osc.stop(now + dur + 0.04);
}

function playDing(count = 1) {
  for (let i = 0; i < count; i++) playTone(i === 0 ? 880 : 1174, 0.35, 0.24, i * 0.2);
}

function playBeat(kind) {
  if (kind === 'tick') playTone(660, 0.08, 0.14);
  else if (kind === 'hold') { playTone(880, 0.18, 0.24, 0); playTone(1046, 0.22, 0.24, 0.12); }
  else if (kind === 'relax') playTone(523, 0.28, 0.2);
  else if (kind === 'setDone') { playTone(587, 0.2, 0.24, 0); playTone(880, 0.2, 0.24, 0.15); playTone(1174, 0.4, 0.26, 0.3); }
  else if (kind === 'alarm') {
    // 清脆悦耳连环风铃闹钟（每次约1.4秒）
    const notes = [880, 1174, 1318, 1174, 1568];
    notes.forEach((f, idx) => playTone(f, 0.35, 0.35, idx * 0.18, 'triangle'));
  }
}

let coachVoiceEnabled = true;
let activeUtterance = null;
let speakTimerId = null;

function speakText(text, interrupt = false) {
  if (!coachVoiceEnabled || !text) return;
  try {
    if (!('speechSynthesis' in window)) return;
    clearTimeout(speakTimerId);
    const synth = window.speechSynthesis;

    const doSpeak = () => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'zh-CN';
      u.rate = 0.96;
      u.volume = 1.0;
      // 显式选用中文语音包，避免中英切换卡顿
      const voices = synth.getVoices ? synth.getVoices() : [];
      const zhVoice = voices.find(v => /zh|cmn/i.test(v.lang) && v.localService) || voices.find(v => /zh|cmn/i.test(v.lang));
      if (zhVoice) u.voice = zhVoice;
      // 全局强引用，防止 Chrome/手机浏览器在朗读中途垃圾回收截断句子
      activeUtterance = u;
      u.onend = () => { if (activeUtterance === u) activeUtterance = null; };
      u.onerror = () => { if (activeUtterance === u) activeUtterance = null; };
      synth.speak(u);
    };

    if (interrupt && (synth.speaking || synth.pending)) {
      synth.cancel();
      // 延迟 80ms 再播，彻底规避 Chrome/移动端 cancel() 吞掉紧跟其后的 speak()
      speakTimerId = setTimeout(doSpeak, 80);
    } else if (synth.speaking || synth.pending) {
      synth.cancel();
      speakTimerId = setTimeout(doSpeak, 80);
    } else {
      doSpeak();
    }
  } catch (e) {}
}

function vibratePhone(pattern) {
  try {
    if (navigator.vibrate) navigator.vibrate(pattern);
  } catch (e) {}
}

let wakeLockObj = null;
async function requestWakeLock() {
  try {
    if ('wakeLock' in navigator && !wakeLockObj) {
      wakeLockObj = await navigator.wakeLock.request('screen');
    }
  } catch (e) {}
}
function releaseWakeLock() {
  try { if (wakeLockObj) { wakeLockObj.release(); wakeLockObj = null; } } catch (e) {}
}

// ================== Tab 切换 ==================
function switchTab(tab) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (tab !== 'guide' && window.GuideModule) GuideModule.stopCamera();
  if (tab === 'guide' && window.GuideModule) GuideModule.render();
  if (tab === 'muscle' && window.Muscle3D) setTimeout(() => Muscle3D.init(), 50);
  if (tab === 'log') { renderStats(); renderCalendar(); drawTrendChart(); }
}

// ================== 渲染今日练 ==================
function renderToday() {
  const isV2 = state.planVersion === 'v2' && !!window.DATA_V2;
  const activeSched = getActiveSchedule();
  const basePlan = activeSched[activeDow];
  const plan = state.momLite
    ? {
        dow: basePlan.dow,
        title: '🤱 5分钟宝妈极简保命版',
        desc: '独自一拖二太累时专属！只做最核心 3 招松解颈腰，5 分钟就能稳稳护脊不断签',
        list: isV2 ? [101, 102, 103] : [9, 2, 8]
      }
    : basePlan;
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

  const verLbl = document.getElementById('versionLabel');
  if (verLbl) {
    verLbl.textContent = isV2 ? '🛡️ 专家防呆安全版' : '💪 经典进阶旧版';
    verLbl.nextElementSibling.textContent = isV2 ? '⇄ 切回旧版' : '⇄ 切新版';
  }
  const phaseWrap = document.getElementById('phasePillWrap');
  if (phaseWrap) phaseWrap.style.display = isV2 ? 'none' : 'inline-flex';
  document.getElementById('phaseLabel').textContent = state.phase === 1
    ? '🌱 第1-2周：神经激活期（YWTL徒手）'
    : '💪 第3-4周：稳步强化期（YWTL可持1kg哑铃）';
  const momBtn = document.getElementById('momLiteLabel');
  if (momBtn) {
    momBtn.textContent = state.momLite ? '✨ 已开5分钟极简版（点此回完整版）' : '🤱 带娃太累？切5分钟极简保命版';
  }

  // 灵活调休条（从周五起步排序）
  document.getElementById('daySwitcher').innerHTML = WEEK_ORDER.map(d => {
    const isToday = d === new Date().getDay();
    return `<button class="day-chip ${d === activeDow ? 'active' : ''}" onclick="overrideDay(${d})">${activeSched[d].dow}${isToday ? '(今)' : ''}</button>`;
  }).join('');

  // 今日动作卡片
  const setsMap = state.setsDone[todayStr] || {};
  const listEl = document.getElementById('todayExerciseList');
  if (!plan.list.length) {
    listEl.innerHTML = `<div class="card" style="text-align:center; padding:28px 16px;">
      <div style="font-size:34px; margin-bottom:6px;">☁️</div>
      <div style="font-weight:700; font-size:16px;">今天是完全休息修复日</div>
      <p style="font-size:13px; color:var(--muted); margin:6px 0 0;">肌肉与椎间盘在休息时完成修复。带娃间隙可按需吃几颗下方“1分钟微运动零食”，晚上直接打卡记录休息日体感！</p>
    </div>`;
  } else {
    listEl.innerHTML = plan.list.map((id, idx) => {
      const ex = findExerciseById(id);
      const doneArr = setsMap[id] || [];
      const allDone = doneArr.length >= ex.sets;
      const phaseHint = id === 3 ? `<div style="margin-top:6px; padding:6px 9px; border-radius:8px; background:var(--accent-light); color:#8d5210; font-size:12px;">${state.phase === 1 ? ex.phaseNote1 : ex.phaseNote2}</div>` : '';
      const caliperBox = ex.caliper ? `<div style="margin-top:7px; padding:7px 10px; border-radius:9px; background:var(--primary-light); color:var(--primary-dark); font-size:12.5px;"><strong>📏 物理卡尺防呆标准：</strong>${ex.caliper}</div>` : '';

      const dotsHtml = Array.from({ length: ex.sets }, (_, sIdx) => {
        const isDone = doneArr.includes(sIdx);
        const lbl = (ex.setLabels && ex.setLabels[sIdx]) ? ex.setLabels[sIdx] : `第${sIdx + 1}组`;
        return `<button class="set-dot ${isDone ? 'done' : ''}" onclick="toggleSet(${id}, ${sIdx})">${isDone ? '✓ ' : ''}${lbl}</button>`;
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
            <button class="btn" style="padding:5px 9px;" onclick="toggleTip(${id})">详解 ▾</button>
          </div>
          ${phaseHint}
          ${caliperBox}
          <div class="ex-actions">
            <div class="sets-row">${dotsHtml}</div>
          </div>
          <div class="ex-actions" style="margin-top:9px;">
            <button class="btn btn-primary" onclick="startAutoCoach(${id})">▶️ 全自动语音跟练</button>
            <button class="btn btn-amber" onclick="window.GuideModule && GuideModule.openForExercise(${id})">🪞 纠姿自检</button>
            ${videoBtns}
          </div>
          <div id="tip-${id}" class="ex-tips">
            ${ex.science ? `<p><strong>🔬 医学原理：</strong>${ex.science}</p>` : ''}
            <p><strong>💡 动作要领：</strong>${ex.tip}</p>
            <p><strong style="color:var(--primary);">✅ 练对感觉：</strong>${ex.rightFeel}</p>
            <p><strong style="color:var(--danger);">❌ 避坑红线：</strong>${ex.wrongFeel}</p>
            ${ex.upgradeRule ? `<p style="color:#8d5210;"><strong>🎯 2~4周进阶旧版达标线：</strong>${ex.upgradeRule}</p>` : ''}
          </div>
        </div>
      `;
    }).join('');
  }

  renderSnacks();
  renderHabits();
  renderCheckinForm();
}

function renderSnacks() {
  const box = document.getElementById('snacksList');
  if (!box || !window.DATA_V2) return;
  const done = state.snacksDone[todayStr] || [];
  document.getElementById('snackCountBadge').textContent = `${done.length}/${DATA_V2.snacks.length}`;
  box.innerHTML = DATA_V2.snacks.map(s => {
    const ck = done.includes(s.id);
    return `
      <div style="padding:10px 12px; border-radius:12px; background:var(--surface); border:1px solid ${ck?'var(--primary)':'var(--border)'}; margin-bottom:8px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div style="font-size:12px; color:var(--primary-dark); font-weight:700;">${s.anchor}</div>
          <div style="display:flex; gap:6px;">
            <button class="btn btn-amber" style="padding:4px 9px; font-size:11.5px;" onclick="startSnackTimer('${s.name}', ${s.sec})">⏱ ${s.sec}秒</button>
            <button class="btn ${ck?'btn-primary':''}" style="padding:4px 9px; font-size:11.5px;" onclick="toggleSnack('${s.id}')">${ck?'✓ 已完成':'打卡'}</button>
          </div>
        </div>
        <div style="font-size:14px; font-weight:700; margin:3px 0 4px;">${s.name}</div>
        <div style="font-size:12.5px; color:var(--text);">${s.cue}</div>
        <div style="font-size:11.5px; color:var(--muted); margin-top:3px;">✨ ${s.benefit}</div>
      </div>
    `;
  }).join('');
}

function toggleSnack(id) {
  const done = state.snacksDone[todayStr] || [];
  const idx = done.indexOf(id);
  if (idx >= 0) done.splice(idx, 1); else { done.push(id); playDing(1); }
  state.snacksDone[todayStr] = done;
  saveState();
  renderSnacks();
}

function startSnackTimer(name, sec) {
  getAudioCtx();
  requestWakeLock();
  clearInterval(coach.timer);
  coach = { active: true, paused: false, timer: null, exId: null, setIdx: 0, repIdx: 1, phase: 'snack', remain: sec, total: sec, snackName: name };
  document.getElementById('timerBar').classList.add('show');
  document.getElementById('coachPauseBtn').textContent = '⏸ 暂停';
  document.getElementById('coachPhaseBadge').textContent = '⚡ 1分钟微运动减压';
  document.getElementById('coachPhaseBadge').className = 'coach-phase';
  document.getElementById('coachStepText').textContent = '碎片化护脊充电';
  document.getElementById('timerTitle').textContent = name;
  speakText(`开始微运动，${name}，${sec}秒`);
  const updateSnackUI = () => {
    document.getElementById('timerTime').textContent = String(Math.max(0, coach.remain)).padStart(2, '0') + 's';
    const pct = ((coach.total - coach.remain) / coach.total) * 100;
    document.getElementById('coachProgress').style.width = `${Math.min(100, Math.max(0, pct))}%`;
  };
  updateSnackUI();
  coach.timer = setInterval(() => {
    if (!coach.active || coach.paused) return;
    coach.remain--;
    updateSnackUI();
    if (coach.remain > 0 && coach.remain <= 3) playBeat('tick');
    if (coach.remain <= 0) {
      playBeat('setDone');
      vibratePhone([200, 120, 200]);
      speakText(`太棒了，${name}完成！`);
      stopCoach(true);
    }
  }, 1000);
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

function toggleMomLite() {
  state.momLite = !state.momLite;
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
    dowTitle: state.momLite ? '5分钟宝妈极简保命版' : getActiveSchedule()[activeDow].title,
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

// ================== 全自动语音+音效私教跟练引擎（解放双手） ==================
let coach = {
  active: false, paused: false, timer: null,
  exId: null, setIdx: 0, repIdx: 0,
  phase: 'prep', // prep | hold | relax | rest
  remain: 0, total: 5
};

function getSetLabel(ex, sIdx) {
  return (ex.setLabels && ex.setLabels[sIdx]) ? ex.setLabels[sIdx] : `第${sIdx + 1}组`;
}

function getRepCue(cfg, repIdx) {
  if (cfg.cueList && cfg.cueList.length) {
    return cfg.cueList[(repIdx - 1) % cfg.cueList.length];
  }
  return cfg.holdCue;
}

function startAutoCoach(exId) {
  getAudioCtx();
  requestWakeLock();
  const ex = findExerciseById(exId);
  if (!ex) return;
  clearInterval(coach.timer);

  // 自动从未完成的那一组开始，如果全做完则从第1组开始
  const doneArr = (state.setsDone[todayStr] && state.setsDone[todayStr][exId]) || [];
  let startSet = 0;
  for (let i = 0; i < ex.sets; i++) { if (!doneArr.includes(i)) { startSet = i; break; } }

  coach = {
    active: true, paused: false, timer: null,
    exId, setIdx: startSet, repIdx: 1,
    phase: 'prep', remain: 10, total: 10
  };
  document.getElementById('timerBar').classList.add('show');
  document.getElementById('coachPauseBtn').textContent = '⏸ 暂停';
  speakText(`请放下手机摆好姿势，10秒后开始，${ex.name.split(' ')[0]}，${getSetLabel(ex, startSet)}`);
  playBeat('tick');
  updateCoachUI();

  coach.timer = setInterval(coachTick, 1000);
}

function coachTick() {
  if (!coach.active || coach.paused) return;
  const ex = findExerciseById(coach.exId);

  coach.remain--;
  if (coach.remain > 0) {
    // 语音通道专心报动作，最后3-2-1只用清脆音效提示，绝不和动作语音打架吞字！
    if (coach.phase === 'prep' && coach.remain <= 3) {
      playBeat('tick');
    } else if (coach.phase === 'hold') {
      playBeat('tick');
    } else if (coach.phase === 'rest') {
      if (coach.remain === 5) {
        playBeat('tick');
        speakText(`还有5秒，准备${getSetLabel(ex, coach.setIdx + 1)}`);
      } else if (coach.remain <= 3) {
        playBeat('tick');
      }
    }
    updateCoachUI();
    return;
  }

  // 进入下一个阶段
  advanceCoachPhase();
}

function advanceCoachPhase() {
  const ex = findExerciseById(coach.exId);
  const cfg = ex.coach;

  if (coach.phase === 'prep') {
    coach.phase = 'hold'; coach.repIdx = 1;
    coach.remain = cfg.holdSec; coach.total = cfg.holdSec;
    playBeat('hold');
    speakText(getRepCue(cfg, 1));
  } else if (coach.phase === 'hold') {
    coach.phase = 'relax';
    coach.remain = cfg.relaxSec; coach.total = cfg.relaxSec;
    playBeat('relax');
    speakText(cfg.relaxCue);
  } else if (coach.phase === 'relax') {
    if (coach.repIdx < cfg.reps) {
      coach.repIdx++;
      coach.phase = 'hold';
      coach.remain = cfg.holdSec; coach.total = cfg.holdSec;
      playBeat('hold');
      // 短促清脆直报动作/字母，绝不啰嗦被掐断
      speakText(getRepCue(cfg, coach.repIdx));
    } else {
      // 本组全部完成，自动勾选该组圆点！
      markSetDoneAuto(coach.exId, coach.setIdx);
      playBeat('setDone');
      vibratePhone([200, 120, 200]);

      if (coach.setIdx + 1 < ex.sets) {
        coach.phase = 'rest';
        coach.remain = ex.restSec; coach.total = ex.restSec;
        const nextLbl = getSetLabel(ex, coach.setIdx + 1);
        speakText(`${getSetLabel(ex, coach.setIdx)}完成！休息${ex.restSec}秒，下一组${nextLbl}`);
      } else {
        speakText(`太棒了！${ex.name.split(' ')[0]}全部完成！`);
        stopCoach(true);
        return;
      }
    }
  } else if (coach.phase === 'rest') {
    coach.setIdx++;
    coach.repIdx = 1;
    coach.phase = 'hold';
    coach.remain = cfg.holdSec; coach.total = cfg.holdSec;
    playBeat('hold');
    speakText(`${getSetLabel(ex, coach.setIdx)}，${getRepCue(cfg, 1)}`);
  }
  updateCoachUI();
}

function markSetDoneAuto(exId, setIdx) {
  if (!state.setsDone[todayStr]) state.setsDone[todayStr] = {};
  const arr = state.setsDone[todayStr][exId] || [];
  if (!arr.includes(setIdx)) {
    arr.push(setIdx);
    state.setsDone[todayStr][exId] = arr;
    saveState();
    renderToday();
  }
}

function updateCoachUI() {
  const ex = findExerciseById(coach.exId);
  if (!ex) return;
  const cfg = ex.coach;
  const badge = document.getElementById('coachPhaseBadge');
  const stepTxt = document.getElementById('coachStepText');
  const title = document.getElementById('timerTitle');
  const timeEl = document.getElementById('timerTime');
  const prog = document.getElementById('coachProgress');

  const currentCue = getRepCue(cfg, coach.repIdx);
  const phaseMap = {
    prep:  { text: '⏳ 准备摆好姿势', cls: 'coach-phase' },
    hold:  { text: `🔥 ${currentCue}`, cls: 'coach-phase' },
    relax: { text: `🌿 ${cfg.relaxCue}`, cls: 'coach-phase relax' },
    rest:  { text: '☕ 组间休息', cls: 'coach-phase rest' }
  };
  const info = phaseMap[coach.phase];
  badge.textContent = info.text;
  badge.className = info.cls;
  stepTxt.textContent = coach.phase === 'rest'
    ? `已完成 ${getSetLabel(ex, coach.setIdx)}`
    : `${getSetLabel(ex, coach.setIdx)} · 第${coach.repIdx}/${cfg.reps}次`;
  title.textContent = ex.name;
  timeEl.textContent = String(Math.max(0, coach.remain)).padStart(2, '0') + 's';
  const pct = coach.total > 0 ? ((coach.total - coach.remain) / coach.total) * 100 : 0;
  prog.style.width = `${Math.min(100, Math.max(0, pct))}%`;
}

function toggleCoachPause() {
  coach.paused = !coach.paused;
  document.getElementById('coachPauseBtn').textContent = coach.paused ? '▶️ 继续' : '⏸ 暂停';
  if (!coach.paused) getAudioCtx();
}

function toggleCoachVoice() {
  coachVoiceEnabled = !coachVoiceEnabled;
  document.getElementById('coachVoiceBtn').textContent = coachVoiceEnabled ? '🔊 语音:开' : '🔇 语音:关';
  if (!coachVoiceEnabled && 'speechSynthesis' in window) window.speechSynthesis.cancel();
}

function skipCoachPhase() {
  if (!coach.active) return;
  if (coach.phase === 'snack') { stopCoach(); return; }
  if (coach.phase === 'hold' || coach.phase === 'relax') {
    coach.repIdx = findExerciseById(coach.exId).coach.reps;
    coach.phase = 'relax';
  }
  advanceCoachPhase();
}

function stopCoach(finished = false) {
  clearInterval(coach.timer);
  coach.active = false;
  releaseWakeLock();
  if (!finished && 'speechSynthesis' in window) window.speechSynthesis.cancel();
  document.getElementById('timerBar').classList.remove('show');
}

// ================== 办公久坐强提醒（闹钟铃声 + 手机震动 + 语音 + 通知） ==================
let sitInterval = null, sitEndTime = 0, sitMinutes = 40, alarmLoop = null;

function toggleSitReminder() {
  getAudioCtx();
  if (sitInterval) {
    openModal(`
      <div style="text-align:center;">
        <div style="font-size:36px; margin-bottom:6px;">⏰</div>
        <h3 style="margin:0 0 8px;">久坐提醒正在运行中</h3>
        <p style="font-size:13px; color:var(--muted);">当前设定每 <strong>${sitMinutes} 分钟</strong> 铃声+震动提醒一次。</p>
        <div style="display:flex; gap:8px; margin-top:12px;">
          <button class="btn btn-amber" style="flex:1;" onclick="testSitAlarm()">🔔 测试铃声/震动</button>
          <button class="btn btn-danger" style="flex:1;" onclick="stopSitReminder(); closeModal();">关闭提醒</button>
        </div>
        <button class="btn btn-lg" style="margin-top:8px;" onclick="closeModal()">继续计时</button>
      </div>
    `);
    return;
  }

  openModal(`
    <div>
      <h3 style="margin:0 0 8px;">⏰ 开启办公久坐强提醒</h3>
      <p style="font-size:13px; color:var(--muted); margin:0 0 12px;">到点将触发<strong>连续闹钟铃声 + 手机震动 + 中文语音播报</strong>，提醒你起身做 5 次靠墙收下巴。</p>
      <div style="font-size:12.5px; font-weight:600; margin-bottom:6px;">选择提醒间隔：</div>
      <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px; margin-bottom:12px;">
        <button class="btn" onclick="startSitReminder(30)">30 分钟</button>
        <button class="btn btn-primary" onclick="startSitReminder(40)">40 分钟(推荐)</button>
        <button class="btn" onclick="startSitReminder(45)">45 分钟</button>
      </div>
      <button class="btn btn-amber btn-lg" style="margin-bottom:10px;" onclick="testSitAlarm()">🔔 先试听闹钟铃声 & 测试手机震动</button>
      <p style="font-size:11.5px; color:var(--muted); margin:0; line-height:1.5;">
        💡 <strong>手机提示：</strong>开启前请关闭手机静音开关；因手机系统省电策略，建议办公时保持本页面在前台打开（iPhone 浏览器不支持网页震动，将以响亮铃声+语音提醒为主）。
      </p>
    </div>
  `);
}

function testSitAlarm() {
  getAudioCtx();
  playBeat('alarm');
  vibratePhone([400, 180, 400, 180, 600]);
  speakText('久坐提醒测试，铃声与震动正常！');
}

function startSitReminder(mins) {
  getAudioCtx();
  requestWakeLock();
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission().catch(() => {});
  }
  sitMinutes = mins;
  sitEndTime = Date.now() + mins * 60 * 1000;
  closeModal();

  const btn = document.getElementById('sitRemindBtn');
  const txt = document.getElementById('sitRemindTxt');
  btn.classList.add('active');

  const tick = () => {
    const remainSec = Math.max(0, Math.ceil((sitEndTime - Date.now()) / 1000));
    const m = Math.floor(remainSec / 60), s = String(remainSec % 60).padStart(2, '0');
    txt.textContent = `${m}:${s}`;
    if (remainSec <= 0) {
      triggerSitAlarm();
    }
  };
  tick();
  clearInterval(sitInterval);
  sitInterval = setInterval(tick, 1000);
}

function triggerSitAlarm() {
  clearInterval(sitInterval);
  sitInterval = null;

  // 连续循环响铃 + 震动，直到用户点击确认关闭
  const ring = () => {
    playBeat('alarm');
    vibratePhone([500, 200, 500, 200, 700]);
  };
  ring();
  clearInterval(alarmLoop);
  alarmLoop = setInterval(ring, 2200);
  speakText(`已经坐满${sitMinutes}分钟啦！快起身走动两分钟，做5次靠墙收下巴吧！`);

  try {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('🌿 脊柱卫士 · 久坐提醒', {
        body: `已坐满 ${sitMinutes} 分钟！快起身走动 2 分钟，做 5 次靠墙收下巴。`,
        icon: './assets/icon.svg',
        vibrate: [500, 200, 500]
      });
    }
  } catch (e) {}

  openModal(`
    <div style="text-align:center;">
      <div style="font-size:44px; margin-bottom:6px;">🔔</div>
      <h3 style="margin:0 0 8px; color:var(--primary-dark);">已经坐满 ${sitMinutes} 分钟啦！</h3>
      <p style="font-size:13.5px; color:var(--text);">快起身走动 2 分钟、喝口水，顺手做 <strong>5 次靠墙收下巴 + 扩胸</strong>，给 C4-C7 和 L5-S1 放个假！</p>
      <button class="btn btn-primary btn-lg" style="margin-top:12px;" onclick="ackSitAlarm(true)">我已起身，继续下一轮 ${sitMinutes} 分钟</button>
      <button class="btn btn-lg" style="margin-top:8px;" onclick="ackSitAlarm(false)">关闭铃声并停止提醒</button>
    </div>
  `);
}

function ackSitAlarm(restart) {
  clearInterval(alarmLoop); alarmLoop = null;
  vibratePhone(0);
  closeModal();
  if (restart) startSitReminder(sitMinutes);
  else stopSitReminder();
}

function stopSitReminder() {
  clearInterval(sitInterval); sitInterval = null;
  clearInterval(alarmLoop); alarmLoop = null;
  vibratePhone(0);
  releaseWakeLock();
  document.getElementById('sitRemindBtn').classList.remove('active');
  document.getElementById('sitRemindTxt').textContent = '久坐提醒';
}

// ================== 渲染全方案 Tab ==================
function renderPlanTab() {
  const isV2 = state.planVersion === 'v2' && !!window.DATA_V2;
  const activeSched = getActiveSchedule();
  const activeExMap = getActiveExercises();

  const swBtn = document.getElementById('planVersionSwitchBtn');
  if (swBtn) swBtn.textContent = isV2 ? '⇄ 切回旧版（进阶）' : '⇄ 切回新版（安全）';
  const vNote = document.getElementById('versionNoteBox');
  if (vNote) {
    vNote.innerHTML = isV2
      ? '<strong>当前模式：🛡️ 专家防呆安全版（默认推荐）</strong> — 采用“墙面/地面/毛巾物理卡尺”防呆法，零失误门槛，极度适合独自一拖二起步！所有打卡数据与旧版 100% 互通。'
      : '<strong>当前模式：💪 经典进阶旧版</strong> — 包含完整死虫式、鸟狗式、YWTL 与 1kg 哑铃塑形。如果觉得部分动作偏难或容易代偿，随时可一键切回「🛡️ 专家防呆安全版」！';
  }
  const durBadge = document.getElementById('planDurationBadge');
  if (durBadge) durBadge.textContent = isV2 ? '每天 5~12 分钟（可拆分）' : '每天约 20 分钟';
  const libTitle = document.getElementById('libraryTitle');
  if (libTitle) libTitle.textContent = isV2 ? '📚 专家防呆 6 大核心动作库' : '📚 经典进阶 9 大动作库';

  const pCard = document.getElementById('principlesCard');
  if (pCard && window.DATA_V2) {
    pCard.innerHTML = `
      <div class="card-head">
        <div class="card-title">🏛️ 循证康复底层哲学（Jull & McGill 体系）</div>
        <span class="badge badge-green">专家级标准</span>
      </div>
      ${DATA_V2.principles.map(p => `<div style="padding:8px 10px; border-radius:10px; background:var(--bg); margin-bottom:7px; font-size:13px;"><strong style="color:var(--primary-dark);">${p.title}</strong><div style="margin-top:2px; color:var(--text);">${p.desc}</div></div>`).join('')}
    `;
  }

  document.getElementById('weekOverview').innerHTML = WEEK_ORDER.map(d => {
    const p = activeSched[d];
    return `<div style="display:flex; justify-content:space-between; gap:10px; padding:8px 0; border-bottom:1px solid var(--border);">
      <strong style="width:42px; color:var(--primary);">${p.dow}</strong>
      <span style="flex:1;"><strong>${p.title}</strong><br/><span style="font-size:12px; color:var(--muted);">${p.list.length ? p.list.map(i => findExerciseById(i).name.split('（')[0].split(' (')[0]).join(' → ') : '充分休息修复'}</span></span>
    </div>`;
  }).join('');

  document.getElementById('allExerciseLibrary').innerHTML = Object.values(activeExMap).map((ex, idx) => `
    <div style="padding:12px 0; border-bottom:1px solid var(--border);">
      <div style="font-weight:700; font-size:14.5px;">${idx + 1}. ${ex.name}</div>
      <div style="font-size:12px; color:var(--muted); margin:2px 0 6px;">靶向：${ex.target} ｜ 处方：${ex.sets}组 · ${ex.reps}</div>
      ${ex.caliper ? `<div style="font-size:12.5px; padding:6px 9px; border-radius:8px; background:var(--primary-light); color:var(--primary-dark); margin-bottom:6px;"><strong>📏 物理卡尺：</strong>${ex.caliper}</div>` : ''}
      <div style="font-size:12.5px; margin-bottom:6px;">${ex.tip}</div>
      ${ex.upgradeRule ? `<div style="font-size:12px; color:#8d5210; margin-bottom:7px;"><strong>🎯 2~4周进阶旧版达标标准：</strong>${ex.upgradeRule}</div>` : ''}
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        ${ex.videos.map(v => `<a class="btn" href="${v.url}" target="_blank" rel="noopener">🎬 ${v.label}</a>`).join('')}
      </div>
    </div>
  `).join('');

  const rfCard = document.getElementById('redFlagsCard');
  if (rfCard && window.DATA_V2) {
    rfCard.innerHTML = `
      <div class="card-head">
        <div class="card-title" style="color:var(--danger);">⚠️ 居家康复安全红旗警示（Red Flags）</div>
        <span class="badge badge-red">出现立刻就医</span>
      </div>
      <ul style="margin:0; padding-left:18px; font-size:13px; color:var(--text); line-height:1.6;">
        ${DATA_V2.redFlagsGuide.map(item => `<li style="margin-bottom:4px;">${item}</li>`).join('')}
      </ul>
    `;
  }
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
      <div>颈腰舒适度：<strong>${log.score} / 10 分</strong> ｜ 护脊习惯：${log.habitsCount || 0}/${HABITS.length}</div>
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
  navigator.serviceWorker.register('./sw.js?v=16').then(reg => {
    reg.update();
  }).catch(() => {});
  let swReloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!swReloaded) { swReloaded = true; location.reload(); }
  });
}

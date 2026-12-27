// ================== 百科 / 黑话图解 / 24小时护脊 / 姿态纠姿镜与动作自检 ==================
window.GuideModule = (function () {
  // 6 大核心康复黑话：大白话 + 形象比喻 + ✅/❌ 对比矢量图解
  const GLOSSARY = [
    {
      term: '什么叫「沉肩」？',
      metaphor: '想象双手各提着一桶 5 斤重的水，肩膀顺着重力往裤兜方向自然下沉，让“肩膀远离耳朵”。',
      check: '照镜子看：锁骨基本是平的，脖子显得修长；如果锁骨变成倒八字（V型），就是耸肩了！',
      svg: `<svg viewBox="0 0 320 115" style="width:100%;height:auto;display:block;">
        <rect x="0" y="0" width="154" height="115" rx="10" fill="#fdecec"/>
        <rect x="166" y="0" width="154" height="115" rx="10" fill="#e3f3ed"/>
        <text x="77" y="18" text-anchor="middle" fill="#d94646" font-size="11" font-weight="700">❌ 耸肩（伤颈椎）</text>
        <text x="243" y="18" text-anchor="middle" fill="#215d4b" font-size="11" font-weight="700">✅ 沉肩（远离耳朵）</text>
        <!-- 错误：耸肩 -->
        <circle cx="77" cy="46" r="14" fill="#fff" stroke="#d94646" stroke-width="2"/>
        <path d="M40,68 L62,56 L77,62 L92,56 L114,68 L110,104 L44,104 Z" fill="#fff" stroke="#d94646" stroke-width="2"/>
        <path d="M52,72 L52,58 M102,72 L102,58" stroke="#d94646" stroke-width="2" marker-end="url(#arrR)"/>
        <text x="77" y="96" text-anchor="middle" fill="#d94646" font-size="10">肩膀顶到耳朵边，脖子缩没了</text>
        <!-- 正确：沉肩 -->
        <circle cx="243" cy="40" r="14" fill="#fff" stroke="#2f7d65" stroke-width="2"/>
        <line x1="237" y1="54" x2="237" y2="66" stroke="#2f7d65" stroke-width="2"/>
        <line x1="249" y1="54" x2="249" y2="66" stroke="#2f7d65" stroke-width="2"/>
        <path d="M204,74 L237,66 L249,66 L282,74 L276,104 L210,104 Z" fill="#fff" stroke="#2f7d65" stroke-width="2"/>
        <path d="M214,62 L214,76 M272,62 L272,76" stroke="#2f7d65" stroke-width="2"/>
        <text x="243" y="96" text-anchor="middle" fill="#215d4b" font-size="10">肩膀下沉，脖子舒展修长</text>
      </svg>`
    },
    {
      term: '什么叫「不要塌腰」？',
      metaphor: '塌腰就是肚子往前顶、屁股往后撅、后腰向里凹出一个大坑。防塌腰 = 轻轻收紧小腹 30%（像防别人轻戳肚子），把往前顶的肋骨收回来。',
      check: '仰卧时手摸腰底：塞进整个拳头 = 塌腰；只留几张纸的极微缝隙 = 完美！',
      svg: `<svg viewBox="0 0 320 115" style="width:100%;height:auto;display:block;">
        <rect x="0" y="0" width="154" height="115" rx="10" fill="#fdecec"/>
        <rect x="166" y="0" width="154" height="115" rx="10" fill="#e3f3ed"/>
        <text x="77" y="18" text-anchor="middle" fill="#d94646" font-size="11" font-weight="700">❌ 塌腰（夹伤 L5-S1）</text>
        <text x="243" y="18" text-anchor="middle" fill="#215d4b" font-size="11" font-weight="700">✅ 核心微收（脊柱平直）</text>
        <!-- 错误：四足塌腰 -->
        <line x1="18" y1="95" x2="136" y2="95" stroke="#e2b4b4" stroke-width="2"/>
        <circle cx="38" cy="48" r="9" fill="#fff" stroke="#d94646" stroke-width="2"/>
        <path d="M46,52 Q78,80 112,50" fill="none" stroke="#d94646" stroke-width="4" stroke-linecap="round"/>
        <line x1="50" y1="56" x2="48" y2="94" stroke="#d94646" stroke-width="2.5"/>
        <line x1="110" y1="54" x2="112" y2="94" stroke="#d94646" stroke-width="2.5"/>
        <text x="77" y="109" text-anchor="middle" fill="#d94646" font-size="10">腰像吊床往下掉，后腰折成大坑</text>
        <!-- 正确：平直 -->
        <line x1="184" y1="95" x2="302" y2="95" stroke="#a6d6c3" stroke-width="2"/>
        <circle cx="204" cy="52" r="9" fill="#fff" stroke="#2f7d65" stroke-width="2"/>
        <path d="M213,52 L278,52" fill="none" stroke="#2f7d65" stroke-width="4" stroke-linecap="round"/>
        <line x1="216" y1="54" x2="216" y2="94" stroke="#2f7d65" stroke-width="2.5"/>
        <line x1="276" y1="54" x2="276" y2="94" stroke="#2f7d65" stroke-width="2.5"/>
        <text x="243" y="109" text-anchor="middle" fill="#215d4b" font-size="10">腹部微绷，后背平得能放一杯水</text>
      </svg>`
    },
    {
      term: '什么叫「水平收下巴」（不是低头！）？',
      metaphor: '想象下巴像一个抽屉，**水平往后推回原位**（轻轻挤出一点双下巴），同时头顶像有根线轻轻往上提，眼睛始终平视正前方！',
      check: '只用 20%~30% 的轻柔力气，手指轻摸脖子前面表层肌肉必须是软的。',
      svg: `<svg viewBox="0 0 320 115" style="width:100%;height:auto;display:block;">
        <rect x="0" y="0" width="154" height="115" rx="10" fill="#fdecec"/>
        <rect x="166" y="0" width="154" height="115" rx="10" fill="#e3f3ed"/>
        <text x="77" y="18" text-anchor="middle" fill="#d94646" font-size="11" font-weight="700">❌ 低头看胸口 / 探颈</text>
        <text x="243" y="18" text-anchor="middle" fill="#215d4b" font-size="11" font-weight="700">✅ 下巴像抽屉水平后推</text>
        <!-- 错误：探头低头 -->
        <line x1="62" y1="30" x2="62" y2="96" stroke="#e2b4b4" stroke-dasharray="3 3" stroke-width="1.5"/>
        <path d="M62,96 L72,66 L86,52" fill="none" stroke="#d94646" stroke-width="4" stroke-linecap="round"/>
        <circle cx="94" cy="48" r="14" fill="#fff" stroke="#d94646" stroke-width="2"/>
        <path d="M106,52 L116,62" stroke="#d94646" stroke-width="2"/>
        <text x="77" y="109" text-anchor="middle" fill="#d94646" font-size="10">耳朵跑到肩膀前面，低头压迫C4-C7</text>
        <!-- 正确：水平后缩 -->
        <line x1="238" y1="26" x2="238" y2="96" stroke="#2f7d65" stroke-dasharray="3 3" stroke-width="1.5"/>
        <path d="M238,96 L238,60" fill="none" stroke="#2f7d65" stroke-width="4" stroke-linecap="round"/>
        <circle cx="238" cy="44" r="14" fill="#fff" stroke="#2f7d65" stroke-width="2"/>
        <path d="M266,48 L254,48" stroke="#2f7d65" stroke-width="2.5"/>
        <text x="243" y="109" text-anchor="middle" fill="#215d4b" font-size="10">耳朵回到肩膀正上方，平视前方</text>
      </svg>`
    },
    {
      term: '什么叫「夹紧肩胛骨」？',
      metaphor: '想象两块肩胛骨中间（穿内衣后扣带的正中间）夹着一支铅笔，发力时先把肩膀往下沉，再把两块肩胛骨向脊柱中间轻轻靠拢“夹住铅笔”。',
      check: '练对时，后背正中热乎乎发酸；绝不是靠脖子使劲往上提。',
      svg: `<svg viewBox="0 0 320 115" style="width:100%;height:auto;display:block;">
        <rect x="0" y="0" width="154" height="115" rx="10" fill="#fdecec"/>
        <rect x="166" y="0" width="154" height="115" rx="10" fill="#e3f3ed"/>
        <text x="77" y="18" text-anchor="middle" fill="#d94646" font-size="11" font-weight="700">❌ 圆肩前扣（肩胛骨散开）</text>
        <text x="243" y="18" text-anchor="middle" fill="#215d4b" font-size="11" font-weight="700">✅ 沉肩夹背（中间夹铅笔）</text>
        <!-- 错误：肩胛骨外移 -->
        <path d="M40,34 L114,34 L106,94 L48,94 Z" fill="#fff" stroke="#d94646" stroke-width="1.5"/>
        <line x1="77" y1="34" x2="77" y2="94" stroke="#e2b4b4" stroke-dasharray="3 3" stroke-width="1.5"/>
        <path d="M48,44 L62,48 L54,78 Z" fill="#fca5a5" stroke="#d94646" stroke-width="1.5"/>
        <path d="M106,44 L92,48 L100,78 Z" fill="#fca5a5" stroke="#d94646" stroke-width="1.5"/>
        <path d="M64,60 L54,60 M90,60 L100,60" stroke="#d94646" stroke-width="2"/>
        <text x="77" y="108" text-anchor="middle" fill="#d94646" font-size="10">两块肩胛骨向两侧滑开，脖子代偿</text>
        <!-- 正确：肩胛骨向中线靠拢 -->
        <path d="M206,34 L280,34 L272,94 L214,94 Z" fill="#fff" stroke="#2f7d65" stroke-width="1.5"/>
        <line x1="243" y1="36" x2="243" y2="88" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
        <path d="M222,48 L238,50 L232,80 Z" fill="#6ee7b7" stroke="#2f7d65" stroke-width="1.5"/>
        <path d="M264,48 L248,50 L254,80 Z" fill="#6ee7b7" stroke="#2f7d65" stroke-width="1.5"/>
        <path d="M214,62 L226,62 M272,62 L260,62" stroke="#2f7d65" stroke-width="2"/>
        <text x="243" y="108" text-anchor="middle" fill="#215d4b" font-size="10">想象中间夹住黄铅笔，后背酸热</text>
      </svg>`
    },
    {
      term: '什么叫「屈髋不弯腰」（搬东西/做划船必学）？',
      metaphor: '弯腰俯身时，**把后背当成一块笔直的铁板不动**，把屁股像关车门一样**水平往后顶出去**，折叠的是大腿根（腹股沟），而不是弯折后腰！',
      check: '扶椅划船、洗脸刷牙、捡地上东西全用这招，L5-S1 椎间盘压力直降 70%！',
      svg: `<svg viewBox="0 0 320 120" style="width:100%;height:auto;display:block;">
        <rect x="0" y="0" width="154" height="120" rx="10" fill="#fdecec"/>
        <rect x="166" y="0" width="154" height="120" rx="10" fill="#e3f3ed"/>
        <text x="77" y="18" text-anchor="middle" fill="#d94646" font-size="11" font-weight="700">❌ 直腿弯腰（腰折成弓）</text>
        <text x="243" y="18" text-anchor="middle" fill="#215d4b" font-size="11" font-weight="700">✅ 屈髋挺背（屁股后推）</text>
        <!-- 错误：弓腰直腿 -->
        <line x1="66" y1="104" x2="66" y2="62" stroke="#d94646" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M66,62 Q76,34 108,52" fill="none" stroke="#d94646" stroke-width="4" stroke-linecap="round"/>
        <circle cx="114" cy="58" r="8" fill="#fff" stroke="#d94646" stroke-width="2"/>
        <line x1="106" y1="62" x2="106" y2="96" stroke="#d94646" stroke-width="2"/>
        <text x="77" y="114" text-anchor="middle" fill="#d94646" font-size="10">压力全压在弯曲的 L5-S1 上</text>
        <!-- 正确：微屈膝+挺直后背 -->
        <path d="M234,104 L238,82 L222,64" fill="none" stroke="#2f7d65" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="222" y1="64" x2="266" y2="42" stroke="#2f7d65" stroke-width="4" stroke-linecap="round"/>
        <circle cx="274" cy="38" r="8" fill="#fff" stroke="#2f7d65" stroke-width="2"/>
        <path d="M214,64 L198,64" stroke="#2f7d65" stroke-width="2"/>
        <text x="243" y="114" text-anchor="middle" fill="#215d4b" font-size="10">后背如铁板，屁股向后推关门</text>
      </svg>`
    },
    {
      term: '什么叫「脊柱中立位」（你的腰椎专属要点）？',
      metaphor: '既不“塌腰撅屁股”，也不要“弓背卷尾骨把腰死命压平”。保持腰椎像站直时那样自然舒适的微弧度，再用腹部 360° 轻轻包紧固定它。',
      check: '你的腰椎报告是“生理弯曲变直”，最忌讳平时弓腰葛优躺或练核心时过度卷腰。'
    }
  ];

  // 24 小时护脊生活百科（一拖二宝妈专属置顶 + 坐姿 + 睡姿 + 日常 + 应急）
  const DAILY_GUIDES = [
    {
      id: 'mom_baby', icon: '👶', title: '一拖二宝妈护脊指南（9月男宝 + 4岁大宝）', badge: '152cm 专属保命',
      svg: `<svg viewBox="0 0 320 132" style="width:100%;height:auto;display:block;margin-bottom:8px;">
        <rect x="0" y="0" width="154" height="132" rx="10" fill="#fdecec"/>
        <rect x="166" y="0" width="154" height="132" rx="10" fill="#e3f3ed"/>
        <text x="77" y="17" text-anchor="middle" fill="#d94646" font-size="11" font-weight="700">❌ 弯腰捞娃 / 单侧顶胯</text>
        <text x="243" y="17" text-anchor="middle" fill="#215d4b" font-size="11" font-weight="700">✅ 屈膝贴胸抱 / 用腰凳</text>
        <!-- 错误：弯腰直腿抱地垫上的娃 -->
        <line x1="44" y1="112" x2="44" y2="70" stroke="#d94646" stroke-width="3.5"/>
        <path d="M44,70 Q58,42 92,62" fill="none" stroke="#d94646" stroke-width="4" stroke-linecap="round"/>
        <circle cx="99" cy="66" r="8" fill="#fff" stroke="#d94646" stroke-width="2"/>
        <line x1="90" y1="68" x2="104" y2="96" stroke="#d94646" stroke-width="2.5"/>
        <circle cx="114" cy="98" r="9" fill="#fca5a5" stroke="#d94646" stroke-width="1.5"/>
        <text x="114" y="101" text-anchor="middle" fill="#7f1d1d" font-size="8" font-weight="700">娃</text>
        <text x="77" y="125" text-anchor="middle" fill="#d94646" font-size="9.5">20斤娃+远杠杆 = 爆压L5-S1</text>
        <!-- 正确：蹲下贴胸 + 腰凳 -->
        <path d="M222,112 L236,92 L218,78" fill="none" stroke="#2f7d65" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="218" y1="78" x2="226" y2="44" stroke="#2f7d65" stroke-width="4" stroke-linecap="round"/>
        <circle cx="228" cy="34" r="8" fill="#fff" stroke="#2f7d65" stroke-width="2"/>
        <!-- 腰凳支撑块 -->
        <rect x="226" y="68" width="22" height="10" rx="3" fill="#fbbf24"/>
        <circle cx="242" cy="56" r="10" fill="#6ee7b7" stroke="#2f7d65" stroke-width="1.5"/>
        <text x="242" y="59" text-anchor="middle" fill="#14532d" font-size="8.5" font-weight="700">娃</text>
        <text x="243" y="125" text-anchor="middle" fill="#215d4b" font-size="9.5">屈膝发力+娃贴胸口+腰凳分压</text>
      </svg>
      <svg viewBox="0 0 320 116" style="width:100%;height:auto;display:block;margin-bottom:8px;">
        <rect x="0" y="0" width="154" height="116" rx="10" fill="#fdecec"/>
        <rect x="166" y="0" width="154" height="116" rx="10" fill="#e3f3ed"/>
        <text x="77" y="17" text-anchor="middle" fill="#d94646" font-size="11" font-weight="700">❌ 低头喂奶 / 悬空换尿布</text>
        <text x="243" y="17" text-anchor="middle" fill="#215d4b" font-size="11" font-weight="700">✅ 哺乳枕垫高 / 坐着操作</text>
        <!-- 错误 -->
        <path d="M46,94 L46,56 Q56,42 74,48" fill="none" stroke="#d94646" stroke-width="4" stroke-linecap="round"/>
        <circle cx="82" cy="54" r="9" fill="#fff" stroke="#d94646" stroke-width="2"/>
        <ellipse cx="86" cy="82" rx="18" ry="8" fill="#fca5a5"/>
        <text x="77" y="109" text-anchor="middle" fill="#d94646" font-size="9.5">低头45°盯娃半小时，C4-C7剧痛</text>
        <!-- 正确 -->
        <rect x="196" y="42" width="12" height="54" rx="4" fill="#a7f3d0"/>
        <line x1="216" y1="94" x2="216" y2="48" stroke="#2f7d65" stroke-width="4" stroke-linecap="round"/>
        <circle cx="216" cy="36" r="9" fill="#fff" stroke="#2f7d65" stroke-width="2"/>
        <rect x="224" y="68" width="38" height="16" rx="6" fill="#fbbf24"/>
        <ellipse cx="243" cy="62" rx="16" ry="7" fill="#6ee7b7"/>
        <text x="243" y="109" text-anchor="middle" fill="#215d4b" font-size="9.5">背靠大枕+哺乳枕把娃垫高到胸口</text>
      </svg>`,
      points: [
        '<strong>抱 9 个月男宝（约 20 斤，占你体重 1/5）</strong>：绝不直腿弯腰从地垫/婴儿床捞娃！一定要<strong>先屈膝蹲下（或单膝跪地）→ 把娃紧紧贴近胸口 → 收小腹靠大腿发力站起</strong>。',
        '<strong>严禁单侧“顶胯抱”</strong>：把宝宝架在一侧胯骨上会让骨盆歪斜、直接挤伤 L5-S1！尽量<strong>双臂对称抱</strong>，或果断用<strong>带宽厚护腰的腰凳 / 双肩背带</strong>把重量分摊到骨盆上。',
        '<strong>换尿布 & 喂奶防颈痛</strong>：换尿布务必在齐腰高台面，或在床边<strong>单膝跪着/坐着换</strong>，绝不弯腰 45° 悬空！喂奶/哄睡用<strong>哺乳枕把娃垫高到胸口</strong>，背靠稳椅背，绝不低头死盯 30 分钟。',
        '<strong>带 4 岁大宝巧省力</strong>：大宝要抱时，<strong>坐下来让她坐你腿上抱</strong>，绝不站着抱大宝；给大宝洗头、穿鞋、梳头时，自己<strong>坐小板凳平视操作</strong>，并多让 4 岁姐姐当“小帮手”一起收玩具！'
      ]
    },
    {
      id: 'mom_housework', icon: '🧹', title: '152cm 娇小身材做家务避坑（防仰头/防弯腰）', badge: '家务护脊',
      svg: `<svg viewBox="0 0 320 132" style="width:100%;height:auto;display:block;margin-bottom:8px;">
        <rect x="0" y="0" width="154" height="132" rx="10" fill="#fdecec"/>
        <rect x="166" y="0" width="154" height="132" rx="10" fill="#e3f3ed"/>
        <text x="77" y="17" text-anchor="middle" fill="#d94646" font-size="11" font-weight="700">❌ 152cm 踮脚仰头晾高衣</text>
        <text x="243" y="17" text-anchor="middle" fill="#215d4b" font-size="11" font-weight="700">✅ 摇低衣架 + 洗碗踩矮踏</text>
        <!-- 错误：高衣架+仰头 -->
        <line x1="22" y1="30" x2="132" y2="30" stroke="#d94646" stroke-width="2.5"/>
        <circle cx="70" cy="54" r="9" fill="#fff" stroke="#d94646" stroke-width="2"/>
        <path d="M68,64 Q60,82 70,96 L68,114" fill="none" stroke="#d94646" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="72" y1="68" x2="96" y2="32" stroke="#d94646" stroke-width="2.5"/>
        <text x="77" y="125" text-anchor="middle" fill="#d94646" font-size="9.5">脖子后仰卡死狭窄椎管，极易头晕</text>
        <!-- 正确：衣架降到胸口 + 脚下小矮凳 -->
        <line x1="184" y1="64" x2="298" y2="64" stroke="#2f7d65" stroke-width="2.5"/>
        <circle cx="222" cy="46" r="9" fill="#fff" stroke="#2f7d65" stroke-width="2"/>
        <line x1="222" y1="56" x2="222" y2="94" stroke="#2f7d65" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="222" y1="66" x2="254" y2="66" stroke="#2f7d65" stroke-width="2.5"/>
        <line x1="222" y1="94" x2="216" y2="114" stroke="#2f7d65" stroke-width="3"/>
        <line x1="222" y1="94" x2="238" y2="104" stroke="#2f7d65" stroke-width="3"/>
        <rect x="234" y="104" width="22" height="10" rx="2" fill="#fbbf24"/>
        <text x="243" y="125" text-anchor="middle" fill="#215d4b" font-size="9.5">衣架摇到胸口平视+单脚轮踩矮踏</text>
      </svg>`,
      points: [
        '<strong>晾衣服（152cm 头号颈椎杀手！）</strong>：踮脚仰头挂高处衣服会直接挤压你本就略狭窄的 C4-C7 椎管！<strong>务必把晾衣架摇降到胸口高度再挂</strong>，或用长柄撑衣杆/稳固矮凳，<strong>严禁仰头晾衣</strong>！',
        '<strong>做饭 & 洗碗防耸肩/腰痛</strong>：台面偏高时注意<strong>沉肩、手肘贴近身体</strong>切菜洗碗；脚下放个小矮脚踏（约10cm高），<strong>左右脚轮流踩上去</strong>，能瞬间卸掉 L5-S1 一半压力！',
        '<strong>拖地 & 收满地玩具</strong>：用<strong>长柄免手洗拖把</strong>（挺直腰拖，绝不弯腰擦地）；收地垫上的玩具时<strong>直接坐地上或坐小板凳</strong>收，绝不反复弯腰捡几十次。',
        '<strong>拎菜 & 抱重物</strong>：买菜用拉杆小推车，或者左右手平均分摊重量；拿低处重物一律<strong>屈膝蹲下贴身抱起</strong>。'
      ]
    },
    {
      id: 'sit', icon: '🪑', title: '正确坐姿全图解（办公/休息看手机）', badge: '防复发关键',
      svg: `<svg viewBox="0 0 320 135" style="width:100%;height:auto;display:block;margin-bottom:8px;">
        <rect x="0" y="0" width="154" height="135" rx="10" fill="#fdecec"/>
        <rect x="166" y="0" width="154" height="135" rx="10" fill="#e3f3ed"/>
        <text x="77" y="17" text-anchor="middle" fill="#d94646" font-size="11" font-weight="700">❌ 常见伤脊坐姿</text>
        <text x="243" y="17" text-anchor="middle" fill="#215d4b" font-size="11" font-weight="700">✅ 黄金护脊坐姿</text>
        <!-- 错误：低头弓背葛优躺 -->
        <rect x="96" y="66" width="44" height="4" fill="#d94646" opacity="0.5"/>
        <rect x="114" y="46" width="22" height="18" rx="2" fill="#fff" stroke="#d94646" stroke-width="1.5"/>
        <path d="M36,102 Q42,68 78,48" fill="none" stroke="#d94646" stroke-width="4" stroke-linecap="round"/>
        <circle cx="84" cy="40" r="10" fill="#fff" stroke="#d94646" stroke-width="2"/>
        <path d="M36,102 L78,102 L84,124" fill="none" stroke="#d94646" stroke-width="3"/>
        <text x="77" y="128" text-anchor="middle" fill="#d94646" font-size="9.5">头前探+腰悬空弓成C字</text>
        <!-- 正确：平视+垫腰+90度 -->
        <rect x="262" y="68" width="44" height="4" fill="#2f7d65" opacity="0.5"/>
        <rect x="280" y="34" width="22" height="22" rx="2" fill="#fff" stroke="#2f7d65" stroke-width="1.5"/>
        <line x1="230" y1="40" x2="280" y2="40" stroke="#2f7d65" stroke-dasharray="3 2" stroke-width="1.2"/>
        <!-- 腰靠 -->
        <ellipse cx="212" cy="86" rx="5" ry="11" fill="#fbbf24"/>
        <path d="M220,100 L220,52" fill="none" stroke="#2f7d65" stroke-width="4" stroke-linecap="round"/>
        <circle cx="220" cy="40" r="10" fill="#fff" stroke="#2f7d65" stroke-width="2"/>
        <path d="M220,64 L236,74 L264,74" fill="none" stroke="#2f7d65" stroke-width="2.5"/>
        <path d="M220,100 L256,100 L256,124" fill="none" stroke="#2f7d65" stroke-width="3"/>
        <text x="243" y="128" text-anchor="middle" fill="#215d4b" font-size="9.5">眼平视+腰垫靠垫+脚踩实</text>
      </svg>`,
      points: [
        '<strong>屏幕高度</strong>：用增高架/书本把电脑屏幕上沿垫到<strong>与眼睛齐平</strong>，彻底告别低头。',
        '<strong>腰后支撑（重中之重）</strong>：屁股坐满椅面靠紧椅背，在<strong>后腰凹陷处垫一个小腰靠</strong>，维持腰椎自然生理前凸，严禁半躺葛优坐！',
        '<strong>手臂支撑</strong>：手肘自然垂落呈 90°~100°，小臂搭在桌面或扶手上（手臂悬空会一直往下拽斜方肌诱发颈痛）。',
        '<strong>双脚平踩</strong>：双脚平踩地面（别翘二郎腿！翘腿会让骨盆歪斜直接扭转 L5-S1），每 40 分钟起身走 2 分钟。'
      ]
    },
    {
      id: 'sleep', icon: '🛏️', title: '睡姿与枕头摆放（每天 8 小时修复）', badge: '零成本护脊',
      svg: `<svg viewBox="0 0 320 120" style="width:100%;height:auto;display:block;margin-bottom:8px;">
        <rect x="0" y="0" width="154" height="120" rx="10" fill="#e3f3ed"/>
        <rect x="166" y="0" width="154" height="120" rx="10" fill="#e3f3ed"/>
        <text x="77" y="17" text-anchor="middle" fill="#215d4b" font-size="11" font-weight="700">✅ 仰睡：垫颈窝 + 膝下垫枕</text>
        <text x="243" y="17" text-anchor="middle" fill="#215d4b" font-size="11" font-weight="700">✅ 侧睡：等肩宽 + 双膝夹枕</text>
        <!-- 仰睡床面 -->
        <line x1="12" y1="94" x2="142" y2="94" stroke="#2f7d65" stroke-width="2"/>
        <!-- 颈枕 -->
        <ellipse cx="36" cy="88" rx="12" ry="6" fill="#fbbf24"/>
        <!-- 膝下薄枕 -->
        <ellipse cx="106" cy="88" rx="14" ry="6" fill="#fbbf24"/>
        <circle cx="28" cy="76" r="8" fill="#fff" stroke="#2f7d65" stroke-width="2"/>
        <path d="M36,80 L84,84 L106,76 L132,90" fill="none" stroke="#2f7d65" stroke-width="3.5" stroke-linecap="round"/>
        <text x="77" y="110" text-anchor="middle" fill="#215d4b" font-size="9.5">黄枕填满颈窝与膝下，L5-S1全卸压</text>
        <!-- 侧睡床面 -->
        <line x1="178" y1="94" x2="308" y2="94" stroke="#2f7d65" stroke-width="2"/>
        <rect x="184" y="78" width="22" height="15" rx="4" fill="#fbbf24"/>
        <circle cx="196" cy="70" r="8" fill="#fff" stroke="#2f7d65" stroke-width="2"/>
        <line x1="204" y1="70" x2="262" y2="72" stroke="#2f7d65" stroke-width="3.5" stroke-linecap="round"/>
        <!-- 双膝夹枕 -->
        <ellipse cx="282" cy="76" rx="10" ry="7" fill="#fbbf24"/>
        <line x1="262" y1="72" x2="294" y2="86" stroke="#2f7d65" stroke-width="3"/>
        <text x="243" y="110" text-anchor="middle" fill="#215d4b" font-size="9.5">头颈成直线+双膝夹枕防腰椎扭转</text>
      </svg>`,
      points: [
        '<strong>仰睡（最推荐）</strong>：枕头要垫在<strong>脖子后方凹陷处</strong>（不是只垫后脑勺！），压实后高度约一拳，保证下巴不仰不压；<strong>膝盖下方垫一个薄枕/卷起的毯子</strong>，L5-S1 压力瞬间减半！',
        '<strong>侧睡</strong>：枕头高度等于<strong>一侧肩膀的宽度</strong>（头颈与脊柱成一条水平直线）；<strong>双膝之间夹一个枕头</strong>，防止上方腿滑落带动腰椎扭转。',
        '<strong>严禁趴睡</strong>：趴睡整晚扭着脖子、塌着腰，对 C4-C7 和 L5-S1 都是双重暴击。'
      ]
    },
    {
      id: 'life', icon: '📦', title: '日常动作避坑（捡东西 / 洗脸 / 刷手机）', badge: '防意外复发',
      points: [
        '<strong>捡东西/搬快递</strong>：绝不直腿弯腰去够！一定要<strong>屈膝蹲下去、保持后背挺直</strong>，把重物贴近身体再靠腿部力量站起。',
        '<strong>刷牙洗脸</strong>：不要躬着腰悬空凑向水池，可以<strong>微屈膝、一手撑在洗手台面上</strong>分担腰部重量。',
        '<strong>刷手机</strong>：手肘夹紧身体或靠在胸前抱枕上，把手机举高到胸口以上，不要低头 45° 看手机。'
      ]
    },
    {
      id: 'sos', icon: '🚨', title: '万一突发落枕 / 颈腰发僵怎么应急？', badge: '安全锦囊',
      points: [
        '<strong>立刻减量</strong>：暂停哑铃、YWTL 和死虫式，只保留极轻柔的仰卧放松与腹式呼吸。',
        '<strong>温热敷 vs 冰敷</strong>：如果只是受凉/久坐后的肌肉僵硬酸痛，用 40℃ 左右热毛巾/热敷贴敷 15 分钟促进循环；如果是刚扭伤红肿剧痛，前 24~48 小时先冰敷。',
        '<strong>何时立刻就医</strong>：出现持续手臂/手指麻木、拿东西无力掉落、下肢放射性串痛、走路踩棉花感或剧烈头晕，请直接去三甲医院<strong>康复医学科或脊柱外科</strong>就诊。'
      ]
    }
  ];

  // 动作自检诊断问卷数据
  const SELF_CHECKS = {
    2: {
      name: '仰卧/靠墙收下巴',
      qs: [
        { q: '做的时候，用手指轻摸脖子前面表层肌肉，感觉是？', ok: '软软的，发力感在喉咙后方深处', bad: '硬邦邦绷紧，或像在做低头看胸口' },
        { q: '做完后，后颈和头部的感觉是？', ok: '后脑勺有微微拉长、放松的感觉', bad: '头晕、后颈更僵硬或挤得喘不过气' },
        { q: '视线方向是否始终保持平视？', ok: '是，眼睛一直水平看正前方/天花板', bad: '不是，眼睛跟着往下看或往上翻' }
      ],
      fix: '请把发力力度直接减半（只用 20%~30% 的轻柔力道），平躺屈膝做，想象头顶往远处轻轻拉长，绝不要用力挤双下巴！'
    },
    3: {
      name: 'YWTL 肩胛稳定',
      qs: [
        { q: '练完一组，最先发酸发烫的位置是？', ok: '两块肩胛骨中间（穿内衣后扣带附近）', bad: '脖子两侧连着肩膀最顶端（红色上斜方肌）' },
        { q: '俯卧做的时候，你的头和胸口位置是？', ok: '额头轻贴毛巾，胸口不离地，只抬手臂', bad: '抬头看前面，或胸口抬得很高像小燕飞' },
        { q: '做 Y 字（双臂上举）时，肩膀有没有顶向耳朵？', ok: '没有，全程沉肩远离耳朵', bad: '有明显耸肩感，感觉脖子很紧' }
      ],
      fix: '立刻降低手臂抬起高度！前 2 周若做 Y 字脖子紧，先直接跳过 Y 只练 T 和 W；俯卧时额头务必贴在毛巾上不要抬头！'
    },
    4: {
      name: '死虫式 (Dead Bug)',
      qs: [
        { q: '伸直腿往下放时，你后腰底下的变化是？', ok: '腰椎稳稳锁住不动，腹部深层发酸发烫', bad: '腰明显拱起离开地面，或感觉腰酸' },
        { q: '下放手脚时，你的呼吸节奏是？', ok: '呼气时缓慢伸展，不憋气', bad: '全程憋气，或者肚子往上鼓包' },
        { q: '腿伸直的幅度是否轻松可控？', ok: '完全可控，下放很慢很稳', bad: '腿一伸直腰就晃，全靠惯性快速甩回' }
      ],
      fix: '请立刻退阶为「屈膝脚后跟轻点地」版本（不要把腿完全蹬直！），呼气时把核心微绷紧锁住腰椎，宁可幅度小一半也要 100% 稳住！'
    },
    5: {
      name: '鸟狗式 (Bird Dog)',
      qs: [
        { q: '伸出对侧手和腿时，你的腰和骨盆状态是？', ok: '像端着一杯水一样平直稳住，不塌不晃', bad: '手脚抬太高导致后腰塌下去，或屁股歪向一边' },
        { q: '头部和视线朝向哪里？', ok: '看两手前方垫子，头和背成一条直线', bad: '抬头往前看镜子/手机，后颈挤出褶皱' },
        { q: '发力最明显的感觉在哪儿？', ok: '腹部深层、腰背深层和屁股微微收紧', bad: '手腕痛、肩膀耸起或后腰刺痛' }
      ],
      fix: '记住口诀：“向远方拉长，而不是向上抬高！”手脚抬到与身体平齐即可，视线始终看垫子，手腕不舒服可在掌心下垫折叠毛巾。'
    },
    8: {
      name: '不腰酸版臀桥',
      qs: [
        { q: '顶起髋部后，最酸胀发紧的部位是？', ok: '整个屁股蛋（臀大肌）酸胀发紧', bad: '后腰发酸发紧，或者大腿后侧抽筋' },
        { q: '顶到最高点时，身体线条是什么形状？', ok: '肩-髋-膝成一条斜直线，肋骨不外翻', bad: '为了顶得很高，把肚子顶成一座反弓桥' },
        { q: '脚跟距离臀部的位置是否合适？', ok: '顶起时小腿基本垂直于地面', bad: '脚放太远（腿后侧发力）或太近（膝盖痛）' }
      ],
      fix: '不要盲目追求顶得高！顶到身体成一条直线就停住，把注意力全放在“屁股夹紧一张纸”上，肋骨往下收绝不反弓腰。'
    },
    6: {
      name: '1kg 哑铃单臂扶椅划船',
      qs: [
        { q: '拉起哑铃时，你觉得哪里在主导发力？', ok: '手肘向裤兜方向拉，中下背/腋下后侧收紧', bad: '手直接往上提，肩膀顶向耳朵（上斜方肌酸）' },
        { q: '整个过程中，腰和头颈的感觉是？', ok: '另一手稳稳撑住椅子，腰零负担，眼睛看斜下方', bad: '腰部悬空发酸，或抬头歪脖子看镜子' },
        { q: '下放哑铃的速度如何？', ok: '缓慢控制 3 秒下放，不晃动身体', bad: '自由落体甩下去，靠扭腰借力拉起' }
      ],
      fix: '把支撑手稳稳压在椅背/床沿上给腰卸压；想象“用手肘去撞后面的裤兜”，而不是用手腕去拎哑铃！'
    }
  };

  let camStream = null;
  let facingMode = 'user'; // user=前置自拍镜, environment=后置
  let gridMode = 'front';  // front=正面防耸肩, side=侧面防探头塌腰, mat=垫上水平脊柱线
  let activeSub = 'mirror'; // mirror | glossary | daily
  let currentCheckEx = 3;
  let checkAnswers = {};

  function render() {
    const root = document.getElementById('guideRoot');
    if (!root) return;
    root.innerHTML = `
      <div class="card" style="padding:10px;">
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:6px;">
          <button class="btn ${activeSub==='mirror'?'btn-primary':''}" onclick="GuideModule.setSub('mirror')">🪞 动作纠姿检测</button>
          <button class="btn ${activeSub==='glossary'?'btn-primary':''}" onclick="GuideModule.setSub('glossary')">📖 黑话图解词典</button>
          <button class="btn ${activeSub==='daily'?'btn-primary':''}" onclick="GuideModule.setSub('daily')">🪑 坐姿与24h护脊</button>
        </div>
      </div>
      <div id="guideSubBody"></div>
    `;
    renderSubBody();
  }

  function renderSubBody() {
    const body = document.getElementById('guideSubBody');
    if (!body) return;
    if (activeSub !== 'mirror') stopCamera();

    if (activeSub === 'mirror') {
      const exOpts = Object.keys(SELF_CHECKS).map(id =>
        `<button class="btn ${Number(id)===currentCheckEx?'btn-primary':''}" onclick="GuideModule.pickCheckEx(${id})">${SELF_CHECKS[id].name}</button>`
      ).join('');

      body.innerHTML = `
        <!-- 模块 1：实时隐私姿态校准镜 -->
        <div class="card">
          <div class="card-head">
            <div class="card-title">📷 实时姿态校准镜（纯本机隐私）</div>
            <span class="badge badge-green">不上传画面</span>
          </div>
          <p style="font-size:12.5px; color:var(--muted); margin:0 0 10px;">
            打开手机摄像头，画面上会自动叠加<strong>物理治疗师校准辅助线</strong>。对着绿线照一照，一眼就能看出自己有没有耸肩、探头或塌腰！
          </p>

          <div style="position:relative; width:100%; height:310px; border-radius:14px; overflow:hidden; background:#14201b; border:1px solid var(--border); display:flex; align-items:center; justify-content:center;">
            <video id="mirrorVideo" autoplay playsinline muted style="width:100%; height:100%; object-fit:cover; display:none;"></video>
            <div id="mirrorPlaceholder" style="text-align:center; color:#a3c4b5; padding:20px;">
              <div style="font-size:38px; margin-bottom:8px;">🪞</div>
              <div style="font-size:14px; font-weight:700; color:#fff;">点击下方按钮开启实时姿态校准镜</div>
              <div style="font-size:12px; margin-top:4px; opacity:0.85;">支持正面防耸肩线 · 侧面耳肩髋垂直线 · 垫上水平脊柱线</div>
            </div>
            <svg id="mirrorOverlay" viewBox="0 0 320 310" preserveAspectRatio="none" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;"></svg>
          </div>

          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:10px;">
            <button id="camToggleBtn" class="btn btn-primary" onclick="GuideModule.toggleCamera()">📷 开启摄像头纠姿</button>
            <button class="btn" onclick="GuideModule.flipCamera()">🔄 切换前后镜头</button>
            <button class="btn btn-amber" onclick="GuideModule.snapPhoto()">📸 抓拍动作存图</button>
          </div>

          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:6px; margin-top:8px;">
            <button class="btn ${gridMode==='front'?'btn-primary':''}" onclick="GuideModule.setGrid('front')">正面·防耸肩线</button>
            <button class="btn ${gridMode==='side'?'btn-primary':''}" onclick="GuideModule.setGrid('side')">侧面·耳肩垂直线</button>
            <button class="btn ${gridMode==='mat'?'btn-primary':''}" onclick="GuideModule.setGrid('mat')">垫上·水平脊柱线</button>
          </div>
          <div id="gridGuideText" style="margin-top:8px; padding:8px 10px; border-radius:10px; background:var(--bg); font-size:12px; color:var(--muted);"></div>
          <div id="snapResult" style="margin-top:8px;"></div>
        </div>

        <!-- 模块 2：10 秒发力感交互自检诊断 -->
        <div class="card">
          <div class="card-head">
            <div class="card-title">🩺 10 秒动作标准度自检诊断</div>
            <span class="badge badge-amber">无需开镜头</span>
          </div>
          <p style="font-size:12.5px; color:var(--muted); margin:0 0 8px;">选择你刚练完的动作，勾选 3 个真实体感，立刻判断有没有做标准：</p>
          <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:12px;">${exOpts}</div>
          <div id="selfCheckBox"></div>
        </div>
      `;
      drawOverlay();
      renderSelfCheck();
    } else if (activeSub === 'glossary') {
      body.innerHTML = GLOSSARY.map(g => `
        <div class="card">
          <div class="card-title" style="margin-bottom:8px; color:var(--primary-dark);">💡 ${g.term}</div>
          ${g.svg ? `<div style="margin-bottom:8px;">${g.svg}</div>` : ''}
          <p style="margin:0 0 6px; font-size:13.5px;"><strong>形象理解：</strong>${g.metaphor}</p>
          <div style="padding:8px 10px; border-radius:10px; background:var(--primary-light); color:var(--primary-dark); font-size:12.5px;">
            <strong>✅ 3 秒自测：</strong>${g.check}
          </div>
        </div>
      `).join('');
    } else if (activeSub === 'daily') {
      body.innerHTML = DAILY_GUIDES.map(d => `
        <div class="card">
          <div class="card-head">
            <div class="card-title">${d.icon} ${d.title}</div>
            <span class="badge badge-green">${d.badge}</span>
          </div>
          ${d.svg || ''}
          <ul style="margin:0; padding-left:18px; font-size:13.5px; line-height:1.65;">
            ${d.points.map(p => `<li style="margin-bottom:5px;">${p}</li>`).join('')}
          </ul>
        </div>
      `).join('');
    }
  }

  function drawOverlay() {
    const svg = document.getElementById('mirrorOverlay');
    const txt = document.getElementById('gridGuideText');
    if (!svg || !txt) return;
    if (gridMode === 'front') {
      svg.innerHTML = `
        <line x1="160" y1="0" x2="160" y2="310" stroke="#7ae5be" stroke-width="1.5" stroke-dasharray="5 5" opacity="0.8"/>
        <line x1="20" y1="125" x2="300" y2="125" stroke="#fbbf24" stroke-width="2" stroke-dasharray="6 4"/>
        <rect x="78" y="99" width="164" height="20" rx="6" fill="rgba(20,32,27,0.75)"/>
        <text x="160" y="113" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="600">双肩对齐黄线 · 严禁顶上去！</text>
      `;
      txt.innerHTML = '🎯 <strong>正面自检要点</strong>：适合练 YWTL、锤式弯举、收下巴。站正后让两侧肩顶落在黄色水平线下方，抬手时观察肩膀有没有往上冲过黄线！';
    } else if (gridMode === 'side') {
      svg.innerHTML = `
        <line x1="160" y1="16" x2="160" y2="296" stroke="#34d399" stroke-width="2.2" stroke-dasharray="6 4"/>
        <circle cx="160" cy="70" r="5" fill="#34d399"/>
        <circle cx="160" cy="130" r="5" fill="#34d399"/>
        <circle cx="160" cy="230" r="5" fill="#34d399"/>
        <rect x="170" y="58" width="90" height="20" rx="6" fill="rgba(20,32,27,0.75)"/>
        <text x="215" y="72" text-anchor="middle" fill="#7ae5be" font-size="10.5" font-weight="600">耳垂在绿线上</text>
        <rect x="170" y="118" width="90" height="20" rx="6" fill="rgba(20,32,27,0.75)"/>
        <text x="215" y="132" text-anchor="middle" fill="#7ae5be" font-size="10.5" font-weight="600">肩峰在绿线上</text>
        <rect x="170" y="218" width="112" height="20" rx="6" fill="rgba(20,32,27,0.75)"/>
        <text x="226" y="232" text-anchor="middle" fill="#7ae5be" font-size="10.5" font-weight="600">髋部对齐·不塌腰</text>
      `;
      txt.innerHTML = '🎯 <strong>侧面自检要点</strong>：适合靠墙收下巴、门框开胸、日常坐姿自检。侧身站立，看<strong>耳垂、肩膀、髋关节</strong>是否在绿色铅垂线上！';
    } else {
      svg.innerHTML = `
        <line x1="16" y1="155" x2="304" y2="155" stroke="#34d399" stroke-width="2.2" stroke-dasharray="6 4"/>
        <line x1="16" y1="225" x2="304" y2="225" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.7"/>
        <rect x="65" y="128" width="190" height="20" rx="6" fill="rgba(20,32,27,0.75)"/>
        <text x="160" y="142" text-anchor="middle" fill="#7ae5be" font-size="11" font-weight="600">头 · 背 · 臀紧贴绿线成直线</text>
      `;
      txt.innerHTML = '🎯 <strong>垫上自检要点</strong>：适合鸟狗式、扶椅划船、臀桥、俯卧 YWTL。手机靠墙横放地面，看后背与头颈是否沿着绿色水平线保持平直不塌腰！';
    }
  }

  async function toggleCamera() {
    if (camStream) { stopCamera(); return; }
    try {
      camStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode }, audio: false });
      const v = document.getElementById('mirrorVideo');
      v.srcObject = camStream;
      v.style.display = 'block';
      v.style.transform = facingMode === 'user' ? 'scaleX(-1)' : 'none';
      document.getElementById('mirrorPlaceholder').style.display = 'none';
      document.getElementById('camToggleBtn').textContent = '⏹ 关闭摄像头';
      document.getElementById('camToggleBtn').className = 'btn btn-danger';
    } catch (e) {
      alert('无法开启摄像头：请确认浏览器已允许相机权限（需在 HTTPS 网址下使用，微信内请点右上角用系统浏览器打开）。');
    }
  }

  function stopCamera() {
    if (camStream) {
      camStream.getTracks().forEach(t => t.stop());
      camStream = null;
    }
    const v = document.getElementById('mirrorVideo');
    if (v) { v.srcObject = null; v.style.display = 'none'; }
    const ph = document.getElementById('mirrorPlaceholder');
    if (ph) ph.style.display = 'block';
    const btn = document.getElementById('camToggleBtn');
    if (btn) { btn.textContent = '📷 开启摄像头纠姿'; btn.className = 'btn btn-primary'; }
  }

  function flipCamera() {
    facingMode = facingMode === 'user' ? 'environment' : 'user';
    if (camStream) { stopCamera(); toggleCamera(); }
  }

  function snapPhoto() {
    const v = document.getElementById('mirrorVideo');
    if (!camStream || !v || v.videoWidth === 0) {
      alert('请先点击「开启摄像头纠姿」，摆好姿势后再点抓拍！');
      return;
    }
    const c = document.createElement('canvas');
    c.width = v.videoWidth; c.height = v.videoHeight;
    const ctx = c.getContext('2d');
    if (facingMode === 'user') { ctx.translate(c.width, 0); ctx.scale(-1, 1); }
    ctx.drawImage(v, 0, 0);
    // 把参考辅助线一起画到抓拍照上方便对比
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.strokeStyle = '#34d399'; ctx.lineWidth = 4; ctx.setLineDash([12, 8]);
    ctx.beginPath();
    if (gridMode === 'front') { ctx.moveTo(0, c.height * 0.4); ctx.lineTo(c.width, c.height * 0.4); }
    else if (gridMode === 'side') { ctx.moveTo(c.width * 0.5, 0); ctx.lineTo(c.width * 0.5, c.height); }
    else { ctx.moveTo(0, c.height * 0.5); ctx.lineTo(c.width, c.height * 0.5); }
    ctx.stroke();

    const url = c.toDataURL('image/jpeg', 0.85);
    document.getElementById('snapResult').innerHTML = `
      <div style="padding:10px; border-radius:12px; background:var(--bg); border:1px solid var(--border);">
        <div style="font-size:12px; font-weight:700; margin-bottom:6px; color:var(--primary-dark);">📸 动作抓拍成功（长按图片可存相册，或发给 AI 帮你点评姿势！）</div>
        <img src="${url}" style="width:100%; max-height:240px; object-fit:contain; border-radius:8px; display:block;" />
      </div>
    `;
  }

  function renderSelfCheck() {
    const box = document.getElementById('selfCheckBox');
    const item = SELF_CHECKS[currentCheckEx];
    if (!box || !item) return;

    const ans = checkAnswers[currentCheckEx] || {};
    const qsHtml = item.qs.map((q, idx) => `
      <div style="padding:10px; border-radius:11px; background:var(--bg); margin-bottom:8px;">
        <div style="font-size:13px; font-weight:700; margin-bottom:6px;">${idx + 1}. ${q.q}</div>
        <div style="display:grid; grid-template-columns:1fr; gap:6px;">
          <button class="btn ${ans[idx]==='ok'?'btn-primary':''}" style="justify-content:flex-start; text-align:left; white-space:normal;" onclick="GuideModule.answerCheck(${idx},'ok')">✅ ${q.ok}</button>
          <button class="btn ${ans[idx]==='bad'?'btn-danger':''}" style="justify-content:flex-start; text-align:left; white-space:normal;" onclick="GuideModule.answerCheck(${idx},'bad')">⚠️ ${q.bad}</button>
        </div>
      </div>
    `).join('');

    const keys = Object.keys(ans);
    let resultHtml = '';
    if (keys.length === item.qs.length) {
      const badCount = keys.filter(k => ans[k] === 'bad').length;
      if (badCount === 0) {
        resultHtml = `<div style="padding:12px; border-radius:12px; background:var(--primary-light); color:var(--primary-dark); font-size:13px;">
          <strong>🟢 诊断结果：动作非常标准！</strong><br/>你的发力感和脊柱保护都完全到位，请放心按当前感觉坚持练习！
        </div>`;
      } else {
        resultHtml = `<div style="padding:12px; border-radius:12px; background:var(--danger-light); color:var(--danger); font-size:13px;">
          <strong>${badCount === 1 ? '🟡 诊断结果：存在轻度代偿，需微调' : '🔴 诊断结果：代偿较明显，请立刻调整！'}</strong><br/>
          <span style="color:var(--text);"><strong>一步纠正处方：</strong>${item.fix}</span>
        </div>`;
      }
    }
    box.innerHTML = qsHtml + resultHtml;
  }

  return {
    render,
    setSub(sub) { activeSub = sub; render(); },
    setGrid(mode) { gridMode = mode; renderSubBody(); },
    toggleCamera,
    stopCamera,
    flipCamera,
    snapPhoto,
    pickCheckEx(id) { currentCheckEx = id; renderSelfCheck(); },
    answerCheck(idx, val) {
      if (!checkAnswers[currentCheckEx]) checkAnswers[currentCheckEx] = {};
      checkAnswers[currentCheckEx][idx] = val;
      renderSelfCheck();
    },
    openForExercise(exId) {
      activeSub = 'mirror';
      if (SELF_CHECKS[exId]) currentCheckEx = exId;
      if (exId === 2 || exId === 9) gridMode = 'side';
      else if (exId === 4 || exId === 5 || exId === 6 || exId === 8) gridMode = 'mat';
      else gridMode = 'front';
      switchTab('guide');
    }
  };
})();

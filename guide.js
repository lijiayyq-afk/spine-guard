// ================== 百科 / 一拖二24h护脊 / 152cm好物 / 黑话图解 / 姿态纠姿镜与自检 ==================
window.GuideModule = (function () {
  // 3 大育儿×护脊双赢法则
  const PARENTING_LAWS = [
    { icon: '🧸', title: '「地面即课堂」法则（9月龄二宝）', desc: '9个月正是爬行、扶站、感统发育黄金期！少抱、多放安全地垫自由爬行，既把大脑发育权还给宝宝，每多爬30分钟就能替你的 L5-S1 卸载数吨累积剪切力。' },
    { icon: '👑', title: '「盟友化养育」法则（4岁大宝）', desc: '4岁正处自主与秩序敏感期。别说“妈妈腰疼不能抱你”，而是正式册封她为「护脊小队长」——捡地面玩具、递尿不湿全归她，既免去你每天几十次弯腰，又让她收获满满成就感！' },
    { icon: '📐', title: '「环境替脊柱干活」法则（152cm人因）', desc: '市面上82-85cm橱柜、高晾衣杆都是按165cm+设计的，152cm按常规方式干活天生被迫耸肩仰头！把高频物品降到肚脐到胸口（75-115cm）黄金区，让家具迁就你的脊柱。' }
  ];

  // 全天 6 大高频场景：育儿 × 护脊双赢策略 + 高清对比图
  const DAILY_GUIDES = [
    {
      id: 'scene1', icon: '👶', title: '场景1：9个月男宝抱娃、放床、地垫陪玩', badge: '核心减负60%',
      mantra: '能爬绝不抱，抱起必弓步；贴胸呼气起，转身先迈脚！',
      svg: `<svg viewBox="0 0 320 132" style="width:100%;height:auto;display:block;margin-bottom:8px;">
        <rect x="0" y="0" width="154" height="132" rx="10" fill="#fdecec"/>
        <rect x="166" y="0" width="154" height="132" rx="10" fill="#e3f3ed"/>
        <text x="77" y="17" text-anchor="middle" fill="#d94646" font-size="11" font-weight="700">❌ 弯腰捞娃 / 单侧顶胯</text>
        <text x="243" y="17" text-anchor="middle" fill="#215d4b" font-size="11" font-weight="700">✅ 弓步贴胸起 / 宽腰封背带</text>
        <line x1="44" y1="112" x2="44" y2="70" stroke="#d94646" stroke-width="3.5"/>
        <path d="M44,70 Q58,42 92,62" fill="none" stroke="#d94646" stroke-width="4" stroke-linecap="round"/>
        <circle cx="99" cy="66" r="8" fill="#fff" stroke="#d94646" stroke-width="2"/>
        <line x1="90" y1="68" x2="104" y2="96" stroke="#d94646" stroke-width="2.5"/>
        <circle cx="114" cy="98" r="9" fill="#fca5a5" stroke="#d94646" stroke-width="1.5"/>
        <text x="114" y="101" text-anchor="middle" fill="#7f1d1d" font-size="8" font-weight="700">娃</text>
        <text x="77" y="125" text-anchor="middle" fill="#d94646" font-size="9.5">20斤娃+远杠杆 = 爆压L5-S1</text>
        <path d="M222,112 L236,92 L218,78" fill="none" stroke="#2f7d65" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="218" y1="78" x2="226" y2="44" stroke="#2f7d65" stroke-width="4" stroke-linecap="round"/>
        <circle cx="228" cy="34" r="8" fill="#fff" stroke="#2f7d65" stroke-width="2"/>
        <rect x="226" y="68" width="22" height="10" rx="3" fill="#fbbf24"/>
        <circle cx="242" cy="56" r="10" fill="#6ee7b7" stroke="#2f7d65" stroke-width="1.5"/>
        <text x="242" y="59" text-anchor="middle" fill="#14532d" font-size="8.5" font-weight="700">娃</text>
        <text x="243" y="125" text-anchor="middle" fill="#215d4b" font-size="9.5">弓步蹬腿起+娃贴胸口+双肩分压</text>
      </svg>`,
      points: [
        '<strong>地垫“少抱多爬”陪玩</strong>：铺大面积爬行垫，把滚球放前方 1 米诱导爬行。妈妈采用<strong>靠墙/靠沙发半坐姿（垫腰靠）</strong>或<strong>侧躺垫头平视</strong>陪玩，绝不盘腿驼背。',
        '<strong>弓步贴身抱起法</strong>：走到宝宝正前方做<strong>前后弓步/单膝跪地</strong>→让娃胸口紧贴你胸骨→轻呼气收小腹→靠<strong>大腿和屁股蹬地直起</strong>；要转身先迈脚，严禁拧腰！',
        '<strong>消灭悬空放床</strong>：高围栏婴儿床极伤 152cm 妈妈的腰！优先改为<strong>拼接大床</strong>或<strong>蒙氏落地床垫</strong>（跪姿轻放，零悬空弯腰且防坠床）。',
        '<strong>戒掉单侧顶胯</strong>：抱超 5 分钟立刻上<strong>全包裹宽腰封人体工学背带</strong>或放进安全围栏。'
      ]
    },
    {
      id: 'scene2', icon: '🍼', title: '场景2：喂奶、拍嗝、哄睡、换尿布', badge: '防低头45°',
      mantra: '娃来找胸口，头靠不低头；换片齐肚脐，哄睡坐床头！',
      svg: `<svg viewBox="0 0 320 116" style="width:100%;height:auto;display:block;margin-bottom:8px;">
        <rect x="0" y="0" width="154" height="116" rx="10" fill="#fdecec"/>
        <rect x="166" y="0" width="154" height="116" rx="10" fill="#e3f3ed"/>
        <text x="77" y="17" text-anchor="middle" fill="#d94646" font-size="11" font-weight="700">❌ 低头喂奶 / 悬空换尿布</text>
        <text x="243" y="17" text-anchor="middle" fill="#215d4b" font-size="11" font-weight="700">✅ 哺乳枕垫高 / 齐肚脐换片</text>
        <path d="M46,94 L46,56 Q56,42 74,48" fill="none" stroke="#d94646" stroke-width="4" stroke-linecap="round"/>
        <circle cx="82" cy="54" r="9" fill="#fff" stroke="#d94646" stroke-width="2"/>
        <ellipse cx="86" cy="82" rx="18" ry="8" fill="#fca5a5"/>
        <text x="77" y="109" text-anchor="middle" fill="#d94646" font-size="9.5">低头45°盯娃半小时，C4-C7剧痛</text>
        <rect x="196" y="42" width="12" height="54" rx="4" fill="#a7f3d0"/>
        <line x1="216" y1="94" x2="216" y2="48" stroke="#2f7d65" stroke-width="4" stroke-linecap="round"/>
        <circle cx="216" cy="36" r="9" fill="#fff" stroke="#2f7d65" stroke-width="2"/>
        <rect x="224" y="68" width="38" height="16" rx="6" fill="#fbbf24"/>
        <ellipse cx="243" cy="62" rx="16" ry="7" fill="#6ee7b7"/>
        <text x="243" y="109" text-anchor="middle" fill="#215d4b" font-size="9.5">脚踩矮凳+背靠枕+哺乳枕托高</text>
      </svg>`,
      points: [
        '<strong>喂奶不低头</strong>：坐稳靠背椅+垫硬腰靠+<strong>脚踩 15cm 矮凳</strong>（152cm 脚悬空必塌腰）+ 环抱哺乳枕把娃托到胸口高度，头靠椅背平视（低头＜15°）；夜奶优先<strong>侧躺喂</strong>。',
        '<strong>坐姿拍嗝</strong>：9月龄颈背已稳，让娃侧坐你大腿，一手托下巴前胸微前倾、一手空心掌轻拍背，不再硬扛在肩上压颈椎。',
        '<strong>戒抱摇哄睡</strong>：用落地床“侧躺轻拍+白噪音+安抚巾”代替 20 斤踱步晃睡。',
        '<strong>齐肚脐换尿布</strong>：在 80~85cm 尿布台/斗柜直立换；穿拉拉裤时娃扶站、妈妈<strong>坐小矮凳面对面穿</strong>，绝不弯腰！'
      ]
    },
    {
      id: 'scene3', icon: '👧', title: '场景3：4岁女儿照料与情感陪伴（洗头/穿鞋/抱抱）', badge: '盟友不内疚',
      mantra: '抱娃先坐稳，洗穿平视来；地面全归姐，盟友最有爱！',
      points: [
        '<strong>要抱抱用“考拉坐抱/躺抱法”</strong>：绝不冷冰冰拒绝！笑着说“快来妈妈腿上/床上充电30秒！”，妈妈先坐稳靠背让大宝自己爬进怀里，<strong>100% 满足爱意，0% 伤腰</strong>。',
        '<strong>洗头 & 穿鞋</strong>：用儿童折叠洗头躺椅或洗头帽，妈妈坐防水小凳平视洗；玄关放一大一小两张矮凳，坐着帮穿鞋。',
        '<strong>游戏化收玩具</strong>：告诉她“妈妈背里的小火车骨头不能弯腰，只有4岁大姐姐能当护脊小队长！”，用长柄玩具夹一起比赛清扫地面，绘本放桌面阅读架平视伴读。'
      ]
    },
    {
      id: 'scene4', icon: '🧹', title: '场景4：152cm 厨房与阳台家务避坑（防仰头/防弯腰）', badge: 'C4-C7 头号防线',
      mantra: '晾衣绝不仰，切菜脚垫高；洗碗踩小凳，弯腰工具代！',
      svg: `<svg viewBox="0 0 320 132" style="width:100%;height:auto;display:block;margin-bottom:8px;">
        <rect x="0" y="0" width="154" height="132" rx="10" fill="#fdecec"/>
        <rect x="166" y="0" width="154" height="132" rx="10" fill="#e3f3ed"/>
        <text x="77" y="17" text-anchor="middle" fill="#d94646" font-size="11" font-weight="700">❌ 152cm 踮脚仰头晾高衣</text>
        <text x="243" y="17" text-anchor="middle" fill="#215d4b" font-size="11" font-weight="700">✅ 落地/摇低衣架 + 踩矮踏</text>
        <line x1="22" y1="30" x2="132" y2="30" stroke="#d94646" stroke-width="2.5"/>
        <circle cx="70" cy="54" r="9" fill="#fff" stroke="#d94646" stroke-width="2"/>
        <path d="M68,64 Q60,82 70,96 L68,114" fill="none" stroke="#d94646" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="72" y1="68" x2="96" y2="32" stroke="#d94646" stroke-width="2.5"/>
        <text x="77" y="125" text-anchor="middle" fill="#d94646" font-size="9.5">仰头黄韧带挤入狭窄椎管，极危险</text>
        <line x1="184" y1="64" x2="298" y2="64" stroke="#2f7d65" stroke-width="2.5"/>
        <circle cx="222" cy="46" r="9" fill="#fff" stroke="#2f7d65" stroke-width="2"/>
        <line x1="222" y1="56" x2="222" y2="94" stroke="#2f7d65" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="222" y1="66" x2="254" y2="66" stroke="#2f7d65" stroke-width="2.5"/>
        <line x1="222" y1="94" x2="216" y2="114" stroke="#2f7d65" stroke-width="3"/>
        <line x1="222" y1="94" x2="238" y2="104" stroke="#2f7d65" stroke-width="3"/>
        <rect x="234" y="104" width="22" height="10" rx="2" fill="#fbbf24"/>
        <text x="243" y="125" text-anchor="middle" fill="#215d4b" font-size="9.5">平视挂衣+洗碗轮流单脚踩12cm踏</text>
      </svg>`,
      points: [
        '<strong>彻底封杀仰头晾衣</strong>：用<strong>落地折叠翼型晾衣架</strong>或摇低升降杆到胸口高度平视挂衣；掏滚筒洗衣机时<strong>坐带轮小矮凳</strong>，放高脚脏衣篮推过去。',
        '<strong>厨房 152cm 增高卸力法</strong>：切菜区铺 5cm 防滑厚厨垫防架胳膊耸肩；洗碗时<strong>单脚踩 12cm 小脚踏凳</strong>（每5分钟换脚），瞬间卸掉 L5-S1 一半压力！',
        '<strong>高处吊柜清空</strong>：日常锅碗全放台面或第一层抽屉，严禁仰头伸手够高柜；拖地用洗地机或 135cm+ 加长杆平板拖直背拖。'
      ]
    },
    {
      id: 'scene5', icon: '🛒', title: '场景5：独自带俩娃外出与采购', badge: '零单手负重',
      mantra: '重物全网购，出门推车先；背包选双肩，绝不单手拎！',
      points: [
        '<strong>出行神器组合</strong>：轻便推车（把手95-100cm不耸肩）+ <strong>大宝滑行踏板（带小座椅）</strong>，一辆车优雅搞定俩娃。',
        '<strong>背带正确系法</strong>：选宽腰封+交叉双肩带；若用腰凳<strong>必须同时系紧双肩带（严禁单凳！）</strong>且腰带系在肚脐上方细腰处，单次不超 20~30 分钟。',
        '<strong>彻底去负重</strong>：粮油、纸尿裤、饮用水、大宗蔬果 100% 线上配送到家；出门只背双肩妈咪包（≤2kg），4岁大宝背自己的小书包装水壶。'
      ]
    },
    {
      id: 'scene6', icon: '🛏️', title: '场景6：夜间起夜防闪腰与 152cm 护脊睡眠', badge: '每天8h免费理疗',
      mantra: '起夜侧身撑，地灯防踩空；仰睡垫膝下，侧睡夹双腿！',
      svg: `<svg viewBox="0 0 320 120" style="width:100%;height:auto;display:block;margin-bottom:8px;">
        <rect x="0" y="0" width="154" height="120" rx="10" fill="#e3f3ed"/>
        <rect x="166" y="0" width="154" height="120" rx="10" fill="#e3f3ed"/>
        <text x="77" y="17" text-anchor="middle" fill="#215d4b" font-size="11" font-weight="700">✅ 仰睡：6-8cm颈枕 + 垫膝下</text>
        <text x="243" y="17" text-anchor="middle" fill="#215d4b" font-size="11" font-weight="700">✅ 侧睡：8-10cm肩宽 + 夹双腿</text>
        <line x1="12" y1="94" x2="142" y2="94" stroke="#2f7d65" stroke-width="2"/>
        <ellipse cx="36" cy="88" rx="12" ry="6" fill="#fbbf24"/>
        <ellipse cx="106" cy="88" rx="14" ry="6" fill="#fbbf24"/>
        <circle cx="28" cy="76" r="8" fill="#fff" stroke="#2f7d65" stroke-width="2"/>
        <path d="M36,80 L84,84 L106,76 L132,90" fill="none" stroke="#2f7d65" stroke-width="3.5" stroke-linecap="round"/>
        <text x="77" y="110" text-anchor="middle" fill="#215d4b" font-size="9.5">152cm专属低枕填颈窝，膝下减腰压</text>
        <line x1="178" y1="94" x2="308" y2="94" stroke="#2f7d65" stroke-width="2"/>
        <rect x="184" y="78" width="22" height="15" rx="4" fill="#fbbf24"/>
        <circle cx="196" cy="70" r="8" fill="#fff" stroke="#2f7d65" stroke-width="2"/>
        <line x1="204" y1="70" x2="262" y2="72" stroke="#2f7d65" stroke-width="3.5" stroke-linecap="round"/>
        <ellipse cx="282" cy="76" rx="10" ry="7" fill="#fbbf24"/>
        <line x1="262" y1="72" x2="294" y2="86" stroke="#2f7d65" stroke-width="3"/>
        <text x="243" y="110" text-anchor="middle" fill="#215d4b" font-size="9.5">头颈成直线+双膝夹枕防扭转L5-S1</text>
      </svg>`,
      points: [
        '<strong>四步防闪腰起床法（绝不猛弹起身！）</strong>：① 整个人先翻成侧卧 → ② 双小腿垂出床边 → ③ 双手同时撑床面 → ④ 保持脊柱直线稳稳坐起。',
        '<strong>夜间补给站</strong>：装感应暖光地脚灯防踩玩具扭腰；床头常备披肩防起夜腰背受凉痉挛。',
        '<strong>152cm 专属枕头参数</strong>：选明确标注“低枕/女性娇小款”的分区记忆棉枕（仰睡压实 <strong>6~8cm</strong> 垫在颈后窝、侧睡 <strong>8~10cm</strong>），搭配膝下圆柱枕/夹腿枕，床垫偏硬不塌陷。'
      ]
    },
    {
      id: 'mental', icon: '💛', title: '防内耗红线：独自一拖二什么时候必须“放过自己”', badge: '保命心态',
      points: [
        '<strong>只守 3 条生存级家务底线</strong>：① 俩娃安全吃饱睡好；② 地面无尖锐物/防滑；③ 入口餐具奶瓶干净。',
        '<strong>以下家务随时可以“合法摆烂”</strong>：衣服晾干直接分筐装<strong>不叠</strong>；玩具只在睡前由大宝带队收 1 次；餐椅下铺一次性防脏膜吃完直接兜走；每周允许 2~3 顿极简餐/干净外卖。',
        '<strong>关键时刻用 20 分钟动画片换妈妈的脊柱安全，零罪恶感！</strong>一个情绪稳定、脊柱不瘫痪的妈妈，才是两个孩子最大的福气。'
      ]
    }
  ];

  // 152cm 一拖二高性价比省力护脊好物清单
  const GEAR_LIST = [
    { name: '1. 落地折叠翼型晾衣架（或手摇升降杆）', price: '80~150元', part: '救命护 C4-C7', why: '152cm 仰头挂衣是狭窄椎管头号杀手！落地架全程平视挂衣，100元换颈椎十年平安。' },
    { name: '2. 高密度环抱式哺乳枕（可系腰款）', price: '80~150元', part: '护颈 + 护腰 + 护手腕', why: '把 20 斤二宝稳稳架在胸口高度，喂奶/瓶喂彻底告别低头 45° 和塌腰。' },
    { name: '3. 带轮小矮凳 + 12cm 厨房防滑踏凳', price: '50~100元', part: '护 L5-S1 + 防耸肩', why: '带轮矮凳坐着掏滚筒洗衣机/帮娃穿鞋洗头；12cm 踏凳洗碗单脚轮踩瞬间卸腰压。' },
    { name: '4. 长柄拾物夹（给4岁大宝配个迷你款）', price: '15~30元', part: '护 L5-S1 + 亲子游戏', why: '捡积木、袜子、奶嘴完全不用弯腰！和大宝比赛“夹玩具”省腰又好玩。' },
    { name: '5. 全包裹宽腰封人体工学背带（M型坐姿）', price: '200~400元', part: '护腰 + 解放双手', why: '比单腰凳更贴合 152cm 娇小腰围，宽腰封像专业护腰一样稳住 L5-S1 不顶胯。' },
    { name: '6. 娇小低枕版分区护颈枕 + 垫膝/夹腿枕', price: '150~250元', part: '夜间修复颈腰', why: '市面普通枕对 152cm 太厚！选仰睡 6~8cm 低枕款+夹腿枕，把7小时睡眠变成免费理疗。' },
    { name: '7. 婴儿车二胎滑行踏板（带可拆小座椅）', price: '150~250元', part: '外出护腰救星', why: '独自带俩娃出门，4岁娃走累直接坐踏板上，彻底避免“一手推车一手抱35斤大宝”。' },
    { name: '8. 轻量化洗地机（或 135cm+ 加长杆平板拖）', price: '80元 / 1200元+', part: '护腰 + 省时间', why: '加长杆调至下巴高度直背拖地；预算充足直接上 ＜4kg 带牵引力的洗地机。' }
  ];

  // 6 大核心康复黑话词典（全部配高清 ✅/❌ 矢量图）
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
        <circle cx="77" cy="46" r="14" fill="#fff" stroke="#d94646" stroke-width="2"/>
        <path d="M40,68 L62,56 L77,62 L92,56 L114,68 L110,104 L44,104 Z" fill="#fff" stroke="#d94646" stroke-width="2"/>
        <text x="77" y="96" text-anchor="middle" fill="#d94646" font-size="10">肩膀顶到耳朵边，脖子缩没了</text>
        <circle cx="243" cy="40" r="14" fill="#fff" stroke="#2f7d65" stroke-width="2"/>
        <line x1="237" y1="54" x2="237" y2="66" stroke="#2f7d65" stroke-width="2"/>
        <line x1="249" y1="54" x2="249" y2="66" stroke="#2f7d65" stroke-width="2"/>
        <path d="M204,74 L237,66 L249,66 L282,74 L276,104 L210,104 Z" fill="#fff" stroke="#2f7d65" stroke-width="2"/>
        <text x="243" y="96" text-anchor="middle" fill="#215d4b" font-size="10">肩膀下沉，脖子舒展修长</text>
      </svg>`
    },
    {
      term: '什么叫「不要塌腰」？',
      metaphor: '塌腰就是肚子往前顶、屁股往后撅、后腰向里凹出一个大坑。防塌腰 = 轻轻收紧小腹 20%（像防别人轻戳肚子），把往前顶的肋骨收回来。',
      check: '仰卧时手摸腰底：塞进整个拳头 = 塌腰；腰下垫薄毛巾压实且力度恒定 = 完美！',
      svg: `<svg viewBox="0 0 320 115" style="width:100%;height:auto;display:block;">
        <rect x="0" y="0" width="154" height="115" rx="10" fill="#fdecec"/>
        <rect x="166" y="0" width="154" height="115" rx="10" fill="#e3f3ed"/>
        <text x="77" y="18" text-anchor="middle" fill="#d94646" font-size="11" font-weight="700">❌ 塌腰（夹伤 L5-S1）</text>
        <text x="243" y="18" text-anchor="middle" fill="#215d4b" font-size="11" font-weight="700">✅ 核心微收（脊柱平直）</text>
        <line x1="18" y1="95" x2="136" y2="95" stroke="#e2b4b4" stroke-width="2"/>
        <circle cx="38" cy="48" r="9" fill="#fff" stroke="#d94646" stroke-width="2"/>
        <path d="M46,52 Q78,80 112,50" fill="none" stroke="#d94646" stroke-width="4" stroke-linecap="round"/>
        <line x1="50" y1="56" x2="48" y2="94" stroke="#d94646" stroke-width="2.5"/>
        <line x1="110" y1="54" x2="112" y2="94" stroke="#d94646" stroke-width="2.5"/>
        <text x="77" y="109" text-anchor="middle" fill="#d94646" font-size="10">腰像吊床往下掉，后腰折成大坑</text>
        <line x1="184" y1="95" x2="302" y2="95" stroke="#a6d6c3" stroke-width="2"/>
        <circle cx="204" cy="52" r="9" fill="#fff" stroke="#2f7d65" stroke-width="2"/>
        <path d="M213,52 L278,52" fill="none" stroke="#2f7d65" stroke-width="4" stroke-linecap="round"/>
        <line x1="216" y1="54" x2="216" y2="94" stroke="#2f7d65" stroke-width="2.5"/>
        <line x1="276" y1="54" x2="276" y2="94" stroke="#2f7d65" stroke-width="2.5"/>
        <text x="243" y="109" text-anchor="middle" fill="#215d4b" font-size="10">腹部微绷，后背平得能放一杯水</text>
      </svg>`
    },
    {
      term: '什么叫「20%微点头」（不是低头挤双下巴！）？',
      metaphor: '不是拼命把下巴压向胸口！而是像轻轻点头说“嗯”一样，下巴只往喉结方向滑动 0.5~1 厘米，用最温柔的 20% 力道唤醒深层颈托。',
      check: '手指轻搭脖子前侧两条粗筋：全程必须软软的！一旦发硬立刻减一半力气。',
      svg: `<svg viewBox="0 0 320 115" style="width:100%;height:auto;display:block;">
        <rect x="0" y="0" width="154" height="115" rx="10" fill="#fdecec"/>
        <rect x="166" y="0" width="154" height="115" rx="10" fill="#e3f3ed"/>
        <text x="77" y="18" text-anchor="middle" fill="#d94646" font-size="11" font-weight="700">❌ 蛮力低头 / 探颈</text>
        <text x="243" y="18" text-anchor="middle" fill="#215d4b" font-size="11" font-weight="700">✅ 20% 轻柔水平微点头</text>
        <line x1="62" y1="30" x2="62" y2="96" stroke="#e2b4b4" stroke-dasharray="3 3" stroke-width="1.5"/>
        <path d="M62,96 L72,66 L86,52" fill="none" stroke="#d94646" stroke-width="4" stroke-linecap="round"/>
        <circle cx="94" cy="48" r="14" fill="#fff" stroke="#d94646" stroke-width="2"/>
        <text x="77" y="109" text-anchor="middle" fill="#d94646" font-size="10">脖子粗筋暴起，压迫C4-C7</text>
        <line x1="238" y1="26" x2="238" y2="96" stroke="#2f7d65" stroke-dasharray="3 3" stroke-width="1.5"/>
        <path d="M238,96 L238,60" fill="none" stroke="#2f7d65" stroke-width="4" stroke-linecap="round"/>
        <circle cx="238" cy="44" r="14" fill="#fff" stroke="#2f7d65" stroke-width="2"/>
        <text x="243" y="109" text-anchor="middle" fill="#215d4b" font-size="10">耳朵回到肩正上方，表层全松软</text>
      </svg>`
    },
    {
      term: '什么叫「夹紧肩胛骨」？',
      metaphor: '想象两块肩胛骨中间（穿内衣后扣带的正中间）夹着一支铅笔，先把肩膀往下沉，再把两块肩胛骨向脊柱中间轻轻靠拢。',
      check: '练对时，后背正中及肩胛骨下方热乎发酸；绝不是脖子根部往上提。',
      svg: `<svg viewBox="0 0 320 115" style="width:100%;height:auto;display:block;">
        <rect x="0" y="0" width="154" height="115" rx="10" fill="#fdecec"/>
        <rect x="166" y="0" width="154" height="115" rx="10" fill="#e3f3ed"/>
        <text x="77" y="18" text-anchor="middle" fill="#d94646" font-size="11" font-weight="700">❌ 圆肩前扣（肩胛散开）</text>
        <text x="243" y="18" text-anchor="middle" fill="#215d4b" font-size="11" font-weight="700">✅ 沉肩夹背（中间夹铅笔）</text>
        <path d="M40,34 L114,34 L106,94 L48,94 Z" fill="#fff" stroke="#d94646" stroke-width="1.5"/>
        <path d="M48,44 L62,48 L54,78 Z" fill="#fca5a5" stroke="#d94646" stroke-width="1.5"/>
        <path d="M106,44 L92,48 L100,78 Z" fill="#fca5a5" stroke="#d94646" stroke-width="1.5"/>
        <text x="77" y="108" text-anchor="middle" fill="#d94646" font-size="10">两块肩胛骨向两侧滑开</text>
        <path d="M206,34 L280,34 L272,94 L214,94 Z" fill="#fff" stroke="#2f7d65" stroke-width="1.5"/>
        <line x1="243" y1="36" x2="243" y2="88" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
        <path d="M222,48 L238,50 L232,80 Z" fill="#6ee7b7" stroke="#2f7d65" stroke-width="1.5"/>
        <path d="M264,48 L248,50 L254,80 Z" fill="#6ee7b7" stroke="#2f7d65" stroke-width="1.5"/>
        <text x="243" y="108" text-anchor="middle" fill="#215d4b" font-size="10">想象中间夹住黄铅笔，后背酸热</text>
      </svg>`
    },
    {
      term: '什么叫「屈髋不弯腰」（搬娃/做家务必学）？',
      metaphor: '把后背当成一块笔直的铁板不动，把屁股像关车门一样水平往后顶出去，折叠的是大腿根（腹股沟），而不是弯折后腰！',
      check: '抱娃、洗脸、捡地上东西全用这招，L5-S1 压力直降 70%！',
      svg: `<svg viewBox="0 0 320 120" style="width:100%;height:auto;display:block;">
        <rect x="0" y="0" width="154" height="120" rx="10" fill="#fdecec"/>
        <rect x="166" y="0" width="154" height="120" rx="10" fill="#e3f3ed"/>
        <text x="77" y="18" text-anchor="middle" fill="#d94646" font-size="11" font-weight="700">❌ 直腿弯腰（腰折成弓）</text>
        <text x="243" y="18" text-anchor="middle" fill="#215d4b" font-size="11" font-weight="700">✅ 屈髋挺背（屁股后推）</text>
        <line x1="66" y1="104" x2="66" y2="62" stroke="#d94646" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M66,62 Q76,34 108,52" fill="none" stroke="#d94646" stroke-width="4" stroke-linecap="round"/>
        <circle cx="114" cy="58" r="8" fill="#fff" stroke="#d94646" stroke-width="2"/>
        <text x="77" y="114" text-anchor="middle" fill="#d94646" font-size="10">压力全砸在弯曲的 L5-S1 上</text>
        <path d="M234,104 L238,82 L222,64" fill="none" stroke="#2f7d65" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="222" y1="64" x2="266" y2="42" stroke="#2f7d65" stroke-width="4" stroke-linecap="round"/>
        <circle cx="274" cy="38" r="8" fill="#fff" stroke="#2f7d65" stroke-width="2"/>
        <text x="243" y="114" text-anchor="middle" fill="#215d4b" font-size="10">后背如铁板，屁股向后推关门</text>
      </svg>`
    }
  ];

  // 新旧两版全动作 10 秒“物理卡尺”自检诊断题库
  const SELF_CHECKS = {
    101: {
      name: '360°横膈膜呼吸',
      qs: [
        { q: '吸气时，卡在腰侧软肉的双手感觉是？', ok: '两侧虎口和后方拇指被明显向外顶开', bad: '腰侧没动静，胸口和锁骨大幅往上顶' },
        { q: '呼吸过程中，脖子和肩膀的状态是？', ok: '全程彻底松软，一点不耸肩', bad: '脖子前侧筋发紧，肩膀跟着往上提' },
        { q: '呼气时肚子的感觉是？', ok: '缩唇慢呼 6 秒，下肋回落，腰侧留 15% 微张力', bad: '猛吸瘪肚子或憋气头晕' }
      ],
      fix: '把吸气幅度减小一半，想象气体顺着后背流进腰两侧的“救生圈”里，呼气像吹动远处的烛火一样慢而柔！'
    },
    103: {
      name: '仰卧薄毛巾轻点头',
      qs: [
        { q: '微点头时，指尖轻搭在脖子前侧“两条粗筋”上感觉是？', ok: '全程柔软松弛，完全没有鼓硬', bad: '粗筋鼓起来发硬，或咬紧了牙关' },
        { q: '后脑勺和垫着的薄毛巾关系是？', ok: '后脑勺始终轻贴毛巾（只微微滑动 0.5~1cm）', bad: '后脑勺离地抬头，或死命往毛巾里砸' },
        { q: '保持 6 秒期间呼吸是否顺畅？', ok: '自然呼吸，能轻松数出 1 到 6', bad: '全程憋气，感觉后颈发紧或头晕' }
      ],
      fix: '请把力气直接减小一半（只需 20% 极轻力道）！眼睛先微向下看膝盖方向再轻轻点头，保持期间轻声数数防止憋气。'
    },
    104: {
      name: '靠墙 W 滑行',
      qs: [
        { q: '双臂沿墙向上滑动时，后腰和墙面的空隙变化是？', ok: '始终保持刚好“一掌厚度”，纹丝不动', bad: '空隙突然变大能塞进拳头（塌腰了）' },
        { q: '练完一组，最先感到微酸发力的位置是？', ok: '两块肩胛骨下方与腋窝下方', bad: '脖子两侧连着肩顶（上斜方肌）酸硬' },
        { q: '后脑勺和下巴的位置是否守住？', ok: '后脑勺始终轻贴墙面，下巴微收不仰头', bad: '手一举高下巴就翘起、后脑勺离墙' }
      ],
      fix: '立刻缩小上滑幅度！哪怕只向上滑 5~10 厘米，只要腰隙不变、不耸肩，就是 100% 临床满分动作！'
    },
    105: {
      name: '仰卧单脚跟轻点地',
      qs: [
        { q: '单脚微抬 5cm 全程中，腰下折叠薄毛巾的压力感是？', ok: '像定海神针一样恒定不变，稳稳压住', bad: '一抬脚腰就拱起，毛巾明显变松漏风' },
        { q: '看一眼肚脐正中，发力时腹部形态是？', ok: '腹部平坦紧实，下腹深层微微发酸', bad: '肚脐正中鼓起一条尖尖的“小山丘”' },
        { q: '整个过程中颈肩和腰部的感觉是？', ok: '脖子放松，腰部零酸痛', bad: '脖子发紧、憋气或后腰发酸' }
      ],
      fix: '立刻把脚放回地面重置 360° 呼吸！先改为“脚跟贴地向前轻轻滑动 10cm 再收回”，绝不离地硬扛！'
    },
    106: {
      name: '半程微臀桥',
      qs: [
        { q: '臀部抬起的最高高度控制在多少？', ok: '离地刚好“一拳高度（8~10cm）”，肋骨不外翻', bad: '顶得很高，肚子顶成了一座反弓桥' },
        { q: '顶部停顿 3 秒时，哪里最酸胀发紧？', ok: '整个屁股蛋（臀大肌）明显收紧发酸', bad: '后腰发紧酸痛，或大腿后侧抽筋' },
        { q: '起桥顺序做对了吗？', ok: '先主动夹紧两瓣屁股，再用脚跟垂直蹬地抬起', bad: '直接用腰把肚子拱起来' }
      ],
      fix: '若大腿后侧抽筋，把双脚向臀部挪近 3~5cm；若腰酸，降低高度到“离地一拳”，先夹屁股再离地！'
    },
    3: {
      name: '经典版·YWTL',
      qs: [
        { q: '练完一组，最先发酸的位置是？', ok: '两块肩胛骨中间（内衣后扣带附近）', bad: '脖子两侧连着肩顶（上斜方肌）' },
        { q: '头和胸口的位置是？', ok: '额头轻贴毛巾，胸口不离地，只抬手臂', bad: '抬头看前面，或胸口抬得像小燕飞' },
        { q: '做 Y 字时有没有耸肩？', ok: '没有，全程沉肩远离耳朵', bad: '有明显耸肩感，脖子发紧' }
      ],
      fix: '若觉得俯卧 YWTL 容易代偿，强烈建议先切回「🛡️ 专家防呆安全版」练 2~3 周靠墙 W 滑行打牢基础！'
    }
  };

  let camStream = null, facingMode = 'user', gridMode = 'front';
  let activeSub = 'daily'; // 默认一进来先看最刚需的「一拖二24h护脊」
  let currentCheckEx = 104;
  let checkAnswers = {};

  function render() {
    const root = document.getElementById('guideRoot');
    if (!root) return;
    root.innerHTML = `
      <div class="card" style="padding:10px;">
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <button class="btn ${activeSub==='daily'?'btn-primary':''}" onclick="GuideModule.setSub('daily')">👶 一拖二24h护脊</button>
          <button class="btn ${activeSub==='gear'?'btn-primary':''}" onclick="GuideModule.setSub('gear')">🛒 152cm省力好物</button>
          <button class="btn ${activeSub==='mirror'?'btn-primary':''}" onclick="GuideModule.setSub('mirror')">🪞 动作纠姿检测</button>
          <button class="btn ${activeSub==='glossary'?'btn-primary':''}" onclick="GuideModule.setSub('glossary')">📖 黑话图解词典</button>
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

    if (activeSub === 'daily') {
      const lawsHtml = `
        <div class="card" style="background:linear-gradient(135deg,#eef6f2 0%,#ffffff 100%); border-color:#c8dfd4;">
          <div class="card-head">
            <div class="card-title">🏆 育儿专家 × 康复主任：3 大双赢法则</div>
            <span class="badge badge-green">不内疚·真减负</span>
          </div>
          ${PARENTING_LAWS.map(l => `
            <div style="padding:8px 10px; border-radius:10px; background:#fff; border:1px solid var(--border); margin-bottom:7px; font-size:13px;">
              <div style="font-weight:700; color:var(--primary-dark); margin-bottom:2px;">${l.icon} ${l.title}</div>
              <div style="color:var(--text);">${l.desc}</div>
            </div>
          `).join('')}
        </div>
      `;
      body.innerHTML = lawsHtml + DAILY_GUIDES.map(d => `
        <div class="card">
          <div class="card-head">
            <div class="card-title">${d.icon} ${d.title}</div>
            <span class="badge badge-green">${d.badge}</span>
          </div>
          ${d.mantra ? `<div style="margin-bottom:9px; padding:7px 10px; border-radius:9px; background:var(--accent-light); color:#8d5210; font-size:12.5px; font-weight:700;">💡 保命口诀：“${d.mantra}”</div>` : ''}
          ${d.svg || ''}
          <ul style="margin:0; padding-left:18px; font-size:13.5px; line-height:1.65;">
            ${d.points.map(p => `<li style="margin-bottom:5px;">${p}</li>`).join('')}
          </ul>
        </div>
      `).join('');
    } else if (activeSub === 'gear') {
      body.innerHTML = `
        <div class="card">
          <div class="card-head">
            <div class="card-title">🛒 152cm 一拖二妈妈·零智商税省力好物</div>
            <span class="badge badge-amber">让工具替脊柱干活</span>
          </div>
          <p style="font-size:12.5px; color:var(--muted); margin:0 0 12px;">市面上家具大多按 165cm+ 设计，花小钱把高频家务和带娃场景改造成适合 152cm 的高度，是最划算的脊柱投资：</p>
          ${GEAR_LIST.map(g => `
            <div style="padding:11px 12px; border-radius:12px; background:var(--bg); border:1px solid var(--border); margin-bottom:9px;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
                <strong style="font-size:14px; color:var(--primary-dark);">${g.name}</strong>
                <span class="badge badge-green">${g.price}</span>
              </div>
              <div style="font-size:12px; color:#9a5b13; font-weight:600; margin:3px 0 4px;">🎯 保护部位：${g.part}</div>
              <div style="font-size:13px; color:var(--text);">${g.why}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (activeSub === 'mirror') {
      const exOpts = Object.keys(SELF_CHECKS).map(id =>
        `<button class="btn ${Number(id)===currentCheckEx?'btn-primary':''}" onclick="GuideModule.pickCheckEx(${id})">${SELF_CHECKS[id].name}</button>`
      ).join('');
      body.innerHTML = `
        <div class="card">
          <div class="card-head">
            <div class="card-title">📷 实时姿态校准镜（纯本机隐私）</div>
            <span class="badge badge-green">不上传画面</span>
          </div>
          <p style="font-size:12.5px; color:var(--muted); margin:0 0 10px;">
            打开手机摄像头，画面自动叠加<strong>物理治疗师校准线</strong>，一眼看清有没有耸肩、探头或塌腰！
          </p>
          <div style="position:relative; width:100%; height:300px; border-radius:14px; overflow:hidden; background:#14201b; border:1px solid var(--border); display:flex; align-items:center; justify-content:center;">
            <video id="mirrorVideo" autoplay playsinline muted style="width:100%; height:100%; object-fit:cover; display:none;"></video>
            <div id="mirrorPlaceholder" style="text-align:center; color:#a3c4b5; padding:20px;">
              <div style="font-size:38px; margin-bottom:8px;">🪞</div>
              <div style="font-size:14px; font-weight:700; color:#fff;">点击下方按钮开启实时姿态校准镜</div>
              <div style="font-size:12px; margin-top:4px; opacity:0.85;">正面防耸肩线 · 侧面耳肩髋垂直线 · 垫上水平脊柱线</div>
            </div>
            <svg id="mirrorOverlay" viewBox="0 0 320 300" preserveAspectRatio="none" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;"></svg>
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

        <div class="card">
          <div class="card-head">
            <div class="card-title">🩺 10 秒物理卡尺自检诊断</div>
            <span class="badge badge-amber">无需开镜头</span>
          </div>
          <p style="font-size:12.5px; color:var(--muted); margin:0 0 8px;">选择刚练的动作，勾选 3 个真实体感，立刻判断有没有做标准：</p>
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
    }
  }

  function drawOverlay() {
    const svg = document.getElementById('mirrorOverlay');
    const txt = document.getElementById('gridGuideText');
    if (!svg || !txt) return;
    if (gridMode === 'front') {
      svg.innerHTML = `<line x1="160" y1="0" x2="160" y2="300" stroke="#7ae5be" stroke-width="1.5" stroke-dasharray="5 5" opacity="0.8"/><line x1="20" y1="120" x2="300" y2="120" stroke="#fbbf24" stroke-width="2" stroke-dasharray="6 4"/><rect x="78" y="94" width="164" height="20" rx="6" fill="rgba(20,32,27,0.75)"/><text x="160" y="108" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="600">双肩对齐黄线 · 严禁顶上去！</text>`;
      txt.innerHTML = '🎯 <strong>正面自检</strong>：适合靠墙 W 滑行、门框开胸。站正后让两侧肩顶落在黄色水平线下方，抬手时观察肩膀有没有往上冲过黄线！';
    } else if (gridMode === 'side') {
      svg.innerHTML = `<line x1="160" y1="16" x2="160" y2="286" stroke="#34d399" stroke-width="2.2" stroke-dasharray="6 4"/><circle cx="160" cy="68" r="5" fill="#34d399"/><circle cx="160" cy="126" r="5" fill="#34d399"/><circle cx="160" cy="222" r="5" fill="#34d399"/><rect x="170" y="56" width="90" height="20" rx="6" fill="rgba(20,32,27,0.75)"/><text x="215" y="70" text-anchor="middle" fill="#7ae5be" font-size="10.5" font-weight="600">耳垂在绿线上</text><rect x="170" y="114" width="90" height="20" rx="6" fill="rgba(20,32,27,0.75)"/><text x="215" y="128" text-anchor="middle" fill="#7ae5be" font-size="10.5" font-weight="600">肩峰在绿线上</text><rect x="170" y="210" width="112" height="20" rx="6" fill="rgba(20,32,27,0.75)"/><text x="226" y="224" text-anchor="middle" fill="#7ae5be" font-size="10.5" font-weight="600">髋部对齐·不塌腰</text>`;
      txt.innerHTML = '🎯 <strong>侧面自检</strong>：适合靠墙 W 滑行、门框开胸、坐姿自检。侧身看<strong>耳垂、肩膀、髋关节</strong>是否在绿色铅垂线上！';
    } else {
      svg.innerHTML = `<line x1="16" y1="150" x2="304" y2="150" stroke="#34d399" stroke-width="2.2" stroke-dasharray="6 4"/><rect x="65" y="123" width="190" height="20" rx="6" fill="rgba(20,32,27,0.75)"/><text x="160" y="137" text-anchor="middle" fill="#7ae5be" font-size="11" font-weight="600">头 · 背 · 臀紧贴绿线不塌腰</text>`;
      txt.innerHTML = '🎯 <strong>垫上自检</strong>：适合仰卧薄毛巾轻点头、单脚跟轻点地、半程微臀桥。手机靠墙放地上，观察腰背是否保持平稳！';
    }
  }

  async function toggleCamera() {
    if (camStream) { stopCamera(); return; }
    try {
      camStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode }, audio: false });
      const v = document.getElementById('mirrorVideo');
      v.srcObject = camStream; v.style.display = 'block';
      v.style.transform = facingMode === 'user' ? 'scaleX(-1)' : 'none';
      document.getElementById('mirrorPlaceholder').style.display = 'none';
      document.getElementById('camToggleBtn').textContent = '⏹ 关闭摄像头';
      document.getElementById('camToggleBtn').className = 'btn btn-danger';
    } catch (e) {
      alert('无法开启摄像头：请确认浏览器已允许相机权限（微信内请点右上角用系统浏览器打开）。');
    }
  }

  function stopCamera() {
    if (camStream) { camStream.getTracks().forEach(t => t.stop()); camStream = null; }
    const v = document.getElementById('mirrorVideo'); if (v) { v.srcObject = null; v.style.display = 'none'; }
    const ph = document.getElementById('mirrorPlaceholder'); if (ph) ph.style.display = 'block';
    const btn = document.getElementById('camToggleBtn'); if (btn) { btn.textContent = '📷 开启摄像头纠姿'; btn.className = 'btn btn-primary'; }
  }

  function flipCamera() { facingMode = facingMode === 'user' ? 'environment' : 'user'; if (camStream) { stopCamera(); toggleCamera(); } }

  function snapPhoto() {
    const v = document.getElementById('mirrorVideo');
    if (!camStream || !v || v.videoWidth === 0) { alert('请先开启摄像头，摆好姿势后再点抓拍！'); return; }
    const c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight;
    const ctx = c.getContext('2d');
    if (facingMode === 'user') { ctx.translate(c.width, 0); ctx.scale(-1, 1); }
    ctx.drawImage(v, 0, 0);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = '#34d399'; ctx.lineWidth = 4; ctx.setLineDash([12, 8]);
    ctx.beginPath();
    if (gridMode === 'front') { ctx.moveTo(0, c.height * 0.4); ctx.lineTo(c.width, c.height * 0.4); }
    else if (gridMode === 'side') { ctx.moveTo(c.width * 0.5, 0); ctx.lineTo(c.width * 0.5, c.height); }
    else { ctx.moveTo(0, c.height * 0.5); ctx.lineTo(c.width, c.height * 0.5); }
    ctx.stroke();
    document.getElementById('snapResult').innerHTML = `<div style="padding:10px;border-radius:12px;background:var(--bg);border:1px solid var(--border);"><div style="font-size:12px;font-weight:700;margin-bottom:6px;color:var(--primary-dark);">📸 抓拍成功（长按可存相册，或发给 AI 帮你点评！）</div><img src="${c.toDataURL('image/jpeg', 0.85)}" style="width:100%;max-height:240px;object-fit:contain;border-radius:8px;display:block;"/></div>`;
  }

  function renderSelfCheck() {
    const box = document.getElementById('selfCheckBox'), item = SELF_CHECKS[currentCheckEx];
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
      resultHtml = badCount === 0
        ? `<div style="padding:12px;border-radius:12px;background:var(--primary-light);color:var(--primary-dark);font-size:13px;"><strong>🟢 诊断结果：动作 100% 临床标准！</strong><br/>物理卡尺完全守住，放心按当前感觉坚持练习！</div>`
        : `<div style="padding:12px;border-radius:12px;background:var(--danger-light);color:var(--danger);font-size:13px;"><strong>${badCount===1?'🟡 轻度代偿，需微调':'🔴 代偿明显，请立刻调整！'}</strong><br/><span style="color:var(--text);"><strong>纠正处方：</strong>${item.fix}</span></div>`;
    }
    box.innerHTML = qsHtml + resultHtml;
  }

  return {
    render,
    setSub(sub) { activeSub = sub; render(); },
    setGrid(mode) { gridMode = mode; renderSubBody(); },
    toggleCamera, stopCamera, flipCamera, snapPhoto,
    pickCheckEx(id) { currentCheckEx = id; renderSelfCheck(); },
    answerCheck(idx, val) { if (!checkAnswers[currentCheckEx]) checkAnswers[currentCheckEx] = {}; checkAnswers[currentCheckEx][idx] = val; renderSelfCheck(); },
    openForExercise(exId) {
      activeSub = 'mirror';
      if (SELF_CHECKS[exId]) currentCheckEx = exId;
      if (exId === 102 || exId === 104 || exId === 2 || exId === 9) gridMode = 'side';
      else if (exId === 101 || exId === 103 || exId === 105 || exId === 106 || exId === 4 || exId === 5 || exId === 8) gridMode = 'mat';
      else gridMode = 'front';
      switchTab('guide');
    }
  };
})();

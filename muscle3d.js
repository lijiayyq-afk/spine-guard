// 360° 可旋转 WebGL 三维立体人体肌肉解剖引擎（零外部依赖）
window.Muscle3D = (function () {
  const MUSCLES = [
    { id: 'dcf', name: '颈深屈肌', short: '颈深屈肌', tag: '护 C4-C7', warn: false, color: [0.06, 0.78, 0.52], yaw: 0.72, pitch: 0.08, zoom: 2.35, targetY: 0.92, anchor: [0, 0.96, 0.11], pos: '喉咙后方、紧贴颈椎 C1-C7 正前方的深层。', act: '仰卧/靠墙收下巴', feel: '脖子前侧深处微微发酸、后脑勺向上拉长，后颈完全放松。' },
    { id: 'midtrap', name: '中下斜方肌 & 菱形肌', short: '中下斜方/菱形肌', tag: '拉回圆肩', warn: false, color: [0.06, 0.65, 0.93], yaw: 3.14, pitch: 0.08, zoom: 2.85, targetY: 0.50, anchor: [0, 0.56, -0.22], pos: '后背正中、两块肩胛骨之间及内下方。', act: 'YWTL 训练、1kg 哑铃单臂扶椅划船', feel: '肩胛骨夹缝处有明显酸热感，肩膀自然向后下方打开。' },
    { id: 'cuff', name: '肩袖肌群（冈下肌）', short: '肩袖肌群', tag: '稳固肩关节', warn: false, color: [0.08, 0.76, 0.72], yaw: 2.55, pitch: 0.12, zoom: 2.75, targetY: 0.58, anchor: [0.28, 0.60, -0.20], pos: '贴附在左右肩胛骨背面外侧，从后方稳定肩关节。', act: 'YWTL 中的 W / L 动作', feel: '肩膀后侧深处微微酸胀，抬手不耸肩。' },
    { id: 'utrap', name: '上斜方肌（避坑区）', short: '上斜方肌(防耸肩)', tag: '严禁代偿', warn: true, color: [0.94, 0.27, 0.27], yaw: 2.65, pitch: 0.18, zoom: 2.55, targetY: 0.78, anchor: [0.22, 0.80, -0.11], pos: '后颈斜连到肩顶的表面肌肉（平时最硬的地方）。', act: '所有动作都要刻意“沉肩”避开它！', feel: '练哑铃时这里发紧说明耸肩代偿了，立刻减重或停下。' },
    { id: 'tricep', name: '肱三头肌 & 肱二头肌', short: '手臂前后肌', tag: '1kg哑铃塑形', warn: false, color: [0.58, 0.38, 0.96], yaw: 2.20, pitch: 0.05, zoom: 3.1, targetY: 0.42, anchor: [0.50, 0.42, -0.06], pos: '大臂后侧（拜拜肉区）与大臂前侧。', act: '1kg 锤式弯举 + 扶椅单臂俯身臂屈伸', feel: '只有大臂前后发酸，脖子和腰零负担。' },
    { id: 'tva', name: '腹横肌（天然护腰带）', short: '腹横肌(护腰带)', tag: '护 L5-S1', warn: false, color: [0.06, 0.78, 0.52], yaw: 0.52, pitch: 0.05, zoom: 3.0, targetY: -0.05, anchor: [0, -0.05, 0.24], pos: '腹部最深层，360° 横向包裹腰腹，稳住 L5-S1。', act: '死虫式（Dead Bug）', feel: '下腹深处酸热，下腰全程贴紧地面。' },
    { id: 'multi', name: '多裂肌', short: '多裂肌(脊柱沟)', tag: '锁稳腰椎', warn: false, color: [0.06, 0.65, 0.93], yaw: 3.14, pitch: 0.05, zoom: 2.85, targetY: -0.08, anchor: [0.06, -0.10, -0.18], pos: '紧贴腰椎骨左右两侧深层的纵向肌束。', act: '鸟狗式（Bird Dog）', feel: '腰背深层微微收紧，骨盆稳如泰山不晃动。' },
    { id: 'glute', name: '臀大肌 & 臀中肌', short: '臀大肌/臀中肌', tag: '替腰卸重', warn: false, color: [0.58, 0.38, 0.96], yaw: 2.75, pitch: 0.08, zoom: 3.1, targetY: -0.45, anchor: [0.18, -0.46, -0.26], pos: '覆盖骨盆后侧及外上侧，是腰椎最强的减震器。', act: '不腰酸版臀桥（Glute Bridge）', feel: '整个臀部发紧酸胀，腰部不反弓不酸痛。' }
  ];

  let inited = false, gl, canvas, loc, sphereMesh, torsoMesh, beltMesh, BONES, MUSCLE_PARTS, SKIN_PARTS;
  let selectedId = 'midtrap', xraySkin = true;
  let camYaw = 3.14, camPitch = 0.08, camDist = 2.9, camTargetY = 0.35;
  let tgtYaw = 3.14, tgtPitch = 0.08, tgtDist = 2.9, tgtTargetY = 0.35;
  let isDragging = false, lastX = 0, lastY = 0;

  function mat4Multiply(a, b) {
    const out = new Float32Array(16);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++)
      out[j*4+i] = a[i]*b[j*4] + a[4+i]*b[j*4+1] + a[8+i]*b[j*4+2] + a[12+i]*b[j*4+3];
    return out;
  }
  function mat4Perspective(fovy, aspect, near, far) {
    const f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far), out = new Float32Array(16);
    out[0] = f / aspect; out[5] = f; out[10] = (far + near) * nf; out[11] = -1; out[14] = 2 * far * near * nf;
    return out;
  }
  function mat4LookAt(eye, center, up) {
    let zx = eye[0]-center[0], zy = eye[1]-center[1], zz = eye[2]-center[2];
    let len = Math.hypot(zx, zy, zz); zx/=len; zy/=len; zz/=len;
    let xx = up[1]*zz - up[2]*zy, xy = up[2]*zx - up[0]*zz, xz = up[0]*zy - up[1]*zx;
    len = Math.hypot(xx, xy, xz); xx/=len; xy/=len; xz/=len;
    let yx = zy*xz - zz*xy, yy = zz*xx - zx*xz, yz = zx*xy - zy*xx;
    return new Float32Array([xx,yx,zx,0, xy,yy,zy,0, xz,yz,zz,0, -(xx*eye[0]+xy*eye[1]+xz*eye[2]), -(yx*eye[0]+yy*eye[1]+yz*eye[2]), -(zx*eye[0]+zy*eye[1]+zz*eye[2]), 1]);
  }
  function mat4Transform(pos, scale, rot) {
    const [tx, ty, tz] = pos, [sx, sy, sz] = scale, [rx, ry, rz] = rot;
    const cx = Math.cos(rx), sxr = Math.sin(rx), cy = Math.cos(ry), syr = Math.sin(ry), cz = Math.cos(rz), szr = Math.sin(rz);
    return new Float32Array([
      cy*cz*sx, cy*szr*sx, -syr*sx, 0,
      (cz*sxr*syr - cx*szr)*sy, (cx*cz + sxr*syr*szr)*sy, cy*sxr*sy, 0,
      (cx*cz*syr + sxr*szr)*sz, (-cz*sxr + cx*syr*szr)*sz, cx*cy*sz, 0,
      tx, ty, tz, 1
    ]);
  }

  function createSphere(lat = 18, lon = 24) {
    const pos = [], norm = [], uv = [], idx = [];
    for (let y = 0; y <= lat; y++) {
      const v = y / lat, theta = v * Math.PI, st = Math.sin(theta), ct = Math.cos(theta);
      for (let x = 0; x <= lon; x++) {
        const u = x / lon, phi = u * Math.PI * 2;
        const nx = st * Math.cos(phi), ny = ct, nz = st * Math.sin(phi);
        pos.push(nx, ny, nz); norm.push(nx, ny, nz); uv.push(u, v);
      }
    }
    for (let y = 0; y < lat; y++) for (let x = 0; x < lon; x++) {
      const a = y*(lon+1)+x, b = a+lon+1; idx.push(a, b, a+1, b, b+1, a+1);
    }
    return { pos: new Float32Array(pos), norm: new Float32Array(norm), uv: new Float32Array(uv), idx: new Uint16Array(idx) };
  }

  function createLatheTorso() {
    const rings = [[-0.85,0.34,0.20,0.24],[-0.64,0.38,0.21,0.29],[-0.44,0.37,0.22,0.28],[-0.22,0.31,0.20,0.20],[-0.02,0.26,0.19,0.17],[0.18,0.30,0.21,0.19],[0.40,0.35,0.26,0.22],[0.62,0.38,0.22,0.21],[0.78,0.32,0.16,0.17],[0.86,0.14,0.13,0.13],[1.08,0.12,0.12,0.12]];
    const segs = 32, pos = [], norm = [], uv = [], idx = [];
    for (let i = 0; i < rings.length; i++) {
      const [y, rx, rzf, rzb] = rings[i], v = i / (rings.length - 1);
      for (let j = 0; j <= segs; j++) {
        const u = j / segs, a = u * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), rz = sa >= 0 ? rzf : rzb;
        const dip = (sa < -0.5 && y > -0.45 && y < 0.75) ? (1 - 0.12 * Math.pow(-sa - 0.5, 1.5)) : 1;
        pos.push(ca * rx, y, sa * rz * dip);
        const nx = ca / rx, nz = sa / rz, nl = Math.hypot(nx, nz) || 1;
        norm.push(nx/nl, 0.08, nz/nl); uv.push(u, v);
      }
    }
    for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < segs; j++) {
      const a = i*(segs+1)+j, b = a+segs+1; idx.push(a, a+1, b, a+1, b+1, b);
    }
    return { pos: new Float32Array(pos), norm: new Float32Array(norm), uv: new Float32Array(uv), idx: new Uint16Array(idx) };
  }

  function createCylinderBelt(rTop, rBot, h, zScale = 0.74, segs = 30) {
    const pos = [], norm = [], uv = [], idx = [], rows = 8;
    for (let i = 0; i <= rows; i++) {
      const v = i / rows, y = (v - 0.5) * h, r = rBot + (rTop - rBot) * v;
      for (let j = 0; j <= segs; j++) {
        const u = j / segs, a = u * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
        pos.push(ca * r, y, sa * r * zScale);
        const nl = Math.hypot(ca, sa / zScale) || 1;
        norm.push(ca/nl, 0, (sa/zScale)/nl); uv.push(u, v);
      }
    }
    for (let i = 0; i < rows; i++) for (let j = 0; j < segs; j++) {
      const a = i*(segs+1)+j, b = a+segs+1; idx.push(a, a+1, b, a+1, b+1, b);
    }
    return { pos: new Float32Array(pos), norm: new Float32Array(norm), uv: new Float32Array(uv), idx: new Uint16Array(idx) };
  }

  function makeMesh(geo) {
    const pb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferData(gl.ARRAY_BUFFER, geo.pos, gl.STATIC_DRAW);
    const nb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, nb); gl.bufferData(gl.ARRAY_BUFFER, geo.norm, gl.STATIC_DRAW);
    const ub = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, ub); gl.bufferData(gl.ARRAY_BUFFER, geo.uv, gl.STATIC_DRAW);
    const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, geo.idx, gl.STATIC_DRAW);
    return { pb, nb, ub, ib, count: geo.idx.length };
  }

  function drawPart(mesh, modelMat, vpMat, color, alpha, eye, fiber, fresnel, emissive) {
    gl.uniformMatrix4fv(loc.uMVP, false, mat4Multiply(vpMat, modelMat));
    gl.uniformMatrix4fv(loc.uModel, false, modelMat);
    gl.uniform3fv(loc.uColor, color); gl.uniform1f(loc.uAlpha, alpha); gl.uniform3fv(loc.uEye, eye);
    gl.uniform1f(loc.uFiber, fiber); gl.uniform1f(loc.uFresnel, fresnel); gl.uniform1f(loc.uEmissive, emissive);
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.pb); gl.enableVertexAttribArray(loc.aPos); gl.vertexAttribPointer(loc.aPos, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.nb); gl.enableVertexAttribArray(loc.aNorm); gl.vertexAttribPointer(loc.aNorm, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.ub); gl.enableVertexAttribArray(loc.aUv); gl.vertexAttribPointer(loc.aUv, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mesh.ib);
    gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_SHORT, 0);
  }

  function projectPoint(pt, vpMat, w, h) {
    const [x, y, z] = pt;
    const cx = vpMat[0]*x + vpMat[4]*y + vpMat[8]*z + vpMat[12];
    const cy = vpMat[1]*x + vpMat[5]*y + vpMat[9]*z + vpMat[13];
    const cw = vpMat[3]*x + vpMat[7]*y + vpMat[11]*z + vpMat[15];
    if (cw <= 0.001) return null;
    return [(cx / cw * 0.5 + 0.5) * w, (1 - (cy / cw * 0.5 + 0.5)) * h];
  }

  function render() {
    if (!gl) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width > 10 && rect.height > 10) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.floor(rect.width * dpr), h = Math.floor(rect.height * dpr);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);

      if (!isDragging) {
        let dy = tgtYaw - camYaw;
        while (dy > Math.PI) dy -= Math.PI * 2;
        while (dy < -Math.PI) dy += Math.PI * 2;
        camYaw += dy * 0.1; camPitch += (tgtPitch - camPitch) * 0.1;
        camDist += (tgtDist - camDist) * 0.1; camTargetY += (tgtTargetY - camTargetY) * 0.1;
      }

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      const eye = [Math.sin(camYaw)*Math.cos(camPitch)*camDist, camTargetY + Math.sin(camPitch)*camDist, Math.cos(camYaw)*Math.cos(camPitch)*camDist];
      const vp = mat4Multiply(mat4Perspective(40*Math.PI/180, w/h, 0.1, 30), mat4LookAt(eye, [0, camTargetY, 0], [0, 1, 0]));

      gl.depthMask(true);
      for (const b of BONES) drawPart(b.mesh, mat4Transform(b.pos, b.scale, b.rot), vp, b.color, 1, eye, 0, 0, b.emissive);
      for (const p of MUSCLE_PARTS) if (p.id === selectedId) {
        const meta = MUSCLES.find(m => m.id === p.id);
        drawPart(p.mesh, mat4Transform(p.pos, p.scale, p.rot), vp, meta.color, 0.96, eye, p.fiber, 0, 0.22);
      }
      gl.depthMask(false);
      for (const p of MUSCLE_PARTS) if (p.id !== selectedId) {
        const meta = MUSCLES.find(m => m.id === p.id);
        drawPart(p.mesh, mat4Transform(p.pos, p.scale, p.rot), vp, meta.color, 0.24, eye, p.fiber, 0, 0);
      }
      for (const s of SKIN_PARTS) drawPart(s.mesh, mat4Transform(s.pos, s.scale, s.rot), vp, [0.68,0.75,0.84], xraySkin ? 0.26 : 0.72, eye, 0, xraySkin ? 1 : 0.3, 0);
      gl.depthMask(true);

      const sel = MUSCLES.find(m => m.id === selectedId);
      const pt = sel && projectPoint(sel.anchor, vp, rect.width, rect.height);
      const hud = document.getElementById('hudSvg');
      if (pt && hud) {
        const [px, py] = pt, goR = px < rect.width * 0.56;
        const lx = Math.max(10, Math.min(rect.width - 126, goR ? px + 32 : px - 126));
        const ly = Math.max(20, Math.min(rect.height - 42, py - 22));
        const c = sel.warn ? '#d94646' : '#2f7d65';
        hud.innerHTML = `<circle cx="${px}" cy="${py}" r="5" fill="${c}" stroke="#fff" stroke-width="2"/><line x1="${px}" y1="${py}" x2="${goR?lx:lx+114}" y2="${ly+10}" stroke="${c}" stroke-width="1.6" stroke-dasharray="3 2"/><rect x="${lx}" y="${ly-4}" width="116" height="26" rx="7" fill="rgba(28,43,36,0.86)" stroke="${c}" stroke-width="1.2"/><text x="${lx+58}" y="${ly+13}" text-anchor="middle" fill="#fff" font-size="12" font-weight="600">${sel.short}</text>`;
      }
    }
    requestAnimationFrame(render);
  }

  function select(id) {
    selectedId = id;
    const m = MUSCLES.find(x => x.id === id);
    if (!m) return;
    tgtYaw = m.yaw; tgtPitch = m.pitch; tgtDist = m.zoom; tgtTargetY = m.targetY;
    const box = document.getElementById('muscleBtns');
    if (box) {
      box.innerHTML = MUSCLES.map(item => `<button class="m-btn ${item.warn?'warn':''} ${item.id===id?'active':''}" onclick="Muscle3D.select('${item.id}')">${item.short}</button>`).join('');
    }
    const info = document.getElementById('muscleInfoBox');
    if (info) {
      info.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
          <strong>${m.name}</strong>
          <span class="badge ${m.warn?'badge-red':'badge-green'}">${m.tag}</span>
        </div>
        <div style="margin:3px 0;"><span style="color:var(--muted);">立体位置：</span>${m.pos}</div>
        <div style="margin:3px 0;"><span style="color:var(--muted);">对应动作：</span>${m.act}</div>
        <div style="margin:3px 0;"><span style="color:var(--muted);">练对感觉：</span>${m.feel}</div>
      `;
    }
  }

  function init() {
    if (inited) return;
    canvas = document.getElementById('glCanvas');
    if (!canvas) return;
    gl = canvas.getContext('webgl', { antialias: true, alpha: true });
    if (!gl) return;
    inited = true;

    const VS = `attribute vec3 aPos,aNorm;attribute vec2 aUv;uniform mat4 uMVP,uModel;varying vec3 vNorm,vWp;varying vec2 vUv;void main(){vec4 wp=uModel*vec4(aPos,1.0);vWp=wp.xyz;vNorm=normalize(mat3(uModel)*aNorm);vUv=aUv;gl_Position=uMVP*vec4(aPos,1.0);}`;
    const FS = `precision mediump float;varying vec3 vNorm,vWp;varying vec2 vUv;uniform vec3 uColor,uEye;uniform float uAlpha,uFiber,uFresnel,uEmissive;void main(){vec3 N=normalize(vNorm);if(!gl_FrontFacing)N=-N;vec3 V=normalize(uEye-vWp);vec3 L1=normalize(vec3(2.2,3.0,2.8)),L2=normalize(vec3(-2.5,1.2,-2.2));float d1=max(dot(N,L1),0.0),d2=max(dot(N,L2),0.0)*0.45;float sp=pow(max(dot(N,normalize(L1+V)),0.0),28.0)*0.35;float fm=1.0;if(uFiber>0.5)fm=0.84+0.24*(sin(vUv.y*55.0+vUv.x*12.0)*0.5+0.5);else if(uFiber>0.1)fm=0.82+0.26*(sin(vUv.y*65.0)*0.5+0.5);float rim=pow(1.0-clamp(dot(N,V),0.0,1.0),2.2);vec3 b=uColor*fm;vec3 col=b*(0.34+0.68*d1+d2)+vec3(1.0)*sp+b*uEmissive;float a=uAlpha;if(uFresnel>0.5){col=mix(col,vec3(0.75,0.86,0.96),rim*0.55);a=clamp(uAlpha*(0.35+1.35*rim),0.06,0.72);}else col+=b*rim*0.22;gl_FragColor=vec4(col,a);}`;
    const cmp = (t, s) => { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); return sh; };
    const prog = gl.createProgram();
    gl.attachShader(prog, cmp(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, cmp(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog); gl.useProgram(prog);

    loc = {
      aPos: gl.getAttribLocation(prog,'aPos'), aNorm: gl.getAttribLocation(prog,'aNorm'), aUv: gl.getAttribLocation(prog,'aUv'),
      uMVP: gl.getUniformLocation(prog,'uMVP'), uModel: gl.getUniformLocation(prog,'uModel'), uColor: gl.getUniformLocation(prog,'uColor'),
      uAlpha: gl.getUniformLocation(prog,'uAlpha'), uEye: gl.getUniformLocation(prog,'uEye'), uFiber: gl.getUniformLocation(prog,'uFiber'),
      uFresnel: gl.getUniformLocation(prog,'uFresnel'), uEmissive: gl.getUniformLocation(prog,'uEmissive')
    };

    sphereMesh = makeMesh(createSphere()); torsoMesh = makeMesh(createLatheTorso()); beltMesh = makeMesh(createCylinderBelt(0.245, 0.27, 0.36));

    BONES = [];
    for (let i = 0; i < 22; i++) {
      const t = i/21, y = -0.36 + t*1.44, z = -0.10 + Math.sin(t*Math.PI*2.15)*0.045, sz = 0.042 - t*0.014;
      const hi = (i>=15 && i<=18) || i===1 || i===2;
      BONES.push({ mesh: sphereMesh, pos: [0,y,z], scale: [sz*1.25,sz*0.72,sz*1.05], rot: [0,0,0], color: hi?[0.98,0.75,0.14]:[0.88,0.87,0.82], emissive: hi?0.35:0 });
    }
    [-1,1].forEach(s => {
      BONES.push({ mesh: sphereMesh, pos: [s*0.21,0.56,-0.175], scale: [0.11,0.17,0.025], rot: [0.1,s*0.25,s*0.18], color: [0.88,0.87,0.82], emissive: 0 });
      BONES.push({ mesh: sphereMesh, pos: [s*0.20,-0.34,-0.02], scale: [0.15,0.18,0.11], rot: [0.15,s*0.35,s*-0.22], color: [0.86,0.85,0.80], emissive: 0 });
    });

    MUSCLE_PARTS = [
      { id:'dcf', mesh:sphereMesh, pos:[-0.032,0.96,0.015], scale:[0.028,0.16,0.026], rot:[0.06,0,-0.04], fiber:1 },
      { id:'dcf', mesh:sphereMesh, pos:[ 0.032,0.96,0.015], scale:[0.028,0.16,0.026], rot:[0.06,0, 0.04], fiber:1 },
      { id:'utrap', mesh:sphereMesh, pos:[-0.17,0.83,-0.09], scale:[0.16,0.055,0.065], rot:[0.1,0.2,0.55], fiber:1 },
      { id:'utrap', mesh:sphereMesh, pos:[ 0.17,0.83,-0.09], scale:[0.16,0.055,0.065], rot:[0.1,-0.2,-0.55], fiber:1 },
      { id:'midtrap', mesh:sphereMesh, pos:[-0.09,0.62,-0.20], scale:[0.11,0.12,0.042], rot:[0.05,0.18,0.12], fiber:1 },
      { id:'midtrap', mesh:sphereMesh, pos:[ 0.09,0.62,-0.20], scale:[0.11,0.12,0.042], rot:[0.05,-0.18,-0.12], fiber:1 },
      { id:'midtrap', mesh:sphereMesh, pos:[-0.06,0.41,-0.195], scale:[0.08,0.17,0.038], rot:[-0.06,0.12,-0.22], fiber:1 },
      { id:'midtrap', mesh:sphereMesh, pos:[ 0.06,0.41,-0.195], scale:[0.08,0.17,0.038], rot:[-0.06,-0.12,0.22], fiber:1 },
      { id:'cuff', mesh:sphereMesh, pos:[-0.28,0.61,-0.175], scale:[0.095,0.105,0.048], rot:[0.08,0.42,0.1], fiber:1 },
      { id:'cuff', mesh:sphereMesh, pos:[ 0.28,0.61,-0.175], scale:[0.095,0.105,0.048], rot:[0.08,-0.42,-0.1], fiber:1 },
      { id:'tricep', mesh:sphereMesh, pos:[-0.46,0.42,-0.055], scale:[0.068,0.21,0.062], rot:[0.04,0,-0.12], fiber:1 },
      { id:'tricep', mesh:sphereMesh, pos:[ 0.46,0.42,-0.055], scale:[0.068,0.21,0.062], rot:[0.04,0, 0.12], fiber:1 },
      { id:'tricep', mesh:sphereMesh, pos:[-0.45,0.43, 0.035], scale:[0.055,0.18,0.052], rot:[0.04,0,-0.12], fiber:1 },
      { id:'tricep', mesh:sphereMesh, pos:[ 0.45,0.43, 0.035], scale:[0.055,0.18,0.052], rot:[0.04,0, 0.12], fiber:1 },
      { id:'tva', mesh:beltMesh, pos:[0,-0.04,0.02], scale:[1,1,1], rot:[0,0,0], fiber:0.3 },
      { id:'multi', mesh:sphereMesh, pos:[-0.055,-0.08,-0.165], scale:[0.044,0.24,0.042], rot:[0.06,0,0.03], fiber:1 },
      { id:'multi', mesh:sphereMesh, pos:[ 0.055,-0.08,-0.165], scale:[0.044,0.24,0.042], rot:[0.06,0,-0.03], fiber:1 },
      { id:'glute', mesh:sphereMesh, pos:[-0.16,-0.49,-0.19], scale:[0.18,0.21,0.13], rot:[-0.1,0.28,0.06], fiber:1 },
      { id:'glute', mesh:sphereMesh, pos:[ 0.16,-0.49,-0.19], scale:[0.18,0.21,0.13], rot:[-0.1,-0.28,-0.06], fiber:1 },
      { id:'glute', mesh:sphereMesh, pos:[-0.27,-0.34,-0.09], scale:[0.10,0.14,0.10], rot:[0,0.5,0.2], fiber:1 },
      { id:'glute', mesh:sphereMesh, pos:[ 0.27,-0.34,-0.09], scale:[0.10,0.14,0.10], rot:[0,-0.5,-0.2], fiber:1 }
    ];

    SKIN_PARTS = [
      { mesh:torsoMesh, pos:[0,0,0], scale:[1,1,1], rot:[0,0,0] },
      { mesh:sphereMesh, pos:[0,1.30,0.02], scale:[0.19,0.24,0.22], rot:[0.06,0,0] },
      { mesh:sphereMesh, pos:[0,1.19,0.14], scale:[0.10,0.11,0.10], rot:[0,0,0] },
      { mesh:sphereMesh, pos:[-0.41,0.67,-0.01], scale:[0.125,0.125,0.125], rot:[0,0,0] },
      { mesh:sphereMesh, pos:[ 0.41,0.67,-0.01], scale:[0.125,0.125,0.125], rot:[0,0,0] },
      { mesh:sphereMesh, pos:[-0.46,0.40,-0.01], scale:[0.095,0.27,0.095], rot:[0,0,-0.12] },
      { mesh:sphereMesh, pos:[ 0.46,0.40,-0.01], scale:[0.095,0.27,0.095], rot:[0,0, 0.12] },
      { mesh:sphereMesh, pos:[-0.52,-0.01,0.04], scale:[0.075,0.24,0.075], rot:[-0.15,0,-0.08] },
      { mesh:sphereMesh, pos:[ 0.52,-0.01,0.04], scale:[0.075,0.24,0.075], rot:[-0.15,0, 0.08] },
      { mesh:sphereMesh, pos:[-0.18,-0.86,0], scale:[0.16,0.28,0.17], rot:[0,0,0.03] },
      { mesh:sphereMesh, pos:[ 0.18,-0.86,0], scale:[0.16,0.28,0.17], rot:[0,0,-0.03] }
    ];

    canvas.addEventListener('pointerdown', e => { isDragging = true; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', e => {
      if (!isDragging) return;
      camYaw -= (e.clientX - lastX) * 0.012;
      camPitch = Math.max(-0.85, Math.min(0.85, camPitch + (e.clientY - lastY) * 0.01));
      tgtYaw = camYaw; tgtPitch = camPitch;
      lastX = e.clientX; lastY = e.clientY;
    });
    canvas.addEventListener('pointerup', () => isDragging = false);
    canvas.addEventListener('pointercancel', () => isDragging = false);
    canvas.addEventListener('wheel', e => { e.preventDefault(); camDist = Math.max(1.8, Math.min(4.6, camDist + e.deltaY * 0.002)); tgtDist = camDist; }, { passive: false });

    select('midtrap');
    render();
  }

  return {
    init,
    select,
    setView(v) {
      if (v === 'front') { tgtYaw = 0; tgtPitch = 0.05; tgtDist = 3.2; tgtTargetY = 0.25; }
      if (v === 'back')  { tgtYaw = 3.14; tgtPitch = 0.05; tgtDist = 3.2; tgtTargetY = 0.25; }
      if (v === 'side')  { tgtYaw = 1.57; tgtPitch = 0.05; tgtDist = 3.1; tgtTargetY = 0.30; }
    },
    toggleXray() {
      xraySkin = !xraySkin;
      const btn = document.getElementById('xrayBtn');
      if (btn) btn.textContent = xraySkin ? '透视:开' : '透视:关';
    }
  };
})();

(()=>{const file=x=>x;
// Custom sprites. The origin is at the waist, with feet at +13.
function paintPerson(c,x,y,o,t,name,cold=false){
 const girl=o.isGirl,kiss=o.isKissing,side=!!o.profile
 const ink='#211824', hair=girl?'#68392d':'#674437',hi=girl?'#99543c':'#9e6a47',lo=girl?'#44252a':'#432931',skin=girl?'#ffdac3':'#f4bd94',shade=girl?'#ebaa96':'#d18b6e',lip=girl?'#cf5e72':'#9d524c',shirt=cold?'#272331':girl?'#bb9481':'#262336',light=cold?'#454151':girl?'#e1bba2':'#423c50'
 const r=(a,b,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(a),Math.round(b),w,h)}
 c.save();c.translate(x,y)
 if(girl&&side)c.scale(-1,1)
 if(!o.profile){c.fillStyle='#23142c49';c.beginPath();c.ellipse(0,12,12,4,0,0,7);c.fill()}
 const stride=Math.round(o.step*(o.isRunning?4:3))||0
 for(let s of [-1,1]){
  let dx=s*4+stride*s,dy=Math.min(0,stride*s)
  r(dx-4,-3,8,15+dy,ink);r(dx-3,-2,6,12+dy,girl?'#393142':'#777381');r(dx-2,-1,2,9+dy,girl?'#4c4357':'#aba6aa')
  r(dx-4,9+dy,9,5,ink);r(dx-3,10+dy,7,3,'#fff2da');r(dx-3,12+dy,7,1,'#bcaaac')
 }
 if(o.tilt)c.rotate(o.tilt)
 if(girl){
  let w=Math.round(Math.sin(t*4))
  r(-12,-34,side?17:24,24,ink);r(-12+w,-16,side?15:24,11,ink);r(-11,-30,side?14:22,22,lo);r(-11+w,-17,5,11,hair);r(-10+w,-16,1,9,hi)
 }
 r(-9,-17,18,17,ink);r(-8,-16,16,15,shirt);r(-7,-15,2,13,light)
 r(-4,-18,8,4,shade);r(-3,-16,6,2,skin)
 if(cold){r(-8,-5,16,4,girl?'#f4dec4':'#36303c');r(0,-15,1,10,light);r(-8,-13,15,1,'#181923')}
 else if(girl){r(-4,-14,1,2,'#ffe3a0');r(4,-14,1,2,'#ffe3a0');r(-3,-12,7,1,'#f4cc83');r(0,-11,1,5,'#fff1c1');r(-1,-10,3,1,'#fff1c1')}
 for(let s of [-1,1]){
  let a=s<0?-12:7,dy=-stride*s
  r(a,-15+dy,6,14,ink);r(a+1,-14+dy,4,cold?10:6,shirt);r(a+1,-14+dy,3,2,light)
  r(a+1,(cold?-5:-9)+dy,4,cold?3:7,skin);r(a+1,-3+dy,4,1,shade)
 }
 if(kiss){r(girl?-11:7,-13,5,4,skin)}
 // Face
 c.save();if(!girl&&!side)c.translate(0,-2)
 r(-9,-36,19,16,ink);r(-7,-22,15,5,ink);r(-5,-19,11,3,ink)
 r(-8,-34,17,13,shade);r(-6,-30,15,10,skin);r(-6,-22,13,4,skin);r(-4,-19,10,2,skin)
 if(side){
  r(7,-28,3,7,skin);r(9,-25,2,2,shade);r(6,-23,4,3,skin)
  r(4,-30,5,1,lo);r(4,-27,4,kiss||o.isBlinking?1:3,ink)
  if(!kiss&&!o.isBlinking)r(6,-27,1,1,'#fff')
  r(2,-25,4,2,'#ed938a');r(9,-22,2,2,lip)
  r(-10,-35,11,13,lo);r(-10,-33,9,10,hair);r(-6,-32,2,7,hi)
  if(girl){r(-9,-27,9,19,lo);r(-7,-29,5,19,hair);r(-4,-28,1,15,hi);r(-1,-29,2,11,hair)}
  else{r(-2,-26,3,4,shade);r(0,-25,2,2,skin);r(2,-18,5,2,lo);r(6,-19,2,2,lo)}
 }else{
  const shift=o.dir||0
  for(let s of [-1,1]){
   let a=shift+s*4
   r(a-2,-30,4,1,lo);r(a-2,-27,4,1,ink)
   if(!o.isBlinking&&!o.isHappy){
    r(a-1,-26,3,3,ink);r(a,-25,2,2,girl?'#6d998d':'#936849');r(a,-26,1,1,'#fff')
    if(girl)r(a+(s<0?-3:2),-28,1,2,ink)
   }
   r(a-1,-23,3,2,girl?'#ff9d9d':'#e59480')
  }
  r(shift,-23,1,1,shade);r(shift-2,-21,4,1,lip)
  if(girl)r(shift-1,-20,3,1,'#ed8392')
  else{r(-3,-18,7,2,lo);r(-2,-17,5,1,hair)}
 }
 if(girl){
  r(-9,-38,18,5,ink);r(-6,-40,12,3,ink);r(-8,-37,16,4,hair);r(-5,-39,10,3,hair)
  r(-3,-37,1,3,hi);r(0,-36,1,4,lo);r(-7,-35,6,3,hi);r(2,-35,5,2,hi)
  r(-10,-35,6,5,hair);r(-10,-32,4,13,hair);r(-9,-29,1,10,hi)
  if(!side){r(6,-34,5,5,hair);r(8,-31,3,19,hair);r(8,-29,1,16,hi);r(7,-21,1,8,lo);r(-8,-20,2,10,hair)}
 }else{
  for(const [a,b,w,h] of [[-11,-36,5,10],[-10,-39,6,7],[-7,-42,7,8],[-2,-43,7,9],[4,-41,6,7],[7,-38,5,8],[-8,-37,5,7],[-4,-39,6,8],[2,-38,4,9]]){
   r(a,b,w,h,lo);r(a+1,b+1,w-2,h-2,hair);r(a+1,b+1,w-3,2,hi)
  }
  r(-10,-31,2,5,lo);r(-5,-34,1,5,hair);r(3,-32,2,3,hair)
 }
 c.restore();c.restore()
 if(!side&&name){
  c.save();c.font='700 10px "Pixelify Sans"';c.textAlign='center'
  c.fillStyle='#231728';c.fillText(name,x+(girl?12:-10)+1,y-49)
  c.fillStyle='#fff7da';c.fillText(name,x+(girl?12:-10),y-50);c.restore()
 }
}

function drawBouquet(canvas){

    const events = new AbortController();
    let raf;
    const listen = (type,fn) => window.addEventListener(type,fn,{signal:events.signal});
    const ctx = canvas.getContext('2d');
    const TAU = Math.PI * 2;
    const rand = (a, b) => a + Math.random() * (b - a);

    const CHARS = ' .\'`^",:;Il!i~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$';

    // Палитры: от глубокой тени (слева) до яркого блика (справа)
    const PALETTES = {
      pearl: [
        '#4c4a5e', '#6e6b84', '#9794ad', '#bfbcd2',
        '#dcdae8', '#efeef6', '#fafafe', '#ffffff'
      ],
      ivory: [
        '#524a46', '#766b64', '#a1958b', '#c9beb2',
        '#e4dccf', '#f3eee4', '#fcf9f1', '#ffffff'
      ],
      snow: [
        '#544654', '#7a6678', '#a48ea2', '#cbb7c9',
        '#e6d9e4', '#f5eef3', '#fdf9fc', '#ffffff'
      ],
      leaf: [
        '#0f4a34', '#176a4a', '#238e63', '#35b180',
        '#58d0a0', '#8ae8c2', '#c0f7de'
      ],
      stem: [
        '#0f3a28', '#17553a', '#217350', '#2f9467', '#47b883'
      ],
      satin: [
        '#4a3510', '#7a5a1c', '#ad8230', '#d9aa4a',
        '#f2c96e', '#ffe3a0', '#fff4d4'
      ],
      paper: [
        '#26232e', '#3a3645', '#544f63', '#736d86',
        '#948ea8', '#b5b0c6', '#d4d0e0', '#efedf6'
      ],
      gypso: [
        '#d9d4ea', '#f4f1fb', '#ffffff'
      ]
    };

    const points = [];

    // ------------------------------------------------------------------
    //  Геометрия
    // ------------------------------------------------------------------
    function rotate3D(x, y, z, rx, ry, rz) {
      const cy = Math.cos(ry), sy = Math.sin(ry);
      const cx = Math.cos(rx), sx = Math.sin(rx);
      const cz = Math.cos(rz), sz = Math.sin(rz);

      let y1 = y * cx - z * sx;
      let z1 = y * sx + z * cx;
      let x2 = x * cy + z1 * sy;
      let z2 = -x * sy + z1 * cy;
      let x3 = x2 * cz - y1 * sz;
      let y3 = x2 * sz + y1 * cz;
      return [x3, y3, z2];
    }

    function pushPoint(x, y, z, nx, ny, nz, type, ao, delayBase, tint) {
      const angle = Math.random() * TAU;
      const spread = 0.6 + Math.random() * 1.8;
      points.push({
        x, y, z, nx, ny, nz, type, ao,
        tint: tint || 0,
        phase: Math.random() * TAU,
        delay: Math.max(0, delayBase + Math.random() * 0.25),
        ox: Math.cos(angle) * spread,
        oy: -0.9 - Math.random() * 1.4,
        oz: Math.sin(angle) * spread
      });
    }

    // Объёмная роза: спираль лепестков + волнистый край
    function addDetailedRose(cx, cy, cz, scale, tiltX, tiltZ, paletteName, seedAngle, roseDelay) {
      const goldenAngle = 2.399963229728653;
      const petalCount = 30;

      for (let p = 0; p < petalCount; p++) {
        const t = p / (petalCount - 1);
        const angle = seedAngle + p * goldenAngle;

        const openAngle = 0.14 + Math.pow(t, 0.85) * 1.02;
        const petalHeight = (0.48 + t * 0.56) * scale;
        const petalWidth = (0.34 + t * 0.62) * scale;
        const radialOffset = (0.04 + Math.pow(t, 1.1) * 0.34) * scale;

        const uSteps = 7;
        const vSteps = 10;

        for (let iv = 0; iv <= vSteps; iv++) {
          const v = iv / vSteps;
          const widthProfile = Math.sin(Math.pow(v, 0.72) * Math.PI);

          for (let iu = -uSteps; iu <= uSteps; iu++) {
            const u = iu / uSteps;

            const localX = u * petalWidth * widthProfile * 0.55;
            const cup = (1 - u * u) * 0.18 * scale * Math.sin(v * Math.PI);
            const curlOut = v > 0.62 ? Math.pow((v - 0.62) / 0.38, 2.2) * (0.14 + 0.22 * t) * scale : 0;
            // мягкая «рюшечка» на краю лепестка
            const ruffle = v > 0.72 ? Math.sin(u * 5.5 + p * 1.7) * 0.035 * scale * ((v - 0.72) / 0.28) * (0.4 + t) : 0;
            const localZ = cup - curlOut + ruffle;
            const localY = v * petalHeight;

            const cosO = Math.cos(openAngle);
            const sinO = Math.sin(openAngle);
            const yTilt = localY * cosO - localZ * sinO;
            const zTilt = localY * sinO + localZ * cosO + radialOffset;

            const cosA = Math.cos(angle);
            const sinA = Math.sin(angle);
            const rx0 = localX * cosA + zTilt * sinA;
            const rz0 = -localX * sinA + zTilt * cosA;
            const ry0 = yTilt - 0.25 * scale * (1 - t * 0.5);

            let nx0 = -u * 0.45;
            let ny0 = 0.55 - 0.35 * v;
            let nz0 = 0.85;
            const nLen = Math.hypot(nx0, ny0, nz0) || 1;
            nx0 /= nLen; ny0 /= nLen; nz0 /= nLen;

            const nyTilt = ny0 * cosO - nz0 * sinO;
            const nzTilt = ny0 * sinO + nz0 * cosO;
            const rnx0 = nx0 * cosA + nzTilt * sinA;
            const rnz0 = -nx0 * sinA + nzTilt * cosA;

            const [fx, fy, fz] = rotate3D(rx0, ry0, rz0, tiltX, 0, tiltZ);
            const [fnx, fny, fnz] = rotate3D(rnx0, nyTilt, rnz0, tiltX, 0, tiltZ);

            const ao = 0.45 + 0.32 * v + 0.23 * t;
            // края и внешние лепестки чуть светлее — получается нежный градиент
            const tint = 0.07 * v + 0.05 * t - 0.035;

            pushPoint(
              cx + fx, cy + fy, cz + fz,
              fnx, fny, fnz,
              paletteName, ao,
              roseDelay + t * 0.45,
              tint
            );
          }
        }
      }

      // Чашелистики
      for (let s = 0; s < 5; s++) {
        const ang = (s / 5) * TAU + seedAngle;
        for (let iv = 0; iv <= 8; iv++) {
          const v = iv / 8;
          const r = (0.12 + v * 0.46) * scale;
          const w = (1 - v) * 0.12 * scale;
          for (let iu = -1; iu <= 1; iu++) {
            const lx = r * Math.cos(ang) - iu * w * Math.sin(ang);
            const lz = r * Math.sin(ang) + iu * w * Math.cos(ang);
            const ly = (-0.18 - v * 0.32 - v * v * 0.14) * scale;
            const [fx, fy, fz] = rotate3D(lx, ly, lz, tiltX, 0, tiltZ);
            pushPoint(
              cx + fx, cy + fy, cz + fz,
              Math.cos(ang), -0.35, Math.sin(ang),
              'leaf', 0.72, roseDelay - 0.15
            );
          }
        }
      }
    }

    // Стебель
    function addStem(x0, y0, z0, x2, y2, z2) {
      const x1 = (x0 + x2) * 0.36;
      const y1 = (y0 + y2) * 0.50;
      const z1 = (z0 + z2) * 0.36;
      const steps = 46;

      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const mt = 1 - t;
        const x = mt * mt * x0 + 2 * mt * t * x1 + t * t * x2;
        const y = mt * mt * y0 + 2 * mt * t * y1 + t * t * y2;
        const z = mt * mt * z0 + 2 * mt * t * z1 + t * t * z2;

        for (let k = 0; k < 5; k++) {
          const a = (k / 5) * TAU;
          const rad = 0.042;
          pushPoint(
            x + Math.cos(a) * rad, y, z + Math.sin(a) * rad,
            Math.cos(a), 0.15, Math.sin(a),
            'stem', 0.7 + 0.25 * (1 - t),
            (1 - t) * 0.55
          );
        }
      }
    }

    // Лист с прожилкой
    function addLeaf(ox, oy, oz, yaw, pitch, length, delayBase) {
      for (let i = 0; i <= 18; i++) {
        const u = i / 18;
        const width = Math.sin(Math.pow(u, 0.8) * Math.PI) * length * 0.38;
        const arch = Math.sin(u * Math.PI) * length * 0.16 - u * u * length * 0.34;

        for (let j = -5; j <= 5; j++) {
          const v = j / 5;
          const lx = u * length;
          const ly = arch + Math.abs(v) * 0.07;
          const lz = v * width;

          const [fx, fy, fz] = rotate3D(lx, ly, lz, 0, yaw, pitch);
          const vein = j === 0 ? 0.12 : 0; // светлая средняя жилка
          pushPoint(
            ox + fx, oy + fy, oz + fz,
            -0.15, 0.92, v * 0.35,
            'leaf', 0.68 + 0.32 * (1 - Math.abs(v) * 0.5),
            delayBase + u * 0.3,
            vein
          );
        }
      }
    }

    // Гипсофила: тонкие веточки с мерцающими цветочками
    function addGypsophila(cx, cy, cz, delayBase) {
      for (let s = 0; s < 2; s++) {
        const a0 = Math.random() * TAU;
        const len = 0.32 + Math.random() * 0.3;
        const lift = 0.55 + Math.random() * 0.4;
        let ex = cx, ey = cy, ez = cz;
        for (let k = 0; k <= 7; k++) {
          const t = k / 7;
          ex = cx + Math.cos(a0) * t * len;
          ey = cy + t * len * lift;
          ez = cz + Math.sin(a0) * t * len;
          pushPoint(ex, ey, ez, 0, 1, 0.3, 'stem', 0.9, delayBase);
        }
        for (let k = 0; k < 10; k++) {
          const a = Math.random() * TAU;
          const r = 0.03 + Math.random() * 0.11;
          pushPoint(
            ex + Math.cos(a) * r, ey + (Math.random() - 0.3) * 0.12, ez + Math.sin(a) * r,
            0, 1, 0.5, 'gypso', 0.95, delayBase
          );
        }
      }
    }

    // ------------------------------------------------------------------
    //  Обёртка-конус, лента и бант
    // ------------------------------------------------------------------
    const WRAP_TOP = -0.9;
    const WRAP_BOT = -2.82;

    function coneR(y) {
      return 0.14 + (y - WRAP_BOT) / (WRAP_TOP - WRAP_BOT) * 0.98;
    }

    function addWrap() {
      const A = 150, V = 40;
      for (let iv = 0; iv <= V; iv++) {
        const v = iv / V;
        for (let ia = 0; ia < A; ia++) {
          const a = (ia / A) * TAU;
          // верхний край: сзади выше, спереди ниже + лёгкая волна
          const yTop = WRAP_TOP + 0.14 * (0.5 - 0.5 * Math.sin(a)) + 0.045 * Math.sin(a * 8);
          const y = WRAP_BOT + v * (yTop - WRAP_BOT);
          const pleat = Math.sin(a * 8 + y * 2);
          const R = coneR(y) + 0.06 * Math.pow(v, 6) + 0.03 * pleat * v;
          const ao = 0.58 + 0.30 * (0.5 + 0.5 * pleat) + 0.1 * v;

          pushPoint(
            Math.cos(a) * R, y, Math.sin(a) * R,
            Math.cos(a), 0.35, Math.sin(a),
            'paper', ao,
            0.2 + v * 0.5,
            0.03 * pleat
          );
        }
      }
    }

    function addBow(yc, delay) {
      // кольцо ленты вокруг конуса
      for (let ring = 0; ring < 5; ring++) {
        const y = yc + (ring - 2) * 0.045;
        const r = coneR(y) + 0.03;
        for (let i = 0; i < 100; i++) {
          const a = (i / 100) * TAU;
          pushPoint(
            Math.cos(a) * r, y, Math.sin(a) * r,
            Math.cos(a), 0.2, Math.sin(a),
            'satin', 0.9, delay
          );
        }
      }

      // две петли банта
      for (const side of [-1, 1]) {
        const ang = side * 0.38;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const cxl = side * 0.27;
        for (let rr = 0.5; rr <= 1.001; rr += 0.1) {
          for (let i = 0; i < 46; i++) {
            const a = (i / 46) * TAU;
            const ex = Math.cos(a) * rr * 0.27;
            const ey = Math.sin(a) * rr * 0.16;
            const x = cxl + ex * ca - ey * sa * side;
            const y = yc + 0.02 + ex * sa * side + ey * ca;
            const R = coneR(y);
            const z = Math.sqrt(Math.max(0.04, R * R - x * x)) + 0.05 + 0.05 * Math.sin(a * 2) * rr;
            pushPoint(
              x, y, z,
              0, 0.15, 1,
              'satin', 0.7 + 0.35 * rr, delay + 0.1,
              0.06 * Math.sin(a * 2)
            );
          }
        }
      }

      // узелок
      for (let i = 0; i < 90; i++) {
        const a = Math.random() * TAU;
        const b = Math.acos(2 * Math.random() - 1);
        const nx = Math.sin(b) * Math.cos(a);
        const ny = Math.cos(b);
        const nz = Math.sin(b) * Math.sin(a);
        const R = coneR(yc);
        pushPoint(
          nx * 0.075, yc + 0.02 + ny * 0.075, R + 0.07 + Math.abs(nz) * 0.05,
          nx, ny, Math.abs(nz) + 0.3,
          'satin', 0.95, delay + 0.12
        );
      }

      // хвостики
      for (const side of [-1, 1]) {
        for (let i = 0; i <= 20; i++) {
          const t = i / 20;
          const x0 = side * (0.04 + t * 0.2 + Math.sin(t * 3) * 0.03);
          const y = yc - 0.05 - t * 0.55;
          const R = coneR(y);
          for (let w = -3; w <= 3; w++) {
            const x = x0 + w * (0.01 + t * 0.004);
            const z = Math.sqrt(Math.max(0.03, R * R - x * x)) + 0.045;
            pushPoint(
              x, y - Math.abs(w) * 0.004 * side * 0, z,
              0, 0.2, 1,
              'satin', 0.85 - t * 0.2, delay + 0.2 + t * 0.25,
              0.05 * Math.cos(w * 0.8)
            );
          }
        }
      }
    }

    // ------------------------------------------------------------------
    //  Сборка букета
    // ------------------------------------------------------------------
    const bouquet = [
      // Центральная главная роза
      { x:  0.00, y:  1.62, z:  0.00, s: 0.88, tx:  0.04, tz:  0.00, color: 'ivory'    },
      // Средний ярус
      { x: -1.05, y:  1.15, z:  0.62, s: 0.78, tx:  0.32, tz:  0.38, color: 'pearl'   },
      { x:  1.05, y:  1.15, z:  0.62, s: 0.78, tx:  0.32, tz: -0.38, color: 'snow'   },
      { x: -1.05, y:  1.12, z: -0.68, s: 0.76, tx: -0.34, tz:  0.38, color: 'ivory' },
      { x:  1.05, y:  1.12, z: -0.68, s: 0.76, tx: -0.34, tz: -0.38, color: 'pearl'   },
      // Внешний нижний ярус
      { x:  0.00, y:  0.76, z:  1.32, s: 0.77, tx:  0.58, tz:  0.00, color: 'snow'   },
      { x:  0.00, y:  0.84, z: -1.30, s: 0.75, tx: -0.56, tz:  0.00, color: 'pearl'   },
      { x: -1.52, y:  0.58, z: -0.02, s: 0.72, tx:  0.04, tz:  0.62, color: 'ivory'   },
      { x:  1.52, y:  0.58, z: -0.02, s: 0.72, tx:  0.04, tz: -0.62, color: 'pearl'   }
    ];

    bouquet.forEach((r, idx) => {
      const roseDelay = 0.45 + idx * 0.08;
      addDetailedRose(r.x, r.y, r.z, r.s, r.tx, r.tz, r.color, idx * 1.1, roseDelay);
      addStem(r.x, r.y - 0.25, r.z, -r.x * 0.16, -2.75, -r.z * 0.16);

      const ang = (idx / bouquet.length) * TAU + 0.35;
      addLeaf(r.x * 0.62, 0.05 - (idx % 2) * 0.32, r.z * 0.62, ang, 0.18, 1.25, 0.35 + idx * 0.04);
      addLeaf(r.x * 0.42, -0.75 - (idx % 3) * 0.22, r.z * 0.42, ang + 0.55, -0.12, 1.05, 0.25 + idx * 0.04);

      if (idx > 0) {
        addGypsophila(r.x * 0.75, r.y + 0.32, r.z * 0.75, 1.05 + idx * 0.05);
        addGypsophila(r.x * 0.9, r.y + 0.12, r.z * 0.9, 1.15 + idx * 0.04);
      }
    });

    addWrap();
    addBow(-1.5, 0.5);

    // ------------------------------------------------------------------
    //  Управление
    // ------------------------------------------------------------------
    let rotY = -0.85;
    let rotX = 0.57;
    let targetRotX = 0.57;
    let zoom = 1.0;
    let dragging = false;
    let lastX = 0, lastY = 0, dragDist = 0;

    canvas.addEventListener('pointerdown', (e) => {
      canvas.setPointerCapture?.(e.pointerId);dragging = true;
      dragDist = 0;
      lastX = e.clientX;
      lastY = e.clientY;
    });

    listen('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      dragDist += Math.abs(dx) + Math.abs(dy);
      rotY += dx * 0.008;
      targetRotX = Math.max(-0.85, Math.min(1.15, targetRotX + dy * 0.006));
      lastX = e.clientX;
      lastY = e.clientY;
    });

    listen('pointerup', (e) => {
      if (dragging && dragDist < 8) burst(e.clientX, e.clientY);
      dragging = false;
    });
    listen('pointercancel', () => { dragging = false; });

    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      zoom = Math.max(0.6, Math.min(1.75, zoom - e.deltaY * 0.0008));
    }, { passive: false });

    // ------------------------------------------------------------------
    //  Фон: аврора, боке, звёзды, падающие лепестки, искры
    // ------------------------------------------------------------------
    const STAR_COLORS = ['255,255,255', '255,246,232', '235,240,255'];
    const stars = [];
    for (let i = 0; i < 130; i++) {
      stars.push({
        x: Math.random(),
        y: Math.random(),
        phase: Math.random() * TAU,
        speed: 0.7 + Math.random() * 1.9,
        c: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
        char: Math.random() > 0.78 ? '+' : (Math.random() > 0.4 ? '.' : '·')
      });
    }

    const auroras = [
      { c: '255,110,170', p: 0.0, s: 0.62 },
      { c: '140,110,255', p: 2.1, s: 0.70 },
      { c: '255,170,120', p: 4.2, s: 0.55 }
    ];

    const bokeh = [];
    const BOKEH_COLORS = ['255,255,255', '255,240,220', '230,235,255'];
    for (let i = 0; i < 16; i++) {
      bokeh.push({
        x: Math.random(),
        y: Math.random(),
        r: 8 + Math.random() * 34,
        v: 0.004 + Math.random() * 0.012,
        ph: Math.random() * TAU,
        c: BOKEH_COLORS[Math.floor(Math.random() * BOKEH_COLORS.length)]
      });
    }

    const PETAL_COLORS = ['255,255,255', '252,246,240', '245,240,250', '255,236,240'];
    const petals = [];

    function makePetal(x, y, isBurst) {
      const c = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
      const p = {
        x, y,
        size: (4 + Math.random() * 7) * Math.max(0.75, Math.min(1.5, Math.min(window.innerWidth, window.innerHeight) / 700)),
        vy: 18 + Math.random() * 34,
        vx: 0,
        sway: 14 + Math.random() * 34,
        swayF: 0.5 + Math.random() * 1.1,
        ph: Math.random() * TAU,
        rot: Math.random() * TAU,
        vr: (Math.random() - 0.5) * 1.8,
        flip: Math.random() * TAU,
        vf: 1.2 + Math.random() * 2.2,
        depth: Math.random(),
        c,
        alpha: 0.45 + Math.random() * 0.45,
        burst: !!isBurst,
        life: 0
      };
      if (isBurst) {
        const a = Math.random() * TAU;
        const sp = 90 + Math.random() * 300;
        p.vx = Math.cos(a) * sp;
        p.vy = Math.sin(a) * sp - 120;
        p.life = 1.6 + Math.random() * 1.4;
        p.depth = 1;
        p.alpha = 0.9;
      }
      return p;
    }

    function initPetals() {
      petals.length = 0;
      const n = window.innerWidth < 560 ? 22 : 38;
      for (let i = 0; i < n; i++) {
        petals.push(makePetal(Math.random() * window.innerWidth, Math.random() * window.innerHeight, false));
      }
    }

    function burst(x, y) {
      for (let i = 0; i < 26; i++) petals.push(makePetal(x, y, true));
      // страховка от разрастания массива
      if (petals.length > 260) petals.splice(0, petals.length - 260);
    }

    function updatePetals(dt, t, w, h) {
      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        if (p.burst) {
          p.life -= dt;
          if (p.life <= 0) { petals.splice(i, 1); continue; }
          p.vx *= Math.pow(0.35, dt);
          p.vy = p.vy * Math.pow(0.5, dt) + 70 * dt;
          p.x += (p.vx + Math.sin(t * p.swayF + p.ph) * 12) * dt;
          p.y += p.vy * dt;
        } else {
          p.x += Math.cos(t * p.swayF + p.ph) * p.sway * dt;
          p.y += p.vy * dt;
          if (p.y > h + 20) {
            p.y = -20;
            p.x = Math.random() * w;
          }
          if (p.x < -30) p.x = w + 20;
          if (p.x > w + 30) p.x = -20;
        }
        p.rot += p.vr * dt;
        p.flip += p.vf * dt;
      }
    }

    function drawPetal(p) {
      const s = p.size;
      let a = p.alpha * (0.55 + 0.45 * p.depth);
      if (p.burst) a *= Math.min(1, p.life * 1.4);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, 0.3 + 0.7 * Math.abs(Math.cos(p.flip)));
      ctx.beginPath();
      ctx.moveTo(-s, 0);
      ctx.bezierCurveTo(-s * 0.4, -s * 0.95, s * 0.8, -s * 0.7, s, 0);
      ctx.bezierCurveTo(s * 0.8, s * 0.7, -s * 0.4, s * 0.95, -s, 0);
      ctx.fillStyle = `rgba(${p.c},${a.toFixed(2)})`;
      ctx.fill();
      ctx.restore();
    }

    const sparkles = [];
    const SPARK_COLORS = ['255,255,255', '255,238,200', '230,236,255'];
    for (let i = 0; i < 20; i++) {
      sparkles.push({
        a: Math.random() * TAU,
        rad: 0.26 + Math.random() * 0.4,
        yo: -0.5 + Math.random() * 1.0,
        sp: (0.07 + Math.random() * 0.2) * (Math.random() > 0.5 ? 1 : -1),
        ph: Math.random() * TAU,
        sz: 4 + Math.random() * 8,
        c: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)]
      });
    }

    function drawSparkle(x, y, s, c, alpha) {
      ctx.beginPath();
      ctx.moveTo(x, y - s);
      ctx.quadraticCurveTo(x, y, x + s, y);
      ctx.quadraticCurveTo(x, y, x, y + s);
      ctx.quadraticCurveTo(x, y, x - s, y);
      ctx.quadraticCurveTo(x, y, x, y - s);
      ctx.fillStyle = `rgba(${c},${alpha.toFixed(2)})`;
      ctx.fill();
    }

    let shoot = null;
    let nextShoot = 3.5;

    // ------------------------------------------------------------------
    //  ASCII-сетка
    // ------------------------------------------------------------------
    let cols = 0, rows = 0, cellW = 5, cellH = 8;
    let zBuf, charBuf, colorBuf;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const minDim = Math.min(window.innerWidth, window.innerHeight);
      cellH = Math.max(4.5, Math.min(12, minDim / 86));
      cellW = cellH * 0.62;
      cols = Math.ceil(window.innerWidth / cellW);
      rows = Math.ceil(window.innerHeight / cellH);

      const total = cols * rows;
      zBuf = new Float32Array(total);
      charBuf = new Array(total);
      colorBuf = new Array(total);
      initPetals();
    }

    listen('resize', resize);
    resize();

    function pickColor(type, lum) {
      const pal = PALETTES[type];
      const idx = Math.max(0, Math.min(pal.length - 1, Math.floor(lum * pal.length)));
      return pal[idx];
    }

    const startTime = performance.now()-650;
    const INTRO_POINT_DUR = 1.25;
    let lastT = 0;

    function render(now) {
      const t = (now - startTime) * 0.001;
      const dt = Math.min(0.05, Math.max(0.001, t - lastT));
      lastT = t;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const minDim = Math.min(w, h);

      // вращение
      const introSpinBoost = t < 2.8 ? Math.pow(1 - t / 2.8, 2) * 1.9 : 0;
      if (!dragging) rotY += (0.34 + introSpinBoost) * dt;
      rotX += (targetRotX - rotX) * (1 - Math.pow(0.9, dt * 60));

      const sway = Math.sin(t * 1.3) * 0.03;
      const breathe = 1 + Math.sin(t * 1.7) * 0.015;
      const introZoom = t < 2.6 ? 0.86 + 0.14 * (1 - Math.pow(1 - t / 2.6, 3)) : 1;
      const bob = Math.sin(t * 0.9) * h * 0.005;

      // ---------- Фон: чёрный с мягким светом ----------
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, w, h);

      const pulse = 0.5 + 0.5 * Math.sin(t * 1.1);
      const hx = w * 0.5, hy = h * 0.44 + bob;

      // луч прожектора сверху
      const beamW = minDim * (0.55 + 0.03 * pulse);
      const beam = ctx.createLinearGradient(0, 0, 0, h * 0.95);
      beam.addColorStop(0, 'rgba(255,248,235,0.20)');
      beam.addColorStop(0.6, 'rgba(255,248,235,0.06)');
      beam.addColorStop(1, 'rgba(255,248,235,0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(hx - minDim * 0.05, 0);
      ctx.lineTo(hx + minDim * 0.05, 0);
      ctx.lineTo(hx + beamW, h);
      ctx.lineTo(hx - beamW, h);
      ctx.closePath();
      ctx.fill();

      // тёплое мягкое гало за цветами
      ctx.globalCompositeOperation = 'lighter';
      const hr = minDim * (0.66 + 0.04 * pulse);
      const halo = ctx.createRadialGradient(hx, hy, 0, hx, hy, hr);
      halo.addColorStop(0, `rgba(255,240,225,${(0.20 + 0.06 * pulse).toFixed(3)})`);
      halo.addColorStop(0.5, 'rgba(255,225,205,0.07)');
      halo.addColorStop(1, 'rgba(255,225,205,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // световое пятно на полу
      const fy = h * 0.93;
      const floor = ctx.createRadialGradient(hx, fy, 0, hx, fy, minDim * 0.5);
      floor.addColorStop(0, 'rgba(255,235,215,0.16)');
      floor.addColorStop(1, 'rgba(255,235,215,0)');
      ctx.save();
      ctx.translate(0, fy);
      ctx.scale(1, 0.22);
      ctx.translate(0, -fy);
      ctx.fillStyle = floor;
      ctx.fillRect(0, 0, w, h * 6);
      ctx.restore();
      ctx.globalCompositeOperation = 'source-over';

      // боке
      for (const b of bokeh) {
        b.y -= b.v * dt;
        if (b.y < -0.1) { b.y = 1.1; b.x = Math.random(); }
        const bx = (b.x + Math.sin(t * 0.2 + b.ph) * 0.02) * w;
        const by = b.y * h;
        const ba = 0.035 + 0.025 * Math.sin(t * 0.8 + b.ph);
        ctx.beginPath();
        ctx.arc(bx, by, b.r, 0, TAU);
        ctx.fillStyle = `rgba(${b.c},${ba.toFixed(3)})`;
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = `rgba(${b.c},${(ba * 1.8).toFixed(3)})`;
        ctx.stroke();
      }

      ctx.font = `bold ${cellH}px "Courier New", Consolas, monospace`;
      ctx.textBaseline = 'top';

      // звёзды
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const alpha = 0.14 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        ctx.fillStyle = `rgba(${s.c},${alpha.toFixed(2)})`;
        ctx.fillText(s.char, s.x * w, s.y * h);
      }

      // падающая звезда
      if (!shoot && t > nextShoot) {
        shoot = {
          x: w * rand(0.45, 1.0), y: h * rand(0.02, 0.3),
          vx: -w * rand(0.45, 0.75), vy: h * rand(0.2, 0.4),
          life: 0
        };
      }
      if (shoot) {
        shoot.life += dt / 1.1;
        shoot.x += shoot.vx * dt;
        shoot.y += shoot.vy * dt;
        const fade = Math.sin(Math.min(1, shoot.life) * Math.PI);
        for (let k = 0; k < 14; k++) {
          const f = k * 0.018;
          ctx.fillStyle = `rgba(255,240,250,${(fade * (1 - k / 14) * 0.9).toFixed(2)})`;
          ctx.fillText(k === 0 ? '*' : '.', shoot.x - shoot.vx * f, shoot.y - shoot.vy * f);
        }
        if (shoot.life >= 1) { shoot = null; nextShoot = t + rand(6, 12); }
      }

      // дальние лепестки (за букетом)
      updatePetals(dt, t, w, h);
      for (const p of petals) if (!p.burst && p.depth < 0.45) drawPetal(p);

      // ---------- Букет ----------
      zBuf.fill(-1e9);
      charBuf.fill(null);

      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX + sway), sinX = Math.sin(rotX + sway);

      const lx1 = -0.38, ly1 = 0.70, lz1 = 0.60;
      const lx2 =  0.65, ly2 = 0.35, lz2 = -0.66;
      const lx3 = -0.70, ly3 = 0.20, lz3 = -0.50; // розовая контровая подсветка

      const fov = minDim * 1.0 * zoom * introZoom;
      const camDist = 6.8;
      const centerX = w * 0.5;
      const centerY = h * 0.50 + bob;

      const isIntroActive = t < 3.4;

      for (let i = 0; i < points.length; i++) {
        const p = points[i];

        let px = p.x * breathe;
        let py = p.y * breathe;
        let pz = p.z * breathe;
        let appearFade = 1;

        if (isIntroActive) {
          const localT = (t - p.delay) / INTRO_POINT_DUR;
          if (localT <= 0) continue;
          if (localT < 1) {
            const inv = 1 - localT;
            const ease = inv * inv * inv;
            const swirl = ease * 1.4;
            const cs = Math.cos(swirl), ss = Math.sin(swirl);
            const sx = px + p.ox * ease;
            const sz = pz + p.oz * ease;
            px = sx * cs - sz * ss;
            pz = sx * ss + sz * cs;
            py = py + p.oy * ease;
            appearFade = Math.min(1, localT * 1.6);
          }
        }

        const x1 = px * cosY + pz * sinY;
        const z1 = -px * sinY + pz * cosY;
        const y2 = py * cosX - z1 * sinX;
        const z2 = py * sinX + z1 * cosX;

        const depth = camDist - z2;
        if (depth <= 0.5) continue;

        const invZ = fov / depth;
        const sx = centerX + x1 * invZ;
        const sy = centerY - y2 * invZ;

        const col = Math.floor(sx / cellW);
        const row = Math.floor(sy / cellH);
        if (col < 0 || col >= cols || row < 0 || row >= rows) continue;

        const idx = row * cols + col;
        if (z2 > zBuf[idx]) {
          zBuf[idx] = z2;

          const nx1 = p.nx * cosY + p.nz * sinY;
          const nz1 = -p.nx * sinY + p.nz * cosY;
          const ny2 = p.ny * cosX - nz1 * sinX;
          const nz2 = p.ny * sinX + nz1 * cosX;

          const diff1 = Math.max(0, nx1 * lx1 + ny2 * ly1 + nz2 * lz1);
          const diff2 = Math.max(0, nx1 * lx2 + ny2 * ly2 + nz2 * lz2) * 0.45;
          const rim   = Math.max(0, nx1 * lx3 + ny2 * ly3 + nz2 * lz3) * 0.22;
          const spec = Math.pow(diff1, 5) * 0.32;

          let lum = (0.34 + diff1 * 0.72 + diff2 + rim + spec) * (0.55 + 0.45 * p.ao) * appearFade;
          lum = Math.max(0.05, Math.min(0.999, lum));

          if (p.type === 'gypso') {
            // мерцающие цветочки гипсофилы
            const tw = 0.5 + 0.5 * Math.sin(t * 2.6 + p.phase * 3);
            charBuf[idx] = tw > 0.78 ? '*' : (tw > 0.35 ? '+' : '·');
            colorBuf[idx] = pickColor('gypso', 0.25 + tw * 0.75);
          } else {
            charBuf[idx] = CHARS[Math.floor(lum * CHARS.length)];
            colorBuf[idx] = pickColor(p.type, lum + p.tint);
          }
        }
      }

      let lastColor = '';
      for (let r = 0; r < rows; r++) {
        const yPos = r * cellH;
        const rowOffset = r * cols;
        for (let c = 0; c < cols; c++) {
          const idx = rowOffset + c;
          const ch = charBuf[idx];
          if (!ch) continue;
          const colr = colorBuf[idx];
          if (colr !== lastColor) {
            ctx.fillStyle = colr;
            lastColor = colr;
          }
          ctx.fillText(ch, c * cellW, yPos);
        }
      }

      // ---------- Передний план ----------
      for (const p of petals) if (p.burst || p.depth >= 0.45) drawPetal(p);

      // искры
      ctx.shadowBlur = 10;
      for (const s of sparkles) {
        const tw = Math.pow(Math.max(0, Math.sin(t * 1.8 + s.ph)), 3);
        if (tw < 0.02) continue;
        const sx = centerX + Math.cos(s.a + t * s.sp) * s.rad * minDim * 0.95;
        const sy = centerY + s.yo * minDim * 0.8 + Math.sin(t * 0.7 + s.ph) * 8;
        ctx.shadowColor = `rgba(${s.c},0.9)`;
        drawSparkle(sx, sy, s.sz * (0.5 + 0.7 * tw), s.c, 0.25 + 0.75 * tw);
      }
      ctx.shadowBlur = 0;

      // нежный туман снизу
      const mist = ctx.createLinearGradient(0, h * 0.72, 0, h);
      mist.addColorStop(0, 'rgba(255,240,225,0)');
      mist.addColorStop(1, 'rgba(255,240,225,0.05)');
      ctx.fillStyle = mist;
      ctx.fillRect(0, h * 0.72, w, h * 0.28);

      // виньетка
      const vg = ctx.createRadialGradient(w * 0.5, h * 0.5, minDim * 0.45, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
      vg.addColorStop(0, 'rgba(0,0,0,0)');
      vg.addColorStop(1, 'rgba(0,0,0,0.6)');
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, w, h);

      raf=requestAnimationFrame(render);
    }

    raf=requestAnimationFrame(render);
  
 return ()=>{cancelAnimationFrame(raf);events.abort()}
}

const {PixelWorld}=(()=>{
// ============================================================================
// УЮТНЫЙ, НАСЫЩЕННЫЙ И ЖИВОЙ ПИКСЕЛЬНЫЙ МИР (МАРТ — ДЕКАБРЬ 2026)
// ============================================================================

const SEASON_PALETTES = {
  'spring-early': {
    ground1: '#c4d0c8',
    ground2: '#b6c5bc',
    patch: '#d3ded7',
    path: '#c4b199',
    pathBorder: '#857462',
    tree1: '#4c7559',
    tree2: '#355741',
    bush: '#436b4f',
    ambientTint: 'rgba(255, 214, 158, 0.08)',
    particle: 'snow-light',
  },
  spring: {
    ground1: '#85b876',
    ground2: '#78ab69',
    patch: '#96c987',
    path: '#dec7a0',
    pathBorder: '#9c8462',
    tree1: '#4a9456',
    tree2: '#32703d',
    bush: '#3d8247',
    ambientTint: 'rgba(255, 224, 170, 0.09)',
    particle: 'petals',
  },
  'spring-bloom': {
    ground1: '#7ebd73',
    ground2: '#70b065',
    patch: '#92cf87',
    path: '#e3cca4',
    pathBorder: '#9f8760',
    tree1: '#f0a2b8',
    tree2: '#d47492',
    bush: '#4c9154',
    ambientTint: 'rgba(255, 205, 180, 0.11)',
    particle: 'petals',
  },
  summer: {
    ground1: '#68b05d',
    ground2: '#5ca351',
    patch: '#7bc26f',
    path: '#e5cd9a',
    pathBorder: '#a88e5d',
    tree1: '#378742',
    tree2: '#25662f',
    bush: '#2d7538',
    ambientTint: 'rgba(255, 212, 130, 0.12)',
    particle: 'fireflies',
  },
  'summer-late': {
    ground1: '#84ad57',
    ground2: '#779f4b',
    patch: '#96bd68',
    path: '#e0c08b',
    pathBorder: '#9e8252',
    tree1: '#598a3b',
    tree2: '#3c6626',
    bush: '#497831',
    ambientTint: 'rgba(255, 188, 110, 0.14)',
    particle: 'fireflies',
  },
  autumn: {
    ground1: '#bd9251',
    ground2: '#af8445',
    patch: '#cc9f5c',
    path: '#c9a982',
    pathBorder: '#85694b',
    tree1: '#d96e2c',
    tree2: '#a34419',
    bush: '#b85a24',
    ambientTint: 'rgba(255, 168, 92, 0.15)',
    particle: 'leaves',
  },
  'autumn-late': {
    ground1: '#9b968d',
    ground2: '#8d8980',
    patch: '#aba59b',
    path: '#b09e88',
    pathBorder: '#736455',
    tree1: '#8f5938',
    tree2: '#633b24',
    bush: '#784c32',
    ambientTint: 'rgba(255, 185, 128, 0.12)',
    particle: 'snow-light',
  },
  winter: {
    ground1: '#cdd9e6',
    ground2: '#c0cedd',
    patch: '#dfe8f2',
    path: '#b5bac7',
    pathBorder: '#7b8394',
    tree1: '#2b5e47',
    tree2: '#1b4030',
    bush: '#366952',
    ambientTint: 'rgba(255, 200, 140, 0.11)',
    particle: 'snow',
  },
};

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function lerpColor(c1, c2, t) {
  const [r1, g1, b1] = hexToRgb(c1);
  const [r2, g2, b2] = hexToRgb(c2);
  return `rgb(${Math.round(lerp(r1, r2, t))},${Math.round(lerp(g1, g2, t))},${Math.round(lerp(b1, b2, t))})`;
}

class PixelWorld {
  constructor(canvas, config, chapters, callbacks) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.config = config;
    this.chapters = chapters;
    this.callbacks = callbacks;

    this.stopSpacing = 360;
    this.startX = 220;
    this.baseY = 260;

    // 0 = start, 1..N = chapters, N+1 = finale gift
    this.stops = [];
    const totalNodes = chapters.length + 2;
    for (let i = 0; i < totalNodes; i++) {
      const x = this.startX + i * this.stopSpacing;
      const wave = i === 0 ? 0 : Math.sin(i * 1.05) * 56;
      const y = this.baseY + wave;
      this.stops.push({ x, y, index: i });
    }

    this.worldWidth = this.stops[this.stops.length - 1].x + 360;
    this.worldHeight = 620;
    this.riverX = this.startX + 5.5 * this.stopSpacing;

    this.mode = 'title'; // 'title' | 'map' | 'flyover'
    this.currentStop = 0;
    this.targetStop = 0;
    this.pathProgress = 0;
    this.playerX = this.stops[0].x;
    this.playerY = this.stops[0].y;
    this.isWalking = false;
    this.walkDir = 1;
    this.walkPhase = 0;
    this.walkSpeed = 0;
    this.walkDistanceTotal = 0;
    this.arriveBounce = 0;
    this._walkHeartTimer = 0.5;
    this._stepSoundFlip = false;
    this.secretEggTaps = 0;
    this.secretUnlocked = false;
    this.petJump = 0;
    this.lastPetPos = { x: this.stops[0].x - 34, y: this.stops[0].y + 5 };
    this.cameraX = this.playerX;
    this.cameraY = this.playerY;
    this.zoom = 1;

    this.dialogueText = config.introDialogue;
    this.completedChapters = new Set();
    this.flyoverProgress = 0;

    this.groundPatches = this._generateGroundPatches();
    this.props = this._generateProps();
    this.garlands = this._generateGarlands();
    this.particles = this._generateParticles(95);
    this.birds = this._generateBirds(9);
    this.butterflies = this._generateButterflies(18);
    this.clouds = this._generateClouds(8);

    // Interactive easter eggs, sparks, footsteps & 03.04 kiss scene
    this.eggBubbles = [];
    this.burstSparks = [];
    this.portalState = null;
    this.footsteps = [];
    this._stepTimer = 0;
    this.eggCounters = { cat: 0, campfire: 0, snowman: 0 };
    this.kissTimer = 0;
    this.kissDuration = 2.0;
    this.kissHearts = [];
    this._kissDoneCb = null;

    this._time = 0;
    this._lastTs = 0;
    this._raf = null;

    this._bindEvents();
    this.resize();
  }

  _seeded(n) {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }

  _roadYAt(x) {
    if (x <= this.stops[0].x) return this.stops[0].y;
    const last = this.stops[this.stops.length - 1];
    if (x >= last.x) return last.y;
    const f = (x - this.startX) / this.stopSpacing;
    const i = Math.max(0, Math.min(this.stops.length - 2, Math.floor(f)));
    const t = f - i;
    return lerp(this.stops[i].y, this.stops[i + 1].y, t);
  }

  _seasonAtX(x) {
    const idx = Math.max(0, Math.min(this.stops.length - 1, Math.round((x - this.startX) / this.stopSpacing)));
    return this._seasonForStop(idx);
  }

  _isInFinaleClearing(x, y, pad = 0) {
    const fin = this.stops[this.stops.length - 1];
    const dx = (x - (fin.x + 56)) / (175 + pad);
    const dy = (y - (fin.y - 6)) / (135 + pad);
    return dx * dx + dy * dy < 1;
  }

  _isNearPond(x, y, pad = 18) {
    if (!this.groundPatches) return false;
    for (const gp of this.groundPatches) {
      if (gp.type !== 'pond' && gp.type !== 'lake') continue;
      const dx = (x - gp.x) / (gp.rx + pad);
      const dy = (y - gp.y) / (gp.ry + pad);
      if (dx * dx + dy * dy < 1) return true;
    }
    return false;
  }

  _generateGroundPatches() {
    // Organic rolling hills, meadow glades, cozy ponds & scenic outer lakes
    const list = [];
    const minX = this.startX - 640;
    const maxX = this.stops[this.stops.length - 1].x + 680;

    // 1. Broad rolling meadow hills across upper & lower desktop vistas
    for (let hx = minX; hx <= maxX; hx += 210) {
      const idx = Math.round((hx - minX) / 210);
      const r1 = this._seeded(idx * 23 + 7);
      const r2 = this._seeded(idx * 23 + 11);
      const r3 = this._seeded(idx * 23 + 19);
      const roadY = this._roadYAt(hx);
      const season = this._seasonAtX(hx);
      if (Math.abs(hx - this.riverX) < 110) continue;

      // Upper rolling hill
      list.push({
        type: 'hill',
        x: hx + (r1 - 0.5) * 80,
        y: roadY - 210 - r2 * 180,
        rx: 95 + r3 * 85,
        ry: 38 + r1 * 28,
        season,
      });
      // Lower rolling hill
      list.push({
        type: 'hill',
        x: hx + (r2 - 0.5) * 90,
        y: roadY + 215 + r3 * 185,
        rx: 95 + r1 * 85,
        ry: 38 + r2 * 28,
        season,
      });
    }

    // 2. Meadow patches & near-road ponds around every stop
    for (let i = 0; i < this.stops.length; i++) {
      const s = this.stops[i];
      const season = this._seasonForStop(i);
      for (let p = 0; p < 7; p++) {
        const r1 = this._seeded(i * 41 + p * 13 + 1);
        const r2 = this._seeded(i * 41 + p * 13 + 2);
        const r3 = this._seeded(i * 41 + p * 13 + 3);
        list.push({
          type: 'meadow',
          x: s.x - 190 + r1 * 380,
          y: s.y + (r2 > 0.5 ? 68 + r3 * 220 : -72 - r3 * 220),
          rx: 44 + r1 * 56,
          ry: 20 + r3 * 26,
          season,
        });
      }
      // Small cozy pond near select stops
      if (i === 2 || i === 4 || i === 7 || i === 10) {
        const px = s.x + (i === 4 || i === 10 ? -120 : 132);
        const py = s.y + (i === 2 || i === 10 ? 128 : -128);
        if (Math.abs(px - this.riverX) > 95) {
          list.push({
            type: 'pond',
            x: px,
            y: py,
            rx: 54,
            ry: 27,
            season,
            seed: i * 17,
          });
        }
      }
      // Scenic larger lakes in the outer desktop landscape (above or below the road)
      if (i === 0 || i === 3 || i === 6 || i === 9 || i === 12) {
        const above = i % 2 === 0;
        const lx = s.x + (above ? 65 : -70);
        const ly = s.y + (above ? -248 : 252);
        if (Math.abs(lx - this.riverX) > 125 && !this._isInFinaleClearing(lx, ly, 45)) {
          list.push({
            type: 'lake',
            x: lx,
            y: ly,
            rx: 86,
            ry: 40,
            season,
            seed: i * 31 + 5,
          });
        }
      }
    }
    return list;
  }

  _generateProps() {
    const props = [];
    for (let i = 0; i < this.stops.length; i++) {
      const s = this.stops[i];
      const season = this._seasonForStop(i);
      const isFinale = i === this.stops.length - 1;

      // Cozy cottages with smoking chimneys & roof lights
      if (i === 0 || i === 2 || i === 5 || i === 8 || i === 11 || isFinale) {
        props.push({
          type: 'house',
          x: s.x - 112,
          y: s.y - 115,
          season,
          seed: i * 13,
        });
        // Cozy wooden fence next to cottage
        props.push({
          type: 'fence',
          x: s.x - 172,
          y: s.y - 84,
          len: 3,
          season,
        });
        // Black cat sitting near cottage
        if (i === 0 || i === 2 || i === 5 || i === 11 || isFinale) {
          props.push({
            type: 'cat',
            x: s.x - 62,
            y: s.y - 78,
            season,
            seed: i * 19,
          });
        }
      }

      // Cozy seasonal mini-scenes between & around stops!
      if (i === 1) {
        props.push({ type: 'coffee-table', x: s.x - 95, y: s.y + 56, season });
      }
      if (i === 3) {
        props.push({ type: 'fence', x: s.x - 130, y: s.y - 74, len: 4, season });
        props.push({ type: 'picnic', x: s.x + 120, y: s.y + 82, season });
      }
      if (i === 4) {
        props.push({ type: 'tent', x: s.x + 110, y: s.y - 102, season });
        props.push({ type: 'campfire', x: s.x + 148, y: s.y - 68, season, seed: 44 });
      }
      if (i === 6) {
        props.push({ type: 'picnic', x: s.x - 96, y: s.y + 74, season });
      }
      if (i === 7 || i === 8) {
        props.push({ type: 'pumpkins', x: s.x + 122, y: s.y + 58, season });
        props.push({ type: 'stump', x: s.x - 118, y: s.y + 72, season });
      }
      if (i === 9 || i === 10) {
        props.push({ type: 'sled', x: s.x - 104, y: s.y + 62, season });
      }

      // Cute hopping bunny near forest edge
      if (i === 1 || i === 3 || i === 6 || i === 9 || i === 11) {
        props.push({
          type: 'bunny',
          x: s.x + 146,
          y: s.y - 74,
          season,
          seed: i * 37,
        });
      }

      // Street lamps (two per stop for warm cozy glow!)
      props.push({ type: 'lamp', x: s.x - 64, y: s.y - 30, season });
      if (!isFinale) {
        props.push({ type: 'lamp', x: s.x + 152, y: s.y + 26, season });
      }

      // Wooden benches & campfires along the path
      if (i % 2 === 1 && !isFinale) {
        props.push({ type: 'bench', x: s.x - 18, y: s.y + 44, season });
      } else if (i > 0 && i % 2 === 0 && !isFinale) {
        props.push({ type: 'campfire', x: s.x - 36, y: s.y + 52, season, seed: i * 29 });
      }

      // Snowmen in winter zones (outside finale heart clearing)
      if ((season === 'winter' || season === 'spring-early') && !isFinale) {
        props.push({ type: 'snowman', x: s.x + 88, y: s.y + 46, season });
      }

      // Mid-ground trees framing the road (kept clear of cottages, ponds & river)
      const treeCount = isFinale ? 6 : 16;
      for (let t = 0; t < treeCount; t++) {
        const r1 = this._seeded(i * 31 + t * 7 + 1);
        const r2 = this._seeded(i * 31 + t * 7 + 2);
        const r3 = this._seeded(i * 31 + t * 7 + 3);
        const tx = isFinale ? s.x - 210 + r1 * 95 : s.x - 175 + r1 * 355;
        const above = t % 2 === 0;
        const ty = above ? s.y - 86 - r3 * 145 : s.y + 76 + r3 * 145;
        if (Math.abs(tx - this.riverX) < 56) continue;
        if (this._isNearPond(tx, ty, 20)) continue;
        if (this._isInFinaleClearing(tx, ty, 0)) continue;
        // Don't overlap the stop's cottage
        if ((i === 0 || i === 2 || i === 5 || i === 8 || i === 11 || isFinale) && Math.hypot(tx - (s.x - 112), ty - (s.y - 115)) < 68) continue;

        let tType = 'tree';
        if (season === 'winter') tType = r2 > 0.25 ? 'pine' : 'birch';
        else if (r2 > 0.56) tType = 'pine';
        else if (r2 > 0.34) tType = 'birch';

        props.push({
          type: tType,
          x: tx,
          y: ty,
          scale: 0.84 + r1 * 0.44,
          season,
          decorated: season === 'winter' && t % 3 === 0,
          seed: i * 17 + t,
        });
      }

      // Cozy berry bushes, mossy rocks & wildflower beds along the meadow
      const bushCount = isFinale ? 4 : 10;
      for (let b = 0; b < bushCount; b++) {
        const r1 = this._seeded(i * 61 + b * 9 + 2);
        const r2 = this._seeded(i * 61 + b * 9 + 3);
        const bx = isFinale ? s.x - 195 + r1 * 80 : s.x - 175 + r1 * 350;
        const by = s.y + (b % 2 === 0 ? 54 + r2 * 150 : -58 - r2 * 150);
        if (Math.abs(bx - this.riverX) < 48 || this._isNearPond(bx, by, 10)) continue;
        props.push({
          type: b % 4 === 3 ? 'rock' : b % 4 === 2 ? 'flower-bed' : 'bush',
          x: bx,
          y: by,
          season,
          hasFlowers: b % 2 === 0,
          seed: i * 11 + b,
        });
      }

      // Dense grass tufts, flowers, mushrooms, fallen leaves, pebbles
      for (let f = 0; f < 22; f++) {
        const r1 = this._seeded(i * 53 + f * 11 + 4);
        const r2 = this._seeded(i * 53 + f * 11 + 5);
        const r3 = this._seeded(i * 53 + f * 11 + 6);
        const fx = s.x - 180 + r1 * 360;
        const fy = s.y + (r2 > 0.5 ? 42 + r3 * 220 : -46 - r3 * 220);
        if (Math.abs(fx - this.riverX) < 42 || this._isNearPond(fx, fy, 6)) continue;
        props.push({
          type: 'detail',
          x: fx,
          y: fy,
          season,
          variant: f % 5,
          seed: i * 7 + f,
        });
      }

      // Secret golden Easter-egg star hidden beside select stops!
      if (i === 1 || i === 5 || i === 8) {
        props.push({
          type: 'secret-star',
          x: s.x - 68,
          y: s.y + 52,
          season,
          seed: i * 91,
        });
      }

      // Heart made of glowing Christmas trees around the final 2027 gift!
      if (isFinale) {
        const cx = s.x + 56;
        const cy = s.y - 6;
        const heartCount = 18;
        for (let k = 0; k < heartCount; k++) {
          const angle = (k / heartCount) * Math.PI * 2;
          const hx = 16 * Math.pow(Math.sin(angle), 3);
          const hy = -(13 * Math.cos(angle) - 5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle));
          const tx = cx + hx * 8.2;
          const ty = cy + hy * 6.4;
          if (tx < cx - 80 && Math.abs(ty - s.y) < 34) continue;
          props.push({
            type: 'pine',
            x: tx,
            y: ty,
            scale: 0.78,
            season: 'winter',
            decorated: true,
            starTop: true,
            seed: 500 + k * 13,
          });
        }
      }
    }

    // === DEEP SURROUNDING WOODLAND & OUTER NATURE (fills desktop screens richly!) ===
    const worldMinX = this.startX - 720;
    const worldMaxX = this.stops[this.stops.length - 1].x + 760;
    const worldMinY = -360;
    const worldMaxY = 860;
    const cellW = 74;
    const cellH = 66;

    let cellIdx = 0;
    for (let gx = worldMinX; gx <= worldMaxX; gx += cellW) {
      for (let gy = worldMinY; gy <= worldMaxY; gy += cellH) {
        cellIdx++;
        const r1 = this._seeded(cellIdx * 17 + 3);
        const r2 = this._seeded(cellIdx * 17 + 7);
        const r3 = this._seeded(cellIdx * 17 + 13);
        const r4 = this._seeded(cellIdx * 17 + 29);

        const px = gx + (r1 - 0.5) * cellW * 0.85;
        const py = gy + (r2 - 0.5) * cellH * 0.82;
        const roadY = this._roadYAt(px);
        const distFromRoad = Math.abs(py - roadY);
        const pastLeft = px < this.startX - 95;
        const pastRight = px > this.stops[this.stops.length - 1].x + 175;

        // Keep road corridor, river, lakes & finale heart clearing open
        if (!pastLeft && !pastRight && distFromRoad < 175) continue;
        if (Math.abs(px - this.riverX) < 58) continue;
        if (this._isNearPond(px, py, 24)) continue;
        if (this._isInFinaleClearing(px, py, 16)) continue;

        const season = this._seasonAtX(px);
        // Denser forest further from the road; cozy natural glades closer in
        const density = (pastLeft || pastRight || distFromRoad > 280) ? 0.78 : 0.56;
        if (r3 > density) {
          // Open forest glade: sprinkle wildflowers, mossy boulders, fallen logs or wildlife!
          if (r4 < 0.28) {
            props.push({ type: 'flower-bed', x: px, y: py, season, seed: cellIdx * 5 });
          } else if (r4 < 0.44) {
            props.push({ type: 'rock', x: px, y: py, season, seed: cellIdx * 7 });
          } else if (r4 < 0.54) {
            props.push({ type: 'log', x: px, y: py, season, seed: cellIdx * 11 });
          } else if (r4 < 0.66) {
            props.push({ type: 'bush', x: px, y: py, season, hasFlowers: r1 > 0.4, seed: cellIdx * 13 });
          } else if (r4 < 0.705 && distFromRoad > 195 && distFromRoad < 340) {
            props.push({ type: r1 > 0.45 ? 'deer' : 'fox', x: px, y: py, season, seed: cellIdx * 23 });
          }
          continue;
        }

        // Occasional distant cozy woodland cabin tucked into the forest!
        if (r4 > 0.985 && distFromRoad > 240 && distFromRoad < 420 && !pastLeft && !pastRight) {
          props.push({ type: 'cabin-small', x: px, y: py, season, seed: cellIdx * 19 });
          continue;
        }

        // Choose rich tree variety based on season
        let treeType = 'pine';
        if (season === 'winter') {
          treeType = r4 > 0.22 ? 'pine' : 'birch';
        } else if (season === 'spring-bloom') {
          treeType = r4 < 0.44 ? 'tree' : r4 < 0.72 ? 'pine' : 'birch';
        } else if (season === 'autumn' || season === 'autumn-late') {
          treeType = r4 < 0.38 ? 'tree' : r4 < 0.68 ? 'birch' : 'pine';
        } else {
          treeType = r4 < 0.42 ? 'pine' : r4 < 0.74 ? 'tree' : 'birch';
        }

        const scaleBoost = distFromRoad > 310 ? 0.16 : 0;
        props.push({
          type: treeType,
          x: px,
          y: py,
          scale: 0.85 + r1 * 0.52 + scaleBoost,
          season,
          decorated: season === 'winter' && r4 > 0.72,
          seed: cellIdx * 13 + Math.floor(r2 * 100),
        });
      }
    }

    // Moored wooden rowboat & riverbank reeds near the bridge
    const bridgeY = this.baseY + Math.sin(5.5 * 1.05) * 56;
    props.push({
      type: 'boat',
      x: this.riverX - 6,
      y: bridgeY + 76,
      season: this._seasonAtX(this.riverX),
      seed: 777,
    });

    // Sort props by Y for crisp painter's depth order
    props.sort((a, b) => a.y - b.y);
    return props;
  }

  _generateGarlands() {
    const list = [];
    for (let i = 0; i < this.stops.length; i++) {
      const s = this.stops[i];
      if (i % 2 === 0 || i >= this.stops.length - 2) {
        list.push({
          x1: s.x - 64,
          y1: s.y - 64,
          x2: s.x + 108,
          y2: s.y - 54,
          festive: i >= this.stops.length - 2,
        });
      }
    }
    return list;
  }

  _generateParticles(count) {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        x: Math.random(),
        y: Math.random(),
        vx: -0.014 + Math.random() * 0.028,
        vy: 0.032 + Math.random() * 0.075,
        size: 2 + Math.floor(Math.random() * 3),
        phase: Math.random() * Math.PI * 2,
      });
    }
    return arr;
  }

  _generateBirds(count) {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        x: Math.random() * this.worldWidth,
        y: -160 + Math.random() * 680,
        speed: 22 + Math.random() * 24,
        phase: Math.random() * Math.PI * 2,
      });
    }
    return arr;
  }

  _generateButterflies(count) {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const stop = this.stops[1 + (i % 7)];
      arr.push({
        baseX: stop.x - 130 + this._seeded(i * 19) * 260,
        baseY: stop.y - 80 + this._seeded(i * 23) * 160,
        color: i % 3 === 0 ? '#ffd166' : i % 3 === 1 ? '#ff9ebb' : '#c7f9cc',
        phase: Math.random() * Math.PI * 2,
      });
    }
    return arr;
  }

  _generateClouds(count) {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        x: Math.random() * this.worldWidth,
        y: -180 + Math.random() * 760,
        rx: 75 + Math.random() * 70,
        ry: 30 + Math.random() * 24,
        speed: 8 + Math.random() * 9,
      });
    }
    return arr;
  }

  _seasonForStop(stopIndex) {
    if (stopIndex <= 0) return 'summer';
    if (stopIndex > this.chapters.length) return 'winter';
    return this.chapters[stopIndex - 1].season;
  }

  _bindEvents() {
    window.addEventListener('resize', () => this.resize());

    this.canvas.addEventListener('click', (e) => {
      if (this.mode !== 'map' || this.isWalking || this.kissTimer>0) return;
      const rect = this.canvas.getBoundingClientRect();
      const worldPt = this.screenToWorld(e.clientX - rect.left, e.clientY - rect.top);

      for (let i = 1; i <= this.chapters.length; i++) {
        const stop = this.stops[i];
        const chestX = stop.x + 48;
        const chestY = stop.y - 26;
        if (Math.hypot(worldPt.x - chestX, worldPt.y - chestY) < 48) {
          if (this.currentStop === i) this.callbacks.onOpenChapter?.(i - 1);
          else this.goToStop(i, true);
          return;
        }
      }

      const fin = this.stops[this.stops.length - 1];
      if (Math.hypot(worldPt.x - (fin.x + 56), worldPt.y - (fin.y - 16)) < 62) {
        if (this.currentStop === this.stops.length - 1) this.callbacks.onOpenFinale?.();
        else this.goToStop(this.stops.length - 1, true);
        return;
      }

      // Interactive couple's pet companion!
      if (this.config.pet && this.config.pet.enabled && this.config.pet.type !== 'none') {
        if (Math.hypot(worldPt.x - this.lastPetPos.x, worldPt.y - this.lastPetPos.y) < 28) {
          this.petJump = 0.48;
          const pet = this.config.pet;
          const petSay = pet.type === 'cat'
            ? `${pet.name || 'Котик'}: Мурр~ я всегда рядом! 🐾`
            : `${pet.name || 'Пёсик'}: Гав-гав! Люблю вас! 🐾`;
          this.eggBubbles.push({
            x: this.lastPetPos.x,
            y: this.lastPetPos.y - 26,
            text: petSay,
            life: 2.6,
            maxLife: 2.6,
          });
          for (let k = 0; k < 10; k++) {
            const ang = -Math.PI * (0.15 + Math.random() * 0.7);
            const spd = 25 + Math.random() * 45;
            this.burstSparks.push({
              x: this.lastPetPos.x,
              y: this.lastPetPos.y - 6,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              life: 0.7 + Math.random() * 0.3,
              color: k % 2 === 0 ? '#ff6b9d' : '#ffd166',
              size: 3.5,
            });
          }
          this.callbacks.onPetTap?.(pet.type);
          return;
        }
      }

      // Interactive easter eggs: cat, campfire, snowman, bunny, deer, fox, secret-star
      for (const prop of this.props) {
        if (
          prop.type !== 'cat' &&
          prop.type !== 'campfire' &&
          prop.type !== 'snowman' &&
          prop.type !== 'bunny' &&
          prop.type !== 'deer' &&
          prop.type !== 'fox' &&
          prop.type !== 'secret-star'
        ) {
          continue;
        }
        if (Math.hypot(worldPt.x - prop.x, worldPt.y - prop.y) < 38) {
          this._triggerEasterEgg(prop);
          return;
        }
      }
    });
  }

  _triggerEasterEgg(prop) {
    if (prop.type === 'secret-star') {
      prop.bounceUntil = this._time + 0.6;
      for (let i = 0; i < 22; i++) {
        const ang = (i / 22) * Math.PI * 2;
        const spd = 35 + Math.random() * 60;
        this.burstSparks.push({
          x: prop.x,
          y: prop.y - 6,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 12,
          life: 0.9 + Math.random() * 0.4,
          color: i % 2 === 0 ? '#ffd166' : '#ff6b9d',
          size: 4,
        });
      }
      this.secretUnlocked = true;
      this.callbacks.onSecretCoupon?.();
      return;
    }

    const key = (prop.type === 'bunny' || prop.type === 'deer' || prop.type === 'fox') ? 'cat' : prop.type;
    this.secretEggTaps++;
    const phrases = prop.type === 'bunny'
      ? ['Прыг-скок! Удачного пути ✨', 'Зайчик передаёт привет 🐇']
      : prop.type === 'deer'
      ? ['Оленёнок любуется вами 🦌✨', 'Волшебный лес хранит ваши моменты 🌲']
      : prop.type === 'fox'
      ? ['Лисичка машет хвостиком! 🦊💛', 'Фыр-фыр! Самая милая пара ✨']
      : (this.config.easterEggs?.[key] || ['✨']);
    const idx = (this.eggCounters[key] || 0) % phrases.length;
    this.eggCounters[key] = idx + 1;
    let text = phrases[idx];
    if (!this.secretUnlocked && this.secretEggTaps === 2) {
      text = 'Ещё один клик — откроется секрет! 🎟️';
    }

    prop.bounceUntil = this._time + 0.45;
    this.eggBubbles.push({
      x: prop.x,
      y: prop.y - 34,
      text,
      life: 2.8,
      maxLife: 2.8,
    });

    const colors = prop.type === 'cat' || prop.type === 'bunny'
      ? ['#ff758f', '#ffb3c6', '#ffe066']
      : prop.type === 'campfire'
      ? ['#ff6b35', '#ffd166', '#fff3b0']
      : ['#ffffff', '#bde0fe', '#ffe066'];

    for (let i = 0; i < 12; i++) {
      const ang = -Math.PI * (0.15 + Math.random() * 0.7);
      const spd = 28 + Math.random() * 55;
      this.burstSparks.push({
        x: prop.x,
        y: prop.y - 8,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.75 + Math.random() * 0.4,
        color: colors[i % colors.length],
        size: prop.type === 'cat' ? 4 : 3,
      });
    }

    if (this.secretEggTaps >= 3 && !this.secretUnlocked) {
      this.secretUnlocked = true;
      setTimeout(() => this.callbacks.onSecretCoupon?.(), 320);
      return;
    }

    this.callbacks.onEasterEgg?.(key);
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.canvas.width = Math.floor(w * dpr);
    this.canvas.height = Math.floor(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.viewW = w;
    this.viewH = h;
    this.zoom = w < 600 ? 0.96 : w < 1024 ? 1.12 : 1.25;
  }

  screenToWorld(sx, sy) {
    const z = this.mode === 'flyover' ? this.flyoverZoom : this.zoom;
    return {
      x: (sx - this.viewW / 2) / z + this.cameraX,
      y: (sy - this.viewH / 2) / z + this.cameraY,
    };
  }

  start() {
    if (this._raf) return;
    this._lastTs = performance.now();
    const loop = (ts) => {
      const dt = Math.min((ts - this._lastTs) / 1000, 0.05);
      this._lastTs = ts;
      if(document.querySelector("#flower-scene")||document.querySelector("#screen-gift.screen--active")){this._raf=requestAnimationFrame(loop);return}
      this.update(dt);
      this.render();
      this._raf = requestAnimationFrame(loop);
    };
    this._raf = requestAnimationFrame(loop);
  }

  setMode(mode) {
    this.mode = mode;
    if (mode === 'title') {
      this.currentStop = 0;
      this.targetStop = 0;
      this.pathProgress = 0;
      this.walkSpeed = 0;
      this.arriveBounce = 0;
      this.isWalking = false;
      this.playerX = this.stops[0].x;
      this.playerY = this.stops[0].y;
      this.cameraX = this.playerX + 10;
      this.cameraY = this.playerY - 12;
    } else if (mode === 'flyover') {
      this.flyoverProgress = 0;
    }
  }

  markChapterDone(chapterIndex) {
    this.completedChapters.add(chapterIndex);
  }

  triggerKissScene(onDone = null) {
    this.kissTimer = this.kissDuration;
    this._kissDoneCb = onDone;
    this.kissHearts = [];
    this.dialogueText = '';
  }

  triggerPortalDive(theme = 'petals', onDone = null) {
    this.dialogueText = '';
    this.portalState = {
      mode: 'dive',
      theme,
      t: 0,
      duration: theme === 'snowball' ? 0.42 : theme === 'flash' ? 0.36 : 0.56,
      x: this.playerX,
      y: this.playerY,
      onDone,
      doneCalled: false,
    };
    this._spawnWeatherSparks(this.playerX, this.playerY - 10, theme, 24);
  }

  triggerPortalReturn(theme = 'petals') {
    this.portalState = {
      mode: 'return',
      theme,
      t: 0,
      duration: 0.65,
      x: this.playerX,
      y: this.playerY,
      onDone: null,
      doneCalled: false,
    };
    this._spawnWeatherSparks(this.playerX, this.playerY - 8, theme, 26);
  }

  _spawnWeatherSparks(cx, cy, theme, count) {
    const palettes = {
      snowball: ['#ffffff', '#dbeafe', '#93c5fd', '#e0f2fe'],
      petals: ['#ff8ab8', '#ffc2dc', '#fff0f6', '#ffd36a'],
      flash: ['#fffbeb', '#ffd34d', '#ffffff', '#ff9ec4'],
      leaves: ['#f59e0b', '#ea580c', '#dc2626', '#fbbf24'],
    };
    const colors = palettes[theme] || palettes.petals;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 28 + Math.random() * 58;
      this.burstSparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 22,
        life: 0.75 + Math.random() * 0.45,
        color: colors[i % colors.length],
        size: 3 + (i % 3),
      });
    }
  }

  _getPointOnRoad(progress) {
    const maxIdx = this.stops.length - 1;
    const clamped = Math.max(0, Math.min(maxIdx, progress));
    const i = Math.min(maxIdx - 1, Math.floor(clamped));
    const t = clamped - i;
    const a = this.stops[i];
    const b = this.stops[i + 1];
    return {
      x: lerp(a.x, b.x, t),
      y: lerp(a.y, b.y, t),
      angle: Math.atan2(b.y - a.y, b.x - a.x),
    };
  }

  _spawnWalkDust(x, y, isRunning) {
    const season = this._seasonForStop(Math.round(this.pathProgress));
    let palette = ['#fff1d6', '#e8d9be'];
    if (season.startsWith('spring')) palette = ['#ffb7c5', '#fff0f5', '#e8dfcc'];
    else if (season.startsWith('summer')) palette = ['#ffe58f', '#f4e3b8', '#b8e0a8'];
    else if (season.startsWith('autumn')) palette = ['#f4a261', '#e76f51', '#f6d186'];
    else if (season === 'winter') palette = ['#ffffff', '#dbeafe', '#cbd5e1'];

    const count = isRunning ? 3 : 1;
    for (let i = 0; i < count; i++) {
      this.burstSparks.push({
        x: x - this.walkDir * (6 + Math.random() * 10) + (Math.random() - 0.5) * 14,
        y: y + 9 + (Math.random() - 0.5) * 4,
        vx: -this.walkDir * (14 + Math.random() * 24) + (Math.random() - 0.5) * 12,
        vy: -(16 + Math.random() * (isRunning ? 28 : 14)),
        life: 0.42 + Math.random() * 0.25,
        color: palette[Math.floor(Math.random() * palette.length)],
        size: isRunning ? (2.5 + Math.random() * 2) : 2.5,
      });
    }
  }

  goToStop(stopIndex, autoOpen = false) {
    const clamped = Math.max(0, Math.min(this.stops.length - 1, stopIndex));
    if (clamped === this.currentStop && !this.isWalking) {
      if (autoOpen && clamped >= 1 && clamped <= this.chapters.length) {
        this.callbacks.onOpenChapter?.(clamped - 1);
      } else if (autoOpen && clamped === this.stops.length - 1) {
        this.callbacks.onOpenFinale?.();
      }
      return;
    }
    this.targetStop = clamped;
    this.autoOpenOnArrive = autoOpen;
    this.walkDistanceTotal = Math.abs(clamped - this.pathProgress);
    this.isWalking = true;
    this.walkDir = clamped >= this.pathProgress ? 1 : -1;
    this.arriveBounce = 0;
    this.dialogueText = '';
  }

  update(dt) {
    this._time += dt;

    for (const p of this.particles) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.y > 1.05) { p.y = -0.05; p.x = Math.random(); }
      if (p.x < -0.05) p.x = 1.05;
      if (p.x > 1.05) p.x = -0.05;
    }

    for (const b of this.birds) {
      b.x += b.speed * dt;
      if (b.x > this.worldWidth) b.x = -60;
    }

    for (const c of this.clouds) {
      c.x += c.speed * dt;
      if (c.x > this.worldWidth + 150) c.x = -150;
    }

    for (let i = this.eggBubbles.length - 1; i >= 0; i--) {
      this.eggBubbles[i].life -= dt;
      if (this.eggBubbles[i].life <= 0) this.eggBubbles.splice(i, 1);
    }
    for (let i = this.burstSparks.length - 1; i >= 0; i--) {
      const s = this.burstSparks[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 40 * dt;
      s.life -= dt;
      if (s.life <= 0) this.burstSparks.splice(i, 1);
    }
    for (let i = this.footsteps.length - 1; i >= 0; i--) {
      this.footsteps[i].life -= dt;
      if (this.footsteps[i].life <= 0) this.footsteps.splice(i, 1);
    }

    // Update light & cute kiss moment
    if (this.kissTimer > 0) {
      this.kissTimer = Math.max(0, this.kissTimer - dt);
      const elapsed = this.kissDuration - this.kissTimer;
      if (elapsed > 0.3 && elapsed < 1.55 && Math.random() < dt * 9) {
        this.kissHearts.push({
          x: this.playerX + (Math.random() - 0.5) * 28,
          y: this.playerY - 38 + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 22,
          vy: -(28 + Math.random() * 26),
          life: 1.05,
          maxLife: 1.05,
          color: Math.random() > 0.35 ? '#ff6b9d' : '#ffd166',
          scale: Math.random() > 0.5 ? 1.05 : 0.78,
        });
      }
      if (this.kissTimer === 0 && this._kissDoneCb) {
        const cb = this._kissDoneCb;
        this._kissDoneCb = null;
        cb();
      }
    }
    for (let i = this.kissHearts.length - 1; i >= 0; i--) {
      const h = this.kissHearts[i];
      h.x += h.vx * dt;
      h.y += h.vy * dt;
      h.life -= dt;
      if (h.life <= 0) this.kissHearts.splice(i, 1);
    }

    if (this.mode === 'flyover') {
      this.flyoverProgress = Math.min(1, this.flyoverProgress + dt * 0.30);
      const startX = this.stops[0].x;
      const endX = this.stops[this.stops.length - 1].x;
      this.cameraX = lerp(startX, endX, this.flyoverProgress);
      this.cameraY = this.baseY;
      this.flyoverZoom = this.viewW < 640 ? 0.52 : 0.72;
      this.callbacks.onFlyoverTick?.(this.flyoverProgress);
      return;
    }

    if (this.arriveBounce > 0) {
      this.arriveBounce = Math.max(0, this.arriveBounce - dt);
    }
    if (this.petJump > 0) {
      this.petJump = Math.max(0, this.petJump - dt);
    }

    if (this.isWalking) {
      const diff = this.targetStop - this.pathProgress;
      const absDiff = Math.abs(diff);
      const dir = diff >= 0 ? 1 : -1;
      this.walkDir = dir;

      // Adaptively jog/run along the road when jumping across multiple months!
      const isLongTrip = this.walkDistanceTotal > 1.35 && absDiff > 0.35;
      const targetSpeed = isLongTrip ? Math.min(720, 360 + this.walkDistanceTotal * 70) : 275;
      // Smooth ease-out when approaching the destination stop
      const slowDown = absDiff < 0.32 ? Math.max(0.42, absDiff / 0.32) : 1;
      const desiredSpeed = targetSpeed * slowDown;
      this.walkSpeed = lerp(this.walkSpeed, desiredSpeed, Math.min(1, dt * 8.5));

      const segIdx = Math.max(0, Math.min(this.stops.length - 2, Math.floor(dir > 0 ? this.pathProgress : Math.max(0, this.pathProgress - 0.0001))));
      const segA = this.stops[segIdx];
      const segB = this.stops[segIdx + 1];
      const segLen = Math.max(1, Math.hypot(segB.x - segA.x, segB.y - segA.y));
      const deltaProgress = (this.walkSpeed * dt) / segLen;

      // Leave soft glowing footsteps + seasonal dust/petals/snow puffs behind them
      this._stepTimer -= dt;
      if (this._stepTimer <= 0) {
        this._stepTimer = isLongTrip ? 0.075 : 0.11;
        this.footsteps.push({
          x: this.playerX + (Math.random() - 0.5) * 16,
          y: this.playerY + 10 + (Math.random() - 0.5) * 4,
          life: 1.15,
        });
        this._spawnWalkDust(this.playerX, this.playerY, isLongTrip);
        this._stepSoundFlip = !this._stepSoundFlip;
        if (this._stepSoundFlip) {
          this.callbacks.onStep?.(this._seasonForStop(Math.round(this.pathProgress)));
        }
      }

      // Occasional floating mini-heart while walking together
      this._walkHeartTimer -= dt;
      if (this._walkHeartTimer <= 0) {
        this._walkHeartTimer = isLongTrip ? 0.55 : 0.95;
        this.kissHearts.push({
          x: this.playerX + (Math.random() - 0.5) * 18,
          y: this.playerY - 38,
          vx: -dir * (8 + Math.random() * 10),
          vy: -(22 + Math.random() * 16),
          life: 1.0,
          maxLife: 1.0,
          color: Math.random() > 0.3 ? '#ff6b9d' : '#ffd166',
          scale: 0.78,
        });
      }

      if (absDiff <= deltaProgress + 0.002) {
        this.pathProgress = this.targetStop;
        const target = this.stops[this.targetStop];
        this.playerX = target.x;
        this.playerY = target.y;
        this.currentStop = this.targetStop;
        this.isWalking = false;
        this.walkSpeed = 0;
        this.walkPhase = 0;
        this.arriveBounce = 0.42;

        // Happy arrival sparkle burst!
        this._spawnWalkDust(this.playerX, this.playerY, true);
        this._spawnWalkDust(this.playerX + 10, this.playerY, true);

        if (this.currentStop === 0) {
          this.dialogueText = this.config.introDialogue;this.callbacks.onArriveStop?.(0);
        } else if (this.currentStop <= this.chapters.length) {
          const ch = this.chapters[this.currentStop - 1];
          this.dialogueText = ch.dialogue;
          this.callbacks.onArriveStop?.(this.currentStop);
          if (this.autoOpenOnArrive) {
            this.autoOpenOnArrive = false;
            const target=this.currentStop;setTimeout(()=>{if(this.currentStop===target && !this.isWalking && this.mode==="map")this.callbacks.onOpenChapter?.(target-1)},650);
          }
        } else {
          this.dialogueText = 'А вот и главный подарок! 🎁';
          this.callbacks.onArriveStop?.(this.currentStop);
          if (this.autoOpenOnArrive) {
            this.autoOpenOnArrive = false;
            setTimeout(() => this.callbacks.onOpenFinale?.(), 350);
          }
        }
      } else {
        this.pathProgress = Math.max(0, Math.min(this.stops.length - 1, this.pathProgress + dir * deltaProgress));
        const pt = this._getPointOnRoad(this.pathProgress);
        this.playerX = pt.x;
        this.playerY = pt.y;
        this.walkPhase += dt * (isLongTrip ? 16.5 : 11.5);
      }
    }

    if (this.portalState) {
      this.portalState.t += dt;
      if (this.portalState.mode === 'dive' && !this.portalState.doneCalled && this.portalState.t >= this.portalState.duration) {
        this.portalState.doneCalled = true;
        this.portalState.onDone?.();
      } else if (this.portalState.mode === 'return' && this.portalState.t >= this.portalState.duration) {
        this.portalState = null;
      }
    }

    const lookAhead = this.isWalking ? this.walkDir * 32 : 18;
    const camTargetX = this.mode === 'title' ? this.stops[0].x + 12 : this.playerX + lookAhead;
    const camTargetY = this.mode === 'title' ? this.stops[0].y - 16 : this.playerY - 8;
    this.cameraX = lerp(this.cameraX, camTargetX, Math.min(1, dt * 6.2));
    this.cameraY = lerp(this.cameraY, camTargetY, Math.min(1, dt * 6.2));
  }

  render() {
    const ctx = this.ctx;
    const w = this.viewW;
    const h = this.viewH;
    // Light playful zoom-in during the kiss moment
    let kissFactor = 0;
    if (this.kissTimer > 0) {
      const elapsed = this.kissDuration - this.kissTimer;
      if (elapsed < 0.35) kissFactor = elapsed / 0.35;
      else if (elapsed < 1.5) kissFactor = 1;
      else kissFactor = Math.max(0, (this.kissDuration - elapsed) / 0.5);
    }
    let portalZoom = 0;
    if (this.portalState) {
      const p = Math.min(1, this.portalState.t / this.portalState.duration);
      portalZoom = this.portalState.mode === 'dive' ? p * 0.24 : (1 - p) * 0.22;
    }
    const z = this.mode === 'flyover' ? this.flyoverZoom : this.zoom * (1 + kissFactor * 0.18 + portalZoom);

    const stopFloat = Math.max(0, Math.min(this.stops.length - 1, (this.cameraX - this.startX) / this.stopSpacing));
    const idxA = Math.floor(stopFloat);
    const idxB = Math.min(this.stops.length - 1, idxA + 1);
    const frac = stopFloat - idxA;
    const palA = SEASON_PALETTES[this._seasonForStop(idxA)];
    const palB = SEASON_PALETTES[this._seasonForStop(idxB)];

    const bgColor = lerpColor(palA.ground1, palB.ground1, frac);
    const tileColor = lerpColor(palA.ground2, palB.ground2, frac);

    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.translate(Math.round(w / 2), Math.round(h / 2));
    ctx.scale(z, z);
    ctx.translate(-Math.round(lerp(this.cameraX,this.playerX,kissFactor)), -Math.round(lerp(this.cameraY,this.playerY-16,kissFactor)));

    // Soft organic pixel ground tiles with subtle grass/snow stipples
    const tileSize = 48;
    const halfW = w / (2 * z);
    const halfH = h / (2 * z);
    const left = Math.floor((this.cameraX - halfW) / tileSize) * tileSize - tileSize;
    const right = this.cameraX + halfW + tileSize;
    const top = Math.floor((this.cameraY - halfH) / tileSize) * tileSize - tileSize;
    const bottom = this.cameraY + halfH + tileSize;

    ctx.fillStyle = tileColor;
    for (let x = left; x < right; x += tileSize) {
      for (let y = top; y < bottom; y += tileSize) {
        const gx = Math.floor(x / tileSize);
        const gy = Math.floor(y / tileSize);
        if (((gx + gy) & 1) === 0) {
          ctx.fillRect(x, y, tileSize, tileSize);
        }
      }
    }
    // Subtle deterministic terrain stipples so ground feels hand-textured
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    for (let x = left; x < right; x += tileSize) {
      for (let y = top; y < bottom; y += tileSize) {
        const hVal = Math.abs(Math.sin(x * 0.13 + y * 0.37) * 43758.5453) % 1;
        if (hVal > 0.55) {
          ctx.fillRect(x + Math.floor(hVal * 28), y + Math.floor((hVal * 19) % 30), 6, 3);
        }
      }
    }

    // Organic rolling hills, meadow patches & scenic lakes/ponds
    this._drawGroundPatches(ctx, halfW + 180, halfH + 140);

    // River & wooden bridge
    this._drawRiver(ctx);

    // Winding path & footsteps
    this._drawPath(ctx, palA, palB, frac);
    for (const fs of this.footsteps) {
      ctx.fillStyle = `rgba(255, 244, 210, ${Math.min(1, fs.life) * 0.55})`;
      ctx.fillRect(Math.round(fs.x - 2), Math.round(fs.y - 1), 4, 3);
    }

    const cullX = halfW + 150;
    const cullY = halfH + 170;

    // Props behind characters
    for (const prop of this.props) {
      if (Math.abs(prop.x - this.cameraX) > cullX || Math.abs(prop.y - this.cameraY) > cullY) continue;
      if (prop.y <= this.playerY + 12) this._drawProp(ctx, prop);
    }

    // Chapter chests & signposts
    for (let i = 1; i <= this.chapters.length; i++) {
      const s = this.stops[i];
      if (Math.abs(s.x - this.cameraX) > cullX + 60) continue;
      const ch = this.chapters[i - 1];
      if(kissFactor<1){
        ctx.save();ctx.globalAlpha=1-kissFactor
        this._drawChestAndSign(ctx, s.x, s.y, ch, this.completedChapters.has(i - 1), this.currentStop === i);
        ctx.restore()
      }
    }

    // Finale giant gift
    const finStop = this.stops[this.stops.length - 1];
    if (Math.abs(finStop.x - this.cameraX) < cullX + 120) {
      this._drawFinaleGift(ctx, finStop.x + 56, finStop.y - 16);
    }

    // Ground portal vortex behind couple when diving into or returning from a month
    if (this.portalState && this.mode !== 'flyover') {
      this._drawGroundPortal(ctx, this.portalState);
    }

    // Characters or flyover trail
    if (this.mode !== 'flyover') {
      this._drawCouple(ctx, this.playerX, this.playerY);
    } else {
      this._drawFlyoverTrail(ctx);
    }

    // Props in front of characters
    for (const prop of this.props) {
      if (Math.abs(prop.x - this.cameraX) > cullX || Math.abs(prop.y - this.cameraY) > cullY) continue;
      if (prop.y > this.playerY + 12) this._drawProp(ctx, prop);
    }

    // Overhead warm fairy-light garlands
    for (const g of this.garlands) {
      if (Math.abs((g.x1 + g.x2) / 2 - this.cameraX) < w / z + 260) {
        this._drawGarland(ctx, g);
      }
    }

    // Drifting soft cloud shadows across the meadow
    for (const c of this.clouds) {
      if (Math.abs(c.x - this.cameraX) > w / z + 200) continue;
      ctx.fillStyle = 'rgba(20, 18, 36, 0.05)';
      ctx.beginPath();
      ctx.ellipse(c.x, c.y, c.rx, c.ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Living creatures: butterflies & birds
    this._drawButterflies(ctx, w / z);
    this._drawBirds(ctx, w / z);

    // Easter egg sparks & bubbles
    for (const s of this.burstSparks) {
      ctx.globalAlpha = Math.max(0, Math.min(1, s.life / 0.5));
      ctx.fillStyle = s.color;
      ctx.fillRect(Math.round(s.x), Math.round(s.y), s.size, s.size);
    }
    // 03.04 kiss scene floating pixel hearts
    for (const kh of this.kissHearts) {
      ctx.globalAlpha = Math.max(0, Math.min(1, kh.life / 0.6));
      this._drawPixelHeart(ctx, kh.x, kh.y, kh.scale*.61, kh.color);
    }
    ctx.globalAlpha = 1;
    for (const eb of this.eggBubbles) {
      ctx.globalAlpha = Math.max(0, Math.min(1, eb.life / 0.45));
      this._drawDialogueBubble(ctx, eb.x, eb.y, eb.text);
    }
    ctx.globalAlpha = 1;

    ctx.restore();

    // Soft airy pastel glow during the quick kiss moment
    if (kissFactor > 0.01) {
      const spot = ctx.createRadialGradient(w / 2, h / 2, 60, w / 2, h / 2, Math.max(w, h) * 0.65);
      spot.addColorStop(0, `rgba(255, 165, 195, ${0.14 * kissFactor})`);
      spot.addColorStop(1, `rgba(28, 14, 38, ${0.22 * kissFactor})`);
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.globalAlpha = kissFactor;
      const floatY = h * 0.25 - (1 - kissFactor) * 10;
      ctx.font = '700 32px "Caveat", cursive';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillText('18 июля ♥', w / 2 + 1.5, floatY + 1.5);
      ctx.fillStyle = '#fff0f5';
      ctx.fillText('18 июля ♥', w / 2, floatY);
      ctx.restore();
    }

    // Weather particles
    this._drawParticles(ctx, palA.particle);

    // Dynamic day-to-night cycle along the year (Morning -> Sunny Day -> Golden Sunset -> Cozy Winter Night)
    this._drawDayNightAtmosphere(ctx, w, h, stopFloat);

    // Cozy warm candlelight / sunset tint + soft vignette
    ctx.fillStyle = palA.ambientTint;
    ctx.fillRect(0, 0, w, h);

    const vig = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.34, w / 2, h / 2, Math.max(w, h) * 0.78);
    vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vig.addColorStop(1, 'rgba(18, 12, 24, 0.34)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
  }

  _drawDayNightAtmosphere(ctx, w, h, stopFloat) {
    const idx = Math.max(0, Math.min(this.stops.length - 1, Math.round(stopFloat)));
    const season = this._seasonForStop(idx);
    const isFinale = idx >= this.stops.length - 1;

    ctx.save();
    if (season === 'winter' || isFinale) {
      // Cozy starry winter twilight with warm lantern glow around the couple!
      const nightStrength = isFinale ? 1.0 : 0.72;
      const rad = ctx.createRadialGradient(w * 0.5, h * 0.5, 48, w * 0.5, h * 0.5, Math.max(w, h) * 0.68);
      rad.addColorStop(0, `rgba(255, 214, 130, ${0.07 * nightStrength})`);
      rad.addColorStop(0.42, `rgba(20, 28, 72, ${0.22 * nightStrength})`);
      rad.addColorStop(1, `rgba(10, 14, 42, ${0.42 * nightStrength})`);
      ctx.fillStyle = rad;
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < 16; i++) {
        const sx = ((i * 97 + 31) % 100) * 0.01 * w;
        const sy = ((i * 53 + 17) % 45) * 0.01 * h;
        const tw = (0.35 + 0.65 * Math.sin(this._time * 2.8 + i * 1.7)) * nightStrength;
        ctx.fillStyle = `rgba(255, 244, 196, ${tw * 0.85})`;
        ctx.fillRect(Math.round(sx), Math.round(sy), 2.5, 2.5);
      }
    } else if (season.startsWith('spring')) {
      // Fresh spring morning glow
      const g = ctx.createLinearGradient(0, 0, w * 0.7, h * 0.8);
      g.addColorStop(0, 'rgba(255, 224, 236, 0.14)');
      g.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    } else if (season.startsWith('summer')) {
      // Warm bright summer sunbeams
      const g = ctx.createLinearGradient(w * 0.85, 0, w * 0.2, h * 0.85);
      g.addColorStop(0, 'rgba(255, 245, 185, 0.12)');
      g.addColorStop(0.55, 'rgba(255, 235, 150, 0.04)');
      g.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    } else {
      // Golden autumn sunset!
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, 'rgba(255, 122, 68, 0.19)');
      g.addColorStop(0.55, 'rgba(255, 178, 92, 0.10)');
      g.addColorStop(1, 'rgba(92, 34, 62, 0.13)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.restore();
  }

  _drawGroundPatches(ctx, cullX, cullY = 500) {
    for (const gp of this.groundPatches) {
      if (Math.abs(gp.x - this.cameraX) > cullX || Math.abs(gp.y - this.cameraY) > cullY) continue;
      const pal = SEASON_PALETTES[gp.season] || SEASON_PALETTES.winter;

      if (gp.type === 'hill') {
        // Soft elevated meadow plateau / rolling hill with subtle 3D rim
        ctx.fillStyle = 'rgba(20, 24, 34, 0.10)';
        ctx.beginPath();
        ctx.ellipse(gp.x, gp.y + 7, gp.rx, gp.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.patch;
        ctx.globalAlpha = 0.52;
        ctx.beginPath();
        ctx.ellipse(gp.x, gp.y, gp.rx, gp.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.25;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(gp.x - gp.rx * 0.14, gp.y - gp.ry * 0.18, gp.rx * 0.58, gp.ry * 0.45, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      } else if (gp.type === 'meadow') {
        ctx.fillStyle = pal.patch;
        ctx.globalAlpha = 0.42;
        ctx.beginPath();
        ctx.ellipse(gp.x, gp.y, gp.rx, gp.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      } else if (gp.type === 'pond' || gp.type === 'lake') {
        const isLake = gp.type === 'lake';
        const isWinter = gp.season === 'winter';
        // Sandy / mossy shore rim
        ctx.fillStyle = isWinter ? '#e8f1fa' : '#7b9968';
        ctx.beginPath();
        ctx.ellipse(gp.x, gp.y, gp.rx + 5, gp.ry + 4, 0, 0, Math.PI * 2);
        ctx.fill();
        // Water (or frozen crystalline ice in winter!)
        ctx.fillStyle = isWinter ? '#9bd0f5' : '#3a86c4';
        ctx.beginPath();
        ctx.ellipse(gp.x, gp.y, gp.rx, gp.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        // Deeper inner water tone
        ctx.fillStyle = isWinter ? '#b9e2fc' : '#2e72ad';
        ctx.beginPath();
        ctx.ellipse(gp.x, gp.y + 2, gp.rx * 0.72, gp.ry * 0.65, 0, 0, Math.PI * 2);
        ctx.fill();

        // Shimmering water highlights / ice gleam
        const sh = Math.sin(this._time * 2.2 + gp.seed) * 4;
        ctx.fillStyle = isWinter ? 'rgba(255,255,255,0.75)' : '#8ad0ff';
        ctx.fillRect(gp.x - gp.rx * 0.38 + sh, gp.y - 6, isLake ? 22 : 14, 3);
        ctx.fillRect(gp.x + gp.rx * 0.12 - sh, gp.y + 6, isLake ? 18 : 12, 3);

        if (!isWinter) {
          // Floating lily pads with pink lotus
          ctx.fillStyle = '#3b8c4e';
          ctx.fillRect(gp.x + gp.rx * 0.42, gp.y - 8, 9, 6);
          ctx.fillStyle = '#ffb3c6';
          ctx.fillRect(gp.x + gp.rx * 0.42 + 3, gp.y - 7, 3, 3);
          if (isLake) {
            ctx.fillStyle = '#3b8c4e';
            ctx.fillRect(gp.x - gp.rx * 0.52, gp.y + 8, 10, 6);
            ctx.fillStyle = '#fff0f6';
            ctx.fillRect(gp.x - gp.rx * 0.52 + 3, gp.y + 9, 3, 3);
          }
          // Cute swimming duck
          const dx = gp.x + Math.sin(this._time * 0.65 + gp.seed) * (gp.rx * 0.38);
          const dy = gp.y - 2 + Math.cos(this._time * 1.35 + gp.seed) * 3;
          ctx.fillStyle = '#fff5d6';
          ctx.fillRect(dx - 4, dy, 8, 5);
          ctx.fillRect(dx + 1, dy - 4, 4, 4);
          ctx.fillStyle = '#f28b30';
          ctx.fillRect(dx + 5, dy - 2, 3, 2);
        }

        // Tiny wooden pier on scenic lakes
        if (isLake) {
          const px = gp.x - gp.rx - 4;
          const py = gp.y - 6;
          ctx.fillStyle = '#5c3a21';
          ctx.fillRect(px, py + 9, 3, 6);
          ctx.fillRect(px + 20, py + 9, 3, 6);
          ctx.fillStyle = '#9c683f';
          ctx.fillRect(px - 2, py, 28, 11);
          ctx.fillStyle = '#6e4526';
          for (let k = 0; k < 28; k += 6) ctx.fillRect(px - 2 + k, py, 1.5, 11);
          ctx.strokeStyle = '#18141f';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(px - 2, py, 28, 11);
        }

        // Swaying cattail reeds on shore
        ctx.fillStyle = isWinter ? '#94a3b8' : '#3c6e3d';
        ctx.fillRect(gp.x - gp.rx + 4, gp.y - 12, 2, 12);
        ctx.fillRect(gp.x - gp.rx + 9, gp.y - 10, 2, 10);
        ctx.fillRect(gp.x + gp.rx - 10, gp.y + 4, 2, 11);
        ctx.fillStyle = '#6e472b';
        ctx.fillRect(gp.x - gp.rx + 3, gp.y - 14, 4, 4);
      }
    }
  }

  _drawRiver(ctx) {
    const rx = this.riverX;
    // Soft grassy/sandy banks
    ctx.fillStyle = 'rgba(218, 198, 152, 0.45)';
    ctx.fillRect(rx - 37, -520, 74, 1640);
    ctx.fillStyle = '#3c85c4';
    ctx.fillRect(rx - 30, -520, 60, 1640);
    ctx.fillStyle = '#2d6ea8';
    ctx.fillRect(rx - 30, -520, 6, 1640);
    ctx.fillRect(rx + 24, -520, 6, 1640);

    ctx.fillStyle = '#7ac2fa';
    for (let y = -480; y < 1080; y += 34) {
      const shimmer = Math.sin(this._time * 2.2 + y * 0.05) * 4;
      ctx.fillRect(rx - 14 + shimmer, y, 16, 3);
      ctx.fillRect(rx + 4 - shimmer, y + 16, 12, 3);
    }
    for (const ly of [-160, 35, 145, 360, 460, 610]) {
      const bob = Math.sin(this._time * 1.8 + ly) * 2;
      ctx.fillStyle = '#3b8c4e';
      ctx.fillRect(rx - 14, ly + bob, 11, 8);
      ctx.fillStyle = '#ffb3c6';
      ctx.fillRect(rx - 10, ly + 1 + bob, 4, 4);
    }

    const by = this.baseY + Math.sin(5.5 * 1.05) * 56;
    ctx.fillStyle = '#6e4526';
    ctx.fillRect(rx - 40, by - 25, 80, 50);
    ctx.fillStyle = '#9c683f';
    for (let px = rx - 36; px < rx + 36; px += 10) {
      ctx.fillRect(px, by - 21, 7, 42);
    }
    ctx.fillStyle = '#472a16';
    ctx.fillRect(rx - 40, by - 27, 80, 5);
    ctx.fillRect(rx - 40, by + 22, 80, 5);

    for (const [lx, ly] of [[rx - 36, by - 27], [rx + 32, by - 27], [rx - 36, by + 20], [rx + 32, by + 20]]) {
      ctx.fillStyle = '#ffe38a';
      ctx.fillRect(lx, ly - 4, 5, 5);
      const gl = ctx.createRadialGradient(lx + 2, ly - 2, 1, lx + 2, ly - 2, 18);
      gl.addColorStop(0, 'rgba(255, 224, 130, 0.5)');
      gl.addColorStop(1, 'rgba(255, 224, 130, 0)');
      ctx.fillStyle = gl;
      ctx.beginPath();
      ctx.arc(lx + 2, ly - 2, 18, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  _drawPath(ctx, palA, palB, frac) {
    const pathColor = lerpColor(palA.path, palB.path, frac);
    const borderColor = lerpColor(palA.pathBorder, palB.pathBorder, frac);

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 44;
    ctx.beginPath();
    this.stops.forEach((s, i) => (i === 0 ? ctx.moveTo(s.x, s.y) : ctx.lineTo(s.x, s.y)));
    ctx.stroke();

    ctx.strokeStyle = pathColor;
    ctx.lineWidth = 36;
    ctx.stroke();

    ctx.fillStyle = 'rgba(255,248,230,0.42)';
    for (let i = 0; i < this.stops.length - 1; i++) {
      const a = this.stops[i];
      const b = this.stops[i + 1];
      for (let t = 0.12; t < 0.92; t += 0.14) {
        const px = lerp(a.x, b.x, t);
        const py = lerp(a.y, b.y, t);
        ctx.fillRect(Math.round(px - 4), Math.round(py - 2), 8, 4);
      }
    }

    const fin = this.stops[this.stops.length - 1];
    ctx.fillStyle = '#f2f6fc';
    ctx.beginPath();
    ctx.ellipse(fin.x + 56, fin.y - 4, 66, 36, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#9aa8bd';
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  _drawGarland(ctx, g) {
    ctx.save();
    ctx.strokeStyle = '#241f29';
    ctx.lineWidth = 1.5;
    const midX = (g.x1 + g.x2) / 2;
    const midY = (g.y1 + g.y2) / 2 + 18;
    ctx.beginPath();
    ctx.moveTo(g.x1, g.y1);
    ctx.quadraticCurveTo(midX, midY, g.x2, g.y2);
    ctx.stroke();

    const bulbs = 7;
    const festiveColors = ['#ffd666', '#ff7b89', '#7ae5a8', '#8ecae6'];
    for (let i = 1; i < bulbs; i++) {
      const t = i / bulbs;
      const bx = (1 - t) * (1 - t) * g.x1 + 2 * (1 - t) * t * midX + t * t * g.x2;
      const by = (1 - t) * (1 - t) * g.y1 + 2 * (1 - t) * t * midY + t * t * g.y2;
      const flicker = 0.72 + 0.28 * Math.sin(this._time * 3.5 + i * 1.4);
      const col = g.festive ? festiveColors[i % festiveColors.length] : '#ffe28a';

      const glow = ctx.createRadialGradient(bx, by + 2, 1, bx, by + 2, 14);
      glow.addColorStop(0, `rgba(255, 220, 125, ${0.6 * flicker})`);
      glow.addColorStop(1, 'rgba(255, 220, 125, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(bx, by + 2, 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = col;
      ctx.fillRect(Math.round(bx - 2), Math.round(by), 4, 4);
    }
    ctx.restore();
  }

  _drawFlyoverTrail(ctx) {
    const startX = this.stops[0].x;
    const endX = this.stops[this.stops.length - 1].x;
    const curX = lerp(startX, endX, this.flyoverProgress);

    ctx.save();
    ctx.strokeStyle = 'rgba(255, 224, 115, 0.9)';
    ctx.lineWidth = 7;
    ctx.shadowColor = '#ffd54f';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    this.stops.forEach((s, i) => {
      if (s.x <= curX) {
        if (i === 0) ctx.moveTo(s.x, s.y);
        else ctx.lineTo(s.x, s.y);
      }
    });
    ctx.stroke();
    ctx.restore();
  }

  _drawProp(ctx, prop) {
    const pal = SEASON_PALETTES[prop.season] || SEASON_PALETTES.winter;
    const x = Math.round(prop.x);
    const bounce = prop.bounceUntil && this._time < prop.bounceUntil
      ? -Math.abs(Math.sin((prop.bounceUntil - this._time) * 14)) * 7
      : 0;
    const y = Math.round(prop.y + bounce);
    const sway = Math.sin(this._time * 1.7 + (prop.seed || 0)) * 1.6;

    if (prop.type === 'pine') {
      const s = prop.scale || 1;
      // Soft elliptical ground shadow
      ctx.fillStyle = 'rgba(14, 16, 26, 0.18)';
      ctx.beginPath();
      ctx.ellipse(x, y + 8 * s, 18 * s, 6 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      // Textured trunk
      ctx.fillStyle = '#4e321d';
      ctx.fillRect(x - 4 * s, y - 5 * s, 8 * s, 13 * s);
      ctx.fillStyle = '#6c472b';
      ctx.fillRect(x - 1 * s, y - 4 * s, 3 * s, 11 * s);
      // 3 rich layered boughs with shaded left side & sunlit highlight
      for (let layer = 0; layer < 3; layer++) {
        const ly = y - 10 * s - layer * 13 * s;
        const lw = (25 - layer * 5) * s;
        const sw = sway * (layer + 1) * 0.35;
        ctx.fillStyle = layer === 0 ? pal.tree2 : pal.tree1;
        ctx.beginPath();
        ctx.moveTo(x + sw, ly - 19 * s);
        ctx.lineTo(x - lw + sw * 0.4, ly + 4 * s);
        ctx.lineTo(x + lw + sw * 0.4, ly + 4 * s);
        ctx.closePath();
        ctx.fill();
        // Subtle sunlit right facet
        ctx.fillStyle = 'rgba(255, 255, 220, 0.10)';
        ctx.beginPath();
        ctx.moveTo(x + sw, ly - 19 * s);
        ctx.lineTo(x + sw * 0.4, ly + 4 * s);
        ctx.lineTo(x + lw + sw * 0.4, ly + 4 * s);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#18141f';
        ctx.lineWidth = 2;
        ctx.stroke();

        if (prop.season === 'winter') {
          ctx.fillStyle = '#f5f9ff';
          ctx.beginPath();
          ctx.moveTo(x + sw, ly - 19 * s);
          ctx.lineTo(x - lw * 0.52 + sw * 0.6, ly - 6 * s);
          ctx.lineTo(x + lw * 0.52 + sw * 0.6, ly - 6 * s);
          ctx.closePath();
          ctx.fill();
        }
        if (prop.decorated) {
          const blink = 0.65 + 0.35 * Math.sin(this._time * 4 + layer * 2 + prop.seed);
          ctx.fillStyle = layer % 2 === 0 ? `rgba(255, 218, 102, ${blink})` : `rgba(255, 118, 136, ${blink})`;
          ctx.fillRect(x - lw * 0.45 + sw * 0.5, ly - 2 * s, 3, 3);
          ctx.fillRect(x + lw * 0.3 + sw * 0.5, ly - 5 * s, 3, 3);
        }
      }
      if (prop.starTop) {
        const topX = x + sway * 1.05;
        const topY = y - 10 * s - 2 * 13 * s - 19 * s;
        const glow = ctx.createRadialGradient(topX, topY, 1, topX, topY, 10);
        glow.addColorStop(0, 'rgba(255, 226, 112, 0.78)');
        glow.addColorStop(1, 'rgba(255, 226, 112, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(topX, topY, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffe066';
        ctx.fillRect(topX - 2, topY - 2, 4, 4);
      }
    } else if (prop.type === 'tree') {
      // Lush multi-clustered deciduous oak / sakura / autumn maple!
      const s = prop.scale || 1;
      ctx.fillStyle = 'rgba(14, 16, 26, 0.18)';
      ctx.beginPath();
      ctx.ellipse(x, y + 8 * s, 19 * s, 6.5 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      // Flared tree trunk with bark highlight
      ctx.fillStyle = '#5a3a22';
      ctx.fillRect(x - 5 * s, y - 14 * s, 10 * s, 22 * s);
      ctx.fillRect(x - 7 * s, y + 4 * s, 14 * s, 4 * s);
      ctx.fillStyle = '#7a5233';
      ctx.fillRect(x - 1 * s, y - 13 * s, 3.5 * s, 19 * s);
      // Dark outline & shaded lower canopy clusters
      const cx = x + sway * 0.7;
      const cy = y - 28 * s;
      ctx.fillStyle = '#18141f';
      for (const [ox, oy, r] of [[-13, 3, 13], [13, 3, 13], [0, -8, 16], [-10, -7, 12], [10, -7, 12]]) {
        ctx.beginPath();
        ctx.arc(cx + ox * s, cy + oy * s, (r + 1.8) * s, 0, Math.PI * 2);
        ctx.fill();
      }
      // Deep foliage shadow layer
      ctx.fillStyle = pal.tree2;
      for (const [ox, oy, r] of [[-13, 3, 12.5], [13, 3, 12.5], [0, 3, 13.5]]) {
        ctx.beginPath();
        ctx.arc(cx + ox * s, cy + oy * s, r * s, 0, Math.PI * 2);
        ctx.fill();
      }
      // Lush main crown puffs
      ctx.fillStyle = pal.tree1;
      for (const [ox, oy, r] of [[0, -8, 15.5], [-10, -6, 11.5], [10, -6, 11.5], [-12, 1, 10], [12, 1, 10]]) {
        ctx.beginPath();
        ctx.arc(cx + ox * s, cy + oy * s, r * s, 0, Math.PI * 2);
        ctx.fill();
      }
      // Sunlit top highlights & seasonal accents (sakura blossoms / golden autumn leaves)
      ctx.fillStyle = prop.season === 'spring-bloom'
        ? '#ffd6e6'
        : prop.season === 'autumn'
        ? '#ffb347'
        : 'rgba(255, 250, 200, 0.22)';
      ctx.beginPath();
      ctx.arc(cx - 4 * s, cy - 13 * s, 7.5 * s, 0, Math.PI * 2);
      ctx.arc(cx + 8 * s, cy - 10 * s, 6 * s, 0, Math.PI * 2);
      ctx.fill();
      if (prop.season === 'spring-bloom' || prop.season === 'summer') {
        ctx.fillStyle = prop.season === 'spring-bloom' ? '#fff0f6' : '#ffe066';
        ctx.fillRect(cx - 9 * s, cy - 6 * s, 3 * s, 3 * s);
        ctx.fillRect(cx + 6 * s, cy - 12 * s, 3 * s, 3 * s);
        ctx.fillRect(cx + 11 * s, cy + 1 * s, 3 * s, 3 * s);
      }
    } else if (prop.type === 'birch') {
      // Classic Russian white-barked birch tree with black dashes & airy crown!
      const s = prop.scale || 1;
      ctx.fillStyle = 'rgba(14, 16, 26, 0.16)';
      ctx.beginPath();
      ctx.ellipse(x, y + 7 * s, 14 * s, 5 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      // White birch trunk + crisp dark bark marks
      ctx.fillStyle = '#18141f';
      ctx.fillRect(x - 4 * s, y - 20 * s, 8 * s, 28 * s);
      ctx.fillStyle = '#f2efe9';
      ctx.fillRect(x - 3 * s, y - 19 * s, 6 * s, 26 * s);
      ctx.fillStyle = '#2d2836';
      ctx.fillRect(x - 3 * s, y - 14 * s, 3 * s, 1.8 * s);
      ctx.fillRect(x + 0.5 * s, y - 8 * s, 2.5 * s, 1.8 * s);
      ctx.fillRect(x - 2.5 * s, y - 2 * s, 3.5 * s, 1.8 * s);
      ctx.fillRect(x, y + 3 * s, 3 * s, 1.5 * s);
      // Airy birch canopy
      const cx = x + sway * 0.85;
      const cy = y - 32 * s;
      const leafMain = prop.season === 'autumn' || prop.season === 'autumn-late'
        ? '#f2be42'
        : prop.season === 'winter'
        ? '#dce8f5'
        : '#6db560';
      const leafDark = prop.season === 'autumn' || prop.season === 'autumn-late'
        ? '#d18d28'
        : prop.season === 'winter'
        ? '#a7bfd9'
        : '#4c8f43';
      ctx.fillStyle = '#18141f';
      for (const [ox, oy, r] of [[-8, 3, 10], [8, 3, 10], [0, -8, 12], [-5, -15, 8], [6, -13, 8]]) {
        ctx.beginPath();
        ctx.arc(cx + ox * s, cy + oy * s, (r + 1.6) * s, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = leafDark;
      ctx.beginPath();
      ctx.arc(cx - 8 * s, cy + 3 * s, 9.5 * s, 0, Math.PI * 2);
      ctx.arc(cx + 8 * s, cy + 3 * s, 9.5 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = leafMain;
      for (const [ox, oy, r] of [[0, -8, 11.5], [-5, -15, 7.5], [6, -13, 7.5], [-7, 0, 8], [7, 0, 8]]) {
        ctx.beginPath();
        ctx.arc(cx + ox * s, cy + oy * s, r * s, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(255, 255, 225, 0.28)';
      ctx.beginPath();
      ctx.arc(cx - 3 * s, cy - 14 * s, 5 * s, 0, Math.PI * 2);
      ctx.fill();
    } else if (prop.type === 'rock') {
      // Mossy / snow-dusted pixel boulder cluster
      ctx.fillStyle = 'rgba(14, 16, 26, 0.16)';
      ctx.beginPath();
      ctx.ellipse(x, y + 5, 13, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#18141f';
      ctx.fillRect(x - 11, y - 6, 17, 11);
      ctx.fillRect(x + 2, y - 3, 10, 8);
      ctx.fillStyle = '#7e8494';
      ctx.fillRect(x - 9.5, y - 4.5, 14, 8);
      ctx.fillRect(x + 3, y - 1.5, 7.5, 5.5);
      ctx.fillStyle = '#a3aab8';
      ctx.fillRect(x - 8, y - 4.5, 10, 3);
      // Moss or winter snow cap
      ctx.fillStyle = prop.season === 'winter' ? '#f4f8ff' : pal.bush;
      ctx.fillRect(x - 8, y - 5.5, 11, 2.5);
    } else if (prop.type === 'log') {
      // Fallen mossy forest log with tiny red toadstools
      ctx.fillStyle = 'rgba(14, 16, 26, 0.16)';
      ctx.fillRect(x - 15, y + 3, 30, 4);
      ctx.fillStyle = '#18141f';
      ctx.fillRect(x - 15, y - 4, 30, 8);
      ctx.fillStyle = '#6e472b';
      ctx.fillRect(x - 14, y - 3, 28, 6);
      ctx.fillStyle = '#8c5d3a';
      ctx.fillRect(x - 13, y - 2.5, 22, 2);
      ctx.fillStyle = '#c49a6c';
      ctx.fillRect(x + 10, y - 2.5, 3.5, 5);
      ctx.fillStyle = prop.season === 'winter' ? '#f4f8ff' : '#4a8c4e';
      ctx.fillRect(x - 9, y - 3.5, 10, 2.5);
      // Tiny mushrooms
      ctx.fillStyle = '#fff5e6';
      ctx.fillRect(x - 3, y - 7, 2.5, 4);
      ctx.fillStyle = '#e03e52';
      ctx.fillRect(x - 5, y - 9, 6.5, 3);
    } else if (prop.type === 'flower-bed') {
      // Lush blooming wildflower glade / autumn fern / winter frost sparkles
      if (prop.season === 'winter') {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
        ctx.beginPath();
        ctx.ellipse(x, y, 16, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        const tw = 0.5 + 0.5 * Math.sin(this._time * 4 + (prop.seed || 0));
        ctx.fillStyle = `rgba(186, 230, 253, ${tw})`;
        ctx.fillRect(x - 6, y - 3, 3, 3);
        ctx.fillRect(x + 5, y, 3, 3);
      } else {
        const cols = prop.season === 'autumn' || prop.season === 'autumn-late'
          ? ['#e87a24', '#f2b84b', '#c94c2c', '#f7d06b']
          : ['#ff85a2', '#ffe066', '#c7a4ff', '#fff7e6', '#ff6b9d'];
        for (let k = 0; k < 6; k++) {
          const ox = ((k * 11) % 24) - 12;
          const oy = ((k * 7) % 12) - 6;
          ctx.fillStyle = pal.bush;
          ctx.fillRect(x + ox + sway * 0.25, y + oy + 2, 2, 4);
          ctx.fillStyle = cols[(k + (prop.seed || 0)) % cols.length];
          ctx.fillRect(x + ox - 1 + sway * 0.35, y + oy - 1, 4, 4);
        }
      }
    } else if (prop.type === 'deer') {
      // Gentle animated forest deer peeking from the woods!
      const bob = Math.sin(this._time * 2.2 + (prop.seed || 0)) * 1.2;
      ctx.fillStyle = 'rgba(14, 16, 26, 0.18)';
      ctx.fillRect(x - 8, y + 6, 17, 4);
      // Legs
      ctx.fillStyle = '#5c3a21';
      ctx.fillRect(x - 6, y + 1, 2.5, 7);
      ctx.fillRect(x + 3.5, y + 1, 2.5, 7);
      // Body & white tail
      ctx.fillStyle = '#18141f';
      ctx.fillRect(x - 8, y - 7, 16, 9);
      ctx.fillStyle = '#b57b45';
      ctx.fillRect(x - 7, y - 6, 14, 7);
      ctx.fillStyle = '#f5e8d3';
      ctx.fillRect(x - 9, y - 5, 3, 3);
      // Neck, head & antlers
      ctx.fillStyle = '#b57b45';
      ctx.fillRect(x + 4, y - 15 + bob, 4.5, 10);
      ctx.fillRect(x + 4, y - 16 + bob, 8, 5);
      ctx.fillStyle = '#18141f';
      ctx.fillRect(x + 9, y - 14.5 + bob, 1.8, 1.8);
      // Little antlers
      ctx.fillStyle = '#6e472b';
      ctx.fillRect(x + 5, y - 21 + bob, 1.5, 5);
      ctx.fillRect(x + 8, y - 21 + bob, 1.5, 5);
      ctx.fillRect(x + 3.5, y - 20 + bob, 3, 1.5);
      ctx.fillRect(x + 8, y - 20 + bob, 3, 1.5);
    } else if (prop.type === 'fox') {
      // Cozy red pixel fox with fluffy white-tipped wagging tail!
      const wag = Math.sin(this._time * 4 + (prop.seed || 0)) * 2.2;
      ctx.fillStyle = 'rgba(14, 16, 26, 0.18)';
      ctx.fillRect(x - 8, y + 5, 16, 3.5);
      // Fluffy tail
      ctx.fillStyle = '#e0642b';
      ctx.fillRect(x - 12, y - 3 + wag * 0.5, 7, 4.5);
      ctx.fillStyle = '#fff5e6';
      ctx.fillRect(x - 13, y - 3 + wag * 0.5, 3, 4);
      // Body & head
      ctx.fillStyle = '#18141f';
      ctx.fillRect(x - 6, y - 5, 12, 9);
      ctx.fillStyle = '#e0642b';
      ctx.fillRect(x - 5, y - 4, 10, 7);
      ctx.fillRect(x + 2, y - 10, 8, 7);
      // Pointy ears & white muzzle
      ctx.fillRect(x + 2, y - 13, 2.5, 3);
      ctx.fillRect(x + 7, y - 13, 2.5, 3);
      ctx.fillStyle = '#fff5e6';
      ctx.fillRect(x + 4, y - 6, 5, 3);
      ctx.fillStyle = '#18141f';
      ctx.fillRect(x + 7, y - 8, 1.8, 1.8);
    } else if (prop.type === 'cabin-small') {
      // Distant cozy woodland log cabin with warm glowing window & chimney smoke!
      for (let sm = 0; sm < 2; sm++) {
        const p = (this._time * 0.4 + sm * 0.5 + (prop.seed || 0) * 0.1) % 1;
        ctx.fillStyle = `rgba(255, 250, 244, ${(1 - p) * 0.45})`;
        ctx.beginPath();
        ctx.arc(x + 11 + Math.sin(p * 4) * 3, y - 24 - p * 22, 2.5 + p * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(14, 16, 26, 0.2)';
      ctx.fillRect(x - 20, y + 14, 42, 7);
      ctx.fillStyle = '#9c6844';
      ctx.fillRect(x - 18, y - 4, 36, 20);
      ctx.strokeStyle = '#18141f';
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 18, y - 4, 36, 20);
      ctx.fillStyle = prop.season === 'winter' ? '#3d507d' : '#8c3b42';
      ctx.beginPath();
      ctx.moveTo(x - 23, y - 3);
      ctx.lineTo(x, y - 22);
      ctx.lineTo(x + 23, y - 3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      if (prop.season === 'winter') {
        ctx.fillStyle = '#f5f9ff';
        ctx.beginPath();
        ctx.moveTo(x - 16, y - 10);
        ctx.lineTo(x, y - 22);
        ctx.lineTo(x + 16, y - 10);
        ctx.closePath();
        ctx.fill();
      }
      // Warm amber cabin window glow
      const glow = ctx.createRadialGradient(x - 6, y + 5, 2, x - 6, y + 5, 26);
      glow.addColorStop(0, 'rgba(255, 210, 108, 0.45)');
      glow.addColorStop(1, 'rgba(255, 210, 108, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x - 6, y + 5, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffd670';
      ctx.fillRect(x - 11, y + 1, 8, 8);
      ctx.fillStyle = '#5c391e';
      ctx.fillRect(x + 3, y + 4, 8, 12);
    } else if (prop.type === 'boat') {
      // Gently bobbing wooden rowboat moored on the river!
      const bob = Math.sin(this._time * 2.1 + (prop.seed || 0)) * 2.2;
      const by = Math.round(y + bob);
      ctx.fillStyle = 'rgba(18, 42, 72, 0.25)';
      ctx.beginPath();
      ctx.ellipse(x, by + 6, 14, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#7d4d2a';
      ctx.beginPath();
      ctx.moveTo(x - 14, by);
      ctx.lineTo(x - 9, by + 7);
      ctx.lineTo(x + 9, by + 7);
      ctx.lineTo(x + 14, by);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#18141f';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.fillStyle = '#b57b4a';
      ctx.fillRect(x - 8, by + 1, 16, 3);
      ctx.fillStyle = '#5c371c';
      ctx.fillRect(x - 2, by, 4, 6);
    } else if (prop.type === 'bush') {
      ctx.fillStyle = 'rgba(0,0,0,0.14)';
      ctx.fillRect(x - 12, y + 3, 24, 5);
      ctx.fillStyle = pal.bush;
      ctx.fillRect(x - 12 + sway * 0.3, y - 7, 24, 12);
      ctx.fillRect(x - 8 + sway * 0.4, y - 11, 16, 6);
      ctx.strokeStyle = '#18141f';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x - 12 + sway * 0.3, y - 7, 24, 12);
      if (prop.hasFlowers && prop.season !== 'winter') {
        ctx.fillStyle = prop.season === 'autumn' ? '#f3b749' : '#ff9ebb';
        ctx.fillRect(x - 6, y - 5, 3, 3);
        ctx.fillRect(x + 4, y - 3, 3, 3);
      } else if (prop.season === 'winter') {
        ctx.fillStyle = '#fff';
        ctx.fillRect(x - 8, y - 11, 16, 4);
      }
    } else if (prop.type === 'fence') {
      const posts = prop.len || 3;
      ctx.fillStyle = '#7d502e';
      ctx.fillRect(x, y - 8, posts * 18, 3);
      ctx.fillRect(x, y - 2, posts * 18, 3);
      for (let p = 0; p <= posts; p++) {
        ctx.fillStyle = '#5c391e';
        ctx.fillRect(x + p * 18 - 2, y - 12, 5, 16);
      }
    } else if (prop.type === 'secret-star') {
      // Twinkling hidden golden star (click to reveal secret VIP coupon!)
      const bob = Math.sin(this._time * 3.8 + prop.seed) * 3.5;
      const pulse = 0.72 + 0.28 * Math.sin(this._time * 5.2 + prop.seed);
      const gl = ctx.createRadialGradient(x, y - 8 + bob, 2, x, y - 8 + bob, 22);
      gl.addColorStop(0, `rgba(255, 215, 90, ${0.65 * pulse})`);
      gl.addColorStop(1, 'rgba(255, 215, 90, 0)');
      ctx.fillStyle = gl;
      ctx.beginPath();
      ctx.arc(x, y - 8 + bob, 22, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath();
      ctx.ellipse(x, y + 6, 7, 2.8, 0, 0, Math.PI * 2);
      ctx.fill();

      const sy = Math.round(y - 8 + bob);
      ctx.fillStyle = '#181422';
      ctx.fillRect(x - 3, sy - 8, 6, 16);
      ctx.fillRect(x - 8, sy - 3, 16, 6);
      ctx.fillRect(x - 6, sy - 6, 12, 12);
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(x - 2, sy - 7, 4, 14);
      ctx.fillRect(x - 7, sy - 2, 14, 4);
      ctx.fillRect(x - 5, sy - 5, 10, 10);
      ctx.fillStyle = '#fff9d6';
      ctx.fillRect(x - 2, sy - 3, 3, 3);
    } else if (prop.type === 'coffee-table') {
      // Cozy outdoor café table with two steaming coffee cups
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      ctx.fillRect(x - 14, y + 6, 28, 5);
      ctx.fillStyle = '#5c3a21';
      ctx.fillRect(x - 2, y - 4, 4, 11);
      ctx.fillStyle = '#a36c42';
      ctx.fillRect(x - 14, y - 8, 28, 6);
      ctx.strokeStyle = '#18141f';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x - 14, y - 8, 28, 6);
      // Two warm coffee cups + tiny steam
      ctx.fillStyle = '#fff5e6';
      ctx.fillRect(x - 8, y - 13, 5, 5);
      ctx.fillRect(x + 3, y - 13, 5, 5);
      const st = (this._time * 1.1) % 1;
      ctx.fillStyle = `rgba(255,255,255,${(1 - st) * 0.6})`;
      ctx.fillRect(x - 6, y - 16 - st * 8, 2, 2);
      ctx.fillRect(x + 5, y - 16 - st * 8, 2, 2);
    } else if (prop.type === 'picnic') {
      // Checkered cozy picnic blanket + basket
      ctx.fillStyle = '#d9534f';
      ctx.fillRect(x - 22, y - 12, 44, 24);
      ctx.fillStyle = '#fcf3de';
      for (let gx = 0; gx < 4; gx++) {
        for (let gy = 0; gy < 2; gy++) {
          if ((gx + gy) % 2 === 0) ctx.fillRect(x - 22 + gx * 11, y - 12 + gy * 12, 11, 12);
        }
      }
      ctx.strokeStyle = '#18141f';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x - 22, y - 12, 44, 24);
      // Picnic basket
      ctx.fillStyle = '#b57b43';
      ctx.fillRect(x + 4, y - 9, 12, 9);
      ctx.strokeRect(x + 4, y - 9, 12, 9);
    } else if (prop.type === 'tent') {
      // Cozy summer A-frame camping tent
      ctx.fillStyle = 'rgba(0,0,0,0.2)';
      ctx.fillRect(x - 24, y + 10, 48, 7);
      ctx.fillStyle = '#e07a5f';
      ctx.beginPath();
      ctx.moveTo(x - 22, y + 12);
      ctx.lineTo(x, y - 22);
      ctx.lineTo(x + 22, y + 12);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#18141f';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#2d2336';
      ctx.beginPath();
      ctx.moveTo(x - 7, y + 12);
      ctx.lineTo(x, y - 4);
      ctx.lineTo(x + 7, y + 12);
      ctx.closePath();
      ctx.fill();
    } else if (prop.type === 'pumpkins') {
      for (const [ox, oy, r] of [[-10, 0, 6], [2, 3, 7], [12, -1, 5]]) {
        ctx.fillStyle = '#e87a24';
        ctx.beginPath();
        ctx.arc(x + ox, y + oy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#18141f';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = '#3c6e3d';
        ctx.fillRect(x + ox - 1, y + oy - r - 2, 2, 3);
      }
    } else if (prop.type === 'stump') {
      ctx.fillStyle = '#6e472b';
      ctx.fillRect(x - 8, y - 4, 16, 10);
      ctx.fillStyle = '#c49a6c';
      ctx.fillRect(x - 8, y - 6, 16, 4);
      // Tiny red mushroom beside stump
      ctx.fillStyle = '#fff';
      ctx.fillRect(x + 11, y + 1, 3, 5);
      ctx.fillStyle = '#d93848';
      ctx.fillRect(x + 9, y - 2, 7, 4);
    } else if (prop.type === 'sled') {
      ctx.fillStyle = '#5c3a21';
      ctx.fillRect(x - 14, y + 4, 28, 3);
      ctx.fillStyle = '#c93b4b';
      ctx.fillRect(x - 12, y - 2, 24, 5);
      ctx.strokeStyle = '#18141f';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x - 12, y - 2, 24, 5);
    } else if (prop.type === 'bunny') {
      // Cute hopping bunny
      const hop = Math.max(0, Math.sin(this._time * 3 + prop.seed)) * 5;
      const by = y - hop;
      ctx.fillStyle = 'rgba(0,0,0,0.16)';
      ctx.fillRect(x - 5, y + 4, 10, 3);
      ctx.fillStyle = prop.season === 'winter' ? '#ffffff' : '#d9c5b2';
      ctx.fillRect(x - 5, by - 3, 10, 7);
      ctx.fillRect(x - 3, by - 10, 2.5, 7);
      ctx.fillRect(x + 1, by - 10, 2.5, 7);
      ctx.fillStyle = '#18141f';
      ctx.fillRect(x - 3, by - 1, 2, 2);
    } else if (prop.type === 'house') {
      ctx.fillStyle = '#6e473b';
      ctx.fillRect(x + 12, y - 34, 10, 18);
      ctx.strokeStyle = '#18141f';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 12, y - 34, 10, 18);
      for (let sm = 0; sm < 3; sm++) {
        const p = (this._time * 0.45 + sm / 3 + (prop.seed || 0) * 0.1) % 1;
        const sx = x + 17 + Math.sin(p * 5 + sm) * 5;
        const sy = y - 38 - p * 34;
        const sr = 3.5 + p * 4;
        ctx.fillStyle = `rgba(255, 250, 244, ${(1 - p) * 0.55})`;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(x - 32, y + 26, 68, 10);
      ctx.fillStyle = '#f5e7ce';
      ctx.fillRect(x - 28, y - 6, 56, 34);
      ctx.strokeStyle = '#18141f';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(x - 28, y - 6, 56, 34);

      ctx.fillStyle = prop.season === 'winter' ? '#3d507d' : '#a84448';
      ctx.beginPath();
      ctx.moveTo(x - 36, y - 4);
      ctx.lineTo(x, y - 34);
      ctx.lineTo(x + 36, y - 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      if (prop.season === 'winter') {
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.moveTo(x - 26, y - 14);
        ctx.lineTo(x, y - 34);
        ctx.lineTo(x + 26, y - 14);
        ctx.closePath();
        ctx.fill();
        // Warm roof fairy lights
        for (let lx = -24; lx <= 24; lx += 8) {
          ctx.fillStyle = lx % 16 === 0 ? '#ffd666' : '#ff7b89';
          ctx.fillRect(x + lx, y - 4, 3, 3);
        }
      }

      const flicker = 0.85 + 0.15 * Math.sin(this._time * 4.5 + (prop.seed || 0));
      const winGlow = ctx.createRadialGradient(x, y + 10, 6, x, y + 10, 48);
      winGlow.addColorStop(0, `rgba(255, 206, 102, ${0.34 * flicker})`);
      winGlow.addColorStop(1, 'rgba(255, 206, 102, 0)');
      ctx.fillStyle = winGlow;
      ctx.beginPath();
      ctx.arc(x, y + 10, 48, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffd670';
      ctx.fillRect(x - 20, y + 3, 12, 12);
      ctx.fillRect(x + 8, y + 3, 12, 12);
      ctx.fillStyle = '#6e4228';
      ctx.fillRect(x - 5, y + 10, 10, 18);
    } else if (prop.type === 'cat') {
      const tailWag = Math.sin(this._time * 3.5 + prop.seed) * 3;
      const blink = Math.sin(this._time * 1.3 + prop.seed) > 0.94;
      ctx.fillStyle = 'rgba(0,0,0,0.2)';
      ctx.fillRect(x - 6, y + 5, 13, 3);
      ctx.strokeStyle = '#121218';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(x + 5, y + 3);
      ctx.quadraticCurveTo(x + 11, y - 2 + tailWag, x + 9, y - 7 + tailWag);
      ctx.stroke();
      ctx.fillStyle = '#121218';
      ctx.fillRect(x - 5, y - 2, 10, 8);
      ctx.fillRect(x - 4, y - 9, 8, 7);
      ctx.fillRect(x - 4, y - 12, 2.5, 3);
      ctx.fillRect(x + 1.5, y - 12, 2.5, 3);
      if (!blink) {
        ctx.fillStyle = '#ffe066';
        ctx.fillRect(x - 2.5, y - 7, 2, 2);
        ctx.fillRect(x + 1, y - 7, 2, 2);
      }
    } else if (prop.type === 'lamp') {
      ctx.fillStyle = '#25232e';
      ctx.fillRect(x - 2, y - 34, 4, 38);
      ctx.fillRect(x - 6, y + 2, 12, 4);
      ctx.fillStyle = '#ffe48c';
      ctx.fillRect(x - 5, y - 40, 10, 8);
      const flicker = 0.88 + 0.12 * Math.sin(this._time * 5 + x);
      const glow = ctx.createRadialGradient(x, y - 35, 3, x, y - 35, 44);
      glow.addColorStop(0, `rgba(255, 214, 118, ${0.48 * flicker})`);
      glow.addColorStop(1, 'rgba(255, 214, 118, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y - 35, 44, 0, Math.PI * 2);
      ctx.fill();
    } else if (prop.type === 'bench') {
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      ctx.fillRect(x - 16, y + 6, 32, 4);
      ctx.fillStyle = '#5c3a21';
      ctx.fillRect(x - 13, y, 3, 7);
      ctx.fillRect(x + 10, y, 3, 7);
      ctx.fillStyle = '#8f5d38';
      ctx.fillRect(x - 16, y - 4, 32, 5);
      ctx.fillRect(x - 16, y - 11, 32, 5);
      ctx.strokeStyle = '#18141f';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x - 16, y - 4, 32, 5);
      ctx.strokeRect(x - 16, y - 11, 32, 5);
    } else if (prop.type === 'campfire') {
      const flick = 0.82 + 0.18 * Math.sin(this._time * 9 + prop.seed);
      const glow = ctx.createRadialGradient(x, y - 4, 4, x, y - 4, 54);
      glow.addColorStop(0, `rgba(255, 160, 64, ${0.52 * flick})`);
      glow.addColorStop(1, 'rgba(255, 160, 64, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y - 4, 54, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#593722';
      ctx.fillRect(x - 9, y, 18, 4);
      ctx.fillRect(x - 7, y + 2, 14, 4);
      ctx.fillStyle = '#ff6b35';
      ctx.fillRect(x - 5, y - 9 * flick, 10, 10 * flick);
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(x - 3, y - 6 * flick, 6, 7 * flick);
      for (let sp = 0; sp < 2; sp++) {
        const p = (this._time * 0.9 + sp * 0.5) % 1;
        ctx.fillStyle = `rgba(255, 224, 120, ${1 - p})`;
        ctx.fillRect(x - 2 + Math.sin(p * 8 + sp) * 4, y - 10 - p * 18, 2, 2);
      }
    } else if (prop.type === 'snowman') {
      ctx.fillStyle = '#fff';
      ctx.strokeStyle = '#18141f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y - 14, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#d93848';
      ctx.fillRect(x - 7, y - 9, 14, 3);
      ctx.fillStyle = '#f28b30';
      ctx.fillRect(x + 2, y - 15, 5, 2.5);
      ctx.fillStyle = '#18141f';
      ctx.fillRect(x - 3, y - 16, 2, 2);
      ctx.fillRect(x + 1, y - 16, 2, 2);
    } else if (prop.type === 'detail') {
      if (prop.variant === 0 || prop.variant === 1) {
        // Swaying pixel grass blades / pebbles
        ctx.fillStyle = prop.season === 'winter' ? 'rgba(255,255,255,0.75)' : pal.bush;
        ctx.fillRect(x + sway * 0.4, y - 3, 2, 5);
        ctx.fillRect(x + 4 + sway * 0.3, y - 2, 2, 4);
      } else if (prop.season === 'spring' || prop.season === 'spring-bloom' || prop.season === 'summer' || prop.season === 'summer-late') {
        const colors = ['#ff85a2', '#ffe066', '#fff5d6', '#ffd166', '#b8e0a8'];
        ctx.fillStyle = colors[prop.variant];
        ctx.fillRect(x + sway * 0.4, y, 4, 4);
        ctx.fillRect(x + 6 + sway * 0.3, y + 3, 3, 3);
      } else if (prop.season === 'autumn' || prop.season === 'autumn-late') {
        ctx.fillStyle = prop.variant === 2 ? '#d96b27' : prop.variant === 3 ? '#e6a23c' : '#a83c28';
        ctx.fillRect(x, y, 5, 3);
        ctx.fillRect(x + 5, y + 2, 4, 2);
      } else {
        ctx.fillStyle = 'rgba(255,255,255,0.72)';
        ctx.fillRect(x, y, 7, 3);
      }
    }
  }

  _drawButterflies(ctx, viewSpan) {
    for (const b of this.butterflies) {
      if (Math.abs(b.baseX - this.cameraX) > viewSpan) continue;
      const bx = b.baseX + Math.sin(this._time * 1.4 + b.phase) * 26;
      const by = b.baseY + Math.cos(this._time * 2.1 + b.phase) * 14;
      const flap = Math.abs(Math.sin(this._time * 12 + b.phase));
      ctx.fillStyle = b.color;
      ctx.fillRect(bx - 3 * flap, by - 2, 3 * flap, 3);
      ctx.fillRect(bx + 1, by - 2, 3 * flap, 3);
    }
  }

  _drawBirds(ctx, viewSpan) {
    ctx.strokeStyle = 'rgba(32, 28, 42, 0.65)';
    ctx.lineWidth = 1.5;
    for (const b of this.birds) {
      if (Math.abs(b.x - this.cameraX) > viewSpan + 120) continue;
      const wing = Math.sin(this._time * 8 + b.phase) * 3;
      ctx.beginPath();
      ctx.moveTo(b.x - 5, b.y + wing);
      ctx.lineTo(b.x, b.y);
      ctx.lineTo(b.x + 5, b.y + wing);
      ctx.stroke();
    }
  }

  _drawChestAndSign(ctx, sx, sy, ch, done, active) {
    const cx = Math.round(sx + 48);
    const cy = Math.round(sy - 28);

    const pulse = 0.55 + 0.35 * Math.sin(this._time * 3.8);
    const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, active ? 50 : 32);
    glow.addColorStop(0, done ? `rgba(115, 232, 168, ${pulse})` : `rgba(255, 210, 92, ${pulse})`);
    glow.addColorStop(1, 'rgba(255, 210, 92, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, active ? 50 : 32, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(cx - 17, cy + 12, 34, 6);

    ctx.fillStyle = done ? '#5bb887' : '#d69a2d';
    ctx.fillRect(cx - 16, cy - 10, 32, 24);
    ctx.fillStyle = done ? '#7fe0ab' : '#f7c948';
    ctx.fillRect(cx - 16, cy - 12, 32, 10);
    ctx.strokeStyle = '#18141f';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(cx - 16, cy - 12, 32, 26);
    ctx.fillStyle = '#18141f';
    ctx.fillRect(cx - 16, cy - 2, 32, 3);
    ctx.fillStyle = '#fff5b8';
    ctx.fillRect(cx - 4, cy - 5, 8, 9);
    ctx.strokeRect(cx - 4, cy - 5, 8, 9);

    ctx.fillStyle = 'rgba(24, 18, 34, 0.9)';
    ctx.fillRect(cx - 28, cy + 19, 56, 15);
    ctx.fillStyle = done ? '#7ee6ac' : '#ffd166';
    ctx.font = '700 10px "Pixelify Sans", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(ch.name, cx, cy + 30);

    // Wooden signpost with real location/event label
    const px = sx + 108;
    const py = sy - 10;
    const label = ch.signLabel || ch.shortName;
    ctx.font = '700 9px "Pixelify Sans", sans-serif';
    const lw = Math.max(46, Math.min(86, ctx.measureText(label).width + 14));
    ctx.fillStyle = '#6e472b';
    ctx.fillRect(px - 2, py - 8, 4, 24);
    ctx.fillStyle = '#fdf5df';
    ctx.fillRect(Math.round(px - lw / 2), py - 26, Math.round(lw), 19);
    ctx.strokeStyle = '#18141f';
    ctx.lineWidth = 2;
    ctx.strokeRect(Math.round(px - lw / 2), py - 26, Math.round(lw), 19);
    ctx.fillStyle = '#2c2128';
    ctx.textAlign = 'center';
    ctx.fillText(label, px, py - 13, lw - 6);
  }

  _drawFinaleGift(ctx, gx, gy) {
    const bob = Math.sin(this._time * 2.8) * 3;
    const y = gy + bob;

    const glow = ctx.createRadialGradient(gx, y, 8, gx, y, 68);
    glow.addColorStop(0, 'rgba(255, 118, 130, 0.55)');
    glow.addColorStop(1, 'rgba(255, 118, 130, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(gx, y, 68, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#d93848';
    ctx.fillRect(gx - 26, y - 16, 52, 36);
    ctx.fillStyle = '#f04b5b';
    ctx.fillRect(gx - 30, y - 26, 60, 12);
    ctx.fillStyle = '#f7c948';
    ctx.fillRect(gx - 6, y - 26, 12, 46);
    ctx.strokeStyle = '#18141f';
    ctx.lineWidth = 3;
    ctx.strokeRect(gx - 26, y - 16, 52, 36);
    ctx.strokeRect(gx - 30, y - 26, 60, 12);

    ctx.fillStyle = '#f7c948';
    ctx.fillRect(gx - 16, y - 35, 13, 9);
    ctx.fillRect(gx + 3, y - 35, 13, 9);
    ctx.strokeRect(gx - 16, y - 35, 13, 9);
    ctx.strokeRect(gx + 3, y - 35, 13, 9);

    ctx.fillStyle = '#18141f';
    ctx.font = '700 12px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(this.config.finale.giftYearLabel, gx, y + 34);
  }

  _drawPixelHeart(ctx, cx, cy, s = 1, color = '#ff5d8f') {
    const x = Math.round(cx);
    const y = Math.round(cy);
    const u = Math.max(1.5, 2 * s);
    ctx.fillStyle = color;
    ctx.fillRect(x - 2 * u, y - u, u, u);
    ctx.fillRect(x + u, y - u, u, u);
    ctx.fillRect(x - 3 * u, y, 6 * u, u);
    ctx.fillRect(x - 2 * u, y + u, 4 * u, u);
    ctx.fillRect(x - u, y + 2 * u, 2 * u, u);
  }

  _drawGroundPortal(ctx, ps) {
    const p = Math.min(1, ps.t / ps.duration);
    const cx = ps.x;
    const cy = ps.y - 10;

    ctx.save();
    if (ps.theme === 'snowball' && ps.mode === 'dive') {
      // Макс бросает снежок вверх-вперёд к камере!
      const sx = cx - 10 + p * 18;
      const sy = cy - 18 - p * 46;
      const r = 4 + p * 14;
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(Math.round(sx - r), Math.round(sy - r + 2), Math.round(r * 2), Math.round(r * 2));
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(Math.round(sx - r), Math.round(sy - r), Math.round(r * 2), Math.round(r * 2));
    } else if (ps.theme === 'flash' && ps.mode === 'dive') {
      // Вспышка фотоаппарата у пары!
      const r = 10 + Math.sin(p * Math.PI) * 55;
      const glow = ctx.createRadialGradient(cx, cy - 12, 2, cx, cy - 12, r);
      glow.addColorStop(0, 'rgba(255, 255, 240, 0.95)');
      glow.addColorStop(0.5, 'rgba(255, 211, 77, 0.55)');
      glow.addColorStop(1, 'rgba(255, 211, 77, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy - 12, r, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Закрученный погодный вихрь лепестков или листьев вокруг пары
      const cols = ps.theme === 'leaves' ? ['#f59e0b', '#ea580c', '#dc2626'] : ['#ff8ab8', '#ffc2dc', '#ffd36a'];
      const radius = 16 + p * 30;
      for (let i = 0; i < 12; i++) {
        const ang = this._time * 7 + (i * Math.PI * 2) / 12;
        const px = cx + Math.cos(ang) * radius;
        const py = cy + Math.sin(ang) * (radius * 0.45) - p * 22;
        ctx.fillStyle = cols[i % cols.length];
        ctx.fillRect(Math.round(px - 2), Math.round(py - 2), 5, 4);
      }
    }
    ctx.restore();
  }

  _drawCouple(ctx, x, y) {
    const isMoving = this.isWalking;
    const isRunning = isMoving && this.walkSpeed > 310;
    const step = isMoving ? Math.sin(this.walkPhase) : 0;
    const bounce1 = isMoving ? -Math.abs(Math.sin(this.walkPhase)) * (isRunning ? 4.8 : 2.8) : 0;
    const bounce2 = isMoving ? -Math.abs(Math.sin(this.walkPhase + 0.65)) * (isRunning ? 4.8 : 2.8) : 0;
    const idle1 = isMoving ? 0 : Math.sin(this._time * 3.1) * 1.2;
    const idle2 = isMoving ? 0 : Math.sin(this._time * 3.1 + 1.1) * 1.2;

    // Happy hop upon arriving at a stop!
    let arriveJump = 0;
    let isHappy = false;
    if (this.arriveBounce > 0) {
      const p = 1 - this.arriveBounce / 0.42;
      arriveJump = -Math.sin(p * Math.PI) * 11;
      isHappy = p < 0.85;
    }

    // Quick cute chibi lean-in kiss!
    let kissBlend = 0;
    if (this.kissTimer > 0) {
      const elapsed = this.kissDuration - this.kissTimer;
      if (elapsed < 0.35) kissBlend = elapsed / 0.35;
      else if (elapsed < 1.5) kissBlend = 1;
      else kissBlend = Math.max(0, (this.kissDuration - elapsed) / 0.5);
    }

    // Portal jump when entering/exiting a month
    let jumpY = 0;
    let scale = 1;
    if (this.portalState) {
      const p = Math.min(1, this.portalState.t / this.portalState.duration);
      if (this.portalState.mode === 'dive') {
        jumpY = -Math.sin(p * Math.PI) * 16;
      } else {
        jumpY = -Math.sin(p * Math.PI) * 24;
        scale = 0.75 + 0.25 * (1 - Math.pow(1 - p, 3));
      }
    }

    const sep = lerp(16, 10.5, kissBlend);
    const isKissing = kissBlend > 0.55;
    const kissHop = isKissing ? -Math.abs(Math.sin(this._time * 8)) * 2.5 : 0;

    // When walking along bends in the road, follow the actual road polyline!
    let p1x = x - sep;
    let p1y = y + jumpY + arriveJump + idle1;
    let p2x = x + sep;
    let p2y = y + jumpY + arriveJump + idle2;

    if (isMoving) {
      const trailOffset = isRunning ? 0.045 : 0.038;
      const frontPt = this._getPointOnRoad(this.pathProgress + trailOffset * 0.55 * this.walkDir);
      const backPt = this._getPointOnRoad(this.pathProgress - trailOffset * 0.55 * this.walkDir);
      if (this.walkDir >= 0) {
        p2x = frontPt.x;
        p2y = frontPt.y - 2 + bounce2;
        p1x = backPt.x;
        p1y = backPt.y + 2 + bounce1;
      } else {
        p1x = frontPt.x;
        p1y = frontPt.y - 2 + bounce1;
        p2x = backPt.x;
        p2y = backPt.y + 2 + bounce2;
      }
    }

    const dir = isMoving ? this.walkDir : 0;
    const tilt = isMoving ? this.walkDir * (isRunning ? 0.095 : 0.045) : 0;
    const blink1 = ((this._time + 0.4) % 3.8) > 3.66;
    const blink2 = ((this._time + 2.1) % 4.1) > 3.96;

    ctx.save();
    if (scale !== 1) {
      ctx.translate(x, y + jumpY);
      ctx.scale(scale, scale);
      ctx.translate(-x, -(y + jumpY));
    }

    const p1Cfg = this.config.couple.partner1;
    const p2Cfg = this.config.couple.partner2;
    const p1Opts = {
      step,
      isKissing,
      isHappy: isHappy || isKissing,
      isBlinking: blink1 || isKissing,
      isMoving,
      isRunning,
      dir: isKissing ? 1 : dir,
      tilt: isKissing ? 0.11 * kissBlend : tilt,
      isGirl: false,
      scarfColor: p1Cfg.scarfColor || '#d9485f',
      scarfHighlight: p1Cfg.scarfHighlight || '#ff7b89',
    };
    const p2Opts = {
      step: -step,
      isKissing,
      isHappy: isHappy || isKissing,
      isBlinking: blink2 || isKissing,
      isMoving,
      isRunning,
      dir: isKissing ? -1 : dir,
      tilt: isKissing ? -0.11 * kissBlend : tilt,
      isGirl: true,
      scarfColor: p2Cfg.scarfColor || '#f7a8b8',
      scarfHighlight: p2Cfg.scarfHighlight || '#ffd6e0',
    };

    // Draw couple's pet companion trotting happily along the road!
    if (this.config.pet && this.config.pet.enabled && this.config.pet.type !== 'none') {
      let petX = x - sep - 19;
      let petY = y + 5 + jumpY + arriveJump * 0.85;
      if (isMoving) {
        const petTrail = isRunning ? 0.115 : 0.095;
        const petPt = this._getPointOnRoad(this.pathProgress - petTrail * this.walkDir);
        const trotBounce = -Math.abs(Math.sin(this.walkPhase * 1.45 + 0.9)) * (isRunning ? 5.2 : 3.2);
        petX = petPt.x;
        petY = petPt.y + 4 + trotBounce;
      } else if (this.petJump > 0) {
        const jp = 1 - this.petJump / 0.48;
        petY -= Math.sin(jp * Math.PI) * 14;
      }
      this.lastPetPos.x = petX;
      this.lastPetPos.y = petY;
      this._drawPet(ctx, petX, petY, this.config.pet, isMoving, isRunning, isMoving ? this.walkDir : 1);
    }

    // Subtle held-hands bridge between the couple
    if (!this.portalState) {
      const hx1 = Math.round((p1x + p2x) * 0.5);
      const hy1 = Math.round((p1y + p2y) * 0.5 - 8);
      ctx.fillStyle = this.config.couple.partner1.skinColor;
      ctx.fillRect(hx1 - 2, hy1, 4, 3);
    }

    // Draw back-to-front by Y so depth is always natural on diagonal roads
    if (isKissing) {p1y=y+kissHop;p2y=y+kissHop}
    if (p1y <= p2y) {
      this._drawCharacter(ctx, p1x, p1y, this.config.couple.partner1, p1Opts);
      this._drawCharacter(ctx, p2x, p2y, this.config.couple.partner2, p2Opts);
    } else {
      this._drawCharacter(ctx, p2x, p2y, this.config.couple.partner2, p2Opts);
      this._drawCharacter(ctx, p1x, p1y, this.config.couple.partner1, p1Opts);
    }
    ctx.restore();

    if (this.portalState) return;

    if (isKissing) {
      const pulse = 1.65 + Math.sin(this._time * 7) * 0.2;
      const glow = ctx.createRadialGradient(x, y - 54, 3, x, y - 54, 30);
      glow.addColorStop(0, 'rgba(255, 93, 143, 0.7)');
      glow.addColorStop(1, 'rgba(255, 93, 143, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y - 54, 30, 0, Math.PI * 2);
      ctx.fill();
      this._drawPixelHeart(ctx, x, y - 56, pulse, '#ff4d79');
    } else if (!this.isWalking) {
      const heartCycle = (this._time * 0.7) % 2.4;
      if (heartCycle < 1.2) {
        const hy = y - 48 - heartCycle * 10;
        const alpha = Math.sin((heartCycle / 1.2) * Math.PI);
        ctx.fillStyle = `rgba(255, 102, 136, ${alpha})`;
        ctx.fillRect(x - 3, hy, 2, 2);
        ctx.fillRect(x + 1, hy, 2, 2);
        ctx.fillRect(x - 4, hy + 2, 8, 2);
        ctx.fillRect(x - 3, hy + 4, 6, 2);
        ctx.fillRect(x - 1, hy + 6, 2, 2);
      }
    }

    if (this.dialogueText && this.mode === 'map' && this.kissTimer <= 0) {
      this._drawDialogueBubble(ctx, x, y - 72, this.dialogueText);
    }
  }

  _drawCharacter(ctx, cx, cy, p, opts) {
    paintPerson(ctx,Math.round(cx),Math.round(cy),opts,this._time,p.shortName,this.currentStop>=6)
  }

  _drawPet(ctx, px, py, pet, isMoving, isRunning, facing = 1) {
    const x = Math.round(px);
    const y = Math.round(py);
    const type = pet.type || 'corgi';
    const fur = pet.color || '#e89643';
    const acc = pet.accent || '#fff6e8';
    const out = '#14111d';
    const wag = Math.sin(this._time * (isMoving ? 22 : 12)) * 2.5;
    const paw = isMoving ? Math.round(Math.sin(this.walkPhase * 1.5) * 2.5) : 0;
    const bodyLen = type === 'dachshund' ? 16 : 12;

    // Ground shadow
    ctx.fillStyle = 'rgba(14, 12, 26, 0.24)';
    ctx.beginPath();
    ctx.ellipse(x, y + 7, bodyLen * 0.65, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(x, y);
    if (facing < 0) ctx.scale(-1, 1);

    // Wagging tail (at back = negative X)
    const tx = -Math.round(bodyLen / 2) - 3;
    ctx.fillStyle = out;
    if (type === 'cat') {
      ctx.fillRect(tx - 2, -9 + Math.round(wag * 0.6), 4, 9);
      ctx.fillStyle = fur;
      ctx.fillRect(tx - 1, -8 + Math.round(wag * 0.6), 2.5, 7.5);
    } else if (type === 'spitz') {
      ctx.fillRect(tx - 1, -8 + Math.round(wag * 0.5), 6, 6);
      ctx.fillStyle = acc;
      ctx.fillRect(tx, -7 + Math.round(wag * 0.5), 4, 4);
    } else {
      // Cute stubby corgi / dachshund tail
      ctx.fillRect(tx - 1, -5 + Math.round(wag * 0.5), 4, 4);
      ctx.fillStyle = acc;
      ctx.fillRect(tx, -4 + Math.round(wag * 0.5), 2.5, 2.5);
    }

    // Little paws
    const hw = Math.round(bodyLen / 2);
    ctx.fillStyle = out;
    ctx.fillRect(-hw + 1 + paw, 2, 4, 5);
    ctx.fillRect(hw - 4 - paw, 2, 4, 5);
    ctx.fillStyle = acc;
    ctx.fillRect(-hw + 2 + paw, 3, 2.2, 3);
    ctx.fillRect(hw - 3 - paw, 3, 2.2, 3);

    // Body
    ctx.fillStyle = out;
    ctx.fillRect(-hw - 1, -6, bodyLen + 2, 9);
    ctx.fillStyle = fur;
    ctx.fillRect(-hw, -5, bodyLen, 7);
    // Cozy white chest/belly patch
    ctx.fillStyle = acc;
    ctx.fillRect(-hw + 2, -1, bodyLen - 2, 3);
    ctx.fillRect(hw - 3, -4, 3.5, 5.5);

    // Cute red/pink collar
    ctx.fillStyle = '#ff5c8a';
    ctx.fillRect(hw - 3, -5, 3, 2.5);

    // Head (at front = positive X)
    const hx = hw - 2;
    ctx.fillStyle = out;
    ctx.fillRect(hx - 2, -13, 11, 10);
    ctx.fillStyle = type === 'spitz' ? acc : fur;
    ctx.fillRect(hx - 1, -12, 9, 8);
    if (type === 'corgi') {
      ctx.fillStyle = acc;
      ctx.fillRect(hx + 3, -11, 2, 6);
      ctx.fillRect(hx + 2, -7, 5, 3);
    }

    // Breed ears
    ctx.fillStyle = out;
    if (type === 'dachshund') {
      // Adorable floppy ears
      ctx.fillRect(hx - 2, -12, 4, 7);
      ctx.fillStyle = fur;
      ctx.fillRect(hx - 1, -11, 2.5, 5.5);
    } else {
      // Perky pointy ears (corgi / cat / spitz)
      ctx.fillRect(hx - 1, -17, 4, 5);
      ctx.fillRect(hx + 4, -17, 4, 5);
      ctx.fillStyle = fur;
      ctx.fillRect(hx, -16, 2.2, 3.5);
      ctx.fillRect(hx + 5, -16, 2.2, 3.5);
      ctx.fillStyle = '#ff9ebb';
      ctx.fillRect(hx + 0.5, -15, 1.3, 2);
      ctx.fillRect(hx + 5.5, -15, 1.3, 2);
    }

    // Sparkle eye, blush & little nose
    const petBlink = ((this._time + 1.3) % 4.3) > 4.16;
    ctx.fillStyle = '#14111d';
    if (petBlink || this.petJump > 0) {
      ctx.fillRect(hx + 3, -9, 2.5, 1.2);
    } else {
      ctx.fillRect(hx + 3.5, -10, 2.2, 2.6);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(hx + 3.8, -9.8, 0.9, 0.9);
    }
    // Little snoot / nose
    ctx.fillStyle = '#14111d';
    ctx.fillRect(hx + 7.2, -8.5, 2, 1.8);
    // Rosy cheek
    ctx.fillStyle = 'rgba(255, 108, 148, 0.55)';
    ctx.fillRect(hx + 2, -7.5, 2.2, 1.5);

    ctx.restore();

    if (pet.name && !isMoving) {
      ctx.font = '700 8.5px "Pixelify Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(0,0,0,0.65)';
      ctx.fillText(pet.name, x + 1, y - 19);
      ctx.fillStyle = '#ffe9b8';
      ctx.fillText(pet.name, x, y - 20);
    }
  }

  _drawDialogueBubble(ctx, x, y, text) {
    ctx.save();
    ctx.font = '600 12px "Pixelify Sans", sans-serif';
    const padX = 12;
    const tw = Math.min(235, ctx.measureText(text).width + padX * 2);
    const bx = Math.round(x - tw / 2);
    const by = Math.round(y - 26);

    ctx.fillStyle = '#fdf4dc';
    ctx.strokeStyle = '#241a24';
    ctx.lineWidth = 2.5;
    ctx.fillRect(bx, by, tw, 28);
    ctx.strokeRect(bx, by, tw, 28);

    ctx.beginPath();
    ctx.moveTo(x - 5, by + 28);
    ctx.lineTo(x + 5, by + 28);
    ctx.lineTo(x, by + 35);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#241a24';
    ctx.textAlign = 'center';
    ctx.fillText(text, x, by + 18, tw - 10);
    ctx.restore();
  }

  _drawParticles(ctx, type) {
    const w = this.viewW;
    const h = this.viewH;
    for (const p of this.particles) {
      const px = p.x * w + Math.sin(this._time * 1.4 + p.phase) * 16;
      const py = p.y * h;
      if (type === 'snow' || type === 'snow-light') {
        ctx.fillStyle = type === 'snow' ? 'rgba(255,252,245,0.88)' : 'rgba(255,250,240,0.48)';
        ctx.fillRect(px, py, p.size, p.size);
      } else if (type === 'petals') {
        ctx.fillStyle = 'rgba(255, 194, 214, 0.88)';
        ctx.fillRect(px, py, p.size + 1, p.size);
      } else if (type === 'leaves') {
        ctx.fillStyle = p.size % 2 === 0 ? '#e67e22' : '#f3b749';
        ctx.fillRect(px, py, p.size + 2, p.size);
      } else if (type === 'fireflies') {
        const a = 0.25 + 0.65 * Math.abs(Math.sin(this._time * 2.2 + p.phase));
        ctx.fillStyle = `rgba(255, 232, 138, ${a})`;
        ctx.fillRect(px, py, p.size + 1, p.size + 1);
      }
    }
  }
}
return {PixelWorld}})();
const {SoundManager,VoicePlayer}=(()=>{
// ============================================================================
// ПИКСЕЛЬНЫЕ ЗВУКИ, МИНИ-ПЛЕЕР ПЛЕЙЛИСТА И ПЛЕЕР ГОЛОСОВЫХ СООБЩЕНИЙ
// ============================================================================

// Романтичные полифонические Lo-Fi / Rhodes мелодии (бас + аккорд + верхняя нота)
const COZY_TRACKS = [
  // 1. Весенний Lo-Fi (Fmaj7 -> Em7 -> Dm7 -> Cmaj7)
  {
    tempoMs: 460,
    steps: [
      { bass: 174.61, chord: [261.63, 329.63, 440.0], mel: 523.25 },
      { mel: 659.25 },
      { mel: 587.33 },
      { mel: 523.25 },
      { bass: 164.81, chord: [246.94, 329.63, 392.0], mel: 493.88 },
      { mel: 587.33 },
      { mel: 659.25 },
      { mel: 493.88 },
      { bass: 146.83, chord: [220.0, 261.63, 349.23], mel: 440.0 },
      { mel: 523.25 },
      { mel: 587.33 },
      { mel: 440.0 },
      { bass: 130.81, chord: [246.94, 329.63, 392.0], mel: 392.0 },
      { mel: 493.88 },
      { mel: 523.25 },
      { mel: 659.25 },
    ],
  },
  // 2. Тёплый закат (Am7 -> Fmaj7 -> Cmaj7 -> G6)
  {
    tempoMs: 480,
    steps: [
      { bass: 110.0, chord: [220.0, 261.63, 329.63], mel: 523.25 },
      { mel: 493.88 },
      { mel: 440.0 },
      { mel: 392.0 },
      { bass: 174.61, chord: [220.0, 261.63, 329.63], mel: 440.0 },
      { mel: 523.25 },
      { mel: 659.25 },
      { mel: 587.33 },
      { bass: 130.81, chord: [196.0, 246.94, 329.63], mel: 523.25 },
      { mel: 587.33 },
      { mel: 659.25 },
      { mel: 783.99 },
      { bass: 196.0, chord: [246.94, 293.66, 392.0], mel: 659.25 },
      { mel: 587.33 },
      { mel: 493.88 },
      { mel: 440.0 },
    ],
  },
  // 3. Новогодняя шкатулка (Cmaj7 -> Am7 -> Dm7 -> G7)
  {
    tempoMs: 430,
    steps: [
      { bass: 130.81, chord: [261.63, 329.63, 392.0], mel: 783.99 },
      { mel: 659.25 },
      { mel: 523.25 },
      { mel: 659.25 },
      { bass: 110.0, chord: [220.0, 261.63, 329.63], mel: 880.0 },
      { mel: 783.99 },
      { mel: 659.25 },
      { mel: 523.25 },
      { bass: 146.83, chord: [220.0, 293.66, 349.23], mel: 698.46 },
      { mel: 659.25 },
      { mel: 587.33 },
      { mel: 523.25 },
      { bass: 196.0, chord: [246.94, 293.66, 392.0], mel: 587.33 },
      { mel: 659.25 },
      { mel: 783.99 },
      { mel: 987.77 },
    ],
  },
];

class SoundManager {
  constructor(playlist = []) {
    this.enabled = true;
    this.ctx = null;
    this.playlist = playlist;
    this.trackIndex = 0;
    this.musicPlaying = false;
    this.bgAudio = null;
    this._synthTimer = null;
    this._synthStep = 0;
    this._onTrackChange = null;
    this._suspendedByMedia = false;
  }

  onTrackChange(cb) {
    this._onTrackChange = cb;
  }

  getCurrentTrack() {
    if (!this.playlist || this.playlist.length === 0) {
      return { title: 'Уютная мелодия', artist: '', url: null };
    }
    return this.playlist[this.trackIndex % this.playlist.length];
  }

  _ensureCtx() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggle() {
    this.enabled = !this.enabled;
    if (!this.enabled) {
      this.pauseMusic();
    } else {
      this.playMusic();
    }
    return this.enabled;
  }

  toggleMusic() {
    this._suspendedByMedia = false;
    if (this.musicPlaying) {
      this.pauseMusic();
    } else {
      this.enabled = true;
      this.playMusic();
    }
    this._onTrackChange?.(this.getCurrentTrack(), this.musicPlaying);
    return this.musicPlaying;
  }

  _fadeBgVolume(targetVol, durationMs = 420) {
    if (!this.bgAudio) return;
    if (this._fadeTimer) {
      clearInterval(this._fadeTimer);
      this._fadeTimer = null;
    }
    const audio = this.bgAudio;
    const startVol = audio.volume;
    const steps = 14;
    const stepMs = Math.max(16, Math.round(durationMs / steps));
    let step = 0;
    this._fadeTimer = setInterval(() => {
      step++;
      const t = Math.min(1, step / steps);
      audio.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * t));
      if (t >= 1) {
        clearInterval(this._fadeTimer);
        this._fadeTimer = null;
      }
    }, stepMs);
  }

  suspendForMedia() {
    if (this.musicPlaying) {
      this._suspendedByMedia = true;
      if (this.bgAudio) {
        this._fadeBgVolume(0.035, 380);
      } else {
        this.musicPlaying = false;
        if (this._synthTimer) {
          clearInterval(this._synthTimer);
          this._synthTimer = null;
        }
        this._onTrackChange?.(this.getCurrentTrack(), this.musicPlaying);
      }
    }
  }

  resumeAfterMedia() {
    if (!this._suspendedByMedia || !this.enabled) return;
    this._suspendedByMedia = false;
    if (this.bgAudio) {
      if (this.bgAudio.paused && this.musicPlaying) {
        this.bgAudio.play().catch(() => {});
      }
      this._fadeBgVolume(0.18, 480);
    } else {
      this.musicPlaying = true;
      this.playMusic();
      this._onTrackChange?.(this.getCurrentTrack(), this.musicPlaying);
    }
  }

  nextTrack() {
    if (!this.playlist || this.playlist.length === 0) return;
    this.trackIndex = (this.trackIndex + 1) % this.playlist.length;
    this._synthStep = 0;
    if (this.musicPlaying) {
      this.pauseMusic();
      this.playMusic();
    }
    this._onTrackChange?.(this.getCurrentTrack(), this.musicPlaying);
  }

  startMusic() {
    if (!this.enabled) return;
    this.playMusic();
    this._onTrackChange?.(this.getCurrentTrack(), this.musicPlaying);
  }

  playMusic() {
    if (!this.enabled) return;
    this.pauseMusic();
    this.musicPlaying = true;
    const track = this.getCurrentTrack();

    if (track && track.url) {
      this.bgAudio = new Audio(track.url);
      this.bgAudio.loop = this.playlist.length <= 1;
      this.bgAudio.volume = this._suspendedByMedia ? 0.035 : 0.18;
      if (this.playlist.length > 1) {
        this.bgAudio.addEventListener('ended', () => this.nextTrack());
      }
      this.bgAudio.play().catch(() => {});
    } else {
      // Warm polyphonic Lo-Fi electric piano / music-box loop
      const song = COZY_TRACKS[this.trackIndex % COZY_TRACKS.length];
      const playStep = () => {
        if (!this.enabled || !this.musicPlaying) return;
        const st = song.steps[this._synthStep % song.steps.length];
        if (st.bass) this._warmNote(st.bass, 1.5, 0.042, 0);
        if (st.chord) {
          st.chord.forEach((f, idx) => this._warmNote(f, 1.35, 0.02, idx * 0.025));
        }
        if (st.mel) {
          this._warmNote(st.mel, 0.72, 0.028, 0.01);
          this._warmNote(st.mel * 2, 0.32, 0.008, 0.015);
        }
        this._synthStep++;
      };
      playStep();
      this._synthTimer = setInterval(playStep, song.tempoMs);
    }
  }

  _warmNote(freq, duration, gainVal = 0.03, delay = 0) {
    if (!this.enabled) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(520, now + duration);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + 0.028);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  pauseMusic() {
    this.musicPlaying = false;
    if (this.bgAudio) {
      this.bgAudio.pause();
      this.bgAudio = null;
    }
    if (this._synthTimer) {
      clearInterval(this._synthTimer);
      this._synthTimer = null;
    }
  }

  _tone(freq, duration, type = 'triangle', gainVal = 0.08, delay = 0) {
    if (!this.enabled) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    this._tone(540, 0.07, 'square', 0.035);
  }

  playGiftOpen() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this._tone(n, 0.28, 'triangle', 0.08, i * 0.09));
  }

  playChestOpen() {
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((n, i) => this._tone(n, 0.2, 'triangle', 0.065, i * 0.07));
  }

  playPageFlip() {
    this._tone(380, 0.06, 'sine', 0.045);
    this._tone(520, 0.06, 'sine', 0.04, 0.04);
  }

  playHeartPop() {
    this._tone(660, 0.09, 'sine', 0.06);
    this._tone(880, 0.14, 'triangle', 0.06, 0.05);
  }

  playKissChime() {
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
    notes.forEach((n, i) => this._tone(n, 0.45, 'sine', 0.075, i * 0.12));
  }

  playPortalIn(theme = 'petals') {
    if (theme === 'snowball') {
      // Свист летящего снежка + хрустящий шлепок!
      this._tone(680, 0.18, 'sine', 0.06, 0);
      this._tone(440, 0.18, 'sine', 0.06, 0.12);
      this._tone(160, 0.14, 'square', 0.08, 0.28);
      this._tone(110, 0.22, 'triangle', 0.09, 0.31);
    } else if (theme === 'flash') {
      // Щелчок затвора камеры + тёплый блеск
      this._tone(1200, 0.04, 'square', 0.07, 0.12);
      this._tone(880, 0.06, 'square', 0.05, 0.17);
      [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => this._tone(n, 0.24, 'sine', 0.06, 0.22 + i * 0.06));
    } else if (theme === 'leaves') {
      // Осенний порыв и уютные аккорды
      [587.33, 493.88, 440, 392, 329.63].forEach((n, i) => this._tone(n, 0.25, 'triangle', 0.065, i * 0.075));
    } else {
      // Весенний перезвон лепестков
      [523.25, 659.25, 783.99, 987.77, 1174.66].forEach((n, i) => this._tone(n, 0.24, 'sine', 0.06, i * 0.065));
    }
  }

  playPortalOut() {
    const notes = [349.23, 440, 523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this._tone(n, 0.24, 'triangle', 0.075, i * 0.07));
  }

  playEasterEgg(type) {
    if (type === 'cat') {
      // Cute soft meow chime
      this._tone(740, 0.12, 'sine', 0.055);
      this._tone(920, 0.16, 'sine', 0.05, 0.09);
      this._tone(680, 0.18, 'sine', 0.04, 0.2);
    } else if (type === 'campfire') {
      // Cozy warm crackle pops
      this._tone(240, 0.05, 'triangle', 0.05);
      this._tone(360, 0.06, 'triangle', 0.045, 0.06);
      this._tone(520, 0.07, 'sine', 0.04, 0.13);
    } else {
      // Winter snowman jingle
      this._tone(880, 0.1, 'triangle', 0.05);
      this._tone(1046.5, 0.14, 'triangle', 0.05, 0.08);
    }
  }

  playStep(season = 'spring') {
    if (!this.enabled) return;
    const freq = season === 'winter' ? 210 : season.startsWith('autumn') ? 165 : 140;
    this._tone(freq + Math.random() * 25, 0.045, 'triangle', 0.018);
  }

  playPaperRustle() {
    if (!this.enabled) return;
    this._tone(320, 0.06, 'sine', 0.032);
    this._tone(480, 0.08, 'triangle', 0.026, 0.045);
    this._tone(640, 0.09, 'sine', 0.02, 0.09);
  }

  playSecretUnlock() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((n, i) => this._warmNote(n, 0.45, 0.075, i * 0.085));
  }

  playScratchTick() {
    if (!this.enabled) return;
    this._tone(240 + Math.random() * 140, 0.03, 'triangle', 0.015);
  }

  playPetSound(petType = 'corgi') {
    if (!this.enabled) return;
    if (petType === 'cat') {
      this._tone(740, 0.11, 'sine', 0.055);
      this._tone(960, 0.15, 'sine', 0.05, 0.08);
    } else {
      // Cute happy puppy yip-yip!
      this._tone(520, 0.07, 'triangle', 0.06);
      this._tone(680, 0.09, 'triangle', 0.065, 0.09);
    }
  }

  playCombo(combo = 1) {
    const base = 523.25 * Math.pow(1.06, Math.min(10, combo));
    this._tone(base, 0.12, 'triangle', 0.055);
    this._tone(base * 1.25, 0.14, 'sine', 0.04, 0.045);
  }
}

class VoicePlayer {
  constructor(barEl, playBtn, waveEl, timeEl) {
    this.barEl = barEl;
    this.playBtn = playBtn;
    this.waveEl = waveEl;
    this.timeEl = timeEl;
    this.audio = null;
    this.isPlaying = false;
    this.demoTimer = null;
    this.demoProgress = 0;
    this.bars = [];

    this._buildWaveBars();
    this.playBtn.addEventListener('click', () => this.toggle());
  }

  _buildWaveBars() {
    this.waveEl.innerHTML = '';
    this.bars = [];
    const heights = [30, 55, 80, 45, 95, 65, 40, 85, 100, 60, 35, 75, 90, 50, 70, 85, 40, 60, 80, 45, 65, 35, 55, 75];
    for (const h of heights) {
      const span = document.createElement('span');
      span.className = 'voice-bar__bar';
      span.style.height = `${h}%`;
      this.waveEl.appendChild(span);
      this.bars.push(span);
    }
  }

  load(voiceConfig) {
    this.stop();
    if (!voiceConfig || !voiceConfig.enabled) {
      this.barEl.hidden = true;
      return;
    }
    this.barEl.hidden = false;
    this.voiceConfig = voiceConfig;
    this.timeEl.textContent = voiceConfig.duration || '0:15';
    const labelEl = this.barEl.querySelector('.voice-bar__label');
    if (labelEl && voiceConfig.label) labelEl.textContent = voiceConfig.label;
    let trEl = this.barEl.parentElement?.querySelector('.voice-transcript');
    if (voiceConfig.transcript) {
      if (!trEl && this.barEl.parentElement) {
        trEl = document.createElement('div');
        trEl.className = 'voice-transcript';
        this.barEl.insertAdjacentElement('afterend', trEl);
      }
      if (trEl) {
        trEl.textContent = `🎙️ ${voiceConfig.transcript}`;
        trEl.hidden = true;
      }
    } else if (trEl) {
      trEl.hidden = true;
    }
    this.transcriptEl = trEl;
    this.audio = voiceConfig.url ? new Audio(voiceConfig.url) : null;
    if (this.audio) {
      this.audio.addEventListener('timeupdate', () => {
        if (!this.audio.duration) return;
        this._paintProgress(this.audio.currentTime / this.audio.duration);
      });
      this.audio.addEventListener('ended', () => this.stop());
    }
  }

  _paintProgress(ratio) {
    const activeCount = Math.floor(ratio * this.bars.length);
    this.bars.forEach((b, idx) => {
      b.classList.toggle('voice-bar__bar--active', idx <= activeCount && ratio > 0);
    });
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.play();
    }
  }

  play() {
    this.isPlaying = true;
    this.playBtn.textContent = '❚❚';
    if (this.audio) {
      this.audio.play().catch(() => {});
    } else {
      if (this.transcriptEl && this.voiceConfig?.transcript) {
        this.transcriptEl.hidden = false;
      }
      this.demoProgress = 0;
      let tick = 0;
      const AC = window.AudioContext || window.webkitAudioContext;
      const demoCtx = AC ? new AC() : null;
      const softNotes = [392, 440, 523.25, 493.88, 440, 392, 349.23, 392];
      clearInterval(this.demoTimer);
      this.demoTimer = setInterval(() => {
        this.demoProgress += 0.04;
        this._paintProgress(this.demoProgress);
        const secs = Math.min(12, Math.floor(this.demoProgress * 12));
        this.timeEl.textContent = `0:${String(secs).padStart(2, '0')}`;
        if (demoCtx && tick % 3 === 0) {
          const now = demoCtx.currentTime;
          const osc = demoCtx.createOscillator();
          const g = demoCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(softNotes[(tick / 3) % softNotes.length], now);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.022, now + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
          osc.connect(g);
          g.connect(demoCtx.destination);
          osc.start(now);
          osc.stop(now + 0.36);
        }
        tick++;
        if (this.demoProgress >= 1) {
          if (demoCtx) demoCtx.close().catch(() => {});
          this.stop();
        }
      }, 150);
    }
  }

  stop() {
    this.isPlaying = false;
    this.playBtn.textContent = '▶';
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }
    clearInterval(this.demoTimer);
    if (this.voiceConfig?.duration) this.timeEl.textContent = this.voiceConfig.duration;
    this._paintProgress(0);
  }
}
return {SoundManager,VoicePlayer}})();
const {PixelFireworks}=(()=>{
// ============================================================================
// ПИКСЕЛЬНЫЕ НОВОГОДНИЕ САЛЮТЫ ДЛЯ ФИНАЛА
// ============================================================================

const COLORS = ['#ffd166', '#ff758f', '#74dca5', '#8ecae6', '#ffb703', '#f4a261', '#fff3b0'];

class PixelFireworks {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.running = false;
    this.rockets = [];
    this.sparks = [];
    this._raf = null;
    this._lastTs = 0;
    this._spawnTimer = 0;

    window.addEventListener('resize', () => {
      if (this.running) this.resize();
    });
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.canvas.width = Math.floor(this.w * dpr);
    this.canvas.height = Math.floor(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.resize();
    this.rockets = [];
    this.sparks = [];
    // Immediate festive burst
    this._spawnBurst(this.w * 0.28, this.h * 0.28);
    this._spawnBurst(this.w * 0.72, this.h * 0.24);
    this._lastTs = performance.now();

    const loop = (ts) => {
      if (!this.running) return;
      const dt = Math.min((ts - this._lastTs) / 1000, 0.05);
      this._lastTs = ts;
      this._update(dt);
      this._render();
      this._raf = requestAnimationFrame(loop);
    };
    this._raf = requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    if (this._raf) cancelAnimationFrame(this._raf);
    this._raf = null;
    if (this.ctx && this.w && this.h) {
      this.ctx.clearRect(0, 0, this.w, this.h);
    }
  }

  _launchRocket() {
    const x = this.w * (0.14 + Math.random() * 0.72);
    const targetY = this.h * (0.14 + Math.random() * 0.32);
    this.rockets.push({
      x,
      y: this.h + 10,
      vy: -(340 + Math.random() * 140),
      targetY,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    });
  }

  _spawnBurst(x, y, baseColor) {
    const color = baseColor || COLORS[Math.floor(Math.random() * COLORS.length)];
    const color2 = COLORS[Math.floor(Math.random() * COLORS.length)];
    const count = 26;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.2;
      const speed = 55 + Math.random() * 115;
      this.sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.9 + Math.random() * 0.55,
        maxLife: 1.45,
        size: Math.random() > 0.45 ? 4 : 3,
        color: i % 3 === 0 ? color2 : color,
      });
    }
  }

  _update(dt) {
    this._spawnTimer -= dt;
    if (this._spawnTimer <= 0) {
      this._launchRocket();
      this._spawnTimer = 0.75 + Math.random() * 0.85;
    }

    for (let i = this.rockets.length - 1; i >= 0; i--) {
      const r = this.rockets[i];
      r.y += r.vy * dt;
      if (r.y <= r.targetY) {
        this._spawnBurst(r.x, r.y, r.color);
        this.rockets.splice(i, 1);
      }
    }

    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 95 * dt; // gravity
      s.vx *= 0.985;
      s.life -= dt;
      if (s.life <= 0) this.sparks.splice(i, 1);
    }
  }

  _render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);

    for (const r of this.rockets) {
      ctx.fillStyle = r.color;
      ctx.fillRect(Math.round(r.x - 2), Math.round(r.y), 4, 10);
    }

    for (const s of this.sparks) {
      const alpha = Math.max(0, Math.min(1, s.life / 0.6));
      ctx.globalAlpha = alpha;
      ctx.fillStyle = s.color;
      ctx.fillRect(Math.round(s.x), Math.round(s.y), s.size, s.size);
    }
    ctx.globalAlpha = 1;
  }
}
return {PixelFireworks}})();
const {WeatherTransition,getWeatherThemeForSeason,getWeatherKicker}=(()=>{
// ============================================================================
// ПОГОДНЫЕ КИНЕМАТОГРАФИЧНЫЕ ПЕРЕХОДЫ ВМЕСТО ПРОСТОГО ПОРТАЛА
// - 'snowball' : Макс кидает снежок прямо в экран — шлепок снега и мороз!
// - 'petals'   : Весенний вихрь лепестков сакуры через весь экран
// - 'flash'    : Вспышка ретро-фотоаппарата, видоискатель и солнечный блик
// - 'leaves'   : Осенний ветер с кленовыми листьями и каплями дождя на стекле
// ============================================================================

function getWeatherThemeForSeason(season) {
  if (season === 'winter' || season === 'autumn-late') return 'snowball';
  if (season === 'autumn') return 'leaves';
  if (season === 'summer' || season === 'summer-late') return 'flash';
  return 'petals';
}

function getWeatherKicker(theme, reverse = false) {
  if (reverse) return 'ВОЗВРАЩАЕМСЯ НА ДОРОГУ';
  if (theme === 'snowball') return 'СНЕЖОК ПРЯМО В ЭКРАН! ❄️';
  if (theme === 'flash') return 'ВСПОМИНАЕМ КАДР 📸';
  if (theme === 'leaves') return 'ОСЕННИЙ ПОРЫВ ВЕТРА 🍂';
  return 'ВИХРЬ ЛЕПЕСТКОВ 🌸';
}

class WeatherTransition {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.active = false;
    this.rafId = null;
  }

  play(theme, { kicker = '', title = '', reverse = false, onMidpoint = null, onDone = null } = {}) {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.active = true;
    this.canvas.hidden = false;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = window.innerWidth;
    const H = window.innerHeight;
    this.canvas.width = Math.floor(W * dpr);
    this.canvas.height = Math.floor(H * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.ctx.imageSmoothingEnabled = false;

    const duration = theme === 'snowball' ? 1.25 : theme === 'flash' ? 1.05 : 1.18;
    const midpointT = theme === 'snowball' ? 0.56 : theme === 'flash' ? 0.44 : 0.52;
    let midpointFired = false;

    // Генерируем частицы под выбранную погоду
    const particles = this._createParticles(theme, W, H);
    const splatBlobs = Array.from({ length: 26 }, (_, i) => {
      const ang = (Math.PI * 2 * i) / 26 + (Math.random() - 0.5) * 0.25;
      const dist = 45 + Math.random() * Math.min(W, H) * 0.42;
      return {
        x: W / 2 + Math.cos(ang) * dist,
        y: H / 2 + Math.sin(ang) * dist,
        r: 22 + Math.random() * 54,
        slide: 0.4 + Math.random() * 0.9,
      };
    });

    const startTs = performance.now();

    const tick = (now) => {
      const t = (now - startTs) / 1000;
      const p = Math.min(1, t / duration);

      if (!midpointFired && p >= midpointT) {
        midpointFired = true;
        onMidpoint?.();
      }

      this.ctx.clearRect(0, 0, W, H);

      if (theme === 'snowball') {
        this._drawSnowball(W, H, p, particles, splatBlobs, kicker, title, reverse);
      } else if (theme === 'flash') {
        this._drawCameraFlash(W, H, p, particles, kicker, title);
      } else if (theme === 'leaves') {
        this._drawAutumnLeaves(W, H, p, particles, kicker, title);
      } else {
        this._drawSakuraPetals(W, H, p, particles, kicker, title);
      }

      if (p < 1) {
        this.rafId = requestAnimationFrame(tick);
      } else {
        this.active = false;
        this.canvas.hidden = true;
        this.rafId = null;
        onDone?.();
      }
    };

    this.rafId = requestAnimationFrame(tick);
  }

  _createParticles(theme, W, H) {
    const count = theme === 'flash' ? 40 : 95;
    const list = [];
    for (let i = 0; i < count; i++) {
      if (theme === 'snowball') {
        list.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 260,
          vy: 70 + Math.random() * 210,
          size: 4 + Math.floor(Math.random() * 7),
          col: i % 3 === 0 ? '#dbeafe' : '#ffffff',
        });
      } else if (theme === 'petals') {
        const cols = ['#ff9ec4', '#ffc2dc', '#ff6b9d', '#fff0f6', '#ffd36a'];
        list.push({
          x: -120 - Math.random() * W * 0.7,
          y: Math.random() * H * 1.1 - H * 0.1,
          speed: W * (1.25 + Math.random() * 0.9),
          vy: 30 + Math.random() * 90,
          size: 10 + Math.floor(Math.random() * 14),
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 7,
          col: cols[i % cols.length],
        });
      } else if (theme === 'leaves') {
        const cols = ['#f59e0b', '#ea580c', '#dc2626', '#fbbf24', '#b45309'];
        list.push({
          x: W + 80 + Math.random() * W * 0.65,
          y: Math.random() * H * 1.1 - H * 0.1,
          speed: W * (1.25 + Math.random() * 0.85),
          vy: 40 + Math.random() * 100,
          size: 12 + Math.floor(Math.random() * 14),
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 8,
          col: cols[i % cols.length],
          isRain: i % 4 === 0,
        });
      } else {
        list.push({
          x: W / 2,
          y: H / 2,
          ang: Math.random() * Math.PI * 2,
          spd: 140 + Math.random() * Math.max(W, H) * 0.6,
          size: 4 + Math.floor(Math.random() * 6),
          col: i % 2 === 0 ? '#ffd34d' : '#ffffff',
        });
      }
    }
    return list;
  }

  _drawCenterBadge(W, H, kicker, title, alpha, borderColor = '#ffd34d') {
    if (alpha <= 0.02 || !title) return;
    const ctx = this.ctx;
    ctx.save();
    ctx.globalAlpha = alpha;
    const bw = Math.min(W - 36, 360);
    const bh = 74;
    const bx = Math.round((W - bw) / 2);
    const by = Math.round((H - bh) / 2);

    ctx.fillStyle = '#0e0a1e';
    ctx.fillRect(bx - 4, by - 4, bw + 8, bh + 8);
    ctx.fillStyle = borderColor;
    ctx.fillRect(bx - 2, by - 2, bw + 4, bh + 4);
    ctx.fillStyle = 'rgba(20, 16, 42, 0.94)';
    ctx.fillRect(bx, by, bw, bh);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '10px "Press Start 2P", monospace';
    ctx.fillStyle = '#74dca5';
    ctx.fillText(kicker, W / 2, by + 23);

    ctx.font = '16px "Press Start 2P", monospace';
    ctx.fillStyle = '#ffd34d';
    ctx.fillText(title, W / 2, by + 50);
    ctx.restore();
  }

  // ❄️ СНЕЖОК ЛЕТИТ В ЭКРАН И ШЛЁПАЕТСЯ НА СТЕКЛО!
  _drawSnowball(W, H, p, particles, splatBlobs, kicker, title, reverse) {
    const ctx = this.ctx;
    const hitP = 0.36;

    if (!reverse && p < hitP) {
      // Снежок летит от Макса прямо в камеру!
      const k = p / hitP;
      const ease = k * k;
      const sx = W * 0.5 + Math.sin(k * Math.PI) * 28;
      const sy = H * 0.72 - Math.sin(k * Math.PI) * (H * 0.28) - ease * (H * 0.22);
      const r = 10 + ease * Math.min(W, H) * 0.32;

      // Лёгкое затемнение краёв
      ctx.fillStyle = `rgba(14, 18, 44, ${ease * 0.35})`;
      ctx.fillRect(0, 0, W, H);

      // Пиксельный снежок с тенью и бликом
      ctx.save();
      ctx.translate(sx, sy);
      ctx.fillStyle = '#cbd5e1';
      this._pixelCircle(0, 4, r);
      ctx.fillStyle = '#f8fafc';
      this._pixelCircle(0, 0, r);
      ctx.fillStyle = '#ffffff';
      this._pixelCircle(-r * 0.25, -r * 0.25, r * 0.45);
      ctx.restore();
      return;
    }

    // После попадания — шлепок снега по всему экрану, потом снег сползает/тает!
    const after = reverse ? p : (p - hitP) / (1 - hitP);
    const shake = !reverse && after < 0.18 ? (1 - after / 0.18) * 10 : 0;
    const ox = shake ? (Math.random() - 0.5) * shake : 0;
    const oy = shake ? (Math.random() - 0.5) * shake : 0;

    const coverAlpha = after < 0.45
      ? Math.min(1, after / 0.12)
      : Math.max(0, 1 - (after - 0.45) / 0.55);

    const meltY = after > 0.45 ? Math.pow((after - 0.45) / 0.55, 2) * H * 0.42 : 0;

    ctx.save();
    ctx.translate(ox, oy);

    // Морозная вуаль на стекле
    ctx.fillStyle = `rgba(226, 240, 255, ${coverAlpha * 0.92})`;
    ctx.fillRect(0, 0, W, H);

    // Пиксельный «шлепок» снежка в центре
    ctx.fillStyle = `rgba(255, 255, 255, ${coverAlpha})`;
    this._pixelCircle(W / 2, H / 2 + meltY * 0.4, Math.min(W, H) * 0.34);
    splatBlobs.forEach((b) => {
      this._pixelCircle(b.x, b.y + meltY * b.slide, b.r * (0.7 + 0.3 * coverAlpha));
    });

    // Пиксельные снежинки разлетаются
    particles.forEach((pt) => {
      const px = (pt.x + pt.vx * after * 0.5 + W) % W;
      const py = (pt.y + pt.vy * after * 1.4) % H;
      ctx.fillStyle = pt.col;
      ctx.globalAlpha = coverAlpha;
      ctx.fillRect(Math.round(px), Math.round(py), pt.size, pt.size);
    });
    ctx.restore();

    const badgeAlpha = after > 0.08 && after < 0.72
      ? Math.sin(((after - 0.08) / 0.64) * Math.PI)
      : 0;
    this._drawCenterBadge(W, H, kicker, title, badgeAlpha, '#93c5fd');
  }

  // 🌸 ВЕСЕННИЙ ВИХРЬ ЛЕПЕСТКОВ САКУРЫ
  _drawSakuraPetals(W, H, p, particles, kicker, title) {
    const ctx = this.ctx;
    const veil = Math.sin(p * Math.PI);
    ctx.fillStyle = `rgba(42, 18, 48, ${veil * 0.88})`;
    ctx.fillRect(0, 0, W, H);

    // Мягкий розовый поток
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, `rgba(255, 138, 184, ${veil * 0.45})`);
    grad.addColorStop(0.5, `rgba(255, 211, 106, ${veil * 0.25})`);
    grad.addColorStop(1, `rgba(183, 148, 244, ${veil * 0.45})`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    particles.forEach((pt) => {
      const x = pt.x + pt.speed * p * 1.65;
      const y = pt.y + Math.sin(p * 8 + pt.rot) * 28 + pt.vy * p;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(pt.rot + pt.vrot * p);
      ctx.fillStyle = pt.col;
      ctx.fillRect(-pt.size / 2, -pt.size / 3, pt.size, pt.size * 0.65);
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.fillRect(-pt.size / 4, -pt.size / 5, pt.size * 0.35, pt.size * 0.25);
      ctx.restore();
    });

    const badgeAlpha = p > 0.16 && p < 0.84 ? Math.sin(((p - 0.16) / 0.68) * Math.PI) : 0;
    this._drawCenterBadge(W, H, kicker, title, badgeAlpha, '#ff8ab8');
  }

  // 📸 ВСПЫШКА ФОТОАППАРАТА И ВИДОИСКАТЕЛЬ (ЛЕТО)
  _drawCameraFlash(W, H, p, particles, kicker, title) {
    const ctx = this.ctx;
    const snapP = 0.38;

    // Шторки затвора камеры
    const shutter = p < snapP
      ? Math.pow(p / snapP, 2)
      : Math.max(0, 1 - (p - snapP) / (1 - snapP));

    // Яркая вспышка в момент щелчка!
    const flash = Math.max(0, 1 - Math.abs(p - snapP) * 4.2);
    ctx.fillStyle = `rgba(255, 250, 232, ${flash})`;
    ctx.fillRect(0, 0, W, H);

    // Чёрные шторки сверху и снизу
    const barH = Math.round((H * 0.52) * shutter);
    ctx.fillStyle = '#0e0a1a';
    ctx.fillRect(0, 0, W, barH);
    ctx.fillRect(0, H - barH, W, barH);

    // Уголки видоискателя камеры
    const frameA = Math.sin(p * Math.PI);
    ctx.save();
    ctx.globalAlpha = frameA;
    ctx.strokeStyle = '#ffd34d';
    ctx.lineWidth = 4;
    const m = 24, len = 28;
    // Top-left, Top-right, Bottom-left, Bottom-right
    ctx.beginPath();
    ctx.moveTo(m, m + len); ctx.lineTo(m, m); ctx.lineTo(m + len, m);
    ctx.moveTo(W - m - len, m); ctx.lineTo(W - m, m); ctx.lineTo(W - m, m + len);
    ctx.moveTo(m, H - m - len); ctx.lineTo(m, H - m); ctx.lineTo(m + len, H - m);
    ctx.moveTo(W - m - len, H - m); ctx.lineTo(W - m, H - m); ctx.lineTo(W - m, H - m - len);
    ctx.stroke();

    ctx.font = '10px "Press Start 2P", monospace';
    ctx.fillStyle = '#ff5c7a';
    ctx.fillText('● REC', m + 12, m + 22);

    // Солнечные искорки от вспышки
    particles.forEach((pt) => {
      const dist = pt.spd * Math.max(0, p - snapP * 0.6);
      const px = pt.x + Math.cos(pt.ang) * dist;
      const py = pt.y + Math.sin(pt.ang) * dist;
      ctx.fillStyle = pt.col;
      ctx.fillRect(Math.round(px), Math.round(py), pt.size, pt.size);
    });
    ctx.restore();

    const badgeAlpha = p > 0.2 && p < 0.85 ? Math.sin(((p - 0.2) / 0.65) * Math.PI) : 0;
    this._drawCenterBadge(W, H, kicker, title, badgeAlpha, '#ffd34d');
  }

  // 🍂 ОСЕННИЙ ПОРЫВ ВЕТРА С ЛИСТЬЯМИ И ДОЖДЁМ
  _drawAutumnLeaves(W, H, p, particles, kicker, title) {
    const ctx = this.ctx;
    const veil = Math.sin(p * Math.PI);
    ctx.fillStyle = `rgba(38, 20, 14, ${veil * 0.9})`;
    ctx.fillRect(0, 0, W, H);

    particles.forEach((pt) => {
      const x = pt.x - pt.speed * p * 1.65;
      const y = pt.y + Math.sin(p * 7 + pt.rot) * 26 + pt.vy * p;
      ctx.save();
      ctx.translate(x, y);
      if (pt.isRain) {
        ctx.fillStyle = 'rgba(180, 215, 255, 0.65)';
        ctx.rotate(-0.35);
        ctx.fillRect(-1, -12, 3, 24);
      } else {
        ctx.rotate(pt.rot + pt.vrot * p);
        ctx.fillStyle = pt.col;
        ctx.fillRect(-pt.size / 2, -pt.size / 2, pt.size, pt.size);
        ctx.fillStyle = 'rgba(255, 240, 190, 0.35)';
        ctx.fillRect(-pt.size / 4, -pt.size / 4, pt.size / 2, pt.size / 2);
      }
      ctx.restore();
    });

    const badgeAlpha = p > 0.16 && p < 0.84 ? Math.sin(((p - 0.16) / 0.68) * Math.PI) : 0;
    this._drawCenterBadge(W, H, kicker, title, badgeAlpha, '#f59e0b');
  }

  _pixelCircle(cx, cy, r) {
    const step = 6;
    const ri = Math.round(r);
    for (let dy = -ri; dy <= ri; dy += step) {
      const w = Math.sqrt(Math.max(0, ri * ri - dy * dy));
      this.ctx.fillRect(Math.round(cx - w), Math.round(cy + dy), Math.round(w * 2), step);
    }
  }
}
return {WeatherTransition,getWeatherThemeForSeason,getWeatherKicker}})();
const GAME_CONFIG = {
  couple: {
    partner1: {
      name: 'Рем',
      shortName: 'Рем',
      hairColor: '#543628',
      hairHighlight: '#815643',
      hairStyle: 'curly-voluminous',
      outfitStyle: 'alt-hoodie',
      skinColor: '#f5d2b8',
      shirtColor: '#191922',
      shirtAccent: '#2e2e3d',
      pantsColor: '#13131b',
      shoeColor: '#0e0e14',
      metalColor: '#d4dce8',
      scarfColor: '#9e263b',
      scarfHighlight: '#d9485f',
    },
    partner2: {
      name: 'Ангелина',
      shortName: 'Ангелина',
      hairColor: '#30201a',
      hairHighlight: '#563c30',
      hairStyle: 'straight-long',
      outfitStyle: 'alt-coat',
      skinColor: '#f8d8c0',
      shirtColor: '#ede4d8',
      shirtAccent: '#d6c8b6',
      pantsColor: '#1a1620',
      shoeColor: '#14121a',
      metalColor: '#f2c14e',
      scarfColor: '#e88b9c',
      scarfHighlight: '#ffd1dc',
    },
  },

  pet: {
    enabled: false,
    type: 'corgi',
    name: '',
    color: '#e89643',
    accent: '#fff6e8',
  },


 giftTag:{to:'Для Ангелины ♥',from:'от Рема'},
 year:2026,titleSubtitle:'С 18 ИЮЛЯ • ВМЕСТЕ',unlockDateISO:'1970-01-01',
 playlist:[{title:'18 июля',url:file('theme.mp3')}],
 secretCoupon:{badge:'СЕКРЕТНЫЙ КУПОН',title:'ТЫ НАШЛА СЮРПРИЗ!',headline:'Свидание на твой выбор ♥',body:'Ты выбираешь, куда мы пойдём, а я всё устрою.',code:'РЕМ ♥ АНГЕЛИНА • 18.07'},
 capsule:{title:'Открыть 18 июля',subtitle:'Что ты хочешь сделать вместе до нашей годовщины?',suggestions:['Встретить рассвет вдвоём','Повторить первое свидание','Уехать на выходные']},
  easterEggs: {
    cat: [
      'Мурр~ вы самая красивая пара 🖤',
      'Погладь меня ещё раз — у меня есть секрет! 🐾',
      'Кот одобряет вашу историю ✨',
    ],
    campfire: [
      'Греемся у костра 🔥',
      'Самое тёплое место — рядом с тобой',
      'Искорки на удачу ✨',
    ],
    snowman: [
      'Холодно? Скорее обнимитесь! ☃️',
      'Лови снежок!',
      'Снеговик передаёт привет ❄️',
    ],
  },


 introDialogue:'С той самой прогулки…',
 finale:{
 giftYearLabel:'18.07',flyoverTitle:'Наша история • с 18 июля',
 stats:{daysTogetherLabel:'дней вместе',daysCount:165,monthsLabel:'глав',storyLabel:'история на двоих'},
 letterTitle:'Ангелина, ♥',letterVoice:{enabled:false},
 letterText:'За время, пока мы жили в разных городах, я осознал, что мне с тобой хорошо и я тебя очень люблю (может я и не говорю эту фразу 100 раз на день, но оно так и есть).\n\nДавай попробуем в новом году с чистого листа. Я очень хочу тебя видеть в роли моей любимой девушки ♥\n\nТвой Рем ♥',
 credits:[{role:'В ГЛАВНЫХ РОЛЯХ',value:'Рем ♥ Ангелина'},{role:'НАЧАЛО ОБЩЕНИЯ',value:'12 июля'},{role:'НАША ДАТА',value:'18 июля'},{role:'ПРОДОЛЖЕНИЕ',value:'Давай сделаем следующий кадр вместе?'}]
 }
};
const story=[
[
[45,'Так начиналась наша переписка.','12 июля • 11:14'],
[5,'До сих пор улыбаюсь этой скобке в конце.','12 июля • 13:31'],
[47,'День, когда мы познакомились.','14 июля'],
[13,'Узнаёшь фон нашей первой переписки?'],
[9,''],
[8,'']
],[
[6,'Наше кулинарное шоу ♥','20-е числа июля'],
[4,'','20-е числа июля'],
[2,''],
[10,''],
[23,''],
[30,''],
[42,''],
[28,''],
[34,'']
],[
[46,'Моё первое «я тебя люблю».','7 августа • 01:46'],
[16,''],
[17,''],
[38,''],
[37,''],
[25,''],
[22,'Наша фотосессия у зеркала.','15 августа'],
[24,'','15 августа'],
[26,'','15 августа']
],[
[18,'Хочу показать тебе одну знакомую девочку.','Из детства'],
[19,'','Из детства'],
[20,'','Из детства'],
[35,'А здесь я уже рядом. С днём рождения, моя Ангелина ♥','24 августа'],
[36,'','24 августа'],
[32,'Все вместе. А я всё равно первым делом ищу тебя.','24 августа']
],[
[27,''],
[33,''],
[29,''],
[11,''],
[12,''],
[15,''],
[3,''],
[40,'Ты фотографируешь закат. А я фотографирую тебя.'],
[31,''],
[21,'']
],[
[43,'В тот октябрь ты прилетела ко мне в Москву.','Октябрь'],
[0,'','Москва • октябрь'],
[44,'','Москва • октябрь'],
[41,'','Москва • октябрь'],
[39,''],
[7,''],
[14,''],
[48,'Поймала меня на кухне ♥'],
[49,'Самые живые кадры — всегда в зеркале'],
[50,'Настроение: быть собой рядом с тобой )'],
[51,'Цветы для моей Ангелины ♥'],
[52,'Моя любимая наша фотография ♥'],
[1,'И всё началось с одной прогулки )','Октябрь']
]]
const groups=story.map(list=>list.map(row=>row[0]))
const CHAPTERS=story.map((rows,i)=>({
 id:'g'+i,name:'ГЛАВА '+(i+1),shortName:'0'+(i+1),signLabel:['12 → 18.07','Июль','7 и 15.08','24.08','♥','Москва'][i],
 dialogue:['Узнаёшь эту скобку?','Что готовим?','Я тебя люблю ♥','Загадай желание!','Ещё один кадр?','Я так ждал тебя!'][i],
 season:['summer','summer','summer-late','summer-late','autumn','autumn-late'][i],title:'',note:'',hasKissScene:false,
 items:rows.map(([n,caption,tag])=>{const v=[1,2,3,4,47].includes(n);return {n,type:v?'video':'image',src:file('media/'+n+(v?'.mp4':'.jpg')),caption,tag}})
}))
const notes=[
'Зеркала уже давно работают нашими личными фотографами.',
'Темно, а я всё равно вижу самое важное. Нас двоих.',
'Хочу, чтобы в нашей галерее всегда оставалось место для таких видео.',
'Люблю, когда в кадр попадаем мы оба. Даже если я где-то на заднем плане.',
'Здесь должен быть рецепт. Но я лучше ещё раз приготовлю это с тобой.',
'Мне нравится находить маленькие напоминания о нас даже на экране телефона.',
'По-моему, на двоих нам вполне хватит и маленькой кухни.',
'Такие кадры хочется поставить в рамочку у кровати.',
'Мне нравится, как мы пытаемся поместиться вдвоём в один угол кадра.',
'Кто бы знал, сколько раз я ещё буду пересматривать эти кадры.',
'Важный вопрос для нас из будущего. Что у нас сегодня вкусного?',
'Два пальца в кадре. И ещё один повод улыбнуться.',
'Моё лицо, когда ты сказала, что это последняя фотка. Представим, что так и было.',
'Даже в темноте мне легко найти твою улыбку.',
'Вот на этом месте я опять улыбнулся, пока делал игру.',
'Люблю смотреть на тебя, когда ты смотришь куда-то вдаль.',
'Иногда так хочется заглянуть в старый чат и написать себе, как мне повезло.',
'Забавно, сколько всего про нас помещается на одном экране.',
'Сохраняю этот кадр за его настроение.',
'Если бы у нас был свой кинотеатр, я бы показывал там такие моменты.',
'Ещё один маленький фрагмент нашего фильма.',
'За столиком напротив тебя у меня всегда лучший вид.',
'В этом кадре мне особенно нравится, как близко мы стоим.',
'Хочу ещё много таких вечеров. Пиццу тоже можно оставить.',
'Очень люблю это наше отражение.',
'Даже если повернуть весь мир, я всё равно хочу быть рядом с тобой.',
'Вспышка немного перестаралась. А я всё равно берегу этот кадр.',
'Оставлю здесь без объяснений. Ты и так всё поймёшь.',
'Мне так хорошо, когда мы можем просто быть собой.',
'Кажется, мы придумали свой способ ходить за покупками.',
'Обожаю твои смешные рожицы.',
'Можно заказать ещё один такой вечер на двоих?',
'Среди всех людей в кадре я первым делом ищу тебя.',
'Давай иногда выбирать самый длинный маршрут домой?',
'Хочу как-нибудь провести с тобой целый день без будильников.',
'Вода, вечер и ты. Как же хорошо, что осталась эта фотография.',
'Да, я сохранил обе. Мне дороги даже несколько секунд между кадрами.',
'Мне нравится, что у нас есть и такие маленькие цифровые окошки друг к другу.',
'А это я. Передаю привет тебе из галереи.',
'Мне хочется быть тем, рядом с кем ты всегда можешь отдохнуть.',
'Я пытался нарисовать для тебя такой закат в игре. Но на фотографии есть ты, и она выигрывает.',
'Когда-нибудь давай вернёмся сюда и сделаем ещё один такой кадр.',
'Если захочешь показать кому-нибудь, какой я романтичный, только не начинай с этого фото.',
'Сколько ещё мест в этом городе, где мы можем побывать вместе?',
'Мне нравится слово «мы». Вот как оно выглядит для меня.',
'Вот он, самый первый кусочек нашей истории. Знала бы ты тогда, какую игру я однажды для тебя сделаю.',
'Наше первое признание. Хочу оставить его здесь, со всеми словами ровно так, как они были.',
'Видео из того самого дня, когда мы познакомились. Теперь я смотрю на него и знаю, что было дальше.'
]
notes[32]='24 августа. Я так рад, что в этот день смог обнять тебя лично.'
notes[5]='Двенадцатое июля, 13:31. Даже время теперь знаю наизусть.'
notes[18]='У маленькой тебя уже был такой серьёзный взгляд. Хочется показать ей, какая красивая девушка из неё вырастет.'
notes[19]='Спасибо, что я могу увидеть хотя бы маленькую часть твоего детства.'
notes[20]='Представляю, как бы мы подружились, если бы встретились тогда.'
notes[40]='Если бы можно было сохранить один цвет из этого дня, я бы выбрал свет на твоих волосах.'
notes[47]='Сколько всего я ещё о тебе не знал, когда снимали это видео.'
notes[1]='Можно ещё один круг? Только ты и я.'
notes[12]='Моя половина этого снимка явно не была готова к съёмке.'
notes[48]='Люблю эти спокойные моменты, когда мы просто сидим рядом на кухне.'
notes[49]='Обожаю, как мы выглядим в зеркале, даже когда совсем не позируем.'
notes[50]='С тобой можно дурачиться сколько угодно и не стесняться вообще ничего.'
notes[51]='Хочу дарить тебе цветы просто так — без повода и как можно чаще ♥'
notes[52]='Моя самая любимая наша фотка. Тут мы такие настоящие — и твоя сумочка у меня в руках )'
const reasons='Твой смех|Твои глаза|Как ты обнимаешь|Твои смешные лица|Твой голос|Твоя нежность|Как с тобой легко молчать|Твои маленькие привычки|Твою улыбку|Как ты умеешь удивлять|Наши разговоры обо всём|Твой взгляд на меня|Твою заботу|Как мы смеёмся вдвоём|Твою искренность|Как ты говоришь моё имя|Наши глупости|Твоё тепло|Как с тобой уютно|Твою доброту|Наши прогулки без спешки|Твои сообщения|Как ты умеешь слушать|Твои приколы|Как я могу быть собой рядом с тобой|Тебя целиком, Ангелина'.split('|')


// ============================================================================
// СОБИРАЕМ ВСЕ МОМЕНТЫ ДЛЯ КАЖДОГО МЕСЯЦА, СТАТИСТИКИ И ФИНАЛЬНОГО КОЛЛАЖА
// ============================================================================
function getChapterItems(ch) {
  if (Array.isArray(ch.items)) return ch.items;
  const list = [];
  if (ch.days) {
    for (const [dayStr, arr] of Object.entries(ch.days)) {
      for (const item of arr) {
        list.push({
          ...item,
          tag: '✉ Записка',
          day: Number(dayStr),
        });
      }
    }
  }
  return list;
}

const allMemories = [];
for (const ch of CHAPTERS) {
  for (const it of getChapterItems(ch)) {
    allMemories.push({ chapterId: ch.id, ...it });
  }
}
const allPhotos = allMemories.filter((m) => m.type === 'image');
const oldOrder=[[45,47,46,16,17,9],[40,41,43,8,3,15,38,1],[29,11,12,42,27,30,32,2],[6,10,4,23,28,34,39,7,14],[21,31,35,36,13,18,19,20,33],[0,22,24,25,26,37,44,5]];
const likedMemories=new Set(JSON.parse(localStorage.getItem('ra19-photo-likes')||'null')??JSON.parse(localStorage.getItem('ra19-likes')||'[]').map(key=>{const [j,k]=key.slice(1).split('-');return oldOrder[j]?.[k]}));
let aprilKissPlayed = false;

const sound = new SoundManager(GAME_CONFIG.playlist);
const fireworks = new PixelFireworks(document.getElementById('fireworks-canvas'));

const screens = {
  gift: document.getElementById('screen-gift'),
  title: document.getElementById('screen-title'),
  map: document.getElementById('screen-map'),
  finale: document.getElementById('screen-finale'),
};

const modals = {
  deck: document.getElementById('modal-deck'),
  lock: document.getElementById('modal-lock'),
  coupon: document.getElementById('modal-coupon'),
};

const tName1 = document.getElementById('title-name-1');
const tName2 = document.getElementById('title-name-2');
if (tName1) tName1.textContent = GAME_CONFIG.couple.partner1.name.toUpperCase();
if (tName2) tName2.textContent = GAME_CONFIG.couple.partner2.name.toUpperCase();
const TOGETHER_START_MS = new Date('2026-07-18T00:00:00+03:00').getTime();
function ruPlural(n, one, few, many) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}
function getTogetherElapsed() {
  const diff = Math.max(0, Date.now() - TOGETHER_START_MS);
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return {
    days,
    hours,
    mins,
    secs,
    daysLabel: `${ruPlural(days, 'день', 'дня', 'дней')} вместе`,
  };
}
let togetherTimerInterval = null;

document.getElementById('title-subtitle').textContent = (() => {
  const t = getTogetherElapsed();
  return `С 18 ИЮЛЯ • ${t.days} ${ruPlural(t.days, 'ДЕНЬ', 'ДНЯ', 'ДНЕЙ')} ВМЕСТЕ`;
})();
document.getElementById('hud-couple-label').textContent = `${GAME_CONFIG.couple.partner1.name} • ${GAME_CONFIG.couple.partner2.name}`;
document.getElementById('title-meta').textContent = `загружено ${allMemories.length} воспоминаний • ${CHAPTERS.length} глав`;

const deckVoicePlayer = new VoicePlayer(
  document.getElementById('deck-voice-bar'),
  document.getElementById('deck-voice-play'),
  document.getElementById('deck-voice-wave'),
  document.getElementById('deck-voice-time')
);

const letterVoicePlayer = new VoicePlayer(
  document.getElementById('letter-voice-bar'),
  document.getElementById('letter-voice-play'),
  document.getElementById('letter-voice-wave'),
  document.getElementById('letter-voice-time')
);

const canvas = document.getElementById('world-canvas');
const transitionCanvas = document.getElementById('transition-canvas');
const weatherTransition = new WeatherTransition(transitionCanvas);

let activeChapterIdx = 0;
let activeStoryIdx = 0;
let activeWeatherTheme = 'petals';
let portalBusy = false;
let deckItems = [];
let deckOrder = [];
let deckCursor = 0;
let bannerTimer = null;
let countdownTimer = null;
let letterTypingTimer = null;

const world = new PixelWorld(canvas, GAME_CONFIG, CHAPTERS, {
  onArriveStop: (stopIdx) => {
    updateMapHud();
    if (stopIdx >= 1 && stopIdx <= CHAPTERS.length) {
      const ch = CHAPTERS[stopIdx - 1];
      showChapterBanner(stopIdx - 1);
      // Unexpected surprise 03.04 first kiss animation when arriving in April!
      if (ch.hasKissScene && !aprilKissPlayed) {
        aprilKissPlayed = true;
        const enter=world.autoOpenOnArrive;
        world.autoOpenOnArrive=false;
        sound.playKissChime();
        world.triggerKissScene(()=>{if(enter && world.currentStop===stopIdx && screens.map.classList.contains('screen--active'))openMonthExperience(stopIdx-1)});
      }
    }
  },
  onOpenChapter: (chIdx) => openMonthExperience(chIdx),
  onOpenFinale: () => tryOpenFinale(),
  onFlyoverTick: (progress) => handleFlyoverTick(progress),
  onEasterEgg: (type) => sound.playEasterEgg(type),
  onStep: (season) => sound.playStep(season),
  onPetTap: (petType) => sound.playPetSound(petType),
  onSecretCoupon: () => openSecretCoupon(),
});

let scratchBound = false;
let scratchDrawing = false;
let scratchRevealed = false;
let scratchMoveCount = 0;

function initCouponScratchCard() {
  const cvs = document.getElementById('coupon-scratch-canvas');
  if (!cvs) return;
  scratchRevealed = false;
  scratchMoveCount = 0;
  cvs.classList.remove('coupon-scratch-canvas--revealed');

  const W = 360;
  const H = 200;
  cvs.width = W;
  cvs.height = H;
  const ctx = cvs.getContext('2d');
  ctx.globalCompositeOperation = 'source-over';

  // Shimmering gold metallic scratch-off foil
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#e3a72f');
  grad.addColorStop(0.35, '#ffe07d');
  grad.addColorStop(0.65, '#d49420');
  grad.addColorStop(1, '#f7cd5e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Subtle pixel glitter texture
  for (let i = 0; i < 95; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.34)' : 'rgba(130,78,8,0.18)';
    ctx.fillRect((i * 73) % W, (i * 47) % H, 5, 5);
  }

  ctx.strokeStyle = 'rgba(115, 70, 10, 0.45)';
  ctx.lineWidth = 3;
  ctx.strokeRect(8, 8, W - 16, H - 16);

  ctx.fillStyle = '#261708';
  ctx.textAlign = 'center';
  ctx.font = '700 17px "Pixelify Sans", sans-serif';
  ctx.fillText('✨ ПОТРИ ПАЛЬЦЕМ / МЫШКОЙ ✨', W / 2, H / 2 - 4);
  ctx.font = '600 13px "Pixelify Sans", sans-serif';
  ctx.fillStyle = 'rgba(38, 23, 8, 0.78)';
  ctx.fillText('чтобы стереть защитный слой 🎟️', W / 2, H / 2 + 20);

  if (scratchBound) return;
  scratchBound = true;

  const scratchAt = (clientX, clientY) => {
    if (scratchRevealed) return;
    const r = cvs.getBoundingClientRect();
    const x = ((clientX - r.left) / Math.max(1, r.width)) * cvs.width;
    const y = ((clientY - r.top) / Math.max(1, r.height)) * cvs.height;
    const c = cvs.getContext('2d');
    c.globalCompositeOperation = 'destination-out';
    c.beginPath();
    c.arc(x, y, 26, 0, Math.PI * 2);
    c.fill();

    scratchMoveCount++;
    if (scratchMoveCount % 4 === 0) {
      sound.playScratchTick();
      try { if (navigator.vibrate) navigator.vibrate(8); } catch (_) {}
    }
    if (scratchMoveCount % 10 === 0) {
      const data = c.getImageData(0, 0, cvs.width, cvs.height).data;
      let cleared = 0;
      const step = 32;
      let total = 0;
      for (let i = 3; i < data.length; i += 4 * step) {
        total++;
        if (data[i] < 128) cleared++;
      }
      if (cleared / Math.max(1, total) > 0.36) {
        scratchRevealed = true;
        cvs.classList.add('coupon-scratch-canvas--revealed');
        sound.playSecretUnlock();
        try { if (navigator.vibrate) navigator.vibrate([25, 40, 35]); } catch (_) {}
      }
    }
  };

  cvs.addEventListener('pointerdown', (e) => {
    scratchDrawing = true;
    cvs.setPointerCapture?.(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  });
  cvs.addEventListener('pointermove', (e) => {
    if (!scratchDrawing) return;
    scratchAt(e.clientX, e.clientY);
  });
  window.addEventListener('pointerup', () => { scratchDrawing = false; });
}

function openSecretCoupon(skipScratch = false) {
  const c = GAME_CONFIG.secretCoupon;
  if (!c || !modals.coupon) return;
  sound.playChestOpen();
  try { if (navigator.vibrate) navigator.vibrate(22); } catch (_) {}
  document.getElementById('coupon-badge').textContent = c.badge || 'СЕКРЕТНАЯ ПАСХАЛКА 🎟️';
  document.getElementById('coupon-title').textContent = c.title || 'ТЫ НАШЛА ТАЙНЫЙ КУПОН!';
  document.getElementById('coupon-headline').textContent = c.headline || '';
  document.getElementById('coupon-body').textContent = c.body || '';
  document.getElementById('coupon-code').textContent = c.code || 'LOVE-VIP';
  const hintEl = document.getElementById('coupon-hint');
  if (hintEl) {
    hintEl.textContent = GAME_CONFIG.isDemo ? (c.hint || '') : '';
    hintEl.hidden = !GAME_CONFIG.isDemo;
  }
  modals.coupon.hidden = false;
  initCouponScratchCard();
  if (skipScratch) {
    const cvs = document.getElementById('coupon-scratch-canvas');
    if (cvs) cvs.classList.add('coupon-scratch-canvas--revealed');
  }
}
world.start();

// Сезонное кинематографичное раскрытие альбома месяца (без мини-игр и проваливаний!)
function openMonthExperience(chIdx) {
  if (world.kissTimer>0 || popup.open || portalBusy || !modals.deck.hidden || world.isWalking || !CHAPTERS[chIdx]) return;
  portalBusy = true;
  activeStoryIdx = chIdx;
  const ch = CHAPTERS[chIdx];
  const theme = getWeatherThemeForSeason(ch.season);
  activeWeatherTheme = theme;

  sound.playPortalIn(theme);

  // 1. Радостный подпрыг пары + сезонный эффект точно под погоду этого месяца
  world.triggerPortalDive(theme, () => {
    weatherTransition.play(theme, {
      kicker: ['12 ИЮЛЯ','ИЮЛЬ','АВГУСТ','24 АВГУСТА','● REC','ОКТЯБРЬ'][chIdx],
      title: ch.name,
      reverse: false,
      onMidpoint: () => {
        world.portalState = null;
        openMonthDeck(chIdx);if(chIdx===5)flight();
      },
      onDone: () => {
        portalBusy = false;
      },
    });
  });
}

function showReturnBanner(ch) {
  document.getElementById('chapter-banner-num').textContent = 'ВОСПОМИНАНИЯ ОТКРЫТЫ ✨';
  document.getElementById('chapter-banner-month').textContent = ch.name;
  document.getElementById('chapter-banner-sub').textContent = '';

  chapterBanner.classList.add('chapter-banner--show');
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => chapterBanner.classList.remove('chapter-banner--show'), 2600);
}

function showScreen(name) {
  Object.entries(screens).forEach(([key, el]) => el.classList.toggle('screen--active', key === name));
}

// ============================================================================
// ЭКРАН 1: ПОДАРОК
// ============================================================================
const btnSoundTitle = document.getElementById('btn-sound-title');
const btnSoundMap = document.getElementById('btn-sound-map');
const btnMusicToggle = document.getElementById('btn-music-toggle');
const btnMusicNext = document.getElementById('btn-music-next');
const miniPlayerTitle = document.getElementById('mini-player-title');

function syncSoundButtons() {
  btnSoundTitle.textContent = sound.enabled ? '🔊 ЗВУК: ВКЛ' : '🔇 ЗВУК: ВЫКЛ';
  btnSoundMap.textContent = sound.enabled ? '🔊' : '🔇';
  btnMusicToggle.textContent = sound.musicPlaying ? '❚❚' : '▶';
  const track = sound.getCurrentTrack();
  miniPlayerTitle.textContent = track ? track.title : 'Музыка';
}

sound.onTrackChange(() => syncSoundButtons());
syncSoundButtons();

btnSoundTitle.addEventListener('click', () => { sound.toggle(); syncSoundButtons(); });
btnSoundMap.addEventListener('click', () => { sound.toggle(); syncSoundButtons(); });
btnMusicToggle.addEventListener('click', () => { sound.toggleMusic(); syncSoundButtons(); });
btnMusicNext.addEventListener('click', () => { sound.playClick(); sound.nextTrack(); syncSoundButtons(); });

document.getElementById('btn-start').addEventListener('click', () => {
  sound.playClick();
  if(sound.enabled&&!sound.musicPlaying)sound.startMusic();
  messageScene(false);
  world.setMode('map');
  showScreen('map');
  for(const n of JSON.parse(localStorage.getItem('ra19-done')||'[]'))world.markChapterDone(n);buildHudChapters();
  updateMapHud();
  if (window.innerWidth < 680) {
    document.getElementById('hud-progress').classList.add('hud-progress--collapsed');
  }
});

// ============================================================================
// ЭКРАН 3: HUD КАРТЫ
// ============================================================================
const hudProgress = document.getElementById('hud-progress');
const hudMonthsGrid = document.getElementById('hud-months-grid');
const hudChaptersCount = document.getElementById('hud-chapters-count');
const btnPrevStop = document.getElementById('btn-prev-stop');
const btnOpenChest = document.getElementById('btn-open-chest');
const btnNextStop = document.getElementById('btn-next-stop');
const chapterBanner = document.getElementById('chapter-banner');

document.getElementById('hud-progress-toggle').addEventListener('click', () => {
  sound.playClick();
  hudProgress.classList.toggle('hud-progress--collapsed');
});

function buildHudChapters() {
  hudMonthsGrid.innerHTML = '';
  CHAPTERS.forEach((ch, idx) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'hud-month-chip';
    chip.textContent = ch.shortName;
    chip.addEventListener('click', () => {
      sound.playClick();
      world.goToStop(idx + 1, false);
      updateMapHud();
      if (window.innerWidth < 680) hudProgress.classList.add('hud-progress--collapsed');
    });
    hudMonthsGrid.appendChild(chip);
  });
}

function updateMapHud() {
  const stop = world.currentStop;
  const totalChapters = CHAPTERS.length;

  let doneCount = 0;
  Array.from(hudMonthsGrid.children).forEach((chip, idx) => {
    const isDone = world.completedChapters.has(idx);
    if (isDone) doneCount++;
    chip.classList.toggle('hud-month-chip--done', isDone);
    chip.classList.toggle('hud-month-chip--current', stop === idx + 1);
  });
  hudChaptersCount.textContent = `${doneCount}/${totalChapters}`;

  btnPrevStop.hidden = stop <= 0;

  if (stop === 0) {
    btnOpenChest.hidden = true;
    btnNextStop.hidden = false;
    btnNextStop.textContent = `▶ В ПУТЬ`;
  } else if (stop >= 1 && stop <= totalChapters) {
    const ch = CHAPTERS[stop - 1];
    btnOpenChest.hidden = false;
    btnOpenChest.textContent = `📸 ОТКРЫТЬ`;
    btnNextStop.hidden = false;
    btnNextStop.textContent = stop < totalChapters ? `ДАЛЬШЕ ▶` : '🎁 ФИНАЛ ▶';
  } else {
    btnOpenChest.hidden = false;
    btnOpenChest.textContent = '🎁 ОТКРЫТЬ ФИНАЛ';
    btnNextStop.hidden = true;
  }
}

function showChapterBanner(chIdx) {
  const ch = CHAPTERS[chIdx];
  document.getElementById('chapter-banner-num').textContent = `ГЛАВА ${chIdx + 1}`;
  document.getElementById('chapter-banner-month').textContent = ch.name;
  document.getElementById('chapter-banner-sub').textContent = ch.title;

  chapterBanner.classList.add('chapter-banner--show');
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => chapterBanner.classList.remove('chapter-banner--show'), 2400);
}

btnPrevStop.addEventListener('click', () => { sound.playClick(); world.goToStop(world.currentStop - 1, false); updateMapHud(); });
btnNextStop.addEventListener('click', () => { sound.playClick(); world.goToStop(world.currentStop + 1, false); updateMapHud(); });
btnOpenChest.addEventListener('click', () => {
  const stop = world.currentStop;
  if (stop >= 1 && stop <= CHAPTERS.length) openMonthExperience(stop - 1);
  else if (stop === CHAPTERS.length + 1) tryOpenFinale();
});
document.getElementById('btn-overview').addEventListener('click', () => {
  sound.playClick();
  hudProgress.classList.toggle('hud-progress--collapsed');
});

// ============================================================================
// МОДАЛКА: АНИМИРОВАННАЯ СТОПКА ФОТО И ВИДЕО ПО МЕСЯЦАМ (БЕЗ КАЛЕНДАРЯ)
// ============================================================================
const polaroidCard = document.getElementById('polaroid-card');
const polaroidMedia = document.getElementById('polaroid-media');
const polaroidCaption = document.getElementById('polaroid-caption');
const polaroidDate = document.getElementById('polaroid-date');
const polaroidCounter = document.getElementById('polaroid-counter');
const deckDots = document.getElementById('deck-dots');
const btnDeckPrev = document.getElementById('btn-deck-prev');
const btnDeckNext = document.getElementById('btn-deck-next');
const btnPolaroidHeart = document.getElementById('btn-polaroid-heart');
const polaroidHeartIcon = document.getElementById('polaroid-heart-icon');

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getActiveMemoryKey() {
  const ch = CHAPTERS[activeChapterIdx];
  return deckItems[deckOrder[deckCursor]].n;
}

function updatePolaroidHeartUI() {
  const liked = likedMemories.has(getActiveMemoryKey());
  polaroidHeartIcon.textContent = liked ? '❤️' : '🤍';
  btnPolaroidHeart.classList.toggle('polaroid-heart-btn--liked', liked);
}

function spawnHeartBurst(originEl) {
  const rect = originEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const icons = ['❤️', '💖', '✨', '🖤', '💗'];
  for (let i = 0; i < 11; i++) {
    const el = document.createElement('span');
    el.className = 'floating-heart';
    el.textContent = icons[i % icons.length];
    el.style.left = `${cx}px`;
    el.style.top = `${cy}px`;
    el.style.setProperty('--dx', `${(Math.random() - 0.5) * 120}px`);
    el.style.setProperty('--dy', `${-60 - Math.random() * 85}px`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 980);
  }
}

btnPolaroidHeart.addEventListener('click', () => {
  const key = getActiveMemoryKey();
  if (likedMemories.has(key)) {
    likedMemories.delete(key);
    sound.playClick();
  } else {
    likedMemories.add(key);
    sound.playHeartPop();
    spawnHeartBurst(btnPolaroidHeart);
  }
  localStorage.setItem('ra19-photo-likes', JSON.stringify([...likedMemories]));
  updatePolaroidHeartUI();
});

function openMonthDeck(chIdx) {
  activeChapterIdx = chIdx;
  const ch = CHAPTERS[chIdx];
  sound.playChestOpen();
  world.markChapterDone(chIdx);localStorage.setItem('ra19-done',JSON.stringify([...world.completedChapters]));
  updateMapHud();

  document.getElementById('deck-month-title').textContent = ch.name.replace(/\s*2025$/, '');
  document.getElementById('deck-year').textContent = '';
  document.getElementById('deck-note').textContent = ch.note;

  deckVoicePlayer.load(ch.voice);

  deckItems = getChapterItems(ch);
  deckOrder = deckItems.map((_, i) => i);
  deckCursor = 0;


  btnDeckPrev.hidden = deckItems.length <= 1;
  btnDeckNext.hidden = deckItems.length <= 1;

  modals.deck.hidden = false;
  renderDeckCard('shuffle');
}

function renderDeckCard(animType = 'next') {
  const ch = CHAPTERS[activeChapterIdx];
  const item = deckItems[deckOrder[deckCursor]];

  polaroidCard.classList.remove('polaroid-card--fly-next', 'polaroid-card--fly-prev', 'polaroid-card--shuffle');
  void polaroidCard.offsetWidth;
  polaroidCard.classList.add(
    animType === 'prev' ? 'polaroid-card--fly-prev'
    : animType === 'shuffle' ? 'polaroid-card--shuffle'
    : 'polaroid-card--fly-next'
  );

  const oldVid = polaroidMedia.querySelector('video');
  if (oldVid) {
    oldVid.pause();
    oldVid.removeAttribute('src');
    oldVid.load();
    sound.resumeAfterMedia();
  }

  polaroidMedia.classList.remove('polaroid-media--circle', 'polaroid-media--developing');
  void polaroidMedia.offsetWidth;
  polaroidMedia.innerHTML = '';
  polaroidMedia.style.setProperty('--wash','url('+file('media/'+item.n+'.jpg')+')');

  if (item.type === 'video') {
    const vid = document.createElement('video');
    vid.poster=file('media/'+item.n+'.jpg');vid.src = item.src;
    vid.controls = true;
    vid.playsInline = true;
    vid.preload = 'metadata';
    vid.addEventListener('play', () => sound.suspendForMedia());
    vid.addEventListener('pause', () => sound.resumeAfterMedia());
    vid.addEventListener('ended', () => sound.resumeAfterMedia());
    vid.addEventListener('loadedmetadata', () => {
      if (vid.videoWidth && vid.videoHeight && Math.abs(vid.videoWidth - vid.videoHeight) < 40) {
        polaroidMedia.classList.add('polaroid-media--circle');
      }
    });
    polaroidMedia.appendChild(vid);
  } else {
    const img = document.createElement('img');
    img.src = item.src;img.onclick=()=>zoom(item);
    img.alt = item.caption || '';
    polaroidMedia.appendChild(img);
    if (item.isCircleNote) {
      polaroidMedia.classList.add('polaroid-media--circle');
    }
    polaroidMedia.classList.add('polaroid-media--developing');
    sound.playPaperRustle();
  }

  polaroidCaption.textContent = item.caption||'';
  polaroidCard.classList.toggle('clean',!item.caption);
  polaroidDate.hidden=!item.caption;
  document.getElementById('frame-stamp').textContent=item.tag||'';
  btnDeckPrev.disabled=deckCursor===0;
  btnDeckNext.textContent=deckCursor===deckOrder.length-1?(activeChapterIdx===5?'ФИНАЛ ♥':'В ПУТЬ ▶'):'ДАЛЬШЕ ▶';
  const next=deckItems[deckCursor+1];
  if(next){const preload=new Image();preload.src=file('media/'+next.n+'.jpg')}
  polaroidDate.textContent = '✉ Записка';
  polaroidCounter.textContent = `${deckCursor + 1} / ${deckOrder.length}`;
  updatePolaroidHeartUI();

  deckDots.innerHTML = '';
  if (deckOrder.length > 1) {
    deckOrder.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'deck-dot' + (idx === deckCursor ? ' deck-dot--active' : '');
      dot.addEventListener('click', () => {
        const dir = idx >= deckCursor ? 'next' : 'prev';
        deckCursor = idx;
        sound.playPageFlip();
        renderDeckCard(dir);
      });
      deckDots.appendChild(dot);
    });
  }
}

function advance(){
 if(deckCursor===deckOrder.length-1){
   const dest=activeChapterIdx+2;
   closeModal('deck');
   chapterBanner.classList.remove('chapter-banner--show');
   world.goToStop(dest,true);return;
 }
 deckCursor++;sound.playPageFlip();renderDeckCard('next');
}
btnDeckNext.addEventListener('click',()=>{
 if(popup.open)return;
 if(deckItems[deckCursor].n===47)anniversary();else if(deckItems[deckCursor].n===20)birthday();else advance()
});
btnDeckPrev.addEventListener('click',()=>{
 if(deckCursor>0){deckCursor--;sound.playPageFlip();renderDeckCard('prev')}
});
document.getElementById('btn-deck-to-map').addEventListener('click', () => closeModal('deck'));

// Touch swipe on Polaroid card for mobile
let touchStartX = 0;
polaroidCard.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
polaroidCard.addEventListener('touchend', (e) => {
  if (deckOrder.length <= 1 || e.target.closest('video')) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 45) {
    if (dx < 0) btnDeckNext.click();
    else btnDeckPrev.click();
  }
}, { passive: true });

function closeModal(name) {
  sound.playClick();
  modals[name].hidden = true;
  if (name === 'deck') {
    deckVoicePlayer.stop();
    const v = polaroidMedia.querySelector('video');
    if (v) v.pause();
    sound.resumeAfterMedia();
    const ch = CHAPTERS[activeChapterIdx];
    if (ch) {
      showReturnBanner(ch);
      if (btnOpenChest && !btnOpenChest.hidden) spawnHeartBurst(btnOpenChest);
    }
  } else if (name === 'lock') {
    clearInterval(countdownTimer);
  }
}

document.querySelectorAll('[data-close-modal]').forEach((el) => {
  el.addEventListener('click', () => closeModal(el.dataset.closeModal));
});

// ============================================================================
// ФИНАЛ И ТАЙМЕР ДО 01.01.2027 00:00 (БЕЗ ПРЕДПРОСМОТРА)
// ============================================================================
const lockCountdownEl = document.getElementById('lock-countdown');

function isFinaleUnlocked() {
  return Date.now() >= new Date(GAME_CONFIG.unlockDateISO).getTime();
}

function updateCountdownText() {
  const diff = Math.max(0, new Date(GAME_CONFIG.unlockDateISO).getTime() - Date.now());
  if (diff === 0) {
    closeModal('lock');
    startFinaleSequence();
    return;
  }
  const days = Math.floor(diff / 86400000);
  const hrs = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  const pad = (n) => String(n).padStart(2, '0');
  lockCountdownEl.textContent = `${days} ДН ${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}

function tryOpenFinale() {
  sound.playGiftOpen();
  if (isFinaleUnlocked()) {
    startFinaleSequence();
  } else {
    updateCountdownText();
    clearInterval(countdownTimer);
    countdownTimer = setInterval(updateCountdownText, 1000);
    modals.lock.hidden = false;
  }
}

// ============================================================================
// ПОСЛЕДОВАТЕЛЬНОСТЬ ФИНАЛА (5 ЭТАПОВ)
// ============================================================================
const finaleStages = {
  flyover: document.getElementById('finale-flyover'),
  heart: document.getElementById('finale-heart'),
  stats: document.getElementById('finale-stats'),
  letter: document.getElementById('finale-letter'),
  credits: document.getElementById('finale-credits'),
  finalWords: document.getElementById('finale-final-words'),
};

function showFinaleStage(stageName) {
  Object.entries(finaleStages).forEach(([k, el]) => { if (el) el.hidden = k !== stageName; });
}

function startFinaleSequence() {
  showScreen('finale');
  fireworks.start();
  startFlyoverStage();
}

const flyoverPolaroid = document.getElementById('flyover-polaroid');
let lastFlyoverIdx = -1;

function startFlyoverStage() {
  document.getElementById('flyover-title').textContent = GAME_CONFIG.finale.flyoverTitle;
  lastFlyoverIdx = -1;
  flyoverPolaroid.hidden = true;
  showFinaleStage('flyover');
  world.setMode('flyover');
}

function handleFlyoverTick(progress) {
  if (allPhotos.length === 0) return;
  const highlights=[5,8,6,24,32,35,40,44,41];
  const idx=Math.min(highlights.length-1,Math.floor(progress*highlights.length));
  if (idx !== lastFlyoverIdx) {
    lastFlyoverIdx = idx;
    const mem = allPhotos.find(m=>m.n===highlights[idx]);
    if (mem) {
      flyoverPolaroid.innerHTML = `<img src="${mem.src}" alt="" />`;
      flyoverPolaroid.hidden = false;
      flyoverPolaroid.style.transform = `rotate(${idx % 2 === 0 ? -4 : 4}deg)`;
    }
  }
}

document.getElementById('btn-flyover-next').addEventListener('click', () => { sound.playClick(); startHeartStage(); });

function startHeartStage() {
  showFinaleStage('heart');
  const container = document.getElementById('heart-container');
  container.innerHTML = '';

  const pointsCount = 24;
  const favs=allPhotos.filter(isLiked).slice(0,pointsCount);
  const rest=allPhotos.filter(m=>!isLiked(m)), count=pointsCount-favs.length;
  const selection=favs.concat(Array.from({length:count},(_,i)=>rest[Math.floor(i*rest.length/count)]));
  for (let i = 0; i < pointsCount; i++) {
    const t = (i / pointsCount) * Math.PI * 2;
    const hx = 16 * Math.pow(Math.sin(t), 3);
    const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    const leftPct = 50 + hx * 2.55;
    const topPct = 48 + hy * 2.55;

    const mem=selection[i];
    const card = document.createElement('div');
    card.className = 'heart-photo';
    card.style.left = `${leftPct}%`;
    card.style.top = `${topPct}%`;
    card.style.setProperty('--rot', `${((i * 17) % 18) - 9}deg`);
    card.innerHTML = `<img src="${mem.src}" alt="" />`;
    container.appendChild(card);

    setTimeout(() => card.classList.add('heart-photo--in'), 70 * i);
  }
}

document.getElementById('btn-heart-next').addEventListener('click', () => { sound.playClick(); startStatsStage(); });

function startStatsStage() {
  showFinaleStage('stats');
  const grid = document.getElementById('stats-grid');
  grid.innerHTML = '';

  const t0 = getTogetherElapsed();
  const items = [
    { num: t0.days, label: t0.daysLabel, id: 'stat-days-num' },
    { num: allMemories.length, label: 'воспоминаний' },
    { num: CHAPTERS.length, label: GAME_CONFIG.finale.stats.monthsLabel },
    { num: 1, label: GAME_CONFIG.finale.stats.storyLabel },
  ];

  items.forEach((it, idx) => {
    const div = document.createElement('div');
    div.className = 'stat-item';
    div.innerHTML = `<div class="stat-item__num"${it.id ? ` id="${it.id}"` : ''}>${it.num}</div><div class="stat-item__label">${it.label}</div>`;
    grid.appendChild(div);
    setTimeout(() => div.classList.add('stat-item--in'), 260 * idx);
  });

  const clockEl = document.getElementById('together-timer-clock');
  const pad2 = (n) => String(n).padStart(2, '0');
  const tickTogether = () => {
    const t = getTogetherElapsed();
    if (clockEl) {
      clockEl.textContent = `${t.days} ДН • ${pad2(t.hours)} Ч • ${pad2(t.mins)} М • ${pad2(t.secs)} С`;
    }
    const dayNum = document.getElementById('stat-days-num');
    if (dayNum) dayNum.textContent = String(t.days);
  };
  clearInterval(togetherTimerInterval);
  tickTogether();
  togetherTimerInterval = setInterval(tickTogether, 1000);
}

document.getElementById('btn-stats-next').addEventListener('click', () => { clearInterval(togetherTimerInterval); sound.playClick(); bouquet(); });

function startLetterStage() {
  showFinaleStage('letter');
  sound.playPaperRustle();
  document.getElementById('letter-title').textContent = GAME_CONFIG.finale.letterTitle;
  letterVoicePlayer.load(GAME_CONFIG.finale.letterVoice);

  const textEl = document.getElementById('letter-text');
  textEl.textContent = '';
  const fullText = GAME_CONFIG.finale.letterText;
  let pos = 0;
  clearInterval(letterTypingTimer);
  letterTypingTimer = setInterval(() => {
    pos += 3;
    textEl.textContent = fullText.slice(0, pos);
    if (pos >= fullText.length) clearInterval(letterTypingTimer);
  }, 24);
  const paper = document.getElementById('letter-paper');
  if (paper) {
    paper.onclick = () => {
      if (pos < fullText.length) {
        clearInterval(letterTypingTimer);
        pos = fullText.length;
        textEl.textContent = fullText;
      }
    };
  }
}

document.getElementById('btn-letter-next').addEventListener('click', () => {
  sound.playClick();
  letterVoicePlayer.stop();
  clearInterval(letterTypingTimer);
  messageScene(true);
});

// ============================================================================
// STAGE 4.5: КАПСУЛА ВРЕМЕНИ И ОТВЕТНОЕ ЖЕЛАНИЕ НА БУДУЩИЙ ГОД
// ============================================================================
function startCapsuleStage() {
  if (!finaleStages.capsule) {
    startCreditsStage();
    return;
  }
  showFinaleStage('capsule');
  const capCfg = GAME_CONFIG.capsule || {};
  const nextYear = (Number(GAME_CONFIG.year) || 2026) + 1;
  document.getElementById('capsule-title').textContent = capCfg.title || `Капсула времени на ${nextYear} 💌`;
  document.getElementById('capsule-subtitle').textContent =
    capCfg.subtitle || 'Загадай желание для вас двоих или напиши ответ на письмо ✨';

  const input = document.getElementById('capsule-input');
  const saved = localStorage.getItem('ra19-capsule') || '';
  if (saved && !input.value) input.value = saved;

  const chipsBox = document.getElementById('capsule-chips');
  chipsBox.innerHTML = '';
  const suggestions = capCfg.suggestions || [
    'Уехать вдвоём к морю 🌊',
    'Ещё 365 счастливых дней рядом ❤️',
    'Исполнить нашу главную мечту ✨',
  ];
  suggestions.forEach((s) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'capsule-chip';
    btn.textContent = s;
    btn.addEventListener('click', () => {
      sound.playHeartPop();
      input.value = s;
      localStorage.setItem('ra19-capsule', s);
    });
    chipsBox.appendChild(btn);
  });
}

document.getElementById('btn-capsule-save')?.addEventListener('click', () => {
  const input = document.getElementById('capsule-input');
  const wish = (input?.value || '').trim() || 'Ещё 365 счастливых дней рядом ❤️';
  localStorage.setItem('ra19-capsule', wish);
  sound.playSecretUnlock();

  const nextYear = (Number(GAME_CONFIG.year) || 2026) + 1;
  const W = 1080, H = 1350;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#24173d');
  bg.addColorStop(1, '#0f0b1c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = '#74dca5';
  ctx.lineWidth = 6;
  ctx.strokeRect(54, 54, W - 108, H - 108);

  ctx.fillStyle = '#74dca5';
  ctx.textAlign = 'center';
  ctx.font = '700 32px "Pixelify Sans", sans-serif';
  ctx.fillText(`КАПСУЛА ВРЕМЕНИ • 19 ИЮЛЯ`, W / 2, 180);

  const p1 = GAME_CONFIG.couple.partner1.name.toUpperCase();
  const p2 = GAME_CONFIG.couple.partner2.name.toUpperCase();
  ctx.fillStyle = '#ffd166';
  ctx.font = '700 68px "Pixelify Sans", sans-serif';
  ctx.fillText(`${p1} ♥ ${p2}`, W / 2, 280);

  ctx.fillStyle = '#fff9ec';
  ctx.fillRect(110, 370, W - 220, 620);
  ctx.strokeStyle = '#d99b26';
  ctx.lineWidth = 5;
  ctx.setLineDash([16, 12]);
  ctx.strokeRect(126, 386, W - 252, 588);
  ctx.setLineDash([]);

  ctx.fillStyle = '#a82848';
  ctx.font = '700 36px "Pixelify Sans", sans-serif';
  ctx.fillText('НАШЕ ОБЕЩАНИЕ И МЕЧТА:', W / 2, 490);

  // Word-wrap wish inside card
  ctx.fillStyle = '#241936';
  ctx.font = '700 46px "Caveat", cursive';
  const words = wish.split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > 28) {
      lines.push(cur);
      cur = w;
    } else {
      cur = (cur + ' ' + w).trim();
    }
  }
  if (cur) lines.push(cur);
  lines.slice(0, 6).forEach((ln, idx) => {
    ctx.fillText(`«${idx === 0 ? '' : ''}${ln}»`.replace(/^«|»$/g, ''), W / 2, 595 + idx * 64);
  });

  ctx.fillStyle = 'rgba(255, 240, 215, 0.72)';
  ctx.font = '600 26px "Pixelify Sans", sans-serif';
  ctx.fillText(`Запечатано с любовью • Открыть 19 июля ❤️`, W / 2, 1150);

  c.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Капсула_${nextYear}_${GAME_CONFIG.couple.partner1.name}_${GAME_CONFIG.couple.partner2.name}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
  }, 'image/png');

  const btn = document.getElementById('btn-capsule-save');
  if (btn) {
    const old = btn.textContent;
    btn.textContent = '✅ БИЛЕТ СОХРАНЁН!';
    setTimeout(() => { btn.textContent = old; }, 2200);
  }
});

document.getElementById('btn-capsule-tg')?.addEventListener('click', () => {
  sound.playClick();
  const input = document.getElementById('capsule-input');
  const wish = (input?.value || '').trim() || 'Спасибо за этот невероятный подарок! ❤️';
  localStorage.setItem('ra19-capsule', wish);
  navigator.clipboard.writeText(wish).then(()=>document.getElementById('btn-capsule-tg').textContent='ГОТОВО').catch(()=>input.select());

});

document.getElementById('btn-capsule-next')?.addEventListener('click', () => {
  sound.playClick();
  startCreditsStage();
});

function startFinalWordsStage() {
  showFinaleStage('finalWords');
  sound.playKissChime();
  const card = document.getElementById('final-words-card');
  if (card) {
    card.classList.remove('final-words-card--in');
    void card.offsetWidth;
    card.classList.add('final-words-card--in');
  }
}

document.getElementById('btn-credits-next')?.addEventListener('click', () => {
  sound.playClick();
  startFinalWordsStage();
});

function startCreditsStage() {
  showFinaleStage('credits');
  const box = document.getElementById('credits-box');
  box.innerHTML = '';

  GAME_CONFIG.finale.credits.forEach((c, idx) => {
    const row = document.createElement('div');
    row.className = 'credit-row';
    row.innerHTML = `<div class="credit-row__role">${c.role}</div><div class="credit-row__value">${c.value}</div>`;
    box.appendChild(row);
    setTimeout(() => row.classList.add('credit-row--in'), 320 * idx);
  });
}

// ============================================================================
// ГЕНЕРАТОР ОТКРЫТКИ 9:16 ДЛЯ INSTAGRAM STORIES (1080×1920 PNG)
// ============================================================================
async function downloadStoriesPostcard(btnEl) {
  sound.playClick();
  const prevLabel = btnEl ? btnEl.textContent : '';
  if (btnEl) btnEl.textContent = '⏳ СОБИРАЕМ...';

  try {
    const W = 1080;
    const H = 1920;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const ctx = c.getContext('2d');

    // Deep starry gradient background
    const bg = ctx.createRadialGradient(W / 2, H * 0.44, 80, W / 2, H * 0.44, H * 0.65);
    bg.addColorStop(0, '#2c1d45');
    bg.addColorStop(0.6, '#151026');
    bg.addColorStop(1, '#0b0816');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle twinkling stars & fireworks bursts
    for (let i = 0; i < 70; i++) {
      const sx = ((i * 197 + 43) % 1000) * 1.08;
      const sy = ((i * 313 + 71) % 1800) + 40;
      const sz = i % 4 === 0 ? 5 : 3;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(255, 224, 130, 0.7)' : 'rgba(255, 255, 255, 0.55)';
      ctx.fillRect(sx, sy, sz, sz);
    }

    const bursts = [
      { x: 200, y: 310, r: 90, col: '#ffd166' },
      { x: 880, y: 360, r: 80, col: '#ff6b9d' },
      { x: 860, y: 1480, r: 72, col: '#74dca5' },
    ];
    for (const b of bursts) {
      for (let k = 0; k < 14; k++) {
        const ang = (k / 14) * Math.PI * 2;
        ctx.fillStyle = b.col;
        ctx.globalAlpha = 0.65;
        ctx.fillRect(b.x + Math.cos(ang) * b.r, b.y + Math.sin(ang) * b.r, 8, 8);
        ctx.fillRect(b.x + Math.cos(ang) * (b.r * 0.55), b.y + Math.sin(ang) * (b.r * 0.55), 5, 5);
      }
    }
    ctx.globalAlpha = 1;

    // Gold inner frame
    ctx.strokeStyle = 'rgba(255, 209, 102, 0.32)';
    ctx.lineWidth = 4;
    ctx.strokeRect(48, 48, W - 96, H - 96);

    // Header
    const p1 = GAME_CONFIG.couple.partner1.name.toUpperCase();
    const p2 = GAME_CONFIG.couple.partner2.name.toUpperCase();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffd166';
    ctx.font = '700 72px "Pixelify Sans", sans-serif';
    ctx.fillText(`${p1} ♥ ${p2}`, W / 2, 230);

    ctx.fillStyle = 'rgba(255, 240, 220, 0.86)';
    ctx.font = '600 34px "Pixelify Sans", sans-serif';
    ctx.fillText(`ПОЛГОДА ВМЕСТЕ`, W / 2, 296);

    // Load photos for heart collage
    const loadedImgs = await Promise.all(
      allPhotos.slice(0, 12).map(
        (m) =>
          new Promise((resolve) => {
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = () => resolve(img);
            img.onerror = () => resolve(null);
            img.src = m.src;
          })
      )
    );
    const validImgs = loadedImgs.filter(Boolean);

    // Draw 18 Polaroid cards in a glowing heart shape!
    const count = 18;
    for (let i = 0; i < count; i++) {
      const t = (i / count) * Math.PI * 2;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      const cx = W / 2 + hx * 25.5;
      const cy = 910 + hy * 25.5;
      const rot = (((i * 19) % 20) - 10) * (Math.PI / 180);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.fillRect(-66, -78, 136, 162);
      ctx.fillStyle = '#fff9f0';
      ctx.fillRect(-68, -82, 136, 162);

      const im = validImgs.length ? validImgs[i % validImgs.length] : null;
      if (im) {
        ctx.drawImage(im, -58, -72, 116, 116);
      } else {
        ctx.fillStyle = '#ff6b9d';
        ctx.fillRect(-58, -72, 116, 116);
      }
      ctx.restore();
    }

    // Stats pill bar
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.strokeStyle = 'rgba(255, 209, 102, 0.55)';
    ctx.lineWidth = 3;
    ctx.fillRect(110, 1460, W - 220, 140);
    ctx.strokeRect(110, 1460, W - 220, 140);

    const tNow = getTogetherElapsed();
    const stats = [
      { n: String(tNow.days), l: tNow.daysLabel },
      { n: String(CHAPTERS.length), l: GAME_CONFIG.finale.stats.monthsLabel },
      { n: '∞', l: 'тёплых моментов' },
    ];
    stats.forEach((st, idx) => {
      const sx = 250 + idx * 290;
      ctx.fillStyle = '#ffd166';
      ctx.font = '700 52px "Pixelify Sans", sans-serif';
      ctx.fillText(st.n, sx, 1525);
      ctx.fillStyle = 'rgba(255, 245, 232, 0.85)';
      ctx.font = '600 24px "Pixelify Sans", sans-serif';
      ctx.fillText(st.l, sx, 1568);
    });

    // Footer caption
    ctx.fillStyle = '#ff9ebb';
    ctx.font = '700 44px "Caveat", cursive';
    ctx.fillText('Спасибо за эти полгода ❤️', W / 2, 1715);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.48)';
    ctx.font = '600 24px "Pixelify Sans", sans-serif';
    ctx.fillText(`С любовью • 19 июля`, W / 2, 1795);

    const blob = await new Promise((res) => c.toBlob(res, 'image/png'));
    const filename = `${GAME_CONFIG.couple.partner1.name}_${GAME_CONFIG.couple.partner2.name}_Stories_${GAME_CONFIG.year}.png`;

    if (blob && navigator.canShare && navigator.canShare({ files: [new File([blob], filename, { type: 'image/png' })] })) {
      await navigator.share({
        files: [new File([blob], filename, { type: 'image/png' })],
        title: `${GAME_CONFIG.couple.partner1.name} ♥ ${GAME_CONFIG.couple.partner2.name}`,
      });
    } else if (blob) {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    }

    if (btnEl) {
      btnEl.textContent = '✅ ОТКРЫТКА СОХРАНЕНА!';
      setTimeout(() => { btnEl.textContent = prevLabel; }, 2200);
    }
  } catch (err) {
    console.error(err);
    if (btnEl) btnEl.textContent = prevLabel;
  }
}

const btnShareStory = document.getElementById('btn-share-story');
const btnShareStoryCredits = document.getElementById('btn-share-story-credits');
if (btnShareStory) btnShareStory.addEventListener('click', () => downloadStoriesPostcard(btnShareStory));
if (btnShareStoryCredits) btnShareStoryCredits.addEventListener('click', () => downloadStoriesPostcard(btnShareStoryCredits));

document.getElementById('btn-replay').addEventListener('click', () => {
  sound.playClick();
  fireworks.stop();
  world.setMode('map');
  showScreen('map');
  updateMapHud();
});

window.addEventListener('keydown', (e) => {
  if (world.kissTimer>0 || document.getElementById('popup').open || portalBusy) return;
  if (modals.coupon && !modals.coupon.hidden) {
    if (e.key === 'Escape') closeModal('coupon');
    return;
  }
  if (!modals.deck.hidden) {
    if (e.key === 'Escape') closeModal('deck');
    if (e.key === 'ArrowRight' && !btnDeckNext.hidden) btnDeckNext.click();
    if (e.key === 'ArrowLeft' && !btnDeckPrev.hidden) btnDeckPrev.click();
    return;
  }
  if (!modals.lock.hidden) {
    if (e.key === 'Escape') closeModal('lock');
    return;
  }
  if (screens.map.classList.contains('screen--active')) {
    if (e.key === 'ArrowRight') btnNextStop.click();
    if (e.key === 'ArrowLeft' && !btnPrevStop.hidden) btnPrevStop.click();
    if (e.key === 'Enter' && !btnOpenChest.hidden) btnOpenChest.click();
  }
});
const popup=document.querySelector('#popup')
function el(tag,text='',fn){let a=document.createElement(tag);a.textContent=text;if(fn){a.onclick=fn;a.className='px-btn px-btn--yellow px-btn--sm'}return a}
function pop(big=false){popup.replaceChildren();popup.className=big?'big':'';if(!popup.open)popup.showModal()}
function shut(){popup.close();popup.replaceChildren()}
function zoom(item){pop(true);let img=el('img');img.src=item.src;img.onclick=shut;popup.append(img,el('button','Закрыть',shut))}
polaroidDate.onclick=()=>{pop();popup.append(el('p',notes[deckItems[deckOrder[deckCursor]].n]),el('button','♥ Рем',shut))}
let stopBouquet;
function bouquet(){
 pop(true);popup.classList.add('bouquet');fireworks.stop()
 const canvas=el('canvas');canvas.id='flower-scene';canvas.setAttribute('aria-label','Букет роз. Потяни, чтобы повернуть.')
 const hint=el('div','Поверни букет или коснись лепестков');hint.className='flower-hint'
 popup.append(canvas,hint,el('button','Письмо для тебя ♥',finishBouquet))
 stopBouquet=drawBouquet(canvas)
}
function finishBouquet(){stopBouquet?.();stopBouquet=null;shut();fireworks.start();startLetterStage()}
function isLiked(item){return likedMemories.has(item.n)}
document.querySelector('#extra').onclick=()=>album()
function album(liked=false){
 pop();const grid=el('div');grid.className='grid'
 popup.append(el('button','Все '+allMemories.length,()=>album()),el('button','♥ '+likedMemories.size,()=>album(true)),grid,el('button','✦ Звёзды',()=>stars()),el('button','Пазл',()=>puzzle()),el('button','На карту',shut))
 for(const item of allMemories.filter(m=>!liked||isLiked(m))){
 const b=el('button','',()=>{shut();const j=Number(item.chapterId.slice(1));openMonthDeck(j);deckCursor=groups[j].indexOf(item.n);renderDeckCard()})
 b.className='';const img=el('img');img.src=file('media/'+item.n+'.jpg');b.append(img);grid.append(b)}
 if(!grid.childElementCount)grid.textContent='♡'
}
function stars(i=-1){
 pop();const grid=el('div');grid.className='grid stars';let seen=new Set(JSON.parse(localStorage.getItem('ra19-stars')||'[]'));if(i>=0)seen.add(i)
 localStorage.setItem('ra19-stars',JSON.stringify([...seen]))
 reasons.forEach((_,j)=>{let b=el('button',seen.has(j)?'♥':'✦',()=>stars(j));b.className='';grid.append(b)})
 popup.append('За что я тебя люблю',grid,el('p',reasons[i]||'Выбери звезду'),el('button','Назад',()=>album()))
}
function puzzle(){
 pop();let grid=el('div'),order=[1,0,2,3,7,5,6,4,8],sel=-1;grid.className='grid';grid.style.maxWidth='48dvh'
 popup.append('Поменяй местами два фрагмента',grid,el('button','Назад',()=>album()))
 function draw(){grid.replaceChildren();order.forEach((n,j)=>{let b=el('button','',()=>{
 if(sel<0)sel=j;else{[order[j],order[sel]]=[order[sel],order[j]];sel=-1}
 if(order.every((v,k)=>v===k))zoom({src:file('media/35.jpg')});else draw()})
 b.className='';b.style.backgroundImage='url('+file('puzzle.jpg')+')';b.style.backgroundPosition=(n%3*50)+'% '+Math.floor(n/3)*50+'%';if(sel===j)b.style.opacity='.45';grid.append(b)})}
 draw()
}
function messageScene(end){
 pop();popup.className='phone';
 const date=el('div',end?'СПУСТЯ ПОЛГОДА':'12 ИЮЛЯ • 13:31');date.className='phone-date'
 const msg=el('div');msg.className='bubble'
 msg.append(el('strong','Ангелина'),el('span','ничего обещать не буду, но я не против прогуляться )'))
 popup.append(date,msg)
 if(end){
 const answer=el('div');answer.className='bubble reply';answer.append(el('strong','Рем'),el('span','А сегодня ты не против прогуляться? )'));popup.append(answer)
 }
 const start=el('button',end?'Я не против )':'С чего всё началось ▶',()=>{
  shut();sound.playHeartPop()
  if(end)startCreditsStage();else world.goToStop(1,true)
 })
 popup.append(start)
}
function anniversary(){
 pop();popup.className='phone anniversary';sound.playHeartPop()
 popup.append(el('div','ШЕСТЬ ДНЕЙ СПУСТЯ'),el('strong','18 июля'),el('p','12 июля мы начали общаться, а 18-го стали парой. С тех пор каждое 18-е для меня маленький праздник.'),el('button','Теперь мы ♥',kissScene))
}
function birthday(){
 pop();popup.className='phone bday'
 const title=el('div','24 АВГУСТА'), cake=el('div'), action=el('button','Задуть свечи',()=>{
 if(popup.classList.contains('wish')){shut();advance();return}
 sound.playKissChime();popup.classList.add('wish')
 title.textContent='АНГЕЛИНА ♥';text.textContent='Пусть сбудется. А если я могу в этом помочь, шепни мне на ушко.'
 action.textContent='К бассейну ▶'
 for(let j=0;j<32;j++){let spark=el('i',j%2?'♥':'✦');spark.style.cssText='left:'+Math.random()*98+'%;animation-delay:'+Math.random()*.7+'s';popup.append(spark)}
 })
 const text=el('p','Закрой глаза на секунду и загадай желание. В этот раз можно ещё одно.')
 title.className='phone-date';cake.className='cake'
 cake.innerHTML='<span></span><span></span><span></span><b></b>'
 popup.append(title,cake,text,action)
}
function flight(){
 pop();popup.className='phone flight'
 const stamp=el('div','ОКТЯБРЬ'),route=el('div');stamp.className='phone-date';route.className='route'
 route.innerHTML='<svg viewBox="0 0 300 90" aria-hidden="true"><path d="M25 76 Q150 -45 275 76" fill="none" stroke="#ffde95" stroke-width="2" stroke-dasharray="5 6"/><circle cx="25" cy="76" r="5" fill="#ffd272"/><circle cx="275" cy="76" r="5" fill="#ff7686"/><g fill="#fff5d6"><animateMotion dur="2.4s" fill="freeze" path="M25 76 Q150 -45 275 76" rotate="auto"/><path d="M-14 -7h4l4 5h4l-5-12h5L6-2h8v2h3v2H6L-2 14h-5l5-12h-4l-4 5h-4l2-7z"/></g></svg><div>Оренбург<span>Москва</span></div>'
 popup.append(stamp,route,el('p','Ты летела ко мне. А я мысленно уже обнимал тебя.'),el('button','Встречать ♥',()=>{sound.playHeartPop();shut()}))
}
popup.oncancel=e=>{e.preventDefault();if(popup.classList.contains('phone')){popup.querySelector('button').click();return}if(stopBouquet)finishBouquet();else shut()}
function kissScene(){
 shut()
 const vid=polaroidMedia.querySelector('video');if(vid)vid.pause()
 modals.deck.hidden=true;sound.resumeAfterMedia()
 document.body.classList.add('kissing');chapterBanner.classList.remove('chapter-banner--show')
 sound.playKissChime()
 world.triggerKissScene(()=>{
   document.body.classList.remove('kissing')
   advance();modals.deck.hidden=false
 })
}

function roomFrame(ms){
 const c=document.querySelector('#room').getContext('2d'),t=ms/1000
 const r=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),w,h)}
 const grad=c.createLinearGradient(0,0,0,246)
 grad.addColorStop(0,'#070511');grad.addColorStop(.6,'#432346');grad.addColorStop(1,'#090514')
 r(0,0,300,246,grad)
 // Window and city
 r(11,9,115,134,'#100e22');r(15,13,107,126,'#443469')
 const sky=c.createLinearGradient(0,15,0,126)
 sky.addColorStop(0,'#131943');sky.addColorStop(.66,'#724998');sky.addColorStop(1,'#ff877c')
 r(18,16,101,118,sky)
 for(let i=0;i<54;i++)r(19+i*61%98,18+i*29%68,1,1,Math.cos(t*2+i)>.1?'#ffefb7':'#9985ce')
 for(let j=-11;j<=11;j++){const w=Math.round(Math.sqrt(121-j*j));r(87-w,41+j,w*2,1,'#fff1c4');if(j<6&&j>-11)r(91-w,41+j,Math.max(0,w*2-4),1,'#333168')}
 for(let i=0;i<12;i++){
 let x=18+i*9,y=82+(i*41%29)
 r(x,y,9,134-y,'#262556');r(x+4,y-5,1,6,'#262556')
 for(let j=0;j<4;j++)r(x+2,y+4+j*6,3,2,(j+i)%3===0?'#f6ac83':'#493d78')
 }
 r(18,113,101,21,'#151735');r(57,16,4,120,'#17142b');r(17,74,103,4,'#181430');r(6,133,123,6,'#67507e')
 // String lights, books and little succulents
 for(let x=0;x<300;x++){const y=8+Math.sin(x*.025)*9+x*.05;r(x,y,1,1,'#181228')
 if(x%21===10){r(x,y,1,4,'#342039');c.shadowBlur=9;c.shadowColor='#ff9c63';r(x-1,y+3,3,4,'#ffdd8e');c.shadowBlur=0}}
 r(146,49,136,4,'#85506b');r(146,53,136,3,'#19132d')
 for(let i=0;i<8;i++){let h=11+i*7%12;r(224+i*6,49-h,5,h,['#bc5664','#684a89','#5680a0'][i%3]);r(224+i*6,52-h,5,1,'#fdb783')}
 for(let i=0;i<5;i++){let x=162+i*4;r(x,28+i%3*4,3,14-i%3*4,'#499d86');r(x+1,29+i%3*4,2,4,'#a5db84')}
 r(161,40,20,9,'#d57570');r(159,39,24,3,'#f4ac7f')
 // Desktop and CRT
 r(0,181,300,10,'#965672');r(0,182,300,2,'#ed917f');r(0,191,300,55,'#130f23');r(238,194,55,52,'#3e2947')
 for(let y=196;y<245;y+=15){r(240,y,51,13,'#583254');r(259,y+3,12,2,'#d78b72')}
 r(183,161,22,18,'#776482');r(164,177,62,4,'#c29cb0')
 r(101,62,190,105,'#17152c');r(104,64,184,98,'#c598ac');r(106,66,180,94,'#846786')
 r(110,69,172,85,'#37294e');r(113,72,166,79,'#11283b')
 r(265,156,10,2,'#90ffd4');for(let i=0;i<5;i++)r(113+i*4,156,2,3,'#32243e')
 for(let y=74;y<151;y+=3)r(113,y,166,1,'#90dcd50b')
 r(111,177,55,5,'#332842')
 for(let i=0;i<12;i++)r(114+4*i,175+(i===Math.floor(t*8)%12?2:0),3,3,'#ddb7bc')
 r(255,166,14,15,'#ffd2b5');r(267,169,7,8,'#ffd2b5');r(268,171,4,4,'#624462')
 for(let i=0;i<4;i++)r(261+Math.sin(t*3+i)*2,163-((t*9+i*4)%16),2,3,'#ffebda66')
 // Rem in profile, hands typing
 c.save();c.translate(71,192);c.scale(2.25,2.25)
 paintPerson(c,0,0,{profile:true,isBlinking:t%3.4<.14,step:0},t,'')
 c.restore()
 r(99,178,9,12,'#302a41');r(80,158,19,21,'#29263b');r(82,174,38,7,'#bc856f');r(84,172,34,6,'#ffd0a0')
 for(let i=0;i<4;i++)r(116+i*4,171+Math.sin(t*13+i*2)*2,4,6,'#ffcf9e')
 r(34,190,77,35,'#322b46');r(88,201,24,36,'#524357');r(85,236,36,5,'#c4afb9')
 r(12,149,60,85,'#110f22');r(16,152,52,76,'#54365d');r(19,155,46,72,'#342645');r(17,154,4,70,'#925370')
 r(29,179,25,9,'#744161');r(37,174,10,19,'#744161')
 const halo=c.createRadialGradient(164,122,8,164,122,117)
 halo.addColorStop(0,'#6feee528');halo.addColorStop(1,'#5bcdf300');r(0,0,300,246,halo)
}
function prologue(){
 const get=id=>document.getElementById(id)
 const launch=get('launch'),skip=get('skip'),words=get('words'),logs=get('logs'),room=get('studio'),cont=get('continue')
 let ended=false,raf,started=false
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
 function finish(){
 if(ended)return
 ended=true;cancelAnimationFrame(raf);sound.playHeartPop();sound.startMusic()
 world.setMode('title');showScreen('title')
 setTimeout(()=>{screens.gift.hidden=true},500)
 }
 skip.onclick=finish;cont.onclick=finish
 async function type(node,str,delay){
 for(let i=0;i<str.length&&!ended;i++){
 node.textContent+=str[i]
 if(!(i%4))sound._tone(680+(i%5)*54,.036,'square',.009)
 await wait(delay)
 }}
 launch.onclick=async()=>{
 if(started)return
 started=true;launch.hidden=true;skip.hidden=false
 sound._tone(117,.15,'sawtooth',.035);sound._tone(933,.095,'square',.034,.095);sound._tone(1866,.22,'triangle',.064,.18)
 await wait(550)
 if(ended)return
 words.hidden=false
 for(const [j,line] of ['Я делаю игры, в которых люди рассказывают друг другу о любви.','И всё это время я думал, какую же игру сделать для самого важного для меня человека.','Для тебя.'].entries()){
 if(ended)return
 const p=document.createElement('p');words.append(p)
 await type(p,line,j===2?90:34);if(ended)return
 await wait(j===2?1450:650)
 }
 if(ended)return
 words.hidden=true;room.hidden=false
 function draw(now){if(ended)return;roomFrame(now);raf=requestAnimationFrame(draw)}
 draw(performance.now())
 await wait(950)
 for(const [i,line] of ['Создание мира…','Загрузка воспоминаний…','Добавляю твою улыбку…','Ошибка!','Слишком много причин любить тебя.'].entries()){
 if(ended)return
 const p=document.createElement('div');logs.append(p)
 if(i===3){sound._tone(240,.16,'square',.025);sound._tone(160,.23,'square',.026,.12)}
 await type(p,line,32);await wait(i===3?480:240)
 }
 if(!ended){skip.hidden=true;cont.hidden=false;sound.playHeartPop()}
 }
}
prologue()

})();
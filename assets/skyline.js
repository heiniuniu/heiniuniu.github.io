// 夜航。建筑与云层只绘制一次，动态部分共用一张低分辨率底图。
(() => {
  const canvas = document.getElementById('skyline');
  if (!canvas) return;
  const scene = document.createElement('canvas');
  const W = canvas.width = scene.width = 364;
  const H = canvas.height = scene.height = 220;
  let ctx = scene.getContext('2d');
  if (!ctx) return;

  // 固定夜景的随机种子，刷新后仍是同一座城市。
  let seed = 12345;
  const rand = n => Math.floor(((seed = seed * 16807 % 2147483647) / 2147483647) * n);
  const pick = colors => colors[rand(colors.length)];
  const ink = '#090b12', mint = '#75ffcb', violet = '#b68fff';
  const box = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const pixel = (x, y, color) => box(x, y, 1, 1, color);
  const gradient = (g, colors) => {
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
    return g;
  };
  const glow = (x, y, r, color) =>
    box(x-r, y-r, r*2, r*2, gradient(ctx.createRadialGradient(x,y,0,x,y,r), [color, color.slice(0,7)+'00']));
  const line = (x, y, u, v, color, size=1, sag=0) => {
    const n = Math.max(Math.abs(u-x), Math.abs(v-y));
    for (let i=0; i<=n; i++) {
      const t = i / n;
      box(x+t*(u-x), y+t*(v-y) + 4*sag*t*(1-t), size, size, color);
    }
  };
  const sparkle = (x, y, color) => {
    box(x-1, y, 3, 1, color);
    box(x, y-2, 1, 5, color);
    pixel(x, y, '#e9fff8');
  };

  box(0, 0, W, H, gradient(ctx.createLinearGradient(0,0,0,174),
    [ink,'#141935','#312a68','#8352bf','#171838']));
  glow(210, 80, 133, '#10b7bd9e');
  glow(199, 123, 93, '#4ffffdb0');
  for (let i=0; i<260; i++) {
    pixel(rand(W), rand(113), pick(['#6c6aa8','#554f91','#524e7d','#c4c7ff','#68bfae']));
  }
  for (const [x,y] of [[127,34],[305,52],[74,65],[147,88],[265,22]]) {
    glow(x,y,7,'#63f9fa75');
    sparkle(x,y,'#b5fff3');
  }

  // 月面沿扫描线绘制，下半部留出间隔渐宽的暗带。
  const mx=211, my=80, r=54;
  glow(mx,my,88,'#67ffbfcc');
  const moon = gradient(ctx.createLinearGradient(0,26,0,129),
    ['#cdffe0','#82ffca','#59fbc6','#42dac6','#418eba']);
  for (let dy=-r; dy<=r; dy++) {
    const y=my+dy;
    const span=Math.round(Math.sqrt((r+.35)**2-dy*dy));
    const dark = [71,82,91,99,100,107,108,114,115,116,121,122,123,124].includes(y);
    if (dark) continue;
    box(mx-span, y, 2*span+1, 1, moon);
    if (dy<0) {
      pixel(mx-span,y,'#e3ffec');
      pixel(mx+span,y,'#e3ffec');
    }
  }
  for (const [x,y,w] of [[157,63,12],[159,64,5],[249,52,12],[245,53,5],[145,76,53],[250,86,25],[242,87,42],[137,96,78],[215,103,49]]) {
    box(x,y,w,1,'#2f6597a8');
  }
  for (const [x,y,w] of [[147,79,26],[269,83,6],[136,96,24],[246,92,37],[154,102,34]]) {
    box(x,y,w,1,mint);
  }

  // 层云的亮边朝向月光。
  function cloud(x, y, heights, flip, colors) {
    const dir=flip ? -1 : 1;
    for (const h of heights) {
      const w=3+rand(7);
      const start=x-(flip?w:0);
      box(start,y-h,w,h,colors[0]);
      box(start,y-h,w,1,colors[1]);
      if (h>4) box(start,y-h+1,w,1+rand(3),colors[2]);
      if (h>8) box(start,y-3-rand(3),w+rand(9),1,colors[2]);
      x+=dir*w;
    }
    box(x-9,y,18,1,colors[1]);
  }
  const high=['#2d2c60','#7561ac','#464384'], low=['#473782','#b593ed','#7450b6'];
  cloud(22,76,[1,3,3,8,13,13,17,19,17,10,11,7,8,5,3,3,2,1,1],false,high);
  cloud(376,77,[9,9,11,18,17,15,10,12,8,7,8,8,6,3,3,2,1],true,high);
  cloud(28,107,[4,8,8,11,17,19,24,20,16,12,13,16,18,14,10,10,6,6,3,2,3,2,1,1],false,low);
  cloud(365,104,[21,22,17,19,15,10,11,13,14,11,11,8,6,8,5,3,3,2,2,1,1],true,low);
  for (let i=0; i<46; i++) {
    const x=rand(W);
    box(x,106+rand(20),rand(19)+1,1,'#bfb0ff70');
  }
  // 远处的航灯。
  line(96,60,147,36,'#71acae80');
  line(95,60,115,51,'#a0e7ce');
  box(95,60,5,1,'#f4fff9');
  glow(96,60,5,'#8affff77');
  line(291,35,310,26,'#aba4ee99');
  box(290,35,3,1,'#b6f7db');
  for (const [x,y] of [[137,79],[282,75]]) {
    box(x-8,y,8,1,'#9693cc');
    box(x,y-1,7,2,'#1b2240');
    box(x+2,y-2,3,1,'#343553');
    pixel(x+6,y,mint);
    pixel(x,y,'#ff87bc');
  }

  // 三个景深的楼群分别使用冷青、藤紫和藏蓝色。
  function tower(x,y,w,front,side,lights,step) {
    const depth = Math.floor(w*.3);
    const left = x<mx;
    const start = left ? x+w-depth : x;
    const edge = left ? x+w-1 : x;
    box(x,y,w,H-y,front);
    box(start,y,depth,H-y,side);
    box(edge,y,1,H-y,lights[0]);
    box(x,y,w,1,lights[0]);
    for (let j=y+3;j<191;j+=step) {
      if (!rand(5)) continue;
      for (let i=x+2;i<x+w-2;i+=step) {
        if (rand(3)) box(i,j,step-1,rand(2)+1,pick(lights));
      }
    }
  }
  for (let x=0;x<W;) {
    const w=4+rand(10), y=116+rand(21);
    const color=Math.abs(x-mx)<54 ? '#437f9b' : '#4a468c';
    box(x,y,w,H-y,color);
    box(x+2,y-rand(6),w-3,6,color);
    box(x+3,y-rand(18),1,18,color);
    for (let i=0;i<7;i++) pixel(x+rand(w),y+rand(21),'#92d5d6');
    x+=w+rand(3);
  }
  for (let x=0;x<W;) {
    const w=6+rand(11), y=122+rand(30);
    tower(x,y,w,'#2f3269','#424681',['#5f68ad','#524894','#7bbace','#9174d3'],3);
    x+=w+rand(5);
  }

  for (const [x,y,height] of [[182,112,20],[189,124,18],[208,126,14],[228,114,16]]) {
    box(x,y,2,height,'#374877');
    box(x,y,1,height,'#607ac5');
    pixel(x,y,'#affffc');
  }

  const neon = ['#5253a4','#45377a','#373466','#443880','#9075ff','#6dbfce'];
  const dark = ['#28234f','#352760','#2c2b5a','#1f2044','#8968cc'];
  const beacon = (x,y,c) => {
    glow(x,y,5,c+'96');
    box(x-1,y,2,1,c);
  };
  function mast(x,y,h) {
    box(x-2,y-7,5,7,'#1e2450');
    box(x-1,y-h+9,3,h-9,'#181c41');
    box(x,y-h,1,h,'#312951');
    box(x+1,y-h+9,1,h-9,'#7365b2');
    beacon(x,y-h,'#ff92c8');
  }
  mast(101,108,21);
  tower(90,108,20,'#181838','#332961',neon,4);
  tower(126,99,13,'#221f4b','#32316d',neon,4);
  tower(122,106,22,'#1c1c44','#352e69',neon,4);
  mast(131,99,41);
  box(136,79,1,20,'#282449');
  box(128,86,7,13,'#282449');
  box(133,86,1,13,'#74e4d1');
  box(141,108,2,24,mint);
  glow(142,120,14,'#53ffd07f');
  box(122,109,14,2,violet);
  tower(155,118,13,'#243157','#364985',neon,3);
  box(159,109,1,9,'#354668');
  tower(175,136,15,'#222448','#354677',neon,4);
  tower(279,99,26,'#1f1e42','#403575',neon,4);
  mast(289,99,22);
  tower(302,119,18,'#191939','#393163',neon,4);
  tower(324,79,31,'#181835','#302758',dark,4);
  tower(330,71,25,'#191632','#372f67',dark,4);
  mast(344,71,32);
  for (let j=0;j<3;j++) box(324,82+j*3,19-j*4,1,violet);
  for (let x=0;x<W;) {
    const w=12+rand(14), y=145+rand(23);
    tower(x,y,w,'#10132c','#252148',dark,4);
    box(x+3,y-4,w-10,4,'#161932');
    x+=w+rand(6);
  }
  tower(50,122,32,'#0f1126','#211d45',dark,5);
  tower(84,142,27,'#141631','#2d2259',dark,4);
  tower(120,151,34,'#101024','#241c45',dark,5);
  tower(282,136,37,'#111127','#252149',dark,5);
  tower(351,101,15,'#0e0e22','#201c38',dark,4);

  // 发光的命令行招牌。
  box(279,108,23,14,'#181932');
  box(278,107,23,14,'#8469de');
  box(279,108,21,12,'#16162f');
  line(283,111,286,114,mint);
  line(286,114,283,117,mint);
  box(289,116,6,2,mint);
  glow(288,114,13,'#47ffcc50');
  box(89,147,18,2,'#9573f2');
  box(89,151,10,1,'#ac8aff');
  box(158,123,1,14,'#5affdd');
  box(282,140,2,16,'#9c70ff');
  box(73,126,2,17,violet);

  for (const [x,y,h] of [[115,129,22],[129,158,18],[262,125,15],[179,143,16],[345,105,29],[358,116,41]]) {
    box(x,y,3,h,'#1a2346');
    box(x,y,1,h,'#4c3e9c');
    box(x+2,y,1,h,'#896cee');
    for (let j=1;j<h;j+=4) box(x+2,y+j,1,2,pick([violet,mint,'#393287']));
  }
  box(99,118,7,20,'#292548');
  box(100,119,5,18,'#8550aa');
  for (let y=120;y<137;y+=4) box(101,y,3,2,'#ffb0dc');
  glow(102,129,8,'#fd77ff88');

  // 近处的架空线、天线和屋顶。
  const black='#070915', rim='#7058bc';
  for (const [x,y,h] of [[92,171,38],[172,181,33],[327,175,82]]) {
    box(x,y-h,3,h,black);
    box(x-1,y-h+4,5,13,black);
    box(x-7,y-h+5,17,2,black);
    box(x-7,y-h+11,15,1,black);
    box(x-5,y-h+3,2,4,black);
    box(x+6,y-h+3,2,3,black);
    box(x,y-h,1,h,rim);
  }
  for (const [x,y,u,v,sag] of [
    [8,106,87,138,16],[8,112,87,138,17],[98,138,167,153,12],[99,145,168,159,12],
    [179,153,233,171,9],[321,98,254,139,13],[334,98,365,71,9],[328,104,364,96,6],
    [328,126,365,127,4],[328,106,365,114,5]
  ]) line(x,y,u,v,black,1,sag);
  box(54,166,48,30,black);
  box(44,174,92,33,black);
  box(209,171,155,49,black);
  box(214,166,150,5,'#393062');
  box(218,164,146,2,'#6e5da4');
  box(209,169,155,2,'#8d75c7');
  box(209,169,39,1,'#87fadc');
  box(219,164,47,1,mint);
  box(210,172,154,4,'#191931');
  box(217,177,3,21,'#54427b');
  for (let i=0;i<33;i++) {
    box(220+rand(145),165+rand(4),rand(7)+1,1,pick(['#201e41','#67528d','#373366']));
  }
  box(316,153,48,16,'#0d0d20');
  box(316,153,48,1,rim);
  box(316,154,2,15,'#382f63');
  for(let i=0;i<4;i++) box(322,157+i*2,15,1,'#28234c');
  box(349,158,6,2,mint);
  glow(350,158,6,'#67ffd895');
  box(265,176,40,13,'#1c1938');
  box(265,176,40,1,'#4d3c76');
  box(268,179,1,10,'#453771');
  box(296,178,2,10,'#453771');
  box(287,179,6,1,'#8553dd');
  box(287,181,3,1,'#c88aec');
  line(206,174,255,179,'#3d3154',1,8);
  line(214,174,254,179,'#272240',1,11);

  // 猫的轮廓用逐行像素段描绘，保留耳尖、颊毛和月光描边。
  function sprite(x, y, rows, color) {
    for (const [l,r,h] of rows) {
      box(x+l,y,r-l+1,h,color);
      y+=h;
    }
  }
  const fur='#09091a';
  function cat(color,x,y) {
    sprite(x,y,[
      [3,4,2],[3,6,2],[3,8,2],[2,10,2],[2,27,3],[1,28,4],[0,29,5],
      [1,28,2],[-1,30,1],[1,28,2],[3,26,2],[6,24,2],[8,22,1],
      [7,24,3],[6,25,4],[4,27,5],[3,28,4],[2,30,4],[1,31,4],
      [1,32,5],[2,31,3],[4,29,2]
    ],color);
    sprite(x,y,[[25,26,2],[23,26,2],[21,26,2],[19,27,2]],color);
  }
  cat('#8affd7',232,101);
  cat('#75529d',235,101);
  cat(fur,234,102);
  sprite(234,102,[[3,4,3],[3,5,4],[2,4,6],[1,2,4]],'#1b3448');
  sprite(234,132,[[7,10,3],[6,9,4],[4,7,5],[3,5,4],[2,5,4],[1,3,4],[1,2,5]],'#17303c');
  sprite(234,134,[[23,24,3],[25,26,4],[26,27,5],[28,29,4],[29,30,4],[30,31,5]],'#251b41');
  box(240,131,20,2,'#319792');
  box(241,132,17,2,mint);
  box(246,133,7,1,'#caffda');
  glow(244,132,7,'#56ffd951');
  box(238,166,29,2,fur);

  const display=canvas.getContext('2d');
  if (!display) return;
  ctx=display;
  const maskX=gradient(ctx.createLinearGradient(0,0,100,0),[ink,'#090b12bc','#090b1266','#090b1210','#090b1200']);
  const maskTop=gradient(ctx.createLinearGradient(0,0,0,30),[ink,'#090b1288','#090b1200']);
  const maskBottom=gradient(ctx.createLinearGradient(0,165,0,H),['#090b1200','#090b1222','#090b12d0',ink]);

  function paint(t) {
    ctx.drawImage(scene,0,0);
    [[121,54],[282,40],[156,19],[315,80],[91,37],[156,67]].forEach(([x,y],i)=>{
      if (Math.sin(t*.15+i*2)>.85) sparkle(x,y,'#a9ffdd');
    });
    if (t%20<7) beacon(131,58,'#fff6fc');
    if (t%18<5) beacon(344,39,'#ff78ce');
    if (t%12>5) box(289,116,6,2,'#202f3d');

    // 尾巴越靠近末端摆动越大。
    const swing=Math.sin(t*.09)*4;
    for (const edge of [true,false]) {
      for (let i=0;i<=44;i++) {
        const t=i/44, u=1-t;
        const x=262+3*u*u*t*25+3*u*t*t*30+t*t*t*(11+swing);
        const y=161+3*u*u*t*2+3*u*t*t*23+t*t*t*25;
        const size=i>42 ? 4 : 6;
        if (edge && i>1) box(x-1,y-1,size+2,size+2,i<15?'#392b57':'#8462be');
        if (!edge) box(x,y,size,size,fur);
      }
    }
    box(0,0,100,H,maskX);
    box(0,0,W,30,maskTop);
    box(0,165,W,H-165,maskBottom);
  }

  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let timer, frame=0, visible=true;
  function sync() {
    clearInterval(timer);
    if (document.hidden || !visible) return;
    paint(frame);
    if (!reduced.matches) timer=setInterval(()=>paint(++frame),125);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      sync();
    }).observe(canvas);
  }
  reduced.addEventListener?.('change',sync);
  document.addEventListener('visibilitychange',sync);
  sync();
})();

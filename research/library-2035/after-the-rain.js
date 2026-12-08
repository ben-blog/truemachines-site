'use strict';

const $ = id => document.getElementById(id);
const compareModes = ['paper', 'solo', 'pair'];
const modeCopy = {
  paper: 'Compare two still sections after the same rain.',
  solo: 'Both yards share a clock. Play, pause or move through time to inspect the paths.',
  pair: 'The two viewpoints move independently and share a clock. Each reader can save an observation.',
};
const viewPresets = {
  oblique: { theta: 0.27, elevation: 0.37 },
  section: { theta: 0, elevation: 0.09 },
  overhead: { theta: 0.17, elevation: 0.98 },
};
const waterColor = '#1b7894';
const maxTime = 10;
const recordKey = 'library2035-after-the-rain-reading-v1';
const terrain = [
  {
    center: -2.28,
    paths: [
      [[-1.24, 0], [-1.19, -0.30], [-1.32, -0.59], [-1.56, -1.12]],
      [[-0.40, 0], [-0.47, -0.28], [-0.28, -0.59], [-0.42, -1.34]],
      [[0.42, 0], [0.39, -0.35], [0.65, -0.65], [0.86, -1.16]],
      [[1.25, 0], [1.11, -0.30], [1.38, -0.67], [1.37, -0.96]],
    ],
  },
  {
    center: 2.28,
    paths: [[[-1.58, 0.08], [-0.80, 0.065], [0.26, 0.035], [1.05, 0.03], [1.21, 0.025],
      [1.21, -0.57], [1.26, -0.82], [1.46, -0.91], [1.73, -0.91]]],
  },
];

function blankDraft() {
  return {
    time: 0,
    cameras: [{ ...viewPresets.oblique }, { theta: -0.29, elevation: 0.45 }],
    notes: [],
    answers: { soil: '', paving: '', partner: '' },
  };
}
const drafts = Object.fromEntries(compareModes.map(mode => [mode, blankDraft()]));
let mode = 'solo';
let frame = 0;
let lastDraw = 0;
let model;
let sceneUnavailable = false;
const viewers = [];
const form = $('reading-form');
const current = () => drafts[mode];
const clamp = (value, from, to) => Math.max(from, Math.min(value, to));

function inkPath(ctx, points, color, width) {
  ctx.beginPath();
  points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
}

function paperPanel(canvas, plotIndex) {
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fbf9f3';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const isSoil = plotIndex === 0;
  const ink = '#42414a';
  const local = terrain[plotIndex].paths;
  for (const [i, title] of ['When the rain starts', 'After the Rain'].entries()) {
    const center = 46 + i * 478;
    const top = 257;
    const scale = 106;
    const x = value => center + 196 + value * scale;
    const y = value => top - value * 138;
    ctx.fillStyle = ink;
    ctx.font = '600 26px -apple-system, sans-serif';
    ctx.fillText(title, center, 64);
    ctx.strokeStyle = '#ddd5c6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(center, 82);
    ctx.lineTo(center + 386, 82);
    ctx.stroke();
    ctx.fillStyle = '#ebdfca';
    ctx.fillRect(x(-1.73), top, 3.46 * scale, 1.69 * 138);
    ctx.fillStyle = '#d9c8a9';
    ctx.fillRect(x(-1.73), y(-1.05), 3.46 * scale, .64 * 138);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(x(-1.73), top, 3.46 * scale, 1.69 * 138);
    for (let j = 0; j < 42; j++) {
      const px = x(-1.67 + 3.34 * ((j * 37 % 127) / 127));
      const py = top + 9 + 219 * ((j * 71 % 113) / 113);
      ctx.fillStyle = j % 3 ? '#b6a488' : '#a28f72';
      ctx.beginPath();
      ctx.ellipse(px, py, 2.8 + j % 3, 1.45, j % 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = isSoil ? '#838a64' : '#aeacb2';
    ctx.fillRect(x(-1.73), top - 11, 3.46 * scale, 11);
    inkPath(ctx, [[x(-1.73), top - 11], [x(1.73), top - 11]], ink, 2.6);
    if (isSoil) {
      for (let j = 0; j < 14; j++) {
        const base = x(-1.63 + j * .24);
        inkPath(ctx, [[base - 5, top - 24 - j % 3 * 4], [base, top - 12],
          [base + 8, top - 26 - j % 2 * 4]], '#626b4e', 2);
      }
    } else {
      const pipe = local[0].slice(4).map(([u, v]) => [x(u), y(v)]);
      inkPath(ctx, pipe, '#474654', 18);
      inkPath(ctx, pipe, '#bbb7be', 11);
      inkPath(ctx, [[x(1.045), top - 13], [x(1.39), top - 13]], '#373644', 6);
      for (let j = 0; j < 5; j++) {
        const base = x(1.07 + j * .07);
        inkPath(ctx, [[base, top - 18], [base, top - 9]], '#6e6d79', 2.5);
      }
    }
    if (i === 0) {
      for (let j = 0; j < 11; j++) {
        const px = x(-1.6 + j * .32);
        const height = 120 + j % 3 * 22;
        inkPath(ctx, [[px + 5, height], [px, height + 25]], waterColor, 3);
      }
    } else {
      for (const points of local) {
        const mapped = points.map(([u, v]) => [x(u), y(v)]);
        inkPath(ctx, mapped, waterColor, 6);
        const [ex, ey] = mapped.at(-1);
        const [px, py] = mapped.at(-2);
        const angle = Math.atan2(ey - py, ex - px);
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(ex - Math.cos(angle - .55) * 17, ey - Math.sin(angle - .55) * 17);
        ctx.lineTo(ex - Math.cos(angle + .55) * 17, ey - Math.sin(angle + .55) * 17);
        ctx.closePath();
        ctx.fillStyle = waterColor;
        ctx.fill();
      }
    }
  }
  ctx.fillStyle = '#625c65';
  ctx.font = '22px -apple-system, sans-serif';
  ctx.fillText('Both yards received the same amount of rain.', 46, 560);
}

function makeModel(T) {
  const scene = new T.Scene();
  scene.background = new T.Color(0xfdfbf6);
  const vector = (x,y,z) => new T.Vector3(x,y,z);
  function box(w, h, d, x, y, z, colors) {
    const geometry = new T.BoxGeometry(w,h,d);
    const material = colors.map(color => new T.MeshBasicMaterial({ color }));
    const m = new T.Mesh(geometry, material.length === 1 ? material[0] : material);
    m.position.set(x,y,z);
    const edges = new T.LineSegments(new T.EdgesGeometry(geometry),new T.LineBasicMaterial({color:0x655d62}));
    m.add(edges);
    scene.add(m);
    return m;
  }
  function line(points, color, opacity = 1) {
    return new T.Line(new T.BufferGeometry().setFromPoints(points),
      new T.LineBasicMaterial({color,opacity,transparent:opacity<1}));
  }
  const traceSegments = 60;
  const traceSides = 6;
  const waterInk = new T.MeshBasicMaterial({color:0x19768f});
  const moving = [];
  const rain = [];
  for (const [plot, layout] of terrain.entries()) {
    const x = layout.center;
    box(3.48, .66, 2.34, x, -1.37, 0, [0xbba78f,0xc7b294,0xc8b391,0xcbb597,0xd9c6a7,0xc7b294]);
    box(3.48, 1.03, 2.34, x, -.525, 0, [0xc7b69c,0xd8c7ae,0xd9ccad,0xcaba9b,0xe8dec8,0xd4c5a9]);
    box(3.48, .105, 2.34, x, .025, 0, plot === 0
      ? [0x747b5a,0x6f7753,0x959d72,0x6b7352,0x858e65,0x6f7753]
      : [0x9897a0,0xa9a7af,0xc7c4ca,0x8a8992,0xb5b3bb,0x9e9ba4]);
    const points = Array.from({length: 140},(_,i) => vector(x - 1.72 + (i * 43 % 211) / 211 * 3.44,
      -.14 - (i * 59 % 227) / 227 * 1.50, 1.18));
    scene.add(new T.Points(new T.BufferGeometry().setFromPoints(points),
      new T.PointsMaterial({color:0xa59681,size:2.1,sizeAttenuation:false,transparent:true,opacity:.62})));

    if (plot === 0) {
      const sprigs = [];
      for(let i=0;i<44;i++) {
        const px = x - 1.59 + (i * 107 % 179) / 179 * 3.22;
        const pz = -1.02 + (i * 31 % 193) / 193 * 2.11;
        sprigs.push(vector(px-.03,.08,pz),vector(px+.01,.14+i%4*.027,pz-.014));
        if(i%2) sprigs.push(vector(px,.10,pz),vector(px-.035,.16,pz+.03));
      }
      scene.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(sprigs),
        new T.LineBasicMaterial({color:0x535d44})));
    } else {
      for (let j=1;j<4;j++) {
        const vx=x-1.74+j*.87;
        scene.add(line([vector(vx,.083,-1.17),vector(vx,.083,1.17)],0x83828c));
      }
      for(let j=1;j<3;j++) {
        const vz=-1.17+j*.78;
        scene.add(line([vector(x-1.74,.083,vz),vector(x+1.74,.083,vz)],0x83828c));
      }
      box(.43,.055,.38,x+1.20,.081,.96,[0x57545d]);
      for(let j=0;j<5;j++) {
        const gx=x+1.04 + j*.075;
        scene.add(line([vector(gx,.110,.80),vector(gx,.110,1.12)],0xd1d0d4));
      }
    }

    const lightBlue = new T.MeshBasicMaterial({color:0x137d9a});
    for (const [i, coords] of layout.paths.entries()) {
      const curves = coords.map(([u,v])=>vector(x+u,v,1.206+i*.005));
      const path = new T.CurvePath();
      for(let p=1;p<curves.length;p++) path.add(new T.LineCurve3(curves[p-1],curves[p]));
      if(plot===1) {
        const pipe = new T.CurvePath();
        for(let p=5;p<curves.length;p++) pipe.add(new T.LineCurve3(curves[p-1],curves[p]));
        const tube = new T.Mesh(new T.TubeGeometry(pipe,24,.062,7,false),
          new T.MeshBasicMaterial({color:0x7c7b84}));
        tube.position.z -= .058;
        scene.add(tube);
      }
      const ink = new T.TubeGeometry(path,traceSegments,plot===0?.018:.022,traceSides,false);
      const trace = new T.Mesh(ink,waterInk);
      trace.position.z += .075;
      scene.add(trace);
      const drops = Array.from({length:plot===0?2:4},()=> {
        const dot = new T.Mesh(new T.SphereGeometry(.055,8,6),lightBlue);
        scene.add(dot);
        return dot;
      });
      moving.push({plot, i, path, trace, drops});
    }

    const sprinkles = Array.from({length:13},(_,i)=> {
      const dot = new T.Mesh(new T.SphereGeometry(.035,7,5),lightBlue);
      scene.add(dot);
      return {
        dot, x:x - 1.60 + (i * 19 % 51) / 51 * 3.18, z:-.90 + (i * 17 % 47) / 47 * 1.97, delay:i%6*.13,
      };
    });
    rain.push(...sprinkles);
  }
  return {
    scene,
    advance(time) {
      for(const r of rain) {
        const phase=time-r.delay;
        r.dot.visible = phase>0 && phase<2.9;
        r.dot.position.set(r.x,1.36*(1-((phase+.5)%1))+.14,r.z);
      }
      for(const {plot,i,path,trace,drops} of moving) {
        const onset=1.35+i*.24;
        const amount=clamp((time-onset)/(plot===0?5.0:3.7),0,1);
        trace.visible=amount>0;
        const drawnSegments=Math.ceil(amount*traceSegments);
        trace.geometry.setDrawRange(0,drawnSegments*traceSides*6);
        drops.forEach((dot,j)=>{
          const travelled=(time-onset-j*.51)/(plot===0?4.6:3.1);
          dot.visible=travelled>0 && travelled<1;
          if (dot.visible) {
            path.getPointAt(travelled,dot.position);
            dot.position.z+=.11;
          }
        });
      }
    },
  };
}

function createView(index) {
  const article=$('view-template').content.firstElementChild.cloneNode(true);
  article.querySelector('h3').textContent=index===0?'Reader A':'Reader B';
  $('views').append(article);
  const canvas=article.querySelector('canvas');
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));
  const camera=new THREE.OrthographicCamera(-4.7,4.7,2.8,-2.8,.1,100);
  const controls=[...article.querySelectorAll('[data-view]')];
  const view={article,canvas,renderer,camera,controls};
  viewers[index]=view;
  function setView(theta,elevation) {
    current().cameras[index]={theta:clamp(theta,-.89,.89),elevation:clamp(elevation,.035,1.18)};
    renderScene();
  }
  controls.forEach(button=>button.addEventListener('click',()=>{
    const point=viewPresets[button.dataset.view];
    setView(point.theta,point.elevation);
  }));
  canvas.addEventListener('keydown',event=>{
    const point=current().cameras[index];
    const moves={ArrowLeft:[-.09,0],ArrowRight:[.09,0],ArrowUp:[0,.09],ArrowDown:[0,-.09]};
    if (!(event.key in moves)) return;
    event.preventDefault();
    const [dt,de]=moves[event.key];
    setView(point.theta+dt,point.elevation+de);
  });
  let pointer=null;
  canvas.addEventListener('pointerdown',event=>{
    if(event.button!==0) return;
    pointer={id:event.pointerId,x:event.clientX,y:event.clientY,...current().cameras[index]};
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove',event=>{
    if(!pointer || pointer.id!==event.pointerId) return;
    setView(pointer.theta-(event.clientX-pointer.x)*.009,pointer.elevation+(event.clientY-pointer.y)*.007);
  });
  canvas.addEventListener('lostpointercapture',()=>{pointer=null;});
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();
    sceneUnavailable=true;
    stopPlayback();
    $('scene-error').hidden=false;
  });
  new ResizeObserver(()=>renderScene()).observe(canvas);
  return view;
}

function ensureViews() {
  if(sceneUnavailable) return;
  try{
    if(!model) model=makeModel(THREE);
    if(!viewers[0]) createView(0);
    if(mode==='pair' && !viewers[1]) createView(1);
    if(viewers[1]) viewers[1].article.hidden=mode!=='pair';
  }catch(error){
    sceneUnavailable=true;
    console.warn('Reading pilot 3D',error.message);
    stopPlayback();
    $('scene-error').hidden=false;
    $('views').hidden=true;
  }
}

function renderScene() {
  if(mode==='paper' || sceneUnavailable || !model) return;
  const draft=current();
  model.advance(draft.time);
  for(const [i,v] of viewers.entries()) {
    if(i>0 && mode!=='pair') continue;
    const {width,height}=v.canvas.getBoundingClientRect();
    if(!width || !height) continue;
    const aspect=width/height;
    const halfH=Math.max(2.23,4.48/aspect);
    v.camera.left=-halfH*aspect;
    v.camera.right=halfH*aspect;
    v.camera.top=halfH;
    v.camera.bottom=-halfH;
    const {theta,elevation}=draft.cameras[i];
    v.camera.position.set(12*Math.cos(elevation)*Math.sin(theta),12*Math.sin(elevation),12*Math.cos(elevation)*Math.cos(theta));
    v.camera.lookAt(0,-.42,0);
    v.camera.updateProjectionMatrix();
    if(v.width!==width || v.height!==height) {
      v.renderer.setSize(width,height,false);
      v.width=width;
      v.height=height;
    }
    v.renderer.render(model.scene,v.camera);
    for(const button of v.controls){
      const p=viewPresets[button.dataset.view];
      button.setAttribute('aria-pressed',String(Math.abs(theta-p.theta)<.01&&Math.abs(elevation-p.elevation)<.01));
    }
  }
}

function updateTime() {
  $('time').value=String(current().time);
  $('time-label').textContent=current().time.toFixed(1)+' s';
  renderScene();
}
function stopPlayback() {
  if(frame) cancelAnimationFrame(frame);
  frame=0;
  $('play').textContent='Play';
}
function playFrame(now) {
  current().time=Math.min(maxTime,current().time+(now-lastDraw)/1000);
  lastDraw=now;
  updateTime();
  if(current().time===maxTime) stopPlayback();
  else frame=requestAnimationFrame(playFrame);
}
$('play').addEventListener('click',()=>{
  if(frame){stopPlayback();return;}
  if(sceneUnavailable) return;
  if(current().time===maxTime) current().time=0;
  $('play').textContent='Pause';
  lastDraw=performance.now();
  frame=requestAnimationFrame(playFrame);
});
$('rewind').addEventListener('click',()=>{stopPlayback();current().time=0;updateTime();});
$('time').addEventListener('input',()=>{stopPlayback();current().time=Number($('time').value);updateTime();});

function renderNotes() {
  $('notes').replaceChildren();
  current().notes.forEach((note,i)=>{
    const li=document.createElement('li');
    li.append(note.text);
    const tag=document.createElement('small');
    tag.textContent=(mode==='pair'?'Reader '+note.reader+' · ':'')+(note.time===null?'Still sections':note.time.toFixed(1)+' s');
    li.append(tag);
    if(note.time!==null) {
      const button=document.createElement('button');
      button.type='button';
      button.textContent='Reopen this scene';
      button.addEventListener('click',()=>{
        stopPlayback();
        current().time=note.time;
        current().cameras[note.reader==='B'?1:0]={...note.camera};
        updateTime();
        $('compare-title').scrollIntoView({block:'start'});
      });
      li.append(button);
    }
    $('notes').append(li);
  });
}
function changeMode(next){
  stopPlayback();
  mode=next;
  document.body.dataset.mode=mode;
  for(const button of document.querySelectorAll('.conditions button')) {
    button.setAttribute('aria-pressed',String(button.dataset.mode===mode));
  }
  $('condition-copy').textContent=modeCopy[mode];
  $('paper').hidden=mode!=='paper';
  $('paper-actions').hidden=mode!=='paper';
  $('controls').hidden=mode==='paper'||sceneUnavailable;
  $('views').hidden=mode==='paper'||sceneUnavailable;
  $('scene-error').hidden=mode==='paper'||!sceneUnavailable;
  $('note-b').hidden=mode!=='pair';
  $('partner-question').hidden=mode!=='pair';
  $('note-feedback').textContent='';
  $('save-status').textContent='';
  for(const [k,v] of Object.entries(current().answers)) form.elements[k].value=v;
  if(mode!=='paper') {
    ensureViews();
    $('controls').hidden=sceneUnavailable;
    updateTime();
  }
  renderNotes();
}
for(const button of document.querySelectorAll('.conditions button')){
  button.addEventListener('click',()=>changeMode(button.dataset.mode));
}
$('print-paper').addEventListener('click',()=>window.print());
for(const noteForm of [$('note-a'),$('note-b')]){
  noteForm.addEventListener('submit',event=>{
    event.preventDefault();
    const text=noteForm.elements.clue.value.trim();
    if(!text) return;
    if(current().notes.length>=40){$('note-feedback').textContent='A record can hold up to 40 observations.';return;}
    const reader=noteForm.dataset.reader;
    current().notes.push({text,reader,time:mode==='paper'?null:current().time,
      camera:mode==='paper'?null:{...current().cameras[reader==='B'?1:0]}});
    noteForm.reset();
    renderNotes();
    $('note-feedback').textContent='Observation saved to the current record.';
  });
}
form.addEventListener('input',event=>{
  current().answers[event.target.name]=event.target.value;
  $('save-status').textContent='';
});

function currentRecord() {
  const d=current();
  if(!Object.values(d.answers).some(a=>a.trim())&&!d.notes.length) {
    $('save-status').textContent='Add a reading note or an observation before saving.';
    return null;
  }
  return {
    exercise:'library2035-after-the-rain', schema:1, condition:mode,
    savedAt:new Date().toISOString(), time:d.time, cameras:d.cameras,
    notes:d.notes, answers:d.answers,
  };
}
function normalizeRecord(data) {
  const keptText=(val,max)=>typeof val==='string' ? val.slice(0,max) : '';
  const realNumber=value=>typeof value==='number'&&Number.isFinite(value);
  const safeTime=value=>realNumber(value)?clamp(value,0,maxTime):0;
  const safeCamera=(cam,fallback)=>({
    theta:realNumber(cam?.theta)?clamp(cam.theta,-.89,.89):fallback.theta,
    elevation:realNumber(cam?.elevation)?clamp(cam.elevation,.035,1.18):fallback.elevation,
  });
  if(data?.exercise!=='library2035-after-the-rain'||data.schema!==1||!compareModes.includes(data.condition)) {
    throw new Error('Choose a record file from After the Rain.');
  }
  const draft=blankDraft();
  draft.time=safeTime(data.time);
  draft.cameras=draft.cameras.map((fallback,i)=>safeCamera(data.cameras?.[i],fallback));
  draft.answers={soil:keptText(data.answers?.soil,1200),paving:keptText(data.answers?.paving,1200),
    partner:data.condition==='pair'?keptText(data.answers?.partner,1200):''};
  if(Array.isArray(data.notes)) {
    draft.notes=data.notes.slice(0,40).filter(n=>typeof n?.text==='string').map(n=>({
      text:keptText(n.text,280), reader:n.reader==='B'&&data.condition==='pair'?'B':'A',
      time:data.condition==='paper'?null:safeTime(n.time),
      camera:data.condition==='paper'?null:safeCamera(n.camera,viewPresets.oblique),
    }));
  }
  return draft;
}
function browserRecord() {
  try { return localStorage.getItem(recordKey); }
  catch { return null; }
}
function openReadingRecord(record) {
  const nextDraft=normalizeRecord(record);
  drafts[record.condition]=nextDraft;
  changeMode(record.condition);
  $('record-dialog').close();
  $('save-status').textContent='Your reading and observations are open.';
  $('return-title').scrollIntoView({block:'start'});
}
form.addEventListener('submit',event=>{
  event.preventDefault();
  const record=currentRecord();
  if(!record) return;
  try {
    localStorage.setItem(recordKey,JSON.stringify(record));
    $('save-status').textContent='Saved in this browser. Use Open record to return.';
  } catch {
    $('save-status').textContent='Browser storage is unavailable. Download your record to keep it.';
  }
});
$('download').addEventListener('click',()=>{
  const record=currentRecord();
  if(!record) return;
  const url=URL.createObjectURL(new Blob([JSON.stringify(record,null,2)],{type:'application/json'}));
  const link=document.createElement('a');
  link.href=url;
  link.download='library-2035-reading-'+mode+'-'+record.savedAt.replace(/[:.]/g,'-')+'.json';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  $('save-status').textContent='Record downloaded. Use Open record to return.';
});
$('open-record').addEventListener('click',()=>{
  $('record-status').textContent='';
  $('reopen').disabled=!browserRecord();
  $('record-dialog').showModal();
});
$('close-dialog').addEventListener('click',()=>$('record-dialog').close());
$('reopen').addEventListener('click',()=>{
  try{openReadingRecord(JSON.parse(browserRecord()));}
  catch(error){$('record-status').textContent=error.message;}
});
$('choose-file').addEventListener('click',()=>$('record-file').click());
$('record-file').addEventListener('change',async event=>{
  const file=event.target.files[0];
  event.target.value='';
  if(!file) return;
  if(file.size>120000){$('record-status').textContent='Choose a small JSON record from After the Rain.';return;}
  try { openReadingRecord(JSON.parse(await file.text())); }
  catch(error) {
    $('record-status').textContent=error instanceof SyntaxError
      ?'This JSON could not be read. Choose a record from After the Rain.' : error.message;
  }
});

paperPanel($('paper-soil'),0);
paperPanel($('paper-paving'),1);
changeMode('solo');

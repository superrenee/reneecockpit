// 已有profile �?直接进驾驶舱
if(localStorage.getItem('renee_profile')){
  window.location.href = 'shell.html';
}
// ========== 星空 ==========
(function(){
  const canvas = document.getElementById('starfield');
  const ctx = canvas.getContext('2d');
  let W, H;
  const stars = [];
  const STAR_COUNT = 300;

  function resize(){ W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  function createStars(){
    stars.length = 0;
    for(let i=0;i<STAR_COUNT;i++){
      const layer = Math.random();
      stars.push({
        x: Math.random()*W, y: Math.random()*H,
        r: layer<0.5 ? Math.random()*0.8+0.2 : layer<0.85 ? Math.random()*1.4+0.6 : Math.random()*2.2+1.2,
        baseAlpha: Math.random()*0.5+0.3,
        alpha: 0, speed: Math.random()*0.025+0.005,
        phase: Math.random()*Math.PI*2,
        twinkle: Math.random()>0.3,
        color: Math.random()>0.88?'blue':Math.random()>0.75?'purple':Math.random()>0.6?'warm':'white'
      });
    }
  }
  let tick=0;
  function draw(){
    ctx.clearRect(0,0,W,H); tick++;
    stars.forEach(s => {
      s.alpha = s.twinkle
        ? s.baseAlpha*(0.4+0.6*Math.sin(tick*s.speed+s.phase))
        : s.baseAlpha*0.8;
      if(Math.random()<0.0004){ s.alpha=1; }
      const col = s.color==='blue'?'150,200,255':s.color==='purple'?'200,150,255':s.color==='warm'?'255,220,180':'255,255,255';
      ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
      ctx.fillStyle = `rgba(${col},${s.alpha})`; ctx.fill();
      if(s.r>1.0 && s.alpha>0.4){
        const grd = ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,s.r*(s.r>1.8?4:3));
        grd.addColorStop(0,`rgba(${col},${s.alpha*0.2})`); grd.addColorStop(1,'rgba(0,0,0,0)');
        ctx.beginPath(); ctx.arc(s.x,s.y,s.r*(s.r>1.8?4:3),0,Math.PI*2);
        ctx.fillStyle=grd; ctx.fill();
      }
    });
    requestAnimationFrame(draw);
  }
  window.addEventListener('resize',()=>{ resize(); createStars(); });
  resize(); createStars(); draw();
})();

// ========== 八字模式切换 ==========
let currentBaziMode = 'calc'; // 'calc' | 'direct'

function switchBaziMode(mode){
  currentBaziMode = mode;
  document.getElementById('modeCalc').style.display = mode === 'calc' ? 'block' : 'none';
  document.getElementById('modeDirect').style.display = mode === 'direct' ? 'block' : 'none';
  document.getElementById('toggleCalc').classList.toggle('active', mode === 'calc');
  document.getElementById('toggleDirect').classList.toggle('active', mode === 'direct');
}

// ========== 提交 ==========
function submitProfile(){
  const name = document.getElementById('name').value.trim();
  if(!name){ alert('请输入你的名�?); return; }

  let profile;

  if(currentBaziMode === 'calc'){
    // 模式A：填出生时间，系统算八字
    const gender = document.getElementById('gender').value;
    const birthYear = parseInt(document.getElementById('birthYear').value);
    const birthMonth = parseInt(document.getElementById('birthMonth').value);
    const birthDay = parseInt(document.getElementById('birthDay').value);
    const birthHour = parseInt(document.getElementById('birthHour24').value);
    const city = document.getElementById('city').value.trim();

    if(!gender){ alert('请选择性别'); return; }
    if(!birthYear || !birthMonth || !birthDay){ alert('请完整填写出生年月日'); return; }
    if(isNaN(birthHour)){ alert('请填写出生时辰（小时�?); return; }

    profile = {
      name, gender,
      birthYear, birthMonth, birthDay, birthHour,
      city: city || '',
      // 八字由fortune.html计算后填�?
      bazi: null,
      createdAt: new Date().toISOString(),
      version: '1.0'
    };
  } else {
    // 模式B：直接填八字
    const gender = document.getElementById('gender').value;
    const city = document.getElementById('city2').value.trim();
    const baziYear = document.getElementById('baziYear').value.trim();
    const baziMonth = document.getElementById('baziMonth').value.trim();
    const baziDay = document.getElementById('baziDay').value.trim();
    const baziHour = document.getElementById('baziHour').value.trim();

    if(!gender){ alert('请选择性别'); return; }
    if(!baziYear || !baziMonth || !baziDay || !baziHour){
      alert('请填完四柱八字（年柱/月柱/日柱/时柱�?); return;
    }

    profile = {
      name, gender,
      // 出生时间设为null，表示用八字直填
      birthYear: null, birthMonth: null, birthDay: null, birthHour: null,
      bazi: { year: baziYear, month: baziMonth, day: baziDay, hour: baziHour },
      city: city || '',
      createdAt: new Date().toISOString(),
      version: '1.0'
    };
  }

  localStorage.setItem('renee_profile', JSON.stringify(profile));

  document.getElementById('successName').textContent = '�?' + name + ' 的专属驾驶舱';
  document.getElementById('successOverlay').classList.add('show');

  setTimeout(() => {
    window.location.href = 'shell.html';
  }, 1800);
}

function skipToShell(){
  if(!localStorage.getItem('renee_profile')){
    alert('还没有配置信息，请先填写后进�?);
    return;
  }
  window.location.href = 'shell.html';
}
function enterPreview(){
  localStorage.setItem('renee_profile', JSON.stringify({
    name:'体验用户',gender:'',avatar:0
  }));
  localStorage.setItem('cockpit_profile', JSON.stringify({
    name:'体验用户',gender:'�?,
    birthYear:0,birthMonth:0,birthDay:0,birthHour:0,city:'',
    bazi:{year:'--',month:'--',day:'--',hour:'--'},
    createdAt:new Date().toISOString(),version:'1.0'
  }));
  localStorage.setItem('cockpit_current_user','__preview__');
  window.location.href = 'shell.html';
}
</script>

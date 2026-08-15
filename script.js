const PASSWORD = "SHIVANI";
const TARGET = new Date("2026-09-12T00:00:00+05:30").getTime();

const screens = {
  gate: document.getElementById("gate"),
  countdown: document.getElementById("countdownScreen"),
  birthday: document.getElementById("birthday"),
  letter: document.getElementById("letterScreen"),
  gallery: document.getElementById("gallery"),
  final: document.getElementById("final")
};

function show(name){
  Object.values(screens).forEach(s=>s.classList.remove("active"));
  screens[name].classList.add("active");
}

function pad(n){return String(n).padStart(2,"0")}

let unlocked=false;

document.getElementById("togglePassword").onclick=()=>{
  const input=document.getElementById("secret");
  input.type=input.type==="password"?"text":"password";
};

function unlock(){
  const input=document.getElementById("secret");
  const error=document.getElementById("error");
  const value=input.value.trim().toUpperCase();
  if(value===PASSWORD){
    unlocked=true;
    error.textContent="";
    startMusic();
    if(Date.now()>=TARGET) show("birthday");
    else show("countdown");
  }else{
    error.textContent="That secret word isn't right. Try again, birthday girl. 😉";
    input.classList.remove("shake"); void input.offsetWidth; input.classList.add("shake");
  }
}
document.getElementById("unlockBtn").onclick=unlock;
document.getElementById("secret").addEventListener("keydown",e=>{if(e.key==="Enter")unlock()});

function updateCountdown(){
  if(!unlocked) return;
  const diff=TARGET-Date.now();
  if(diff<=0){show("birthday");clearInterval(countdownTimer);return}
  const t=Math.floor(diff/1000);
  document.getElementById("days").textContent=pad(Math.floor(t/86400));
  document.getElementById("hours").textContent=pad(Math.floor((t%86400)/3600));
  document.getElementById("minutes").textContent=pad(Math.floor((t%3600)/60));
  document.getElementById("seconds").textContent=pad(t%60);
}
const countdownTimer=setInterval(updateCountdown,1000);

const letterText=`Today is your day, Shivani. ❤️

I don't know if a website can ever express everything that is in my heart, but I still wanted to create this little world just for you.

You deserve every beautiful thing life has to offer — every reason to smile, every dream coming true, and every moment that makes your heart feel warm.

Thank you for being you.

On your birthday, I just want you to remember one thing: you are special, you are precious, and you deserve to be genuinely happy.

May this new chapter bring you laughter, peace, success, beautiful memories and lots of love.

And whenever you look back at this little surprise, I hope you remember that someone named Satyam put his heart into making it for you. ❤️`;

let typed=false;
function typeLetter(){
  if(typed)return; typed=true;
  const box=document.getElementById("letter"); let i=0;
  function tick(){if(i<letterText.length){box.textContent+=letterText[i++];setTimeout(tick,16)}} tick();
}

document.getElementById("openHeart").onclick=()=>{burst();show("letter");setTimeout(typeLetter,450)};
document.getElementById("memories").onclick=()=>{burst();show("gallery")};
document.getElementById("finalBtn").onclick=()=>{burst();show("final")};
document.getElementById("replay").onclick=()=>{typed=false;document.getElementById("letter").textContent="";show("birthday")};

function stars(){
  const holder=document.getElementById("stars");
  for(let i=0;i<95;i++){const s=document.createElement("span");s.className="star";s.style.left=Math.random()*100+"%";s.style.top=Math.random()*100+"%";s.style.animationDelay=Math.random()*3+"s";holder.appendChild(s)}
}
stars();

const canvas=document.getElementById("particles"),ctx=canvas.getContext("2d");
let W,H,particles=[];
function resize(){W=canvas.width=innerWidth;H=canvas.height=innerHeight}
addEventListener("resize",resize);resize();
for(let i=0;i<90;i++)particles.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.6+.2,v:Math.random()*.35+.05,a:Math.random()*.7+.1});
function draw(){
  ctx.clearRect(0,0,W,H);
  for(let i=particles.length-1;i>=0;i--){
    const p=particles[i];
    if(p.burst){p.x+=p.dx;p.y+=p.v;p.v+=.07;p.life--;if(p.life<=0){particles.splice(i,1);continue}}
    else{p.y-=p.v;if(p.y<0){p.y=H;p.x=Math.random()*W}}
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=`rgba(255,170,215,${p.burst?Math.max(0,p.life/70):p.a})`;ctx.fill();
  }
  requestAnimationFrame(draw);
}
draw();
function burst(){for(let i=0;i<70;i++)particles.push({x:W/2+(Math.random()-.5)*80,y:H/2,r:Math.random()*3+1,v:-(Math.random()*4+1),dx:(Math.random()-.5)*8,a:1,burst:true,life:70})}

let audioCtx=null,musicOn=false;
function startMusic(){
  if(musicOn)return;
  try{
    audioCtx=new(window.AudioContext||window.webkitAudioContext)();musicOn=true;
    const master=audioCtx.createGain();master.gain.value=.035;master.connect(audioCtx.destination);
    const notes=[261.63,329.63,392,329.63,293.66,349.23,440,349.23];let n=0;
    function chord(){
      const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type="sine";o.frequency.value=notes[n++%notes.length];
      g.gain.setValueAtTime(.001,audioCtx.currentTime);g.gain.linearRampToValueAtTime(.7,audioCtx.currentTime+.4);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+2.4);
      o.connect(g);g.connect(master);o.start();o.stop(audioCtx.currentTime+2.5);setTimeout(chord,850)
    }chord();
  }catch(e){}
}

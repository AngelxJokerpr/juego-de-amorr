let canvas = document.getElementById("game");
let ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize",()=>{
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

let player = {x:100,y:0,vy:0,jump:false};
let speed = 0;
let cameraX = 0;

let coins = 0;

let ground = canvas.height - 80;

let left=false, right=false;

let dialog = document.getElementById("dialog");

// 🌍 ZONAS
let zones = [
  "💖 Disney: aquí comenzó todo",
  "🚢 Crucero: recuerdos contigo",
  "💍 Final: lo más importante…"
];

// 🌍 mundo
let platforms = [];
let coinsList = [];
let enemies = [];

// mundo largo
for(let i=0;i<100;i++){
  platforms.push({x:i*200,y:ground});
  coinsList.push({x:i*200+80,y:ground-50,t:false});
  enemies.push({x:i*300+150,y:ground-50,dir:1});
}

// 🎮 controles teclado
document.addEventListener("keydown",(e)=>{
  if(e.key==="ArrowRight") right=true;
  if(e.key==="ArrowLeft") left=true;
  if(e.key===" ") jump();
});

document.addEventListener("keyup",()=>{
  right=false;
  left=false;
});

// 📱 controles móvil
function leftDown(){ left=true; }
function rightDown(){ right=true; }
function stop(){ left=false; right=false; }

function jump(){
  if(!player.jump){
    player.vy = -15;
    player.jump = true;
  }
}

// 💖 start
function start(){
  document.getElementById("intro").style.display="none";
  loop();
  hearts();
}

// 🌈 zona
function checkZone(){
  if(player.x < 2000) dialog.innerHTML = zones[0];
  else if(player.x < 4000) dialog.innerHTML = zones[1];
  else dialog.innerHTML = zones[2];
}

// 🎮 LOOP
function loop(){

ctx.clearRect(0,0,canvas.width,canvas.height);

// movimiento
if(right) player.x += 5;
if(left) player.x -= 5;

player.vy += 0.8;
player.y += player.vy;

// suelo
if(player.y > ground){
  player.y = ground;
  player.vy = 0;
  player.jump = false;
}

// cámara
cameraX = player.x - 200;

ctx.save();
ctx.translate(-cameraX,0);

// plataformas
ctx.fillStyle="#654321";
platforms.forEach(p=>{
  ctx.fillRect(p.x,p.y,200,20);

  if(
    player.x < p.x+200 &&
    player.x+20 > p.x &&
    player.y+20 > p.y
  ){
    player.y = p.y - 20;
    player.vy = 0;
  }
});

// monedas
coinsList.forEach(c=>{
  if(!c.t){
    ctx.fillStyle="gold";
    ctx.fillRect(c.x,c.y,10,10);

    if(
      player.x < c.x+10 &&
      player.x+20 > c.x &&
      player.y < c.y+10 &&
      player.y+20 > c.y
    ){
      c.t = true;
      coins++;
      document.getElementById("hud").innerHTML="💖 Monedas: "+coins;
    }
  }
});

// enemigos
enemies.forEach(e=>{
  e.x += e.dir * 2;

  if(e.x > cameraX + canvas.width) e.dir = -1;
  if(e.x < cameraX) e.dir = 1;

  ctx.fillStyle="red";
  ctx.fillRect(e.x,e.y,20,20);

  if(
    player.x < e.x+20 &&
    player.x+20 > e.x &&
    player.y < e.y+20 &&
    player.y+20 > e.y
  ){
    coins = 0;
  }
});

// jugador
ctx.fillStyle="pink";
ctx.fillRect(player.x,player.y,20,20);

ctx.restore();

// zonas
checkZone();

// final
if(player.x > 8000){
  endGame();
}

requestAnimationFrame(loop);
}

// 💌 CARTA FINAL
function endGame(){

dialog.innerHTML="";

let text = `
💌 7 MESES CONTIGO 💌

No hay nivel más difícil que el tiempo,
pero contigo todo fue fácil.

Gracias por cada momento juntos ❤️

Te amo más de lo que puedo explicar.
`;

let i=0;

function write(){
  if(i<text.length){
    dialog.innerHTML += text[i];
    i++;
    setTimeout(write,25);
  } else {
    showButton();
  }
}

write();
}

// 💍 BOTÓN FINAL
function showButton(){
let btn=document.createElement("button");
btn.innerHTML="💍 ¿Te quieres casar conmigo?";
btn.onclick=()=>{
  document.body.innerHTML=`
  <div style="display:flex;justify-content:center;align-items:center;height:100vh;background:black;color:white;font-size:24px;text-align:center;">
  ❤️ Gracias por ser mi historia ❤️
  </div>`;
};

document.getElementById("dialog").appendChild(btn);
}

// 💖 corazones
function hearts(){
setInterval(()=>{
let h=document.createElement("div");
h.innerHTML="💖";
h.style.position="fixed";
h.style.left=Math.random()*100+"vw";
h.style.top="100vh";
h.style.fontSize="18px";
document.body.appendChild(h);
setTimeout(()=>h.remove(),4000);
},300);
}
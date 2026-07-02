
const canvas=document.getElementById("board");
const ctx=canvas.getContext("2d");

let striker={x:300,y:500,r:12,dx:0,dy:0};

let discs=[];
for(let i=0;i<6;i++){
  discs.push({x:200+i*20,y:200,r:10,dx:0,dy:0});
}

let dragging=false,startX,startY;

canvas.addEventListener("mousedown",e=>{
  dragging=true;
  startX=e.offsetX;
  startY=e.offsetY;
});

canvas.addEventListener("mouseup",e=>{
  if(!dragging)return;
  striker.dx=(startX-e.offsetX)*0.1;
  striker.dy=(startY-e.offsetY)*0.1;
  dragging=false;
});

function update(){
  striker.x+=striker.dx;
  striker.y+=striker.dy;
  striker.dx*=0.98;
  striker.dy*=0.98;

  discs.forEach(d=>{
    d.x+=d.dx;
    d.y+=d.dy;
    d.dx*=0.98;
    d.dy*=0.98;
  });
}

function draw(){
  ctx.clearRect(0,0,600,600);

  ctx.beginPath();
  ctx.arc(striker.x,striker.y,striker.r,0,Math.PI*2);
  ctx.fillStyle="white";
  ctx.fill();

  discs.forEach(d=>{
    ctx.beginPath();
    ctx.arc(d.x,d.y,d.r,0,Math.PI*2);
    ctx.fillStyle="black";
    ctx.fill();
  });
}

function loop(){
  update();
  draw();
  requestAnimationFrame(loop);
}
loop();

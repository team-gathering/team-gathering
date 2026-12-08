(function(){
const W=540,H=960,DPR=Math.min(window.devicePixelRatio||1,1.5),cv=document.createElement('canvas');cv.id='bgs';cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);let x=cv.getContext('2d');const X0=x;x.scale(DPR,DPR);
const names=['cruze','pathfinder','jetour','xtrail','patrol'];const IM={};let loaded=0;
const WM={"cruze": [[389.3, 292.3, 35, 55, 33, 64.89999999999999], [670, 273, 21.7, 49, 21, 57.82]], "pathfinder": [[388.3, 296.7, 45, 54, 43, 63.72], [665.5, 254, 19.7, 44, 19, 51.919999999999995]], "jetour": [[292, 286, 46, 56, 44, 66.08], [50.3, 230, 22, 50, 21, 59.0]], "xtrail": [[409.3, 297, 42, 54.5, 40, 64.31], [671, 269, 18, 44, 17, 51.919999999999995]], "patrol": [[379, 307.7, 31, 57, 29, 67.25999999999999], [658, 276.7, 21, 52, 20, 61.36]]};const WI={};let tot=names.length+names.length*2;const ld=()=>{if(++loaded==tot)go()};
names.forEach(n=>{const i=new Image();i.onload=ld;i.onerror=ld;i.src='c_'+n+'.webp?v=23';IM[n]=i;WI[n]=[0,1].map(k=>({s:Object.assign(new Image(),{src:'w_'+n+'_'+k+'.png?v=23',onload:ld,onerror:ld})}))});
const CW={cruze:226,pathfinder:238,jetour:236,xtrail:230,patrol:248};
const PARK=[[108,790],[272,798],[434,790],[172,896],[386,906]];
const E=t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),3),C=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const DUR=9.6,DEL=0.8;
function carPos(i,t){const u=C((t-i*DEL)/DUR);const e=E(u);const sx=780+i*40,px=PARK[i][0],py=PARK[i][1];const rx=sx+(px-sx)*e;
 const turn=C((u-.38)/.55),te=turn*turn*(3-2*turn);const y=640+(py-640)*te;return{x:rx,y,u,sp:Math.pow(1-u,2)*(u>0&&u<1?1:0),turn:te,sc:.9+(py>850?.3:.16)*te}}
function rnd(n){const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)}
function sky(t){const g=x.createLinearGradient(0,0,0,440);g.addColorStop(0,'#141c52');g.addColorStop(.45,'#4a2f7a');g.addColorStop(.78,'#d4607a');g.addColorStop(1,'#ffb26b');x.fillStyle=g;x.fillRect(0,0,W,520);
 for(let i=0;i<70;i++){const sx=rnd(i)*W,sy=rnd(i+99)*300,tw=.4+.6*Math.abs(Math.sin(t*1.6+i));x.fillStyle=`rgba(255,255,255,${tw*(1-sy/330)*.9})`;x.fillRect(sx,sy,1.4,1.4)}
 // moon
 x.fillStyle='#fff6d8';x.beginPath();x.arc(440,110,26,0,7);x.fill();x.fillStyle='#2a2f6e';x.beginPath();x.arc(450,104,24,0,7);x.fill();
 // sun glow
 const sg=x.createRadialGradient(150,440,10,150,440,260);sg.addColorStop(0,'rgba(255,214,140,.95)');sg.addColorStop(.25,'rgba(255,150,90,.55)');sg.addColorStop(1,'rgba(255,120,80,0)');x.fillStyle=sg;x.fillRect(0,200,W,320);
 x.fillStyle='#ffe3a6';x.beginPath();x.arc(150,448,40,Math.PI,0);x.fill();
 // clouds
 for(let i=0;i<4;i++){const cx=((i*190+t*(5+i*2))%(W+260))-130,cy=150+i*55;x.fillStyle='rgba(255,170,150,.28)';x.beginPath();x.ellipse(cx,cy,90,12,0,0,7);x.ellipse(cx+40,cy-6,60,10,0,0,7);x.fill()}}
function dunes(){const L=[['#6a3d78',400,40,.012],['#8a4a72',432,30,.017],['#b5654f',466,26,.02]];L.forEach(([c,y,a,f],k)=>{x.fillStyle=c;x.beginPath();x.moveTo(0,500);for(let px=0;px<=W;px+=6)x.lineTo(px,y+Math.sin(px*f+k*2)*a*.5+Math.sin(px*f*2.3+k)*a*.25);x.lineTo(W,500);x.fill()})}
function palm(px,py,s,lean,t){x.save();x.translate(px,py);x.scale(s,s);x.strokeStyle='#1a1233';x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(lean*.5,-70,lean,-130);x.stroke();
 const hx=lean,hy=-130;x.lineWidth=3.2;for(let k=0;k<9;k++){const a=-Math.PI+k*Math.PI/8+Math.sin(t*1.4+k+px)*.04,L=58;x.beginPath();x.moveTo(hx,hy);x.quadraticCurveTo(hx+Math.cos(a)*L*.55,hy+Math.sin(a)*L*.9-14,hx+Math.cos(a)*L,hy+Math.sin(a)*L*.35+30);x.stroke()}x.restore()}
function ground(){const g=x.createLinearGradient(0,470,0,960);g.addColorStop(0,'#c27a52');g.addColorStop(1,'#8f5a45');x.fillStyle=g;x.fillRect(0,470,W,490);
 // road
 x.fillStyle='#2b2d3b';x.fillRect(0,560,W,100);x.fillStyle='#3a3d50';x.fillRect(0,558,W,3);x.fillStyle='#1d1f2b';x.fillRect(0,659,W,3);
 x.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<14;i++)x.fillRect(i*44+6,609,26,4);
 // lot
 x.fillStyle='#34364a';x.fillRect(0,690,W,270);
 x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=2;for(let i=0;i<=3;i++){const bx=i*164+26;x.beginPath();x.moveTo(bx,712);x.lineTo(bx-8,800);x.stroke()}for(let i=0;i<=2;i++){const bx=i*210+60;x.beginPath();x.moveTo(bx,818);x.lineTo(bx-12,925);x.stroke()}}
function lights(t){x.strokeStyle='#150f2a';x.lineWidth=2;const pts=[[0,455],[270,500],[540,450]];
 for(const [a,b] of [[[-10,372],[270,418]],[[270,418],[550,366]]]){x.beginPath();x.moveTo(a[0],a[1]);x.quadraticCurveTo((a[0]+b[0])/2,Math.max(a[1],b[1])+34,b[0],b[1]);x.stroke();
  for(let k=1;k<12;k++){const u=k/12,px=a[0]+(b[0]-a[0])*u,py=(1-u)*(1-u)*a[1]+2*u*(1-u)*(Math.max(a[1],b[1])+34)+u*u*b[1];const on=.65+.35*Math.sin(t*2.2+k*1.7+a[0]);const g=x.createRadialGradient(px,py,0,px,py,14);g.addColorStop(0,`rgba(255,220,130,${.85*on})`);g.addColorStop(1,'rgba(255,200,100,0)');x.fillStyle=g;x.fillRect(px-14,py-14,28,28);x.fillStyle=`rgba(255,244,200,${on})`;x.beginPath();x.arc(px,py,2.4,0,7);x.fill()}}}
function shadow(p,w){x.fillStyle='rgba(0,0,0,.38)';x.beginPath();x.ellipse(p.x,p.y+2,w*.52*p.sc,7*p.sc,0,0,7);x.fill()}
function headlight(p,w,k,t){if(k<=0)return;const hx=p.x-w*p.sc*.5+6,hy=p.y-w*.22*p.sc;const g=x.createRadialGradient(hx,hy,2,hx-60,hy+14,110);g.addColorStop(0,`rgba(255,244,200,${.75*k})`);g.addColorStop(1,'rgba(255,230,160,0)');x.fillStyle=g;x.beginPath();x.moveTo(hx,hy-6);x.lineTo(hx-150,hy-30);x.lineTo(hx-150,hy+48);x.lineTo(hx,hy+8);x.fill();
 const g2=x.createRadialGradient(hx,hy,0,hx,hy,16);g2.addColorStop(0,`rgba(255,255,230,${.9*k})`);g2.addColorStop(1,'rgba(255,255,200,0)');x.fillStyle=g2;x.fillRect(hx-16,hy-16,32,32)}
function dust(i,t){for(let k=0;k<26;k++){const te=t-k*.09;if(te<0)continue;const q=carPos(i,te);if(q.sp<.12)continue;const age=t-te,px=q.x+CW[names[i]]*q.sc*.46+age*28+rnd(k+i*9)*14,py=q.y-3-age*16-rnd(k*3+i)*5,a=Math.max(0,.34*(1-age/2.4))*C(q.sp*1.4);if(a<=.01)continue;x.fillStyle=`rgba(224,176,128,${a})`;x.beginPath();x.arc(px,py,5+age*7,0,7);x.fill()}}
function car(i,t){const n=names[i],p=carPos(i,t),w=CW[n],img=IM[n],dw=w*p.sc,dh=dw*img.height/img.width;
 const moving=p.u>0&&p.u<1,bob=moving?Math.sin(t*13+i*2)*1.4*C(p.sp*2):0,brake=p.u>.5&&p.u<1?(1-p.u)*0:0;
 shadow(p,w);x.save();x.translate(p.x,p.y+bob);x.rotate((p.u>.3&&p.u<.9?-.012:0)+(moving?Math.sin(t*9+i)*.003:0));x.drawImage(img,-dw/2,-dh+4,dw,dh);
 {const s=dw/img.width,tr=(780+i*40)-p.x;WM[n].forEach((m,k)=>{const R=m[4]*s,wx=-dw/2+m[0]*s,wy=-dh+4+m[1]*s,ang=-tr/(m[5]*s);x.save();x.translate(wx,wy);x.scale(1,m[3]/m[2]);x.rotate(ang);x.drawImage(WI[n][k].s,-R,-R,2*R,2*R);x.restore()})}
 x.restore();
 const lk=C(1.2-C((p.u-.82)/.15))*(p.u>0?1:0.9);headlight({x:p.x,y:p.y-dh*.12+bob,sc:p.sc},w,lk*(0.85+.15*Math.sin(t*20+i)),t);
 // motion streaks when fast
 if(p.sp>.35){x.strokeStyle=`rgba(255,255,255,${.16*p.sp})`;x.lineWidth=1.2;for(let k=0;k<4;k++){const yy=p.y-dh*(.15+k*.2);x.beginPath();x.moveTo(p.x+dw*.5,yy);x.lineTo(p.x+dw*.5+34+k*10,yy);x.stroke()}}}
function smoke(px,py,s,t,seed){for(let k=0;k<14;k++){const a=((t*.32+k/14+seed*.17)%1),sx=px+Math.sin(a*6+k+seed)*12*s*(a+.3)+a*14*s,sy=py-a*210*s,r=(8+a*34)*s;const al=.16*(1-a)*(a<.08?a/.08:1),gg=x.createRadialGradient(sx,sy,0,sx,sy,r);gg.addColorStop(0,`rgba(215,205,215,${al})`);gg.addColorStop(1,'rgba(215,205,215,0)');x.fillStyle=gg;x.fillRect(sx-r,sy-r,2*r,2*r)}}
function grill(px,py,s,t,seed){x.save();x.translate(px,py);x.scale(s,s);
 x.strokeStyle='#15141c';x.lineWidth=5;x.lineCap='round';[[-26,0,-38,64],[26,0,38,64],[0,4,0,70]].forEach(([a,b,c,d])=>{x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()});
 x.fillStyle='#22222c';x.beginPath();x.ellipse(0,64,22,5,0,0,7);x.fill();
 // bowl
 const bg=x.createLinearGradient(-60,0,60,40);bg.addColorStop(0,'#3a3a48');bg.addColorStop(.5,'#14141b');bg.addColorStop(1,'#2a2a36');x.fillStyle=bg;x.beginPath();x.moveTo(-62,-4);x.quadraticCurveTo(0,62,62,-4);x.closePath();x.fill();
 // coals + flames
 const cg=x.createRadialGradient(0,-2,2,0,-2,60);cg.addColorStop(0,'rgba(255,170,50,.95)');cg.addColorStop(.6,'rgba(220,70,20,.7)');cg.addColorStop(1,'rgba(120,20,10,0)');x.fillStyle=cg;x.beginPath();x.ellipse(0,-2,58,9,0,0,7);x.fill();
 for(let k=0;k<9;k++){const fx=-44+k*11,fl=22+14*Math.abs(Math.sin(t*9+k*1.9+seed)),sw=Math.sin(t*6+k)*3;const g=x.createLinearGradient(0,-2,0,-2-fl);g.addColorStop(0,'rgba(255,230,120,.95)');g.addColorStop(.5,'rgba(255,130,30,.85)');g.addColorStop(1,'rgba(255,60,10,0)');x.fillStyle=g;x.beginPath();x.moveTo(fx-7,-2);x.quadraticCurveTo(fx+sw-2,-fl*.55,fx+sw,-fl);x.quadraticCurveTo(fx+sw+4,-fl*.5,fx+7,-2);x.fill()}
 // grate + skewers
 x.strokeStyle='rgba(200,200,215,.8)';x.lineWidth=1.4;x.beginPath();x.moveTo(-64,-16);x.lineTo(64,-16);x.stroke();for(let k=-3;k<=3;k++){x.beginPath();x.moveTo(k*18,-16);x.lineTo(k*18,-12);x.stroke()}
 for(let k=0;k<4;k++){const sy=-20-k*0.4;x.strokeStyle='#c9c9d4';x.lineWidth=1.6;x.beginPath();x.moveTo(-50+k*3,sy);x.lineTo(50+k*3,sy-1);x.stroke();for(let m=0;m<4;m++){x.fillStyle=m%2?'#7a2c1c':'#a2442a';x.beginPath();x.roundRect(-36+k*3+m*20,sy-7,15,12,4);x.fill()}}
 x.restore();
 // sparks
 for(let k=0;k<16;k++){const a=((t*.55+k*.131+seed*.3)%1),sx=px+(Math.sin(k*5.1+seed)*40+Math.sin(a*9+k)*10)*s,sy=py-a*130*s;x.fillStyle=`rgba(255,${170+k*5},60,${(1-a)*.9})`;x.fillRect(sx,sy,2*s,2*s)}
 smoke(px,py-24*s,s,t,seed);
 const g=x.createRadialGradient(px,py,5,px,py,150*s);g.addColorStop(0,'rgba(255,140,50,.28)');g.addColorStop(1,'rgba(255,100,30,0)');x.fillStyle=g;x.fillRect(px-150*s,py-150*s,300*s,300*s)}
function vign(){const g=x.createRadialGradient(W/2,H*.55,200,W/2,H*.55,640);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(10,6,30,.45)');x.fillStyle=g;x.fillRect(0,0,W,H)}
function draw(t){x.clearRect(0,0,W,H);sky(t);dunes();palm(36,500,1.5,26,t);palm(506,496,1.4,-30,t);palm(430,502,.9,-18,t);ground();lights(t);
 // small background grill + smoke between lanes
 grill(300,540,.55,t,2.2);
 for(let i=0;i<5;i++)dust(i,t);
 const order=[0,1,2,3,4].map(i=>[carPos(i,t).y,i]).sort((a,b)=>a[0]-b[0]||b[1]-a[1]);order.forEach(([y,i])=>car(i,t));
 grill(36,928,1.1,t,0);grill(504,928,1.1,t,5);vign();
}

const dr=draw;let off=null;
function bake(){off=document.createElement('canvas');off.width=cv.width;off.height=cv.height;const o=off.getContext('2d');o.scale(DPR,DPR);x=o;const t=17;sky(t);dunes();palm(36,500,1.5,26,t);palm(506,496,1.4,-30,t);palm(430,502,.9,-18,t);ground();const order=[0,1,2,3,4].map(i=>[carPos(i,t).y,i]).sort((p,q)=>p[0]-q[0]||q[1]-p[1]);order.forEach(([y,i])=>car(i,t));x=X0}
function amb(t){x.clearRect(0,0,W,H);x.drawImage(off,0,0,W,H);lights(t);grill(300,540,.55,t,2.2);grill(36,928,1.1,t,0);grill(504,928,1.1,t,5);vign()}
function fit(){const vw=innerWidth,vh=innerHeight,s=Math.max(vw/W,vh/H);cv.style.width=W*s+'px';cv.style.height=H*s+'px';cv.style.left=(vw-W*s)/2+'px';cv.style.top=(vh-H*s)/2+'px'}
function go(){
 cv.style.cssText='position:fixed;z-index:0;pointer-events:none;display:block';document.body.prepend(cv);fit();addEventListener('resize',fit);try{dr(0)}catch(e){x=X0}
 
 let t0=0,last=0,slow=0,run=0,w0=performance.now();
 function tick(now){if(document.hidden){run=0;return}requestAnimationFrame(tick);if(!t0){const sp=document.getElementById('splash');if(sp&&!sp.classList.contains('out')&&performance.now()-w0<7000)return;t0=performance.now()}const t=(now-t0)/1000;if(t>=11&&window.tgUn){window.tgUn();window.tgUn=0}const intro=t<15.5,gap=intro?(slow?66:33):83;if(now-last<gap)return;last=now;const a=performance.now();try{if(t>14.5){if(!off)bake();amb(t)}else dr(Math.max(t,0))}catch(e){x=X0}if(intro&&performance.now()-a>22)slow=1}
 function start(){if(!run&&!document.hidden){run=1;requestAnimationFrame(tick)}}
 document.addEventListener('visibilitychange',start);start()
}
})();
/* TITLE PICTURE: a still, freezing night. The ship steams on; the iceberg waits ahead, and most of it is under the water. */
const Title={w:0,h:0,a:1,
 build(w,h){this.w=w;this.h=h;const c=this.bg=mk(w,h),g=c.getContext('2d'),wide=w>h*1.05,wl=this.wl=Math.round(h*(wide?.36:.37));
  let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;const B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  /* the ice is a jagged height above the water and a far bigger depth below it, both read off a few points and roughened */
  const cx=w*(wide?.77:.8),up=h*(wide?.29:.225),down=h*(wide?.66:.5),R0=w*(wide?.15:.3),RX=w*(wide?.34:.72);
  const nz=(x,p,k)=>{const q=x/p+k*17.3,i=Math.floor(q),f=q-i,r=n=>{const v=Math.sin(n*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};return r(i)+(r(i+1)-r(i))*f-.5};
  const prof=(P,t)=>{if(t<=P[0][0]||t>=P[P.length-1][0])return 0;let i=0;while(t>P[i+1][0])i++;const[p,q]=[P[i],P[i+1]];return p[1]+(q[1]-p[1])*(t-p[0])/(q[0]-p[0])};
  const TP=[[-1,0],[-.9,.09],[-.74,.13],[-.6,.36],[-.5,.41],[-.34,.8],[-.24,1],[-.15,.93],[-.05,.6],[.04,.52],[.16,.7],[.26,.66],[.42,.34],[.6,.27],[.78,.1],[1,0]],BP=[[-1,0],[-.97,.1],[-.8,.2],[-.66,.42],[-.5,.52],[-.34,.78],[-.16,.86],[.02,1],[.2,.9],[.34,.68],[.5,.6],[.66,.34],[.8,.22],[.86,0]];
  const topY=x=>{const t=(x-cx)/R0,v=prof(TP,t);return v?wl-up*Math.max(.01,v+(nz(x,w*.022,1)*.09+nz(x,w*.007,2)*.05)*Math.min(1,v*4)):wl+2},botY=x=>{const t=(x-cx)/RX,v=prof(BP,t);return v?wl+down*Math.max(0,v+(nz(x,w*.05,3)*.16+nz(x,w*.015,4)*.06)*Math.min(1,v*4)):0};
  /* outside the visible peak, the shelf starts a little way under the surface */
  const shelf=x=>{const t=Math.abs(x-cx)/R0;return t<1?wl:wl+Math.min(h*.03,(t-1)*h*.03)+Math.max(0,nz(x,w*.03,5)*h*.012)};
  const F=[];for(let i=0;i<900&&F.length<230;i++){const x=cx+(rnd()*2-1)*RX,y=wl-up+rnd()*(up+down);if(y<topY(x)-4||y>botY(x)+8)continue;F.push([x,y,rnd()])}
  const im=g.createImageData(w,h),D=im.data,lerp=(a,b,q)=>a+(b-a)*q,ramp=(K,q)=>{q=Math.max(0,Math.min(.9999,q))*(K.length-1);const i=q|0,f=q-i;return[0,1,2].map(j=>lerp(K[i][j],K[i+1][j],f))};
  const SK_=[[3,5,16],[5,9,26],[9,16,40],[17,28,58],[34,50,82],[58,76,104]],SE=[[15,37,53],[8,28,44],[5,19,33],[3,11,22],[1,6,13],[0,2,6]],IC=[[16,28,52],[38,60,92],[84,118,148],[150,184,204],[216,234,240]],IU=[[4,26,44],[12,50,70],[34,90,108],[78,144,156]];
  const T_=[],B_=[],H_=[];for(let x=0;x<w;x++){T_.push(topY(x));B_.push(botY(x));H_.push(shelf(x))}
  for(let y=0;y<h;y++){const under=y>=wl,dep=(y-wl)/(h-wl),G=F.filter(f=>Math.abs(f[1]-y)<h*.13);
   for(let x=0;x<w;x++){const i=(y*w+x)*4,d=(B[(y&3)*4+(x&3)]-7.5)*.9;let p;
    if((under?y>=H_[x]&&y<B_[x]:y>=T_[x])&&G.length){let b=1e9,k=null;for(const f of G){const dy=f[1]-y,dx=f[0]-x+dy*.42,e=dx*dx*1.9+dy*dy*.62;if(e<b){b=e;k=f}}
     /* light from the left: slopes that face it are bright, those that face away are nearly black */
     const sl=Math.max(-1,Math.min(1,((T_[Math.max(0,x-3)]||wl)-(T_[Math.min(w-1,x+3)]||wl))/14)),face=k[2]*.62+((k[0]-x)*.9+(k[1]-y)*.35)/(w*.13)*.22,side=under?.26-(x-cx)/RX*.3:.3-(x-cx)/R0*.32+sl*.1;let q=face+side*.8+nz(x+y*.6,5,7)*.09;
     if(!under){const cap=Math.max(0,1-(y-T_[x])/(h*.02));q+=cap*.22;p=ramp(IC,q);const foot=Math.max(0,1-(wl-y)/(h*.025));p=p.map((v,j)=>lerp(v,[14,30,48][j],foot*.55))}
     else{const sea=ramp(SE,dep*1.05),m=Math.pow(Math.max(0,1-(y-wl)/(down*1.02)),1.05)*.95;p=ramp(IU,q).map((v,j)=>lerp(sea[j],v,m))}}
    else p=under?ramp(SE,dep*1.05):ramp(SK_,Math.pow(y/wl,1.7));
    D[i]=Math.round((p[0]+d)/9)*9;D[i+1]=Math.round((p[1]+d)/9)*9;D[i+2]=Math.round((p[2]+d)/9)*9;D[i+3]=255}}
  g.putImageData(im,0,0);this.top=T_;this.pk=cx-R0*.24;this.R0=R0;
  this.stars=[];for(let i=0;i<(w*wl)/900;i++){const y=Math.pow(rnd(),1.25)*wl*.97,x=rnd()*w;if(y>this.top[x|0]-3)continue;this.stars.push([x|0,y|0,.25+rnd()*.75,rnd()*7,rnd()<.07])}
  /* the ship at night: dark hull, every window alight */
  const sw=this.sw=Math.round(w*(wide?.56:.86)),s=this.s=sw/CW,sh=Math.round(CH*s),q=this.ship=mk(sw,sh),t=q.getContext('2d');t.imageSmoothingQuality='high';let src=base,k=1;for(const m of mips)if(m[1]>=s*.9){src=m[0];k=m[1]}t.drawImage(src,0,0,sw,sh);t.drawImage(skin,0,0,sw,sh);
  t.globalCompositeOperation='source-atop';t.fillStyle='rgba(7,12,34,.6)';t.fillRect(0,0,sw,sh);t.fillStyle='rgba(150,190,220,.12)';t.fillRect(0,0,sw,(FY(0)+OY)*s);t.globalCompositeOperation='source-over';
  const lit=(y,a,b,st,p)=>{for(let x=a;x<b;x+=st){if(rnd()>p)continue;t.fillStyle=rnd()<.75?'#ffd98a':'#ffbf63';t.fillRect(Math.round((x+OX)*s),Math.round((y+OY)*s),1,1)}},g_=2.6/s;lit(FY(1)-30,1170,4240,g_*.8,.9);lit(FY(2)-32,884,4300,g_*.8,.92);lit(KEEL-424,60,5320,g_,.8);lit(KEEL-360,90,5300,g_,.75);lit(KEEL-302,150,5280,g_*1.2,.6);lit(FY(0)-28,1180,4240,g_*1.4,.7);
  t.fillStyle='#fff6cf';t.fillRect(Math.round((4560+OX)*s)-1,Math.round((66+OY)*s),2,2);
  this.glow=mk(sw,Math.round(sh*.5));const u=this.glow.getContext('2d'),gr=u.createRadialGradient(sw*.5,sh*.25,2,sw*.5,sh*.25,sw*.5);gr.addColorStop(0,'rgba(255,196,110,.34)');gr.addColorStop(1,'rgba(255,196,110,0)');u.fillStyle=gr;u.fillRect(0,0,sw,sh);
  this.puffs=[];this.t0=0},
 draw(V,W_,H_,dpr,now){const w=Math.round(W_),h=Math.round(H_);if(w!==this.w||h!==this.h||!this.bg)this.build(w,h);if(!this.t0)this.t0=now;const T=calm?0:(now-this.t0)/1000,wl=this.wl,wide=w>h*1.05;V.save();V.setTransform(dpr,0,0,dpr,0,0);V.globalAlpha=this.a;V.imageSmoothingEnabled=false;V.drawImage(this.bg,0,0,w,h);const A_=this.a;
  for(const[x,y,b,p,big]of this.stars){V.globalAlpha=A_*b*(.72+.28*Math.sin(T*1.6+p));V.fillStyle=big?'#ffffff':'#cfdcf0';V.fillRect(x,y,big?2:1,big?2:1)}
  /* she creeps closer to the ice for as long as you wait */
  const creep=Math.min(1,T/90)*w*(wide?.05:.035),x0=Math.round((wide?w*.05:-w*.2)+creep),y0=Math.round(wl-(WATER+OY)*this.s+Math.sin(T*.7)*.8);
  if(!calm&&(this.lp===undefined||now-this.lp>260)){this.lp=now;for(const f of[0,1,2])this.puffs.push([x0+(FUN[f]+OX-45)*this.s,y0+2,now,Math.random()])}this.puffs=this.puffs.filter(p=>now-p[2]<11000);
  for(const[px,py,t,r]of this.puffs){const q=(now-t)/11000,k=3+q*w*.05;V.globalAlpha=A_*.34*(1-q);V.fillStyle=q<.12?'#5a4a48':'#20263c';V.fillRect(Math.round(px-q*w*.55-k/2),Math.round(py-q*h*.05-r*q*10-k/2),Math.ceil(k*1.5),Math.ceil(k))}
  V.globalAlpha=A_;V.globalCompositeOperation='lighter';V.drawImage(this.glow,x0,Math.round(wl-this.glow.height*.72));V.globalCompositeOperation='source-over';
  V.save();V.beginPath();V.rect(0,0,w,wl+1);V.clip();V.drawImage(this.ship,x0,y0);V.restore();
  /* her keel, just visible through the water, and her lights shaking on the surface */
  V.save();V.beginPath();V.rect(0,wl+1,w,h);V.clip();V.globalAlpha=A_*.42;V.drawImage(this.ship,x0,y0);V.restore();
  for(let i=0;i<70;i++){const q=(i*.618)%1,d=(i*37%53)/53,x=x0+this.sw*(.05+q*.9)+Math.sin(T*1.3+i)*2;V.globalAlpha=A_*(.5-.45*d)*(.6+.4*Math.sin(T*2+i*1.7));V.fillStyle='#ffc873';V.fillRect(Math.round(x),Math.round(wl+2+d*h*.075),2+(i%4)*2,1)}
  for(let i=0;i<60;i++){const q=(i*.7548)%1,d=(i*29%47)/47;V.globalAlpha=A_*.3*(1-d);V.fillStyle='#9fc0d4';const x=((q*w-T*(3+d*7))%(w+30)+w+30)%(w+30)-15;V.fillRect(Math.round(x),Math.round(wl+1+d*h*.05),6+(i%5)*4,1)}
  /* drifting mist along the horizon, and slow bubbles rising past the ice */
  for(let i=0;i<4;i++){const x=((i*w*.37+T*(4+i*1.7))%(w*1.6))-w*.4,y=wl-6-i*3,g=V.createLinearGradient(x,0,x+w*.5,0);g.addColorStop(0,'rgba(170,196,216,0)');g.addColorStop(.5,'rgba(170,196,216,.13)');g.addColorStop(1,'rgba(170,196,216,0)');V.globalAlpha=A_;V.fillStyle=g;V.fillRect(x,y,w*.5,7+i*2)}
  if(!calm)for(let i=0;i<18;i++){const p=((T*.018*(1+i%4*.4)+i*.137)%1),x=w*(.3+((i*.391)%1)*.65)+Math.sin(T+i)*3;V.globalAlpha=A_*.35*Math.sin(p*Math.PI);V.fillStyle='#8fc4cc';V.fillRect(Math.round(x),Math.round(h*.8-p*(h*.8-wl-8)),i%3?1:2,i%3?1:2)}
  /* once in a while the ice catches the light */
  const fl=calm?0:Math.max(0,Math.sin(T*.42-1.2))**10;if(fl>.02){V.globalAlpha=A_*fl*.5;V.fillStyle='#ffffff';for(let i=0;i<9;i++){const x=Math.round(this.pk-this.R0*(.36-i*.045)),y=this.top[x];if(y<wl)V.fillRect(x,Math.round(y),i%2?2:1,2)}}
  /* the dark closes in at the corners */
  V.globalAlpha=A_;const v=V.createRadialGradient(w*.5,wl,Math.min(w,h)*.35,w*.5,wl,Math.max(w,h)*.78);v.addColorStop(0,'rgba(0,2,8,0)');v.addColorStop(1,'rgba(0,2,8,.62)');V.fillStyle=v;V.fillRect(0,0,w,h);V.restore()}};

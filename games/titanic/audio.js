/* SOUND. Music and effects are files in snd/ (made with ElevenLabs). Speech blips and footsteps are made in the browser. */
const Snd={ac:null,sv:1,mv:1,mood:'day',now:'',want:'',buf:{},amb:{},
 FX:{door:.5,note:.35,service:.4,bell:.35,bell3:.8,horn:.55,crash:1,rocket:.6,groan:.6,fly:.9},
 AMB:{wind:19,tick:10,sea:20,engine:16,boiler:18,dining:20,inside:20,crowd:20,flood:18,morse:14},
 init(){if(this.ac){this.ac.resume();return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const a=this.ac=new C();const G=v=>{const g=a.createGain();g.gain.value=v;return g};
  this.out=G(1);this.out.connect(a.destination);this.sfx=G(this.sv**2);this.sfx.connect(this.out);this.mus=G(this.mv**2);this.mus.connect(this.out);this.duck=G(1);this.duck.connect(this.mus);this.am=G(1);this.am.connect(this.sfx);this.players();
  const n=a.createBuffer(1,a.sampleRate,a.sampleRate),d=n.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=(l+.04*(Math.random()*2-1))/1.04;d[i]=l*9}this.noise=n;
  (async()=>{const get=async k=>{try{const r=await fetch('snd/'+k+'.mp3');if(!r.ok)return;const b=await r.arrayBuffer();this.buf[k]=await new Promise((y,x)=>a.decodeAudioData(b,y,x))}catch(e){}};await Promise.all(['a_wind','a_tick','f_fly','f_horn'].map(get));for(const k of[...Object.keys(this.FX).map(k=>'f_'+k),...Object.keys(this.AMB).map(k=>'a_'+k)])if(!this.buf[k])await get(k)})()},
 /* two volumes, 0 to 1, each with its own slider: v is squared because ears hear loudness that way */
 setSound(v){this.sv=v;if(this.ac)this.sfx.gain.setTargetAtTime(v*v,this.ac.currentTime,.05);this.keep()},
 setMusic(v){this.mv=v;if(this.ac)this.mus.gain.setTargetAtTime(v*v,this.ac.currentTime,.05);this.keep()},
 hush(q){if(this.ac)this.out.gain.setTargetAtTime(q?0:1,this.ac.currentTime,.1)},
 keep(){try{localStorage.setItem('titanic-sound',JSON.stringify([this.mv,this.sv]))}catch(e){}},
 tone(f,t,d,type,v){const a=this.ac;if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(this.sfx);o.start(t);o.stop(t+d+.02)},
 blip(p){if(this.ac)this.tone(p*(.9+Math.random()*.24),this.ac.currentTime,.055,'square',.03)},
 step(){const a=this.ac;if(!a)return;const s=a.createBufferSource(),q=a.createBiquadFilter(),g=a.createGain(),t=a.currentTime;s.buffer=this.noise;q.type='lowpass';q.frequency.value=420+Math.random()*160;g.gain.setValueAtTime(.1,t);g.gain.exponentialRampToValueAtTime(.0001,t+.06);s.connect(q).connect(g).connect(this.sfx);s.start(t,Math.random()*.8);s.stop(t+.07)},
 fx(n,v=1){if(!this.ac)return;if(n==='step')return this.step();if(n==='alarm')n='bell3';const b=this.buf['f_'+n];if(!b)return;const s=this.ac.createBufferSource(),g=this.ac.createGain();s.buffer=b;g.gain.value=(this.FX[n]||.5)*v;s.connect(g).connect(this.sfx);s.start()},
 /* music: two players, both started by the first tap so phones let them play later. Each tune is fetched whole
    (some hosts do not send files in the pieces iPhones ask for) and cross-faded from one player to the other. */
 QUIET:'data:audio/wav;base64,UklGRjQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YRAAAACAgICAgICAgICAgICAgICA',pos:{},urls:{},
 players(){this.pool=[0,1].map(()=>{const e=new Audio(this.QUIET),g=this.ac.createGain();g.gain.value=0;this.ac.createMediaElementSource(e).connect(g).connect(this.duck);const p=e.play();if(p)p.catch(()=>{});return{e,g,k:''}});this.cur=this.pool[0]},
 url(n){return this.urls[n]||(this.urls[n]=fetch('snd/m_'+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>URL.createObjectURL(b)).catch(()=>{delete this.urls[n];return'snd/m_'+n+'.mp3'}))},
 play(n){if(!this.ac||n===this.now)return;const a=this.ac,t=a.currentTime,o=this.cur,k=o.k;o.g.gain.cancelScheduledValues(t);o.g.gain.setTargetAtTime(0,t,.7);if(k)setTimeout(()=>{if(this.cur!==o&&o.k===k||!this.now&&o.k===k){this.pos[k]=o.e.currentTime;o.e.pause();o.k=''}},4000);this.now=n;if(!n)return;
  const T=this.cur=this.pool[o===this.pool[0]?1:0],e=T.e;if(T.k)this.pos[T.k]=e.currentTime;T.k=n;T.g.gain.cancelScheduledValues(t);T.g.gain.setTargetAtTime(0,t,.05);
  this.url(n).then(u=>{if(this.now!==n||this.cur!==T)return;const go=()=>{const p=e.play();if(p)p.catch(()=>{})};e.loop=!['gone','dawn'].includes(n);e.onerror=()=>{if(this.cur===T&&T.k===n&&u.startsWith('blob:')){u='snd/m_'+n+'.mp3';e.src=u;go()}};const at=['sink','gone','dawn','title','dread'].includes(n)?0:this.pos[n]||0;e.onloadedmetadata=()=>{if(at&&T.k===n)e.currentTime=at};e.src=u;if(!document.hidden)go();const c=a.currentTime;T.g.gain.cancelScheduledValues(c);T.g.gain.setTargetAtTime({sink:.8,gone:.85,dawn:.85,title:.8,dread:.9,third:.5,below:.45}[n]||.55,c+.1,.9)})},
 /* ambience: seamless loops, each faded towards the level asked for */
 scape(want,talking){const a=this.ac;if(!a)return;const t=a.currentTime;this.duck.gain.setTargetAtTime(talking?.55:1,t,.3);for(const k in this.AMB){const v=want[k]||0;let L=this.amb[k];if(!L){if(!v||!this.buf['a_'+k])continue;const s=a.createBufferSource(),g=a.createGain();s.buffer=this.buf['a_'+k];s.loop=true;s.loopStart=.2;s.loopEnd=Math.min(.2+this.AMB[k],s.buffer.duration-.02);g.gain.value=0;s.connect(g).connect(this.am);s.start(0,.2+Math.random()*4);L=this.amb[k]={s,g,v:-1}}if(L.v!==v){L.v=v;L.g.gain.setTargetAtTime(v,t,.5)}}}
};
document.addEventListener('visibilitychange',()=>{if(Snd.ac){if(document.hidden)Snd.ac.suspend();else Snd.ac.resume()}const T=Snd.now&&Snd.cur;if(T){if(document.hidden)T.e.pause();else{const p=T.e.play();if(p)p.catch(()=>{})}}});

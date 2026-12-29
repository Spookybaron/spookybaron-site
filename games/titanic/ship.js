/* SHIP DATA. 1 unit = 1 pixel = 5 cm. x runs from stern (0) to bow (5381). H = floor height above the keel. */
const SHIP=5381,KEEL=1066,WATER=KEEL-211;
const DECKS=['Boat deck','A deck','B deck','C deck','D deck','E deck','F deck','G deck','Orlop deck','Tank top',"Crow's nest"];
const H=[564,506,451,396,332,277,225,176,127,32,750];
const FY=d=>KEEL-H[d];
const SEGS=[[[1150,4256]],[[1150,4256]],[[0,640],[961,4314],[4619,5370]],[[50,5340]],[[100,5290]],[[185,5270]],[[340,5200]],[[460,1470],[4200,5130]],[[560,930],[4205,5060]],[[600,4720]],[[4540,4590]]];
/* deck, from, to, name, kind, open (1 = walk straight through, 0 = behind a door) */
const PLAN=[
[0,4139,4251,'Bridge','bridge'],[0,3935,4130,"Officers' quarters",'cabin1'],[0,3651,3774,'Wireless room','wireless'],[0,3304,3447,'Gymnasium','gym'],
[1,3897,4247,'First-class cabins','cabin1'],[1,3600,3805,'First-class cabins','cabin1'],[1,3232,3437,'Reading and writing room','library'],[1,2531,3056,'First-class lounge','lounge'],[1,1812,2031,'First-class smoking room','smoke'],[1,1202,1692,'Palm court','palm',1],
[2,3897,4283,'First-class suites','cabin1'],[2,3600,3805,'First-class suites','cabin1'],[2,3232,3437,'First-class suites','cabin1'],[2,2531,3108,'First-class suites','cabin1'],[2,2198,2395,'First-class suites','cabin1'],[2,1812,2031,'À la carte restaurant','dine1'],[2,1465,1703,'Café Parisien','palm'],[2,994,1259,'Second-class smoking room','smoke'],
[3,5000,5200,"Firemen's mess",'mess'],[3,4790,4990,"Seamen's mess",'mess'],[3,3897,4274,'First-class cabins','cabin1'],[3,3600,3805,'First-class cabins','cabin1'],[3,3232,3437,"Purser's office",'office'],[3,2531,3108,'First-class cabins','cabin1'],[3,2198,2395,'First-class cabins','cabin1'],[3,1408,1692,'Second-class library','library'],[3,370,590,'Third-class general room','mess',1],[3,100,340,'Third-class smoking room','smoke'],
[4,4790,5180,"Firemen's berths",'bunk'],[4,4314,4620,'Third-class open space','plain3',1],[4,3897,4292,'First-class cabins','cabin1'],[4,3672,3815,'First-class cabins','cabin1'],[4,3140,3658,'Reception room','reception',1],[4,2416,3132,'First-class dining saloon','dine1',1],[4,2187,2406,'Pantry','galley'],[4,1895,2177,'Galley','galley'],[4,1408,1882,'Second-class dining saloon','dine2',1],[4,690,1259,'Second-class cabins','cabin2'],[4,150,460,'Third-class cabins','cabin3'],
[5,4870,5200,"Trimmers' berths",'bunk'],[5,4400,4620,"Seamen's berths",'bunk'],[5,3998,4292,"Stewards' quarters",'bunk'],[5,3600,3805,'First-class cabins','cabin1'],[5,3232,3365,'First-class cabins','cabin1'],[5,2563,3098,"Stewards' quarters",'bunk'],[5,1802,1968,"Engineers' mess",'mess'],[5,620,1259,'Second-class cabins','cabin2'],[5,215,460,'Third-class cabins','cabin3'],
[6,4790,5130,"Firemen's berths",'bunk'],[6,3998,4620,'Third-class cabins','cabin3'],[6,3600,3805,'Swimming pool','pool'],[6,3232,3370,'Turkish baths','turk'],[6,2552,3119,'Third-class dining saloon','dine3',1],[6,2031,2323,"Engineers' cabins",'cabin2'],[6,620,1259,'Second-class cabins','cabin2'],[6,365,470,'Third-class cabins','cabin3'],
[7,4910,5085,"Firemen's berths",'bunk'],[7,4775,4900,'Third-class cabins','cabin3'],[7,4400,4640,'Post office','post'],[7,4205,4390,'Squash court','squash'],[7,960,1290,'Food stores','store'],[7,570,870,'Third-class cabins','cabin3'],
[8,4910,5050,'Cargo hold 1','cargo',1],[8,4775,4900,'Baggage room','cargo'],[8,4400,4640,'Mail room','post'],[8,4210,4390,'Cargo hold 3','cargo',1],[8,570,870,'Refrigerated cargo','cargo',1],
/* tank top: the real distances between the watertight walls, from the 1912 description of the ship */
[9,4198,4715,"Firemen's tunnel",'tunnel',1],[9,3868,4193,'Boiler room 6','boiler',1],[9,3521,3864,'Boiler room 5','boiler',1],[9,3173,3517,'Boiler room 4','boiler',1],[9,2826,3169,'Boiler room 3','boiler',1],[9,2460,2822,'Boiler room 2','boiler',1],[9,2247,2456,'Boiler room 1','boiler',1],[9,1826,2243,'Reciprocating engine room','engine',1],[9,1479,1822,'Turbine room','turbine',1],[9,1095,1475,'Electric engine room','dynamo',1],[9,605,1091,'Shaft tunnels','tunnel',1]];
const STAIRS=[
{x:3518,s:[0,1,2,3,4,5,6],k:'grand',n:'Grand Staircase'},{x:2114,s:[1,2,3],k:'grand',n:'Aft Grand Staircase'},{x:1340,s:[0,2,3,4,5,6,7],k:'stair',n:'Second-class stairs'},{x:520,s:[3,4,5,6,7],k:'stair',n:'Third-class stairs'},{x:4740,s:[3,4,5,6,7,8],k:'stair',n:'Crew stairs'},{x:4670,s:[4,5,6,7,9],k:'ladder',n:"Firemen's spiral stairs"},
{x:4635,s:[2,3],k:'ladder',n:'Forecastle ladder'},{x:4300,s:[2,3],k:'ladder',n:'Well deck ladder'},{x:618,s:[2,3],k:'ladder',n:'Poop ladder'},{x:981,s:[2,3],k:'ladder',n:'Well deck ladder'},{x:3973,s:[5,9],k:'ladder',n:'Boiler room 6 ladder'},{x:3396,s:[5,9],k:'ladder',n:'Boiler room 4 ladder'},{x:2526,s:[5,9],k:'ladder',n:'Boiler room 2 ladder'},{x:2000,s:[5,9],k:'ladder',n:'Engine room ladder'},{x:900,s:[7,8,9],k:'ladder',n:'Stores ladder'},{x:4560,s:[3,10],k:'ladder',n:'Foremast ladder'}];
STAIRS.forEach(s=>s.s.sort((a,b)=>H[b]-H[a]));
/* Flights zigzag: even ones rise towards the bow, odd ones back towards the stern. */
const halfW=s=>s.k==='ladder'?0:s.k==='grand'?44:28;
const flight=(s,i)=>{const w=halfW(s)*(i%2?-1:1),lo=s.s[i+1],hi=s.s[i];return{xb:s.x-w,yb:FY(lo),xt:s.x+w,yt:FY(hi),n:Math.round((H[hi]-H[lo])/5)}};
const legs=(s,from,to)=>{const a=s.s.indexOf(from),b=s.s.indexOf(to),L=[];if(b<a)for(let i=a-1;i>=b;i--)L.push({...flight(s,i),up:1});else for(let i=a;i<b;i++)L.push({...flight(s,i),up:0});return L};
const foot=(s,from,to)=>{const l=legs(s,from,to)[0];return l.up?l.xb:l.xt};
const FUN=[3866,3171,2458,1760];
const ROOMS=[];
for(const [d,a,b,n,k,o] of PLAN){const cell=/cabin/.test(k)?125:k==='bunk'?165:0,c=!o&&cell?Math.max(1,Math.round((b-a)/cell)):1,w=(b-a)/c;
 for(let i=0;i<c;i++)ROOMS.push({d,a:Math.round(a+i*w),b:Math.round(a+(i+1)*w)-(c>1?2:0),n,k,o:!!o,al:0})}
ROOMS.forEach(r=>r.door=Math.round((r.a+r.b)/2));
const NAMES=[...new Set(ROOMS.map(r=>r.d+'|'+r.n))].concat("10|Crow's nest");
const segOf=(d,x)=>SEGS[d].findIndex(s=>x>=s[0]&&x<=s[1]);
const roomAt=(d,x)=>ROOMS.find(r=>r.d===d&&x>=r.a&&x<=r.b);
const ceil=(d,x)=>{let h=1e9;for(let e=0;e<10;e++)if(H[e]>H[d]&&H[e]<h&&segOf(e,x)>=0)h=H[e];return h>1e8?58:h-H[d]-5};

/* ROUTE FINDING: shortest way along decks and stairs */
function route(from,to){
 const N=[{d:from.d,x:from.x},{d:to.d,x:to.x}];STAIRS.forEach((s,i)=>s.s.forEach(d=>N.push({d,x:s.x,s:i})));
 const dist=N.map(()=>1e9),prev=N.map(()=>-1),done=N.map(()=>0);dist[0]=0;
 for(;;){let u=-1;N.forEach((n,i)=>{if(!done[i]&&dist[i]<1e9&&(u<0||dist[i]<dist[u]))u=i});if(u<0||u===1)break;done[u]=1;
  N.forEach((n,v)=>{let c=1e9;const a=N[u];if(n.d===a.d&&segOf(n.d,n.x)===segOf(a.d,a.x))c=Math.abs(n.x-a.x);else if(n.s!==undefined&&n.s===a.s)c=Math.abs(H[n.d]-H[a.d])*1.6+10;if(dist[u]+c<dist[v]){dist[v]=dist[u]+c;prev[v]=u}})}
 if(dist[1]>=1e9)return null;const p=[];for(let i=1;i>0;i=prev[i])p.unshift({...N[i]});
 for(let i=1;i<p.length-1;)if(p[i].s!==undefined&&p[i-1].s===p[i].s&&p[i+1].s===p[i].s)p.splice(i,1);else i++;
 for(let i=0;i<p.length-1;i++)if(p[i].s!==undefined&&p[i].s===p[i+1].s)p[i].x=foot(STAIRS[p[i].s],p[i].d,p[i+1].d);
 p.len=dist[1];return p}


/* SHIP DATA. 1 unit = 1 pixel = 5 cm. x runs from stern (0) to bow (5381). H = floor height above the keel. */
const SHIP=5381,KEEL=1066,WATER=KEEL-211;
const DECKS=['Boat deck','A deck','B deck','C deck','D deck','E deck','F deck','G deck','Orlop deck','Tank top',"Crow's nest"];
const H=[564,506,451,396,332,277,225,176,127,32,750];
const FY=d=>KEEL-H[d];
const SEGS=[[[1150,4256]],[[1150,4256]],[[0,640],[872,4314],[4619,5370]],[[50,5340]],[[100,5290]],[[185,5270]],[[340,5200]],[[460,1470],[4200,5130]],[[560,1470],[4205,5060]],[[600,4720]],[[4540,4590]]];
/* deck, from, to, name, kind, open (1 = walk straight through, 0 = behind a door).
   Positions are read off the builders' plans printed in The Shipbuilder in 1911. Rooms that lay side by side across the ship are slid apart, because this view has no depth. */
const PLAN=[
[0,4030,4210,'Bridge','bridge'],[0,3775,4000,"Officers' quarters",'cabin1'],[0,3640,3763,'Wireless room','wireless'],[0,3512,3630,"Officers' quarters",'cabin1'],[0,3030,3290,'Gymnasium','gym'],
[1,3912,4166,'First-class cabins','cabin1'],[1,3512,3820,'First-class cabins','cabin1'],[1,2865,3103,'Reading and writing room','library'],[1,2500,2856,'First-class lounge','lounge'],[1,1512,1899,'First-class smoking room','smoke'],[1,1312,1503,'Palm court','palm',1],
[2,3912,4238,'First-class suites','cabin1'],[2,3512,3820,'First-class suites','cabin1'],[2,3215,3312,'First-class suites','cabin1'],[2,2504,3123,'First-class suites','cabin1'],[2,2070,2410,'First-class suites','cabin1'],[2,1724,1890,'Café Parisien','palm'],[2,1440,1716,'À la carte restaurant','dine1'],[2,1102,1319,'Second-class smoking room','smoke'],
[3,4932,5110,"Seamen's mess",'mess'],[3,4782,4925,"Firemen's mess",'mess'],[3,3912,4285,'First-class cabins','cabin1'],[3,3512,3820,'First-class cabins','cabin1'],[3,3215,3380,"Purser's office",'office'],[3,2504,3123,'First-class cabins','cabin1'],[3,2066,2412,'First-class cabins','cabin1'],[3,1804,1936,'First-class cabins','cabin1'],[3,1513,1716,'First-class cabins','cabin1'],[3,1068,1325,'Second-class library','library'],[3,337,558,'Third-class general room','mess',1],[3,110,328,'Third-class smoking room','smoke'],
[4,4854,5179,"Firemen's berths",'bunk'],[4,4306,4655,'Third-class open space','plain3',1],[4,3912,4298,'First-class cabins','cabin1'],[4,3660,3820,'First-class cabins','cabin1'],[4,3142,3619,'Reception room','reception',1],[4,2447,3138,'First-class dining saloon','dine1',1],[4,2100,2443,'Pantry','galley'],[4,1826,2096,'Galley','galley'],[4,1051,1489,'Second-class dining saloon','dine2',1],[4,604,928,'Second-class cabins','cabin2'],[4,188,428,'Third-class cabins','cabin3'],
[5,4860,5182,"Trimmers' berths",'bunk'],[5,4500,4655,"Seamen's berths",'bunk'],[5,3912,4299,'First-class cabins','cabin1'],[5,3512,3712,"Stewards' quarters",'bunk'],[5,3217,3380,'First-class cabins','cabin1'],[5,3021,3125,'First-class cabins','cabin1'],[5,2506,3018,"Stewards' quarters",'bunk'],[5,1945,2120,"Engineers' mess",'mess'],[5,1002,1358,'Second-class cabins','cabin2'],[5,752,928,'Second-class cabins','cabin2'],[5,560,746,'Third-class cabins','cabin3'],[5,309,480,'Third-class cabins','cabin3'],
[6,4924,5097,"Firemen's berths",'bunk'],[6,3912,4200,'Third-class cabins','cabin3'],[6,4405,4655,'Third-class cabins','cabin3'],[6,3640,3822,'Swimming pool','pool'],[6,3217,3380,'Turkish baths','turk'],[6,2502,3125,'Third-class dining saloon','dine3',1],[6,2300,2412,'Third-class galley','galley'],[6,1850,2245,"Engineers' cabins",'cabin2'],[6,1442,1716,'Second-class cabins','cabin2'],[6,1084,1358,'Second-class cabins','cabin2'],[6,1002,1078,'Second-class cabins','cabin2'],[6,560,928,'Third-class cabins','cabin3'],[6,352,480,'Third-class cabins','cabin3'],
[7,4852,5102,"Firemen's berths",'bunk'],[7,4512,4655,'Third-class cabins','cabin3'],[7,4336,4504,'Squash court','squash'],[7,4206,4330,'Post office','post'],[7,1096,1360,'Food stores','store'],[7,1002,1090,'Second-class cabins','cabin2'],[7,800,888,'Second-class cabins','cabin2'],[7,560,790,'Third-class cabins','cabin3'],
[8,4830,5055,'Cargo hold 1','cargo',1],[8,4512,4655,'Cargo hold 2','cargo',1],[8,4368,4506,'Baggage room','cargo'],[8,4212,4360,'Mail room','post'],[8,1104,1466,'Cold stores','store'],[8,785,1092,'Refrigerated cargo','cargo',1],
/* tank top: the real distances between the watertight walls, from the 1912 description of the ship */
[9,4198,4715,"Firemen's tunnel",'tunnel',1],[9,3868,4193,'Boiler room 6','boiler',1],[9,3521,3864,'Boiler room 5','boiler',1],[9,3173,3517,'Boiler room 4','boiler',1],[9,2826,3169,'Boiler room 3','boiler',1],[9,2460,2822,'Boiler room 2','boiler',1],[9,2247,2456,'Boiler room 1','boiler',1],[9,1826,2243,'Reciprocating engine room','engine',1],[9,1479,1822,'Turbine room','turbine',1],[9,1095,1475,'Electric engine room','dynamo',1],[9,605,1091,'Shaft tunnels','tunnel',1]];
const STAIRS=[
{x:3445,s:[0,1,2,3,4,5,6],k:'grand',n:'Grand Staircase'},{x:2000,s:[1,2,3],k:'grand',n:'Aft Grand Staircase'},{x:1400,s:[0,2,3,4,5,6,7],k:'stair',n:'Second-class stairs'},{x:965,s:[2,3,4,5,6,7],k:'stair',n:'Aft second-class stairs'},{x:520,s:[3,4,5,6,7],k:'stair',n:'Third-class stairs'},{x:4740,s:[3,4,5,6,7,8],k:'stair',n:'Crew stairs'},{x:4670,s:[4,5,6,7,9],k:'ladder',n:"Firemen's spiral stairs"},
{x:4635,s:[2,3],k:'ladder',n:'Forecastle ladder'},{x:4300,s:[2,3],k:'ladder',n:'Well deck ladder'},{x:618,s:[2,3],k:'ladder',n:'Poop ladder'},{x:884,s:[2,3],k:'ladder',n:'Well deck ladder'},{x:3892,s:[5,9],k:'ladder',n:'Boiler room 6 ladder'},{x:3197,s:[5,9],k:'ladder',n:'Boiler room 4 ladder'},{x:2484,s:[5,9],k:'ladder',n:'Boiler room 2 ladder'},{x:1838,s:[5,9],k:'ladder',n:'Engine room ladder'},{x:900,s:[7,8,9],k:'ladder',n:'Stores ladder'},{x:4560,s:[3,10],k:'ladder',n:'Foremast ladder'}];
STAIRS.forEach(s=>s.s.sort((a,b)=>H[b]-H[a]));
/* Flights zigzag: even ones rise towards the bow, odd ones back towards the stern. */
const halfW=s=>s.k==='ladder'?0:s.k==='grand'?44:28;
const flight=(s,i)=>{const w=halfW(s)*(i%2?-1:1),lo=s.s[i+1],hi=s.s[i];return{xb:s.x-w,yb:FY(lo),xt:s.x+w,yt:FY(hi),n:Math.round((H[hi]-H[lo])/5)}};
const legs=(s,from,to)=>{const a=s.s.indexOf(from),b=s.s.indexOf(to),L=[];if(b<a)for(let i=a-1;i>=b;i--)L.push({...flight(s,i),up:1});else for(let i=a;i<b;i++)L.push({...flight(s,i),up:0});return L};
/* true where a staircase stands inside an open room, so no furniture goes there */
const stairIn=(d,x,m=22)=>STAIRS.some(s=>s.s.includes(d)&&Math.abs(s.x-x)<halfW(s)+m);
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


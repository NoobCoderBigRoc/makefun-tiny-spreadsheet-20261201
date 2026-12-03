import*as fs from'fs'
let{env:e}=process,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output',M=Math,cl
let R='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split` `,E=n=>{throw{e:R[n]}},isN=v=>typeof v=='number'
let N=v=>{if(v?.e)throw v;if(isN(v))return v;if(v==null)return 0;if(typeof v=='boolean')return+v;let m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%)?\s*$/i.exec(v);if(!m)E(1);return m[2]?+m[1]/100:+m[1]}
let X=v=>{if(v?.e)throw v;if(typeof v=='string')return v;if(v==null)return'';if(v===!0)return'TRUE';if(v===!1)return'FALSE';return v?String(+v.toPrecision(15)):'0'}
let Y=v=>{if(typeof v=='boolean')return v;if(v?.e)throw v;if(v==null)return!1;if(isN(v))return!!v;if(/^true$/i.test(v))return!0;if(/^false$/i.test(v))return!1;E(1)}
let fin=x=>isFinite(x)?x:E(5),rk=v=>isN(v)?0:typeof v=='string'?1:2
let ord=(a,b)=>{let z=v=>isN(v)?0:typeof v=='string'?'':!1;if(a==null)a=b==null?0:z(b);if(b==null)b=z(a);let x=rk(a),y=rk(b);if(x-y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)}
let rc=n=>n[0]=='q'&&n.slice(1)
let cs=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o}
let tr=n=>M.trunc(N(ev(n)))
let lk=(v,L,t)=>{let f=-1,z=rk(v);for(let k=0;k<L.length;k++){let x=L[k];if(x==null||x?.e||rk(x)!=z)continue;let o=ord(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f}
let agg=(as,f)=>{let o=[];for(let a of as){let q=rc(a);if(q)for(let v of cs(q)){if(v?.e)throw v;if(isN(v))o.push(v)}else o.push(N(ev(a)))}return f(o)}
let sm=x=>x.reduce((a,b)=>a+b,0),ar=(a,n,m)=>{if(a.length<n||a.length>m)E(1)}
let lr=(as,d)=>{ar(as,1,2);let t=X(ev(as[0])),n=as[1]?tr(as[1]):1;if(n<0)E(1);return d?t.slice(0,n):n?t.slice(-n):''}
let EP=Date.UTC(1899,11,30)
let dt=as=>{ar(as,3,3);let y=tr(as[0]),m=tr(as[1]),d=tr(as[2]);if(y<1900||y>9999)E(5);let s=M.round((Date.UTC(y,m-1,d)-EP)/864e5);return s<61||s>2958465?E(5):s}
let pt=(as,k)=>{ar(as,1,1);let n=M.floor(N(ev(as[0])));if(n<61||n>2958465)E(5);let t=new Date(EP+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
let F={
SUM:as=>fin(agg(as,sm)),
AVERAGE:as=>agg(as,x=>x.length?fin(sm(x)/x.length):E(0)),
MIN:as=>agg(as,x=>x.length?x.reduce((m,v)=>v<m?v:m):0),
MAX:as=>agg(as,x=>x.length?x.reduce((m,v)=>v>m?v:m):0),
COUNT:as=>{let n=0;for(let a of as){let q=rc(a);if(q)for(let v of cs(q))isN(v)&&n++;else try{let v=ev(a);if(isN(v)||typeof v=='boolean')n++;else if(typeof v=='string')N(v),n++}catch(e){if(e?.e==null)throw e}}return n},
IF:as=>{ar(as,2,3);return Y(ev(as[0]))?ev(as[1]):as[2]?ev(as[2]):!1},
VLOOKUP:as=>{ar(as,3,4);let v=ev(as[0]);if(v?.e)throw v;if(v==null)E(4);let q=rc(as[1]);if(!q)E(1);let c=tr(as[2]);if(c<1)E(1);if(c>q[2]-q[0]+1)E(2);let k=lk(v,cs([q[0],q[1],q[0],q[3]]),as[3]?+Y(ev(as[3])):1);return k<0?E(4):cv(q[0]+c-1,q[1]+k)},
INDEX:as=>{ar(as,2,3);let q=rc(as[0]);if(!q)E(1);let r=tr(as[1]),w=1;if(as[2])w=tr(as[2]);else if(q[1]==q[3]&&q[2]>q[0])w=r,r=1;if(r<1||w<1)E(1);if(r>q[3]-q[1]+1||w>q[2]-q[0]+1)E(2);return cv(q[0]+w-1,q[1]+r-1)},
MATCH:as=>{ar(as,2,3);let v=ev(as[0]);if(v?.e)throw v;if(v==null)E(4);let q=rc(as[1]);if(!q)E(1);let t=as[2]?M.sign(tr(as[2])):1;if(q[1]!=q[3]&&q[0]!=q[2])E(4);let k=lk(v,cs(q),t);return k<0?E(4):k+1},
CONCAT:as=>{let s='';for(let a of as){let q=rc(a);for(let v of q?cs(q):[ev(a)])s+=X(v)}return s},
LEFT:as=>lr(as,1),RIGHT:as=>lr(as,0),
LEN:as=>as.length==1?X(ev(as[0])).length:E(1),
DATE:dt,YEAR:as=>pt(as,0),MONTH:as=>pt(as,1),DAY:as=>pt(as,2)
}
function ev(n){let k=n[0],o=n[1];if(k=='l')return o;if(k=='q'){if(o-n[3]||n[2]-n[4])E(1);let v=cv(o,n[2]);if(v?.e)throw v;return v}if(k=='w')E(3);if(k=='n'){if(o=='+')return ev(n[2]);let x=N(ev(n[2]));return x?-x:0}if(k=='p')return N(ev(o))/100;if(k=='f')return(F[o]||(()=>E(3)))(n[2]);if(o=='&')return X(ev(n[2]))+X(ev(n[3]));if('+-*/^'.includes(o)){let x=N(ev(n[2])),y=N(ev(n[3]));return o=='+'?fin(x+y):o=='-'?fin(x-y):o=='*'?fin(x*y):o=='/'?y?fin(x/y):E(0):!x&&!y?E(5):!x&&y<0?E(0):(x=M.pow(x,y),x==x?fin(x):E(5))}let a=ev(n[2]),b=ev(n[3]),d=ord(a,b);return o=='='?!d:o=='<>'?!!d:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}
function cv(c,r){let x=cl[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.cc)return{e:R[6]};if(x.d)return x.v;x.d=1;try{x.v=ev(x.a)??0}catch(e){if(e?.e==null)throw e;x.v=e}return x.v}
let RE=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
function parse(s){let ts=[],m,i=0;RE.lastIndex=0;while(RE.lastIndex<s.length&&(m=RE.exec(s)))ts.push(m);let op=v=>ts[i]?.[5]==v,bin=(nx,os)=>()=>{let a=nx();while(ts[i]&&os.includes(ts[i][5]))a=['b',ts[i++][5],a,nx()];return a},prim=()=>{let t=ts[i++];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];if(t[3]){let p=t[3].replaceAll('$','').split(':').map(x=>[x.charCodeAt(0)-64,+x.slice(1)]),a=p[0],b=p[1]||a;return['q',M.min(a[0],b[0]),M.min(a[1],b[1]),M.max(a[0],b[0]),M.max(a[1],b[1])]}if(t[4]){let w=t[4].toUpperCase();if(!op('('))return w=='TRUE'?['l',!0]:w=='FALSE'?['l',!1]:['w',w];let as=[];for(i++;!op(')');op(',')&&i++)as.push(cmp());i++;return['f',w,as]}let e=cmp();i++;return e},un=()=>op('-')||op('+')?['n',ts[i++][5],un()]:prim(),pct=()=>{let a=un();while(op('%'))i++,a=['p',a];return a},cmp=bin(bin(bin(bin(bin(pct,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return cmp()}
function walk(n,f){let k=n[0];if(k=='q')f(n);else if(k=='b')walk(n[2],f),walk(n[3],f);else if(k=='n')walk(n[2],f);else if(k=='p')walk(n[1],f);else if(k=='f')for(let a of n[2])walk(a,f)}
function book(tx){cl=[];let fm=[];for(let line of tx.split('\n')){if(!line)continue;let t=line.indexOf('\t'),s=line.slice(t+1),x={c:line.charCodeAt(0)-64,r:+line.slice(1,t),f:s[0]=='='};if(x.f)x.a=parse(s.slice(1)),fm.push(x);else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cl[x.r*32+x.c]=x}for(let f of fm){f.u=[];walk(f.a,n=>{for(let g of fm)g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4]&&f.u.push(g)})}for(let f of fm){let st=[...f.u],se=new Set;for(let g;g=st.pop();)if(g==f){f.cc=1;break}else se.has(g)||(se.add(g),st.push(...g.u))}let fo=v=>v?.e||(typeof v=='string'?JSON.stringify(v):v===!0?'TRUE':v===!1?'FALSE':v+'');return fm.map(x=>String.fromCharCode(64+x.c)+x.r+'\t'+fo(cv(x.c,x.r))+'\n').join('')}
for(let id of fs.readdirSync(I))fs.mkdirSync(O+'/'+id,{recursive:!0}),fs.writeFileSync(O+'/'+id+'/values.txt',book(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))

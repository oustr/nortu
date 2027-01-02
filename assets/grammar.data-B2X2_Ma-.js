import{r as T,j as u,S as J}from"./index-DSTqOSYZ.js";import{s as _,S as Z,G as Q,R as nn,a as tn}from"./GrammarRender-Br4Kb8fN.js";import{s as en}from"./Popover-m9CPKDVc.js";const R=64,F=40,on=18,sn=26,an=(n,t)=>n.length>=t.length&&t.every((e,o)=>n[o]===e),dn=(n,t,e=on,o=sn)=>{const s=[],a=new Map,y=(x,l,v)=>{const g=l.join("."),w=t[g]??{w:R,h:F};a.set(g,w.w),s[v]=Math.max(s[v]??0,w.h),x.subNodes.forEach((j,h)=>y(j,[...l,h],v+1))};y(n,[],0);const m=[];let c=0;for(let x=0;x<s.length;x+=1)m[x]=c,c+=s[x]+o;const d=[],i=new Map;let b=0;const f=(x,l,v)=>{var O;const g=l.join("."),w=a.get(g)??R,j=((O=t[g])==null?void 0:O.h)??F,h=x.subNodes.map(($,q)=>f($,[...l,q],v+1)),Y=h.length===0?(()=>{const $=b;return b+=w+e,$})():(h[0].x+h[0].width/2+h[h.length-1].x+h[h.length-1].width/2)/2-w/2,M={path:l,node:x,x:Y,y:m[v],width:w,height:j};return d.push(M),i.set(g,M),M};f(n,[],0);const z=new Map;for(const x of d){const l=z.get(x.path.length);l===void 0?z.set(x.path.length,[x]):l.push(x)}for(const x of[...z.keys()].sort((l,v)=>l-v)){const l=z.get(x);l.sort((v,g)=>v.x-g.x);for(let v=1;v<l.length;v+=1){const g=l[v-1],w=l[v],j=g.x+g.width+e-w.x;if(!(j<=0))for(const h of d)an(h.path,w.path)&&(h.x+=j)}}let p=0,A=0;for(const x of d)p=Math.min(p,x.x),A=Math.max(A,x.x+x.width);const k=p<0?-p:0;if(k>0)for(const x of d)x.x+=k;const S=[];for(const x of d){const l=x.x+x.width/2,v=x.y+x.height;x.node.subNodes.forEach((g,w)=>{const j=[...x.path,w].join("."),h=i.get(j);h!==void 0&&S.push({key:`${x.path.join(".")}>${j}`,d:`M ${l} ${v} V ${v+o/2} H ${h.x+h.width/2} V ${h.y}`})})}return{rows:d,edges:S,width:A+k,height:c-o}},yn=(n,t)=>{const e=Object.keys(t);return e.length!==Object.keys(n).length?!1:e.every(o=>{const s=n[o],a=t[o];return s!==void 0&&Math.abs(s.w-a.w)<.05&&Math.abs(s.h-a.h)<.05})},W=16,X=14,xn=20,cn=30,rn=({node:n})=>{const t=T.useRef(null),[e,o]=T.useState({}),s=T.useMemo(()=>dn(n,e,xn,cn),[n,e]);return T.useLayoutEffect(()=>{const a=t.current;if(a===null)return;const y=()=>{const c={};a.querySelectorAll("[data-synta-key]").forEach(d=>{c[d.dataset.syntaKey??""]={w:d.offsetWidth,h:d.offsetHeight}}),o(d=>yn(d,c)?d:c)};y();const m=new ResizeObserver(y);return a.querySelectorAll("[data-synta-key]").forEach(c=>m.observe(c)),()=>m.disconnect()},[n]),u.jsx(J,{role:"group","aria-label":"语法结构图",className:_.graph,options:{overflow:{y:"hidden"}},children:u.jsx("div",{className:_.graphPad,style:{width:s.width+W*2,height:s.height+X*2},children:u.jsxs("div",{ref:t,className:_.graphPlane,style:{left:W,top:X,width:s.width,height:s.height},children:[u.jsx("svg",{className:_.graphEdges,viewBox:`0 0 ${s.width} ${s.height}`,preserveAspectRatio:"none","aria-hidden":"true",children:s.edges.map(a=>u.jsx("path",{d:a.d,fill:"none",className:_.graphEdge},a.key))}),s.rows.map(a=>u.jsxs("div",{"data-synta-key":a.path.join("."),"data-core":a.node.isCore===!0?"true":void 0,className:_.syntaNode,style:{left:a.x,top:a.y},children:[a.node.isCore===!0&&u.jsx("span",{className:_.syntaCoreTag,children:"核心节点"}),a.node.nodeType!==void 0&&u.jsx("span",{className:_.syntaType,children:en(a.node.nodeType)}),u.jsx("span",{className:_.syntaText,children:u.jsx(Z,{node:a.node})}),a.node.meaning!==void 0&&u.jsx("span",{className:_.syntaMeaning,children:a.node.meaning})]},a.path.join(".")||"root"))]})})})},et=({doc:n,mobile:t=!1})=>u.jsx(Q.Provider,{value:t,children:u.jsx("article",{className:`${_.article} ${t?_.mobile:""}`.trim(),children:u.jsx("div",{className:_.doc,children:n.blocks.map((e,o)=>u.jsx("div",{className:_.block,children:e.type==="nortu"?u.jsx(nn,{tokens:e.data.tokens}):e.type==="syntanode"?u.jsx(rn,{node:e.data.node}):u.jsx(tn,{segments:e.data.segments})},o))})})}),vn=`#text ◣3138,4069,4288,-112,675◥（◣4069◥即◣3320◥的缩写），相当于◣4288,-112,675,1314,3138◥
#syntanode [v][这个问题很奇怪]
#syntanode.0 [o] ◣4369◥
#syntanode.1 [c] ◣4069◥
#syntanode.2 [n]
#syntanode.2.0 [o] ◣759◥
#syntanode.2.1 [n*] ◣3555◥
#text 相当于◣759,3555,1314,4369◥
#syntanode [v][全部搞定是不可能的]
#syntanode.0 [o] ◣4975◥
#syntanode.1 [c] ◣4069◥
#syntanode.2 [n]
#syntanode.2.0 [v]
#syntanode.2.0.0 [n] ◣3163◥
#syntanode.2.0.1 [v*] ◣2764◥
#text 相当于◣3163,2764,1314,4975◥
#syntanode [v][令人震惊的是ta居然逃了]
#syntanode.0 [o] ◣4912,3734◥
#syntanode.1 [c] ◣4069◥
#syntanode.2 [n]
#syntanode.2.0 [c] ◣933◥
#syntanode.2.1 [v] ◣2212,1314,1668,4636◥
#text 相当于◣2212,1314,1668,4636,3014,1314,4912,3734◥`,ln=`#text 从句整体放在后面，则在开头带一个◣1930◥（缩写◣933◥）：
#syntanode [v][我知道你知道]
#syntanode.0 [n] ◣4986◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [v*][知道你知道]
#syntanode.2.0 [v*] ◣3550◥
#syntanode.2.1 [n]
#syntanode.2.1.0 [c] ◣933◥
#syntanode.2.1.1 [v][你知道]
#syntanode.2.1.1.0 [n] ◣4633◥
#syntanode.2.1.1.1 [c] ◣1314◥
#syntanode.2.1.1.2 [v*] ◣3550◥
#text 从句整体放在前面，则在结尾带一个◣3014◥：
#syntanode [v][我知道你知道]
#syntanode.0 [n]
#syntanode.0.0 [v][你知道]
#syntanode.0.0.0 [n] ◣4633◥
#syntanode.0.0.1 [c] ◣1314◥
#syntanode.0.0.2 [v*] ◣3550◥
#syntanode.0.1 [c] ◣3014◥
#syntanode.1 [n] ◣4986◥
#syntanode.2 [c] ◣1314◥
#syntanode.3 [v*] ◣3550◥
#text 这种从句整体是◣4288◥（比如上面的◣1930,4633,1314,3550◥或◣4633,1314,3550,3014◥），或者特殊情况下（比如为了形容◣3138◥）而变成◣4778◥（比如下面的◣1930,4633,1314,759,2919,391,3603◥）
#syntanode [v][我很高兴你能理解这个句子]
#syntanode.0 [n] ◣4986◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [o]
#syntanode.2.0 [o*] ◣1706◥
#syntanode.2.1 [u]
#syntanode.2.1.0 [n]
#syntanode.2.1.0.0 [c] ◣933◥
#syntanode.2.1.0.1 [v] ◣4633,1314,759,2919,391,3603◥
#text 
#text 英语中“主语从句”对应到自由语：
#text 首先，在自由语里不一定是从句，有可能是◣2157◥结构（详见《自由语语法 — ◣2157◥》；后面也有可能有这种情况，后续不再赘述）：
#syntanode [v][the person you love loves you too]
#syntanode.0 [n]
#syntanode.0.0 [o][你所爱的]
#syntanode.0.0.0 [n] ◣4633◥
#syntanode.0.0.1 [c] ◣3771◥
#syntanode.0.0.2 [v] ◣184◥
#syntanode.0.1 [n*] ◣1◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [v*] ◣4633,184,2137◥
#text 而用从句的话，则大致是：
#text ◣"xxxx",3014,1314,4288,-111,675,-111,3138◥
#syntanode [v][“ta是否知道”，这一点这是未知的]
#syntanode.0 [n]
#syntanode.0.0 [v] ◣2212,1314,3550,656◥
#syntanode.0.1 [c] ◣3014◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [o] ◣3550,918,3024◥
#text ◣3138,4069,933,"xxxx"◥
#syntanode [v][“ta是否知道”，这一点这是未知的]
#syntanode.0 [o] ◣3550,918,3024◥
#syntanode.1 [c] ◣4069◥
#syntanode.2 [n]
#syntanode.2.0 [c] ◣933◥
#syntanode.2.1 [v] ◣2212,1314,3550,656◥
#text 
#text 英语中“宾语从句”对应到自由语：
#text ◣2120,1314,675,-111,3138,933,"xxxx"◥
#syntanode [v][我很疑惑为什么会这样]
#syntanode.0 [n] ◣4986◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [o]
#syntanode.2.0 [o*] ◣5282◥
#syntanode.2.1 [u]
#syntanode.2.1.0 [n]
#syntanode.2.1.0.0 [c] ◣933◥
#syntanode.2.1.0.1 [v][为什么会这样] ◣1155,5264◥
#syntanode [v][我希望你能来]
#syntanode.0 [n] ◣4986◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [v*]
#syntanode.2.0 [v*] ◣2286◥
#syntanode.2.1 [n]
#syntanode.2.1.0 [c] ◣933◥
#syntanode.2.1.1 [v] ◣4633,1314,3398◥
#text ◣"xxxx",3014,2120,1314,675,-111,3138◥
#syntanode [v][我很疑惑为什么会这样]
#syntanode.0 [u]
#syntanode.0.0 [n]
#syntanode.0.0.0 [v] ◣1155,5264◥
#syntanode.0.0.1 [c] ◣3014◥
#syntanode.1 [n] ◣4986◥
#syntanode.2 [c] ◣1314◥
#syntanode.3 [o] ◣5282◥
#syntanode [v][我希望你能来]
#syntanode.0 [n]
#syntanode.0.0 [v] ◣4633,1314,3398◥
#syntanode.0.1 [c] ◣3014◥
#syntanode.1 [n] ◣4986◥
#syntanode.2 [c] ◣1314◥
#syntanode.3 [v*] ◣2286◥
#text 
#text 英语中“表语从句”对应到自由语：
#text ◣2120,4513,933,"xxxx"◥
#syntanode [v][数学，即如何折磨大脑]
#syntanode.0 [n] ◣804◥
#syntanode.1 [c] ◣4513◥
#syntanode.2 [n]
#syntanode.2.0 [c] ◣933◥
#syntanode.2.1 [v] ◣2127,2109,1770◥`,un=`#text ◣2157◥本质是“非句子的◣4513◥”
#text ◣4513◥是用于句子的，比如◣4986,1314,726◥
#text 但是，如果要表达“Xxx是我喜欢的游戏”则需要这样表达：
#syntanode [v][Xxx是我喜欢的游戏]
#syntanode.0 [n] ◣"Xxx"◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [n][我喜欢的游戏]
#syntanode.2.0 [o][我喜欢的]
#syntanode.2.0.0 [n] ◣4986◥
#syntanode.2.0.1 [c] ◣3771◥
#syntanode.2.0.2 [v] ◣726◥
#syntanode.2.1 [n*] ◣3484◥
#text 这里可以理解为，◣4986,1314,726◥为了要用来修饰◣3484◥，把◣4513◥变成了◣2157◥。
#text 接下来，我们去掉这里的◣4986◥。只剩下◣726◥后，如果还想用◣726◥来形容◣3484◥，则需要像这样：
#syntanode [v][喜欢的游戏是Xxx]
#syntanode.0 [n] ◣"Xxx"◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [n][(某人)喜欢的游戏]
#syntanode.2.0 [o][(某人)喜欢的]
#syntanode.2.0.0 [v] ◣726◥
#syntanode.2.0.1 [c] ◣3771◥
#syntanode.2.1 [n*] ◣3484◥
#text 需要注意的是，◣726,3771,3484◥（“喜欢的游戏”）和◣726,918,3484◥（“被喜欢的游戏”）稍微有一些意思上的区别，而◣726,3484◥（“游戏”成了喜欢的主语）这种表述是错误的。
#text 而◣4986,3771,726◥和◣726,3771◥后面并不必须接着被形容的成分，像下面这样用也是可以的：
#syntanode [v][Xxx是我喜欢的]
#syntanode.0 [n] ◣"Xxx"◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [o][我喜欢的]
#syntanode.2.0 [n] ◣4986◥
#syntanode.2.1 [c] ◣3771◥
#syntanode.2.2 [v] ◣726◥
#syntanode [v][Xxx是(某人)喜欢的]
#syntanode.0 [o][喜欢的]
#syntanode.0.0 [v] ◣726◥
#syntanode.0.1 [c] ◣3771◥
#syntanode.1 [c] ◣4069◥
#syntanode.2 [n] ◣"Xxx"◥
#text 当然，语法上成立，不等于用起来顺口，一般就用最直白、最不绕弯子的就可以了：
#text ◣4986,1314,"Xxx",726◥`,gn=`#text ◣1568◥用于指代前面出现过的某个很小一部分的◣4288◥（不会是指代整个句子，因为整个句子那么多的话直接用◣3014◥），有些类似英语的which
#text 
#text 例1：
#text ◣4986,1314,4528,869,3550,-101,1568,1314,4912,3734◥：我知道那个原因，很令人震惊
#text 这里◣4986,1314,4528,869,3550◥和◣1568,1314,4912,3734◥是两个分开的句子，而◣1568◥指代前面的◣4528,869◥
#text 注意，这里并不一定需要前面用“◣-101◥”连接，写成这样也完全没问题：◣4986,1314,4528,869,3550,-102,1568,1314,4912,3734◥
#text 
#text 例2：
#text ◣1962,1314,4636,5264,3555,2764,3603,-104,2605,1,1314,1568,1670◥：AI已经能搞定这种问题了？这可是很多人都办不到的
#text 这里◣1568◥指代前面的◣5264,3555,2764◥
#text 注意，◣1568◥并不需要像英语一样强行放在开头，它只要放在合适的地方即可
#text 
#text ◣1568,"xxx"◥则可以根据实际语义，指代前面的合理的某个部分，甚至包括整个句子
#text 
#text 例3：
#text ◣4986,1314,58,-102,1568,869,1314,2034◥：我不开心。这可不是什么无关紧要的原因。
#text 这里◣1568,869◥指代◣4986,1314,58◥
#text 
#text 例4：
#text ◣2398,1314,3519,207,21,-102,1568,3519,1314,211◥：疾病是人类之敌，而这个敌人还很顽固
#text 这里◣1568,3519◥指代◣2398◥
#text 
#text 例5：
#text ◣2127,5079,553,1205,4527,5053,1528,-101,3655,1314,1568,3555,2735,378,2124◥：如何用更少的燃料跑得更远，这是我们在深入研究的问题
#text 这里◣1568,3555◥指代◣2127,5079,553,1205,4527,5053,1528◥`,hn=`#text ◣-117,675,-118◥
#text 什么也不加，就是所谓“一般现在时”
#syntanode [v][我知道那个]
#syntanode.0 [n] ◣4986◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [v*]
#syntanode.2.0 [n] ◣5260◥
#syntanode.2.1 [v*] ◣3550◥
#syntanode [v][我很想知道呢]
#syntanode.0 [n] ◣4986◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [v*]
#syntanode.2.0 [v*] ◣1022◥
#syntanode.2.1 [u] ◣1733◥
#syntanode.3 [c] ◣78◥
#text ◣-117,675,-118,2124◥
#text 所谓“进行时”
#syntanode [v][ta在睡觉]
#syntanode.0 [n] ◣2212◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [v*]
#syntanode.2.0 [v*] ◣1928◥
#syntanode.2.1 [u] ◣2124◥
#syntanode [v][我在打游戏]
#syntanode.0 [n] ◣4986◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [v*]
#syntanode.2.0 [v*] ◣3530◥
#syntanode.2.1 [u] ◣2124◥
#text ◣-117,675,-118,140◥
#text 接下来要做什么/打算做什么，be going to do；◣140◥比后面要说到的◣4686◥一般要更常用、更自然一些
#syntanode [c][我要睡了]
#syntanode.0 [n] ◣4986◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [v*]
#syntanode.2.0 [v*] ◣1928◥
#syntanode.2.1 [u] ◣140◥
#text ◣-117,675,-118,4686◥
#text 将要做什么，强调是在未来而非现在
#syntanode [n][终将离去的飞鸟]
#syntanode.0 [v]
#syntanode.0.0 [v] ◣5103◥
#syntanode.0.1 [u] ◣4686◥
#syntanode.1 [n]
#syntanode.1.0 [o] ◣4528◥
#syntanode.1.1 [n] ◣3901◥
#syntanode [v][我们将会重逢]
#syntanode.0 [n] ◣3655◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [v*]
#syntanode.2.0 [v*]
#syntanode.2.0.0 [v*] ◣2849◥
#syntanode.2.0.1 [u] ◣267◥
#syntanode.2.1 [u] ◣4686◥
#text ◣-117,675,-118,4636◥
#text 做了什么/have done/怎么怎么了
#syntanode [v][(已经)做了]
#syntanode.0 [v*] ◣138◥
#syntanode.1 [u] ◣4636◥
#text ◣-117,675,-118,4668◥
#text 之前/以前做什么
#syntanode [v][我之前在看电影]
#syntanode.0 [n] ◣4986◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [v*]
#syntanode.2.0 [v*]
#syntanode.2.0.0 [n] ◣3747◥
#syntanode.2.0.1 [v*] ◣4762◥
#syntanode.2.1 [u] ◣4668◥
#syntanode [v][曾经爱过ta(现在不爱了)]
#syntanode.0 [v*]
#syntanode.0.0 [n] ◣2212◥
#syntanode.0.1 [v*] ◣184◥
#syntanode.1 [u] ◣4668◥
#text ◣-117,675,-118,1654◥
#text 不，表示否定
#syntanode [v][我什么也不知道]
#syntanode.0 [n] ◣4986◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [v*]
#syntanode.2.0 [v*]
#syntanode.2.0.0 [n] ◣3163◥
#syntanode.2.0.1 [v*] ◣3550◥
#syntanode.2.1 [u] ◣1654◥
#text 上述这些是可以多个组合的，比如：
#syntanode [v][先前在吃饭]
#syntanode.0 [v*]
#syntanode.0.0 [v*] ◣2049◥
#syntanode.0.1 [u] ◣2124◥
#syntanode.1 [u] ◣4668◥
#syntanode [][本来打算买的，但是...] ◣2733,140,4668,-101,2730,-119◥
#syntanode.0 [v]
#syntanode.0.0 [v*]
#syntanode.0.0.0 [v*] ◣2733◥
#syntanode.0.0.1 [c] ◣140◥
#syntanode.0.1 [u] ◣4668◥
#syntanode.1 [c] ◣2730◥
#syntanode [v][我以后也不会信的]
#syntanode.0 [n] ◣4986◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [v*]
#syntanode.2.0 [v*]
#syntanode.2.0.0 [v*] ◣1701◥
#syntanode.2.0.1 [u] ◣4686◥
#syntanode.2.1 [u] ◣1654◥
#text 注意，讲到这里，所有这些例子只是说◣2124◥、◣140◥等可以和◣675◥一起用，但不意味着必须和◣675◥一起用，比如：
#syntanode [v][花正芬芳，也终枯萎]
#syntanode.0 [n][正芬芳的花]
#syntanode.0.0 [o]
#syntanode.0.0.0 [o*] ◣2971◥
#syntanode.0.0.1 [u] ◣2124◥
#syntanode.0.1 [n*] ◣3081◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [o]
#syntanode.2.0 [o*] ◣2276◥
#syntanode.2.1 [u] ◣140◥`,mn=`#text 英语中“when”、“while”、“as”（“当什么时候”）对应到自由语：
#text ◣4986,1314,1928,1452,1100,-101,1567,2485◥：我睡觉的时候，雨开始下了
#text ◣1567,2485,1452,4986,1314,1928◥：我睡觉的时候，雨开始下了
#text ◣4986,1314,491,1452,1100,3163,1314,194◥：当我意识到的时候一切都晚了
#text ◣110,1314,2590,1452,1100,2929,1314,5103,2124◥：人们沉浸在快乐中时，夏日正悄然溜走
#text 
#text 英语中“as”（“随着”）对应到自由语：
#text ◣5025,1205,3163,1314,3171,140◥：随着时间过去，一切都会好起来
#text ◣4986,1314,4457,3550,358,4986,1314,42,5053,4811◥：我了解得越多，就越感到遗憾
#text 
#text 英语中“before”（“在什么之前”）对应到自由语：
#text ◣3970,3767,4571,539,999,3236◥：饭前洗一下手吧
#text ◣4633,4762,3767,4571,4986,1314,4633,2001,4636◥：见到你之前我就听说过你了
#text 
#text 英语中“after”（“在什么之后”）对应到自由语：
#text ◣4373,2764,4409,358,2212,1314,1527,4917◥：事情都干完后ta就回家了
#text ◣4061,3518,4571,4986,1314,882◥：发生之后我无能为力
#text 
#text 英语中“until”、“till”（“直到什么才”）对应到自由语：
#text ◣4986,1314,4917,3014,3767,4571,2930,186,3236,2546◥：我回来之前稍等一下吧
#text ◣2378,1395,2979,3655,1314,2442,111,1504◥：到这周结束前我们还有足够的时间
#text 
#text 英语中“as soon as”（“一什么就”）对应到自由语：
#text ◣5260,4762,3014,1665,4571,4986,1314,4369,4811◥：我看到的那一刻就感觉奇怪
#text ◣3354,358,2774,1205,4236,5114,3236◥：到了就立刻给我打电话吧
#text 
#text 英语中“since”（“自从什么以来”）对应到自由语：
#text ◣290,3767,3876,3655,1314,2001,1046◥：很久以前我们就相互认识了
#text ◣4633,5103,3518,4571,4986,1314,2341,4110◥：离开你之后我一直都是一个人
#text 
#text 英语中“whenever”（“每当/无论何时”）对应到自由语：
#text ◣4986,1314,3051,3014,5015,2096,4571,4986,1314,917,2546◥：每当我累了的时候我就稍微休息下
#text ◣2286,358,3398,3236,-101,3517,1665◥：什么时候想来都可以
#text 
#text 英语中“by the time”（“到什么的时候”）对应到自由语：
#text ◣3655,1314,3354,1452,1100,4528,1161,1314,5103,4636◥：我们到的时候列车已经走了
#text ◣4633,1314,4917,4636,1452,1100,5277,1314,2864,4636,4686◥：等会你回来的时候，聚餐应该已经结束了`,_n=`#text 自由语是主宾谓（SOV）的结构
#syntanode [v][我喜欢西瓜]
#syntanode.0 [n] ◣4986◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [v*]
#syntanode.2.0 [n] ◣3661◥
#syntanode.2.1 [v*] ◣726◥
#text 主语后面有◣4513◥（缩写◣1314◥），宾语后面没有，以此下列情况得以区分到底◣675◥前面是主语还是宾语
#syntanode [v][猫喜欢(猫是主语)]
#syntanode.0 [n] ◣2878◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [v*] ◣726◥
#syntanode [v][喜欢猫(猫是宾语)]
#syntanode.0 [n] ◣2878◥
#syntanode.1 [v*] ◣726◥
#text 而如果想要用◣675◥形容◣4288◥，则会是这样
#syntanode [n][喜欢的猫(猫是去喜欢的主体)]
#syntanode.0 [v] ◣726◥
#syntanode.1 [n*] ◣2878◥
#syntanode [n][喜欢的猫(猫是被喜欢的对象)]
#syntanode.0 [o]
#syntanode.0.0 [v] ◣726◥
#syntanode.0.1 [c] ◣3771◥
#syntanode.1 [n*] ◣2878◥
#text ◣2157◥大致可以理解为“用于非句子的◣4513◥”，具体用法见《自由语语法 — ◣2157◥》
#text 
#text 自由语中可以用“◣1043◥”将◣675◥变成被动
#syntanode [v][我正在看]
#syntanode.0 [n] ◣4986◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [v*]
#syntanode.2.0 [v*] ◣4762◥
#syntanode.2.1 [u] ◣2124◥
#syntanode [v][我正在被看]
#syntanode.0 [n] ◣4986◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [v*]
#syntanode.2.0 [v*]
#syntanode.2.0.0 [v*] ◣4762◥
#syntanode.2.0.1 [u] ◣1043◥
#syntanode.2.1 [u] ◣2124◥
#text 这里有一个常见的缩写是◣918◥相当于◣1043,4636◥，比如：
#syntanode [n][被喜欢的猫]
#syntanode.0 [o]
#syntanode.0.0 [v] ◣726◥
#syntanode.0.1 [c] ◣918◥
#syntanode.1 [n*] ◣2878◥
#text 相当于◣726,1043,4636,2878◥（当然，一般不会这么表述，略有些奇怪）。同时注意，只有“◣"r"◥”结尾的◣675◥可以加◣918◥。
#text 此外，也可以这样来表示主被动（或者动作的主体/受体）：
#text ◣726,2120◥：喜欢方
#text ◣726,1319◥：被喜欢方
#text ◣726,2017◥：喜欢者
#text ◣726,3951◥：被喜欢者
#text 其中，◣2120◥和◣1319◥是一切情况通用的，而◣2017◥和◣3951◥是属于◣1◥范畴的。`,fn=`#text 人称词一共八个：
#text ◣4986◥我、◣4633◥你、◣2212◥TA、◣5260◥它；复数分别是◣3655◥我们、◣163◥你们、◣1927◥TA们、◣3448◥它们。
#text 自由语原则上不分性别；人称词也没有主格、宾格之分，同一个词放主语还是放宾语都是它，区别只靠后面的◣4513◥。
#text 自由语中有一个概念是◣1◥，大致相当于“人”，指具备人格的、包括人在内的高级智慧生命——除了人，还包括各种虚构设定里的外星人、兽人、智械等。◣4986◥、◣4633◥、◣2212◥指的就是◣1◥（还算不上◣1◥、但你愿意大致当成◣1◥的，比如宠物，也算）；◣5260◥则是剩下的一切：够不上“TA”却又得用第三人称说到的东西，既包括具体的生命、事物，也包括抽象的概念，大致相当于英语的it。
#text 人称词直接接在◣4288◥前面时，意思就是“~的”：
#syntanode [n][我的手机]
#syntanode.0 [o][我的]
#syntanode.0.0 [n] ◣4986◥
#syntanode.1 [n*] ◣1081◥
#syntanode [n][TA的花]
#syntanode.0 [o][TA的]
#syntanode.0.0 [n] ◣2212◥
#syntanode.1 [n][花] ◣3081◥
#text 
#text 这/那一共有三个：◣2917◥这、这个，◣5084◥那、那个，以及◣4528◥（即◣2917◥或◣5084◥，不明确区分到底是“这”还是“那”，但反正是某个特别指定的存在，某种程度上可以类比英语的the）。复数分别是◣2391◥这些、◣945◥那些、◣4528,662◥。
#text 单独用语法都正确，但◣4528◥、◣4528,662◥几乎不单用，而是直接说◣5260◥、◣3448◥。
#text 接在◣4288◥前面，就是修饰这个◣4288◥：
#syntanode [n][这个蛋]
#syntanode.0 [o][这个]
#syntanode.0.0 [n] ◣2917◥
#syntanode.1 [n*] ◣3246◥
#text ◣2391,3246◥和◣2917,3246,662◥说的是同一件事（“这些蛋”），都语法正确——不过复数只加一次，不要两边都加；◣4528◥也一样，◣4528,3246,662◥和◣4528,662,3246◥都行（后者语法正确，只是几乎不用）。
#text 
#text “人称+◣4528◥+◣4288◥”，和“人称+◣4288◥”不一样：
#text ◣4986,1145◥：我的车（车是我拥有的、属于我的）
#text ◣4986,4528,1145◥：我的车（车不一定属于我，但和我有关联——比如是我正坐着的那一辆）
#text 这种用法最典型的是那些比当事人更大的概念：◣4986,4528,1161◥（我乘坐的列车）、◣4986,4528,485◥（我来自的、身份所在的或当前居留的国家）、◣4986,4528,3477◥（我所信仰的神）。这些概念和当事人不一定存在拥有/属于关系，比如列车并不拥有这个乘客，乘客也并不拥有这辆列车。
#text 
#text 人称、这/那、数值（一般来说按这个顺序）可以同时修饰同一个◣4288◥，而且三者之间没有修饰关系，组合时一律优先组合右边：
#syntanode [n][我的那四个蛋]
#syntanode.0 [n] ◣4986◥
#syntanode.1 [n*]
#syntanode.1.0 [n] ◣5084◥
#syntanode.1.1 [n*]
#syntanode.1.1.0 [n] ◣2◥
#syntanode.1.1.1 [n*] ◣3246◥`,pn=`#text 以“◣"r"◥”结尾的◣675◥可以加◣5191◥变成“使……”，比如：
#syntanode [v][一个害怕的怪物(怪物自己害怕)]
#syntanode.0 [v] ◣3062◥
#syntanode.1 [n*]
#syntanode.1.0 [o] ◣1422◥
#syntanode.1.1 [n*] ◣4654◥
#syntanode [n][使(人)害怕的怪物]
#syntanode.0 [v]
#syntanode.0.0 [v*] ◣3062◥
#syntanode.0.1 [u] ◣5191◥
#syntanode.1 [n*]
#syntanode.1.0 [o] ◣1422◥
#syntanode.1.1 [n*] ◣4654◥
#text 这里◣5191◥是一个◣4778◥，是形容◣675◥的，最终◣307◥整体仍然是◣675◥。
#text 
#text 注意，有的◣675◥意思只有“自己做什么”：
#text ◣4986,1314,3062◥：我害怕
#text ◣4986,3062◥：害怕我
#text ◣4986,307◥：使我害怕
#text ◣3062,4986◥：感到害怕的我
#text ◣307,4986◥：让人害怕的我
#text 但有的◣675◥有两种用法，有的情况是“自己做什么”（A），有的情况下是“让什么做什么”（B），这取决于是用的什么形式（同样的形式在各种语境里意思是一样的，不会出现同样的形式在不同语境有不同意思），比如：
#text ◣4986,1314,3588◥：我（让自己）藏起来——A
#text ◣4986,3588◥：把我藏起来——B
#text ◣3588,4986◥：躲藏的我——A
#text ◣4863,4986◥：把其他什么藏起来的我——B
#text 因此上面两类◣675◥在是否加◣5191◥上是略有区别的
#text 
#text 此外，◣3734◥也可以做到类似的事情，前面可以加◣3138◥或者◣675◥，比如：
#syntanode [v][我心情好]
#syntanode.0 [n] ◣4986◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [o] ◣2590◥
#syntanode [v][花朵让(人)心情好]
#syntanode.0 [n] ◣3081◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [o]
#syntanode.2.0 [o] ◣2590◥
#syntanode.2.1 [z] ◣3734◥
#syntanode [n][令(人)害怕的怪物]
#syntanode.0 [o]
#syntanode.0.0 [v] ◣3062◥
#syntanode.0.1 [z] ◣3734◥
#syntanode.1 [n*]
#syntanode.1.0 [o] ◣1422◥
#syntanode.1.1 [n*] ◣4654◥
#text 这里◣3734◥是一个◣1080◥，最后会把整体变成◣3138◥。
#text 
#text ◣1557◥，前面可以接◣4288◥、◣675◥、◣3138◥，意思上类似英语中的“-ize”或者中文的“xx化”，比如：
#syntanode [n][使(人)变成丧尸的物质]
#syntanode.0 [v][丧尸化]
#syntanode.0.0 [n] ◣4013◥
#syntanode.0.1 [c] ◣1557◥
#syntanode.1 [n*] ◣3869◥
#syntanode [n][让(人)害怕的怪物]
#syntanode.0 [v]
#syntanode.0.0 [v] ◣3062◥
#syntanode.0.1 [c] ◣1557◥
#syntanode.1 [n*]
#syntanode.1.0 [o] ◣1422◥
#syntanode.1.1 [n*] ◣4654◥
#syntanode [v][这花是让(人)心情好的]
#syntanode.0 [n]
#syntanode.0.0 [o] ◣4528◥
#syntanode.0.1 [n*] ◣3081◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [v*]
#syntanode.2.0 [o] ◣2590◥
#syntanode.2.1 [z] ◣1557◥
#text 这里◣1557◥是一个◣1080◥，最后会把整体变成◣675◥。
#text 
#text 以上三种的语义有一些微妙的区别。
#text ◣3062,5191,1422,4654◥：这个◣4654◥客观效果上是让人◣3062◥的。
#text ◣3062,3734,1422,4654◥：◣3062,3734◥是这个◣4654◥的一个特质、一个◣3138◥。
#text ◣3062,1557,1422,4654◥：这个◣4654◥就是用来让(人)◣3062◥的。
#text 
#text 此外，“使得怎样/使得做什么”也不一定要涉及这样的语法，可以像这样：
#syntanode [v][叫我早点睡觉]
#syntanode.0 [v*][叫我/让我]
#syntanode.0.0 [n] ◣4986◥
#syntanode.0.1 [v*] ◣3965◥
#syntanode.1 [u][(从句)睡得早]
#syntanode.1.0 [c] ◣933◥
#syntanode.1.1 [o]
#syntanode.1.1.0 [v] ◣1928◥
#syntanode.1.1.1 [o*] ◣2375◥
#syntanode [n][把我搞累的一个活儿]
#syntanode.0 [v][使我变累]
#syntanode.0.0 [n] ◣4986◥
#syntanode.0.1 [c] ◣2620◥
#syntanode.0.2 [o] ◣3051◥
#syntanode.0.3 [v*] ◣3181◥
#syntanode.1 [n*]
#syntanode.1.0 [o] ◣1422◥
#syntanode.1.1 [n*] ◣4373◥
#syntanode [n][(让人)成为高手的训练]
#syntanode.0 [v]
#syntanode.0.0 [n] ◣1424◥
#syntanode.0.1 [v*] ◣3293◥
#syntanode.1 [n*] ◣308◥`,wn=`#text 英语中地点状语从句对应到自由语：
#text ◣3018,1504,3918,1528,1391◥：应该去有幸福的地方
#text ◣4633,1314,3517,3918,1528,358,4986,1314,1568,3918,1528◥：你去哪我就去哪
#text ◣4633,3771,1528,4636,5015,3918,1314,3866,3300,1323,140◥：你去过的每个地方，都将变成珍贵的回忆
#text 
#text 英语中原因状语从句对应到自由语：
#text ◣1567,2124,358,3529,4571,4672◥：在下雨，就待在室内吧
#text ◣5264,1751,4892,4633,1314,3550,1654,4668◥：现在这么讲是因为你之前没理解到
#text ◣4986,1314,726,-101,358,4986,1314,138◥：我喜欢，所以我干
#text ◣2589,40,4571,3163,1314,5296◥：所以现在一切都完蛋了
#text 
#text 英语中条件状语从句对应到自由语：
#text ◣2722,358,4633,1314,3603,140◥：只要努力你就会了
#text ◣4528,4543,1314,1035,140,5228,138,1546◥：那么做的话这个玻璃会碎
#text ◣2774,1205,4828,5228,1972,1100,4633,1314,1375,4775◥：只有现在立刻跑起来你才赶得上
#text ◣2212,1314,409,3347,4633,1314,64,138,4636◥：ta脾气很好，除非你做了非常不好的事情
#text 
#text 英语中让步状语从句对应到自由语：
#text ◣3051,3137,1100,4986,1314,628,1670◥：虽然很累，但我睡不着
#text ◣1567,1522,1100,4986,1314,1528,140◥：即便下雨了我也要去
#text ◣2212,1314,4064,3137,3550,1654◥：ta不同意，虽然ta并不懂
#text 
#text 英语中目的状语从句对应到自由语：
#text ◣2375,3236,358,1082,958,2800,1375,4775◥：早点才能赶得上第一班公交车
#text ◣4986,1314,3548,2050,140,358,4633,1314,3767,4571,3550◥：我会告诉你让你提前知道
#text ◣4472,1205,5103,3014,1681,358,1927,1314,3251◥：他们偷摸行动以确保安全离开
#text ◣1848,4557,3236,953,1567◥：带上伞，万一下雨
#text ◣2212,1314,893,4065,953,1035◥：ta轻轻抚摸，免得破了
#text 
#text 英语中结果状语从句对应到自由语：
#text ◣2144,3878,358,4986,1314,2917,4557,4686,1670◥：这个很重，我拿不动了
#text ◣4925,1314,713,3878,358,3655,1314,3529,4571◥：今天很热，所以我们都在室内
#text 
#text 英语中方式状语从句对应到自由语：
#text ◣4986,1006,3652,1205,138,3236◥：像我说的那样做吧
#text ◣759,905,3953,1259◥：按照这个指南来找
#text ◣2288,4986,1314,1142,3014,1205,3902,3236◥：按我示范的试试吧
#text ◣4633,1314,3484,726,3014,3652,-101,4986,1314,581,726◥：就像你喜欢游戏一样，我喜欢纯音乐
#text ◣2212,1314,3163,3550,3652,1751◥：ta说得像是自己什么都知道似的
#text ◣4986,1314,1251,3734,3014,3652,2212,1314,424◥：ta满眼茫然，似乎我对ta而言很陌生
#text ◣1567,140,1280,2546◥：看起来有些像是要下雨了
#text ◣4986,1314,2212,1751,2695,2803◥：我讨厌ta的说话方式
#text 
#text 英语中比较状语从句对应到自由语：
#text ◣4633,1314,1962,3652,3012,-103◥：你聪明得像AI一样！
#text ◣759,3747,4639,4127,3652,3379◥：这部电影不像上次那部好看
#text ◣4457,2104,358,4457,5213◥：买得越多亏得越多
#text （比、更、倍数等见《自由语语法 — 更 最 倍》）`,bn=`#text 自由语中，◣4778◥（这里指的是◣188◥的，下同）通常放在◣3138◥或◣675◥后面，比如：
#text ◣726,1733◥：很喜欢
#text ◣580,1448◥：太大
#text 
#text 有的◣4778◥可以放在◣4513◥、◣4639◥、◣3320◥后面，用于修饰后面整个部分，比如：
#text ◣4986,1314,140,1928◥：我要睡了
#text ◣4986,1314,2124,3747,4762◥：我在看电影
#text 当然，◣4986,1314,1928,140◥、◣4986,1314,3747,4762,2124◥更常用/更自然
#text 
#text 有的◣4778◥可以放在句首，比如：
#text ◣4672,3655,1314,4828,2892◥：我们一起跑步吧
#text 当然，◣3655,1314,4672,4828,2892◥、◣3655,1314,4828,3236,2892◥（最常用）、◣3655,1314,4828,2892,3236◥等表述都可以
#text 注意，有些◣4778◥一般只放在句首，比如：
#text ◣1508,4633,1314,1706,2444◥：祝你永远快乐
#text ◣2930,4986,1475◥：请帮帮我
#text 
#text 有的看似是“◣4778◥”放在◣4288◥后面形容◣4288◥，但其实是严格来说是作为◣3138◥在形容◣4288◥，比如：
#syntanode [v][只爱你]
#syntanode.0 [n]
#syntanode.0.0 [n*] ◣4633◥
#syntanode.0.1 [o] ◣1972◥
#syntanode.1 [v*] ◣184◥
#text 这里◣1972◥并不是◣4778◥，但是需要放在◣4633◥的后面
#text 这一类词包括◣1972◥、◣2640◥、◣4670◥、◣5315◥，它们的位置非常自由，比如：
#text ◣4670,4986,1314,5260,3550◥：甚至我知道（“甚至”形容的是◣4986,1314,5260,3550◥）
#text ◣4986,4670,1314,5260,3550◥：甚至连我都知道（“甚至”形容的是◣4986◥）
#text ◣4986,1314,4670,5260,3550◥：我甚至还知道（“甚至”形容的是◣5260,3550◥）
#text ◣4986,1314,5260,4670,3550◥：甚至连那个我也知道（“甚至”形容的是◣5260◥）
#text ◣4986,1314,5260,3550,4670◥：对于那个，我甚至还知道（“甚至”形容的是◣3550◥）
#text 
#text 注意，◣2416◥不属于上面这一类，“几乎所有人”应该表述为◣1209,3163,1◥`,jn=`#text 自由语的◣4288◥有复数形式，如果是非◣"s"◥结尾则加◣662◥，如果是◣"s"◥结尾则加◣1181◥，比如：
#text ◣3246,662◥、◣3901,662◥、◣1469,1181◥
#text 
#text 相比英语，自由语中使用复数的频率更低，不需要英语那样通过“加复数或者the”来符合某种“规范”，比如：
#text ◣3574,4571,-101,21,1314,5118,1205,3012,1165,889◥：地球上，常规意义而言人类最聪明的生物
#text ◣2878,1314,5131,726◥：猫喜欢老鼠
#text 自由语里使用复数或者◣4528◥，通常来说得是语境下真的需要用到的，比如：
#text ◣4986,1527,4571,4014,662,1504◥：我家有蟑螂（这里明确地表达出不止一只）
#text ◣2862,662,1504,-101,3921,3236◥：有一些选项，选吧
#text 
#text 自由语的单复数不能“重复累赘使用”，一个句子里用过一次就不需要再次使用，比如：
#text ◣2391,1314,454◥或者◣2917,1314,454,662◥：这些是硬币
#text ◣2288,1314,2917,662◥或者◣2288,662,1314,2917◥：这些是什么
#text ◣2873,32◥：一些视频
#text ◣3126,1481◥：两只青蛙`,Nn=`#text ◣4288◥的否定可以加◣2021◥、◣2592◥，比如：
#text ◣3323,2021◥：没有路
#text ◣1092,2021◥：没有答案
#text ◣3381◥：非科学
#text ◣2592,21◥：非人类
#text 
#text ◣675◥的否定加◣1654◥，比如：
#text ◣3550,1654◥、◣726,1654◥
#text 
#text ◣3138◥的否定加◣3024◥，比如：
#text ◣3380,3024◥、◣580,3024◥
#text 
#text 句子的否定加◣1654◥，比如：
#text ◣4986,1314,1654,5260,3550◥：我不知道
#text 而由于◣4639◥=◣4513,1654◥，也可以这样说：
#text ◣4986,4639,5260,3550◥：我不知道
#text ◣4639◥前面不是必须要表明主语，因此这样说也是可以的：
#text ◣4639,5260,3550◥：不知道那个`,zn=`#text 直接单独说数字（点击或者鼠标移上去看到的读音就是这个数字的读音）：
#text ◣1911◥、◣1082◥、◣3126◥、◣1159◥、◣2◥、◣1895◥、◣887◥、◣4254◥、◣1267◥、◣3260◥
#text 注意，不像英语有“one、two……”或者汉语有“一、二……”等阿拉伯数字以外的专门的数词写法，自由语中诸如◣3126◥就是数词本身。
#text 
#text 多位的整数如：
#text ◣"123"◥，读音◣-111,"ı nı san",-111◥，即◣1082◥+◣3126◥+◣1159◥
#text ◣"12'0300"◥，读音◣-111,"ı nı ts nu san nu nu",-111◥，即◣1082◥+◣3126◥+◣-111,"ts",-111◥+◣1911◥+◣1159◥+◣1911◥+◣1911◥
#text ◣"12'3456'7890"◥，读音◣-111,"ı nı ts san xo go se ts chı ha gu nu",-111◥，即◣1082◥+◣3126◥+◣-111,"ts",-111◥+◣1159◥+◣2◥+◣1895◥+◣887◥+◣-111,"ts",-111◥+◣4254◥+◣1267◥+◣3260◥+◣1911◥
#text 其中可见，自由语是每4位（即万分位）进行划分的，而且读一个大数字时并不需要读出“万千百十”，而是以个位（准确来说小数点）为原点开始每4位加一个◣-111,"ts",-111◥即可
#text 当然，如果十/百/千/万/亿后面都是零，也可以如下：
#text 10读◣-111,"sıu",-111◥，20读◣-111,"nı sıu",-111◥
#text 100读◣-111,"wa ge",-111◥，200读◣-111,"nı wa ge",-111◥
#text （以此类推）
#text 
#text 多位的小数如：
#text ◣"3.1415'9"◥，读音◣-111,"san ze ı xo ı go ts gu",-111◥，即◣1159◥+◣156◥+◣1082◥+◣2◥+◣1082◥+◣1895◥+◣-111,"ts",-111◥+◣3260◥
#text 其中可见，小数也需要以小数点为原点开始每4位加一个◣-111,"ts",-111◥
#text 那么，一个复杂的数字大致如“◣"12'3456.7890'12"◥”，其中◣-111,"ts",-111◥的规则在小数点两边是对齐的
#text 
#text 表达“多少个什么”：
#syntanode [n][两个岛]
#syntanode.0 [n] ◣3126◥
#syntanode.1 [n] ◣3730◥
#text 读音◣-111,"nı ts nu ge",-111◥，即◣3126◥+◣-111,"ts",-111◥+◣3730◥，在数字和后面具体接的“什么”之间额外加上◣-111,"ts",-111◥的读音。
#text 
#text 表达“单位”相关：
#text ◣3126,2528◥，读音◣-111,"nı ts ang ts",-111◥，即◣3126◥+◣-111,"ts",-111◥+◣2528◥
#text 自由语中原则上是万分位制，因此◣2810◥、◣3584◥、◣645◥、◣3492◥、◣3350◥、◣3068◥之类的可以和单位结合变成诸如◣2810,2528◥或者◣3492,2528◥（这里◣2810◥/◣3492◥和◣2528◥是一个整体，所以两者中间不需要额外加◣-111,"ts",-111◥）
#text 此时，可以说◣"2.2",2810,2528◥，读音◣-111,"nı ze nı ts zang ang ts",-111◥，即◣"2.2"◥+◣-111,"ts",-111◥+◣2810,2528◥
#text 而要加上“什么”则是：
#syntanode [n][两米的棍子]
#syntanode.0 [o]
#syntanode.0.0 [n]
#syntanode.0.0.0 [n] ◣3126◥
#syntanode.0.0.1 [n*] ◣2528◥
#syntanode.0.1 [z] ◣4590◥
#syntanode.1 [n*] ◣4999◥
#text 由上图可见，“多少单位”和“什么”中间需要额外再加上◣4590◥
#text 
#text 第n个，直接在数字后面加◣958◥，比如：
#text ◣3126,958,3555◥，读音◣-111,"nı s te zo sa ge",-111◥，即◣3126◥+◣958◥+◣2528◥
#text 注意，这里就不需要再加◣-111,"ts",-111◥了
#text 倒着数的话前面再加◣1588◥，比如：
#text ◣1588,3126,958,3555◥，读音◣-111,"ang nı s te zo sa ge",-111◥，即◣1588◥+◣3126◥+◣958◥+◣2528◥
#text 
#text 而如果用数字作为某种“命名”/“称呼”时，则是用◣2491◥，比如：
#text ◣"202",2491,2790◥，读音◣-111,"nı nu nı dze yu en",-111◥，即◣"202"◥+◣2491◥+◣2790◥`,An=`#text ◣4288◥、◣675◥、◣3138◥、◣4778◥后面都可以加◣5053◥或◣1165◥
#syntanode [v][更加自由语(方式)地思考]
#syntanode.0 [u]
#syntanode.0.0 [o*]
#syntanode.0.0.0 [n] ◣1193◥
#syntanode.0.0.1 [c] ◣5053◥
#syntanode.0.1 [u] ◣1205◥
#syntanode.1 [v*] ◣4205◥
#syntanode [v][最喜欢当前这个游戏]
#syntanode.0 [v*]
#syntanode.0.0 [n]
#syntanode.0.0.0 [o] ◣759◥
#syntanode.0.0.1 [n*] ◣3484◥
#syntanode.0.1 [v*] ◣726◥
#syntanode.1 [u] ◣1165◥
#syntanode [n][最好的运动]
#syntanode.0 [o]
#syntanode.0.0 [o*] ◣2479◥
#syntanode.0.1 [u] ◣1165◥
#syntanode.1 [n*] ◣2724◥
#syntanode [v][更仔细地看下吧]
#syntanode.0 [v*]
#syntanode.0.0 [v*] ◣4762◥
#syntanode.0.1 [u][更好好地/更仔细地]
#syntanode.0.1.0 [u*] ◣378◥
#syntanode.0.1.1 [u] ◣5053◥
#syntanode.1 [u] ◣3236◥
#text 
#text 表达“相比什么更加”，可以用◣343◥，比如：
#syntanode [c][自由语比英语(更)简单]
#syntanode.0 [n] ◣1193◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [o]
#syntanode.2.0 [o*]
#syntanode.2.0.0 [u]
#syntanode.2.0.0.0 [n] ◣1801◥
#syntanode.2.0.0.1 [z] ◣5279◥
#syntanode.2.0.1 [o*] ◣3360◥
#syntanode.2.1 [u] ◣-115,5053,-116◥
#text 有◣343◥的情况下，有没有◣5053◥都是可以的。
#text 
#text 有且仅有以下词本身内置了◣5053◥：
#text ◣3171◥即◣2479,5053◥
#text ◣1058◥即◣3437,5053◥
#text ◣4457◥即◣2605,5053◥
#text ◣5079◥即◣3888,5053◥
#text 
#text 表达“什么中最为”，以下都可以：
#syntanode [v][这些人中ta是最忙的]
#syntanode.0 [u]
#syntanode.0.0 [n] ◣4528,1,662◥
#syntanode.0.1 [c] ◣4571◥
#syntanode.1 [n] ◣2212◥
#syntanode.2 [c] ◣1314◥
#syntanode.3 [o]
#syntanode.3.0 [o] ◣756◥
#syntanode.3.1 [u] ◣1165◥
#syntanode [c][用户中最有意愿的]
#syntanode.0 [o*]
#syntanode.0.0 [u]
#syntanode.0.0.0 [n] ◣315◥
#syntanode.0.0.1 [z] ◣4251◥
#syntanode.0.1 [o*] ◣1479◥
#syntanode.1 [u] ◣1165◥
#syntanode [o][所有语言中最简单的]
#syntanode.0 [o*]
#syntanode.0.0 [u]
#syntanode.0.0.0 [n] ◣3163,5298◥
#syntanode.0.0.1 [z] ◣1205◥
#syntanode.0.1 [o*] ◣3360◥
#syntanode.1 [u] ◣1165◥
#text 上述如果没有◣1165◥，但仍然处于多个元素之中的话，表示“在这之中算怎样的，但并不一定是最怎样的”，比如：
#text ◣3163,5298,1205,3360◥即“所有语言当中算简单的”（不难，但是不一定是最简单的）
#text 
#text 表达倍数：
#text ◣759,443,1314,1336,1205,3126,105,580◥：这个土豆是其他土豆的两倍大
#text ◣759,443,1314,1336,1205,3126,2167,580◥：这个土豆是其他土豆的两倍大
#text ◣759,443,1314,1336,1205,3126,2167,557◥：这个土豆比其他土豆小一倍/是其他土豆的二分之一大`,Sn=`#text ◣337,4154,1957◥：飞向太空
#text ◣337,2195,1957◥：从太空飞来
#text 而如果是从什么到什么，自由语有一个很方便的词◣4681◥
#text ◣3574,2620,1910,1957◥：从地球飞向月球
#text 
#text 有的◣675◥可能涉及◣66◥“直接宾语”、◣2832◥“间接宾语”的问题，这时可以用◣2832,4154,66,675◥，比如：
#text ◣3550,1654,1,4154,-115,5260,-116,2050◥：告诉不知道的人
#text 部分人称词和◣2147◥有现成的缩写：◣4236◥ = ◣4986,2147◥、◣3548◥ = ◣4633,2147◥、◣1167◥ = ◣2212,2147◥
#text 具体使用比如：◣4236,2540◥给我、◣3548,2540◥给你、◣1167,2540◥给TA`,kn=`#text 问“是否”（即一般疑问句），句首直接加◣4907◥，后面的内容就和正常的句子一样：
#syntanode [c][你知道吗] ◣4907,4633,1314,3550,-104◥
#syntanode.0 [u] ◣4907◥
#syntanode.1 [v*]
#syntanode.1.0 [n] ◣4633◥
#syntanode.1.1 [c] ◣1314◥
#syntanode.1.2 [v*] ◣3550◥
#text 不用◣4907◥也可以带疑问语气，但意思就不再是要确切地问“是否”：
#text ◣4633,1314,3550,-104◥：你知道？（表达意外；或者稍微表达不确定，希望对方明确肯定一下）
#text 
#text 特殊疑问句，特殊疑问词放在句首：
#syntanode [c][你叫什么名字？] ◣2288,1314,4633,487,-104◥
#syntanode.0 [n] ◣2288◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [n]
#syntanode.2.0 [o] ◣4633◥
#syntanode.2.1 [n*] ◣487◥
#syntanode [c][你喜欢什么？] ◣2288,4633,1314,726,-104◥
#syntanode.0 [n] ◣2288◥
#syntanode.1 [n] ◣4633◥
#syntanode.2 [c] ◣1314◥
#syntanode.3 [v*] ◣726◥
#text 上图这里“正常”的顺序是◣4633,1314,-108,2288,-109,726◥，但由于是特殊疑问词，所以要放到句首
#syntanode [c][你打算讲什么？] ◣2288,4633,1314,1751,140,-104◥
#syntanode.0 [n] ◣2288◥
#syntanode.1 [n] ◣4633◥
#syntanode.2 [c] ◣1314◥
#syntanode.3 [v*]
#syntanode.3.0 [v*] ◣1751◥
#syntanode.3.1 [u] ◣140◥
#text 同理，上图“正常”顺序是◣4633,1314,-108,2288,-109,1751,140◥
#text 
#text ◣4288◥性质的特殊疑问词：◣2288◥、◣1442◥、◣2802◥、◣2508◥（这些都是可以加◣662◥变成复数的）
#text ◣3138◥性质的特殊疑问词：◣2630◥
#text ◣4778◥性质的特殊疑问词：◣2127◥、◣1155◥
#text 
#text ◣2288◥的各种例子：
#syntanode [c][乘坐什么(交通工具)回家？] ◣2288,3430,1205,1527,1528,-104◥
#syntanode.0 [u]
#syntanode.0.0 [v]
#syntanode.0.0.0 [n] ◣2288◥
#syntanode.0.0.1 [v*] ◣3430◥
#syntanode.0.1 [z] ◣1205◥
#syntanode.1 [v*]
#syntanode.1.0 [n] ◣1527◥
#syntanode.1.1 [v*] ◣1528◥
#syntanode [c][从什么变成什么？] ◣2288,2620,2288,1323,-104◥
#syntanode.0 [n] ◣2288◥
#syntanode.1 [c] ◣2620◥
#syntanode.2 [n] ◣2288◥
#syntanode.3 [v*] ◣1323◥
#syntanode [c][这么做的目的是什么？]
#syntanode.0 [u][什么目的地]
#syntanode.0.0 [n]
#syntanode.0.0.0 [n] ◣2288◥
#syntanode.0.0.1 [n*] ◣1333◥
#syntanode.0.1 [z] ◣1205◥
#syntanode.1 [v*][做这样的事情]
#syntanode.1.0 [n][这样的事情]
#syntanode.1.0.0 [o] ◣5264◥
#syntanode.1.1 [v*] ◣138◥
#syntanode [v][这些是什么？] ◣2288,1314,2391,-104◥
#syntanode.0 [n] ◣2288◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [n] ◣2391◥
#syntanode [c][哪些是已知的？] ◣2288,662,1314,3550,918,-104◥
#syntanode.0 [n]
#syntanode.0.0 [n] ◣2288◥
#syntanode.0.1 [c] ◣662◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [o]
#syntanode.2.0 [v] ◣3550◥
#syntanode.2.1 [c] ◣918◥
#text 
#text ◣1442◥的各种例子：
#syntanode [v][你住在哪里？] ◣1442,4633,1314,4724,-104◥
#syntanode.0 [n] ◣1442◥
#syntanode.1 [n] ◣4633◥
#syntanode.2 [c] ◣1314◥
#syntanode.3 [v] ◣4724◥
#text （“正常”顺序：◣4633,1314,-108,1442,-109,4724◥）
#syntanode [v][你在哪里看的这个视频？] ◣1442,4571,4633,1314,4528,32,4762,-104◥
#syntanode.0 [u]
#syntanode.0.0 [n] ◣1442◥
#syntanode.0.1 [z] ◣4571◥
#syntanode.1 [n] ◣4633◥
#syntanode.2 [c] ◣1314◥
#syntanode.3 [v*]
#syntanode.3.0 [n]
#syntanode.3.0.0 [o] ◣4528◥
#syntanode.3.0.1 [n*] ◣32◥
#syntanode.3.1 [v*] ◣4762◥
#syntanode [v][你从哪里来？] ◣1442,2195,4069,4633,-104◥
#syntanode.0 [o][来自哪里的]
#syntanode.0.0 [u]
#syntanode.0.0.0 [n] ◣1442◥
#syntanode.0.0.1 [z] ◣2195◥
#syntanode.1 [c] ◣4069◥
#syntanode.2 [n] ◣4633◥
#text 
#text ◣2802◥的各种例子：
#syntanode [v][选哪个呢？] ◣2802,3921,-104◥
#syntanode.0 [n] ◣2802◥
#syntanode.1 [v*] ◣3921◥
#syntanode [v][哪个数字是正确的呢？] ◣2802,3066,1314,4882,-104◥
#syntanode.0 [n]
#syntanode.0.0 [n] ◣2802◥
#syntanode.0.1 [n*] ◣3066◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [o] ◣4882◥
#syntanode [v][你什么时候起床？] ◣2802,1665,4571,4633,1314,2275,-104◥
#syntanode.0 [u]
#syntanode.0.0 [n][什么时间点]
#syntanode.0.0.0 [n] ◣2802◥
#syntanode.0.0.1 [n*] ◣1665◥
#syntanode.0.1 [z] ◣4571◥
#syntanode.1 [n] ◣4633◥
#syntanode.2 [c] ◣1314◥
#syntanode.3 [v*] ◣2275◥
#syntanode [v][你什么时间段睡觉？] ◣2802,111,4571,4633,1314,1928,-104◥
#syntanode.0 [u]
#syntanode.0.0 [n][什么时间段]
#syntanode.0.0.0 [n] ◣2802◥
#syntanode.0.0.1 [n*] ◣111◥
#syntanode.0.1 [z] ◣4571◥
#syntanode.1 [n] ◣4633◥
#syntanode.2 [c] ◣1314◥
#syntanode.3 [v*] ◣1928◥
#text 
#text 注意，◣2802,"xxx"◥和◣2288,"xxx"◥有一些语义上的微妙区别。
#text ◣2802,"xxx"◥的不同◣"xxx"◥之间是有较强的共性的，是在某个可知的大范围里的，比如◣2802,3066◥、◣2802,1665◥、◣2802,111◥。
#text 而◣2288,"xxx"◥的不同◣"xxx"◥是有很大差别的，比如◣2288,1333◥、◣2288,2706◥。
#text 因此，像◣2802,426◥就意味着普通地问具体是日历里哪一天/几号，而◣2288,426◥则更倾向于问是哪种特殊类型的日子。
#text （注意，自由语里◣2288,426◥没有“星期几”的意思，星期几的话用◣2802,803◥）
#text 
#text ◣2508◥的各种例子：
#syntanode [u][和谁一起？] ◣2508,4307,-104◥
#syntanode.0 [n] ◣2508◥
#syntanode.1 [z] ◣4307◥
#syntanode [v][你爱谁？] ◣2508,4633,1314,184,-104◥
#syntanode.0 [n] ◣2508◥
#syntanode.1 [n] ◣4633◥
#syntanode.2 [c] ◣1314◥
#syntanode.3 [v*] ◣184◥
#text 
#text ◣2630◥的各种例子：
#syntanode [v][你喜欢怎样的面包？] ◣2630,4805,4633,1314,726,-104◥
#syntanode.0 [n]
#syntanode.0.0 [o] ◣2630◥
#syntanode.0.1 [n*] ◣4805◥
#syntanode.1 [n] ◣4633◥
#syntanode.2 [c] ◣1314◥
#syntanode.3 [v*] ◣726◥
#syntanode [v][这部手机怎么样？]
#syntanode.0 [o] ◣2630◥
#syntanode.1 [c] ◣4069◥
#syntanode.2 [n]
#syntanode.2.0 [n] ◣2917◥
#syntanode.2.1 [n*] ◣1081◥
#text 
#text ◣2127◥的各种例子：
#syntanode [v][怎么做这样的面包呢？] ◣2127,5264,4805,1721,-104◥
#syntanode.0 [u] ◣2127◥
#syntanode.1 [v*]
#syntanode.1.0 [n]
#syntanode.1.0.0 [o] ◣5264◥
#syntanode.1.0.1 [n*] ◣4805◥
#syntanode.1.1 [v*] ◣1721◥
#syntanode [v][怎么去那里？] ◣2127,1036,1528,-104◥
#syntanode.0 [u] ◣2127◥
#syntanode.1 [v*]
#syntanode.1.0 [n] ◣1036◥
#syntanode.1.1 [v*] ◣1528◥
#text 
#text ◣1155◥的各种例子：
#syntanode [v][你怎么好像不开心？] ◣1155,4633,1314,58,-104◥
#syntanode.0 [u] ◣1155◥
#syntanode.1 [n] ◣4633◥
#syntanode.2 [c] ◣1314◥
#syntanode.3 [o] ◣58◥
#syntanode [v][为什么这样解决呢？] ◣1155,5264,1205,2627,-104◥
#syntanode.0 [u] ◣1155◥
#syntanode.1 [v*]
#syntanode.1.0 [u]
#syntanode.1.0.0 [o] ◣5264◥
#syntanode.1.0.1 [z] ◣1205◥
#syntanode.1.1 [v*] ◣2627◥`,En=`#text 人称词直接放在◣4288◥前面可以表示“的”（◣4986,1081◥，我的手机），属于人称词的特殊用法，可见《自由语语法 — 人称 这 那》
#text 下面三种则是更通用的
#text 
#text 第一种◣"xxx",4590◥：xxx这样的
#syntanode [n][电子游戏般的梦]
#syntanode.0 [o]
#syntanode.0.0 [n] ◣3484◥
#syntanode.0.1 [z] ◣4590◥
#syntanode.1 [n*] ◣3621◥
#text 这里◣3484◥本身是◣4288◥，被◣4590◥一带，整块变成◣3138◥，去修饰后面的◣3621◥。
#text ◣4590◥也常用于把下面这种◣4778◥变成◣3138◥：
#syntanode [n][来自别的星球的你]
#syntanode.0 [o]
#syntanode.0.0 [u]
#syntanode.0.0.0 [n]
#syntanode.0.0.0.0 [o] ◣1336◥
#syntanode.0.0.0.1 [n*] ◣4023◥
#syntanode.0.0.1 [z] ◣2195◥
#syntanode.0.1 [z] ◣4590◥
#syntanode.1 [n*] ◣4633◥
#text 这里◣1336,4023,2195◥是◣4778◥（来自别的星球的），补上◣4590◥之后才是◣3138◥，才能挂到◣4633◥前面。
#text 
#text 第二种◣"xxx",3015◥，通常缩写为◣"xxx",3759◥：属于xxx的
#syntanode [n][我们队伍的旗帜]
#syntanode.0 [o]
#syntanode.0.0 [n]
#syntanode.0.0.0 [n] ◣3655◥
#syntanode.0.0.1 [n*] ◣4301◥
#syntanode.0.1 [z] ◣3759◥
#syntanode.1 [n*] ◣3546◥
#text 注意，不需要到处都用◣3015◥，用得太多并不够“自然”，一般是必须要强调拥有/属于关系的时候才加上，比如◣3574,1032◥就不需要说成◣3574,3759,1032◥
#text 
#text 第三种◣207,"xxx"◥：属于xxx的。但方向反过来，它修饰自己前面的那个◣4288◥，类似英语的of
#syntanode [n][我们队伍的旗帜]
#syntanode.0 [n*] ◣3546◥
#syntanode.1 [o]
#syntanode.1.0 [z] ◣207◥
#syntanode.1.1 [n]
#syntanode.1.1.0 [n] ◣3655◥
#syntanode.1.1.1 [n*] ◣4301◥`,Tn=`#text ◣3603◥专门指自身有什么能力；◣1670◥则是自身没有什么能力
#syntanode [v][我会自由语]
#syntanode.0 [n] ◣4986◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [v*]
#syntanode.2.0 [n] ◣1193◥
#syntanode.2.1 [v*] ◣3603◥
#syntanode [v][我做不到/我不会]
#syntanode.0 [n] ◣4986◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [v*] ◣1670◥
#text ◣4775◥指是有可能性的；◣4975◥则是没有可能性
#syntanode [v][你能进去/你可以进去]
#syntanode.0 [n] ◣4633◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [o]
#syntanode.2.0 [v] ◣304◥
#syntanode.2.1 [o*] ◣4775◥
#syntanode [v][你过不去的/你没法过去]
#syntanode.0 [n] ◣4633◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [o]
#syntanode.2.0 [v] ◣4726◥
#syntanode.2.1 [o*] ◣4975◥
#text ◣1802◥、◣1802,918◥即(被)允许的；◣3173◥、◣4895◥、◣4895,918◥则是(被)禁止的
#syntanode [v][你是被允许进入的]
#syntanode.0 [n] ◣4633◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [o]
#syntanode.2.0 [v]
#syntanode.2.0.0 [v] ◣304◥
#syntanode.2.0.1 [v*] ◣1802◥
#syntanode.2.1 [c] ◣918◥
#syntanode [v][你是被禁止进入的]
#syntanode.0 [n] ◣4633◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [o]
#syntanode.2.0 [v]
#syntanode.2.0.0 [v] ◣304◥
#syntanode.2.0.1 [v*] ◣4895◥
#syntanode.2.1 [c] ◣918◥
#text ◣3949◥即有资格的
#syntanode [v][你有资格进入]
#syntanode.0 [n] ◣4633◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [o]
#syntanode.2.0 [v] ◣304◥
#syntanode.2.1 [o*] ◣3949◥
#text 上述这些根据具体语境来使用。
#text 
#text 语境1
#text ◣4907,4986,1314,304,4775,-104◥：我能进去吗？
#text ◣540,-101,3398,1861,-103◥：当然，欢迎！
#text ◣1054,-119,3949,1,1972,1314,4775◥：不好意思，只有有资格的人才可以进去
#text 
#text 语境2
#text ◣1801,3495,3603,1,1314,1568,4298,1670,4775◥：会写英语的人可能不会说英语
#text 
#text 语境3
#text ◣5126,-101,4236,2873,2818,297,2930,-119◥：求求了，给我借点钱吧……
#text ◣4975,-102,4986,1314,297,358,4633,1314,1588,115,4975,2137,-102◥：没门，借了你也不会还
#text 
#text 语境4
#text ◣2613,4307,4590,1972,1802◥：只允许有票的
#text ◣2613,2021,1205,304,1314,280◥：禁止无票入场/进入/上车
#text 
#text 语境5
#text ◣4907,4986,1314,3902,4775,-104◥：我能试试吗？
#text ◣3173,-103,981,3878◥：不要！非常危险`,Pn=`#text 语块（◣2580◥）是一个理论上对所有语言都通用的概念。以下我们以中文和英语举例：
#text 中文
#syntanode []
#syntanode.0 []
#syntanode.0.0 [] 自由
#syntanode.0.1 [] 语
#syntanode.1 [] 是
#syntanode.2 []
#syntanode.2.0 []
#syntanode.2.0.0 [] 一
#syntanode.2.0.1 [] 门
#syntanode.2.1 []
#syntanode.2.1.0 []
#syntanode.2.1.0.0 [] 简单
#syntanode.2.1.0.1 [] 的
#syntanode.2.1.1 [] 语言
#text 英语
#syntanode [] Nortu is an easy language
#syntanode.0 [] Nortu
#syntanode.1 [] be
#syntanode.2 [] an easy language
#syntanode.2.0 [] a
#syntanode.2.1 [] easy language
#syntanode.2.1.0 [] easy
#syntanode.2.1.1 [] language
#text 上面的图中，每个节点都是一个语块。
#text 传统的语法理论往往一开始就已经先入为主地划分出“语素”、“词”、“短语”、“句子”等不同维度的成分。但现在，我们需要尽可能抛弃这些思维定式，聚焦于更原始本质的问题：怎么合理地切分语块，块与块之间是如何关联/组合的。
#text 比如，“easier way to learn languages”不会像这样来切分：
#syntanode [][更简单的方法去学习语言(?)] easier way to learn languages
#syntanode.0 [][更简单的方法去学习(?)] easier way to learn
#syntanode.0.0 [][更简单地方法去(?)] easier way to
#syntanode.0.0.0 [] easier
#syntanode.0.0.1 [][方法去(?)] way to
#syntanode.0.0.1.0 [] way
#syntanode.0.0.1.1 [] to
#syntanode.0.1 [] learn
#syntanode.1 [] languages
#text 而是会像这样：
#syntanode [][更简单的学习语言的方法] easier way to learn languages
#syntanode.0 [] easier
#syntanode.1 [][学习语言的方法] way to learn languages
#syntanode.1.0 [] way
#syntanode.1.1 [][去学习语言] to learn languages
#syntanode.1.1.0 [] to
#syntanode.1.1.1 [][学习语言] learn languages
#syntanode.1.1.1.0 [] learn
#syntanode.1.1.1.1 [] languages
#text 当我们能够正确地切分和组合、知道每个成分的意思时，便已经能相当程度地领悟到语言的核心逻辑了，而这全程没有引入任何传统语法理论中的术语。
#text 接下来，为了更进一步地理解一门语言，甚至或多或少地总结出某些规律，我们可以试着对一个树状图中的语块打上不同的类型标记，就像传统语法理论中词有“名词”、“动词”等划分一样。
#text 对语块的类型划分很大程度上是一种人为的策略。在讨论具体怎么划分前，我们需要讨论“合理的划分策略”应该满足哪些特征。在我看来，这个策略至少需要足够简单（需要让人容易理解）、足够通用（不能只是专门针对个别语言的）、足够有区分度（两种语块之间不能太相似）。
#text 综合各种考虑，我将语块划分为以下七种类型（准确来说是六种，最后一种本质上是“非前面六种类型”）：
#text 首先是四种最基本的类型。
#text N（◣4288◥），即“名块”，顾名思义大致像名词、名词性短语一样。所谓代词、数词一般也在其中。
#text V（◣675◥）即“动块”，类似动词。
#text O（◣3138◥）即“形容块”，类似形容词。所谓冠词一般也在其中。
#text U（◣4778◥）即“副块”，类似副词。用来形容◣675◥或者◣3138◥。
#text 这四种已经足以构成语言的主干，比如：
#syntanode [v]
#syntanode.0 [n] 逻辑
#syntanode.1 [v]
#syntanode.1.0 [v]
#syntanode.1.0.0 [v] 变得
#syntanode.1.0.1 [o]
#syntanode.1.0.1.0 [u] 更加
#syntanode.1.0.1.1 [o] 清晰
#syntanode.1.1 [u] 了
#text 在这里，我们可以观察到一个重要现象。在同一个语块下方同层级的几个语块中，似乎有一个语块显得更加核心，周围的语块仿佛只是修饰它的，而上级语块会继承它的类型。我们把这样的“核心节点”背景加上斜线便一目了然：
#syntanode [v]
#syntanode.0 [v*] 变得更加清晰
#syntanode.1 [u] 了
#text 当然，并不是所有时候都能找到这样的核心的节点。如下图，同层级的几个语块可能地位相等（“轻松”和“愉快”），也可能组合在一起产生某种特殊反应（“整个过程”和“轻松愉快”）：
#syntanode [v]
#syntanode.0 [n] 整个过程
#syntanode.1 [o]
#syntanode.1.0 [o] 轻松
#syntanode.1.1 [o] 愉快
#text 每门语言、每种情况各有其具体规律/规则。对于学习/使用者来说，只要最终能给每个语块标记上正确或者合理的类型，并且知道哪些是核心的语块，绝大多数情况下就已经完全足够了。
#text 接下来的两种类型是非常功能性的。
#text Z（◣1080◥）即“类块”，用于“改变类型”，比如像介词一样“将◣4288◥类型变为◣3138◥或◣4778◥”。
#syntanode [v]
#syntanode.0 [v*] 飞
#syntanode.1 [u]
#syntanode.1.0 [z] 往
#syntanode.1.1 [n] 月球
#text 可以看到，“往月球”的语块类型是不同于“往”或者“月球”的。“往”这个◣1080◥凑近“月球”这个◣4288◥后，整体却不再是◣4288◥，而是成为了可以用于形容“飞”的◣4778◥（“往月球”）。
#syntanode [v]
#syntanode.0 [n]
#syntanode.0.0 [o]
#syntanode.0.0.0 [o] 温暖
#syntanode.0.0.1 [c] 的
#syntanode.0.1 [n*] 被窝
#syntanode.1 [v*] 是
#syntanode.2 [n]
#syntanode.2.0 [o]
#syntanode.2.0.0 [n] 我
#syntanode.2.0.1 [c] 的
#syntanode.2.1 [n*] 秘密基地
#text 再比如上图中的“的”也是◣1080◥，无论前面是什么类型（“温暖”、“我”），最终整体的类型都是◣3138◥（“温暖的”、“我的”）。
#text X（◣4734◥）即“连块”，像连词一样，专门用于“整合多个相同类型的语块”。
#syntanode [v]
#syntanode.0 [n]
#syntanode.0.0 [n] 我
#syntanode.0.1 [x] 和
#syntanode.0.2 [n] 你
#syntanode.1 [v*]
#syntanode.1.0 [v*] 是
#syntanode.1.1 [o] 平等的
#text 可以看到，“我”、“你”都是◣4288◥，而“和”这个◣4734◥把它们整合起来变成“我和你”后，整体仍然是◣4288◥。
#text 而难以归类为上述六种类型之一，便作为C（◣5216◥），即“其他块”。
#syntanode [v]
#syntanode.0 [c] 嘿嘿
#syntanode.1 [v] 没想到吧
#text 比如这里的“嘿嘿”，对于语块类型几乎产生不了实质性的影响，也并不形容什么部分。
#text 当然，◣5216◥是可以进一步细分出更多块的，但前面六种已经足够我们应对绝大多数情况的主要问题，因此这里就不再把类型弄复杂了。自由语词汇表中为了方便处理，甚至将◣1080◥和◣4734◥也放进了◣5216◥里，进而数据层面一共只有五种。`,Gn=`#text 注意，这里说的是一般性的规则，并不意味着可以到处直接套用
#text 
#syntanode [] ◣4288◥
#syntanode.0 [] ◣4288◥
#syntanode.1 [*] ◣4288◥
#syntanode [n][手机号码]
#syntanode.0 [n] ◣1081◥
#syntanode.1 [n*] ◣3066◥
#text 
#syntanode [] ◣4288◥
#syntanode.0 [] ◣675◥
#syntanode.1 [*] ◣4288◥
#syntanode [n][飞鸟]
#syntanode.0 [v] ◣1957◥
#syntanode.1 [n*] ◣3901◥
#text 
#syntanode [] ◣675◥
#syntanode.0 [] ◣4288◥
#syntanode.1 [*] ◣675◥
#syntanode [v][喝水]
#syntanode.0 [n] ◣3507◥
#syntanode.1 [v*] ◣3095◥
#text 
#syntanode [] ◣675◥
#syntanode.0 [] ◣675◥
#syntanode.1 [*] ◣675◥
#syntanode [v][喜欢睡觉]
#syntanode.0 [v] ◣1928◥
#syntanode.1 [v*] ◣726◥
#text 
#syntanode [] ◣4288◥
#syntanode.0 [] ◣3138◥
#syntanode.1 [*] ◣4288◥
#syntanode [n][热水]
#syntanode.0 [o] ◣713◥
#syntanode.1 [n*] ◣3507◥
#text 
#syntanode [] ◣3138◥
#syntanode.0 [] ◣4288◥
#syntanode.1 [*] ◣3138◥
#syntanode [o][运气好]
#syntanode.0 [n] ◣596◥
#syntanode.1 [o*] ◣2479◥
#text 
#syntanode [] ◣3138◥
#syntanode.0 [] ◣675◥
#syntanode.1 [*] ◣3138◥
#syntanode [o][跑得快]
#syntanode.0 [v] ◣4828◥
#syntanode.1 [o*] ◣3380◥
#text 注意，这里整个语块本质是◣3138◥，核心是◣3380◥。如果想要表达“快速地跑”（核心是◣675◥），那么可以如下：
#syntanode []
#syntanode.0 [] ◣4778◥
#syntanode.0.0 [] ◣3138◥
#syntanode.0.1 [z] ◣1205◥
#syntanode.1 [] ◣675◥
#syntanode [v][快速地跑]
#syntanode.0 [u]
#syntanode.0.0 [o] ◣3380◥
#syntanode.0.1 [z] ◣1205◥
#syntanode.1 [v*] ◣4828◥
#text 
#text ◣3138◥+◣675◥的情况分为两种
#text 一种是比较直接的：
#syntanode [] ◣675◥
#syntanode.0 [] ◣3138◥
#syntanode.1 [*] ◣675◥
#syntanode [v][感觉奇怪]
#syntanode.0 [o] ◣4369◥
#syntanode.1 [v*] ◣4811◥
#text 另一种，◣3138◥实际上会转为◣4288◥（写法上不变，意思发生变化），然后如同◣4288◥+◣675◥的组合一样
#syntanode [v][讲奇怪的内容]
#syntanode.0 [n][奇怪的事物]
#syntanode.0.0 [o] ◣4369◥
#syntanode.1 [v*] ◣1751◥
#text 
#syntanode [] ◣3138◥
#syntanode.0 [] ◣3138◥
#syntanode.1 [] ◣3138◥
#syntanode [o][晴朗而美好的]
#syntanode.0 [o] ◣4176◥
#syntanode.1 [o] ◣3325◥
#text 注意，这里两个◣3138◥之间地位是平等的，不存在谁修饰谁、谁是核心的情况
#text 
#syntanode [] ◣4288◥
#syntanode.0 [*] ◣4288◥
#syntanode.1 [] ◣4778◥
#syntanode [v][我只爱你]
#syntanode.0 [n] ◣4986◥
#syntanode.1 [c] ◣1314◥
#syntanode.2 [v*]
#syntanode.2.0 [n][唯有你/只有你]
#syntanode.2.0.0 [n*] ◣4633◥
#syntanode.2.0.1 [u] ◣1972◥
#syntanode.2.1 [v*] ◣184◥
#text 
#syntanode [] ◣675◥
#syntanode.0 [*] ◣675◥
#syntanode.1 [] ◣4778◥
#syntanode [v][好好吃饭]
#syntanode.0 [v*] ◣3970◥
#syntanode.1 [u] ◣378◥
#text 
#syntanode [] ◣3138◥
#syntanode.0 [*] ◣3138◥
#syntanode.1 [] ◣4778◥
#syntanode [o][很简单]
#syntanode.0 [o*] ◣3360◥
#syntanode.1 [u] ◣1733◥`,Mn=`#text ◣4288◥变◣675◥：
#text ◣"xxx",138◥：做什么，比如◣4942,138◥、◣3175,138◥（注意，一般是有固定搭配的，不是随便都能加◣138◥的）
#text ◣"xxx",1557◥：什么化，比如◣2291,1557◥、◣564,1557◥（注意，有一些加◣1557◥后是有特定意思的，比如◣527◥、◣1398◥、◣2462◥）
#text 
#text ◣4288◥变◣3138◥：
#text ◣"xxx",4590◥：带有xxx性质的，比如◣1193,4590,1737◥
#text ◣"xxx",3759◥：（属于）xxx的，比如◣2508,3759,1848◥
#text 
#text ◣4288◥变◣4778◥：
#text ◣"xxx",1205◥：xxx地，比如◣1193,1205,4205◥
#text 
#text ◣675◥变◣4288◥：
#text ◣"xxx",577◥（◣"xxx"◥不以◣"u"◥结尾）或者◣"xxx",4516◥（◣"xxx"◥以◣"u"◥结尾），比如◣4828,577◥、◣729,4516◥
#text 
#text ◣675◥变◣3138◥：
#text ◣"xxx",3734◥、◣"xxx",3771◥等，可见其他专门的篇章
#text 
#text ◣675◥变◣4778◥：
#text ◣"xxx",1205◥：xxx地，比如◣1957,1205,4917◥
#text 
#text ◣3138◥变◣4288◥：
#text ◣"xxx",577◥（◣"xxx"◥不以◣"u"◥结尾）或者◣"xxx",4516◥（◣"xxx"◥以◣"u"◥结尾），比如◣580,577◥、◣123,4516◥
#text 
#text ◣3138◥变◣675◥：
#text ◣"xxx",1557◥：什么化，比如◣2590,1557◥、◣4369,1557◥（同样地，有一些加◣1557◥后是有特定意思的，比如◣1051◥、◣2322◥）
#text 
#text ◣3138◥变◣4778◥：
#text ◣"xxx",1205◥：xxx地，比如◣4447,1205,3495◥
#text 此外，◣3138◥有一个比较特殊的变◣4778◥的用法◣"xxx",4571◥，只用于一些固定搭配，比如◣640◥（尤其是）、◣718◥（怎么样）`,$n=`#text 自由语里，按连接的对象有多大，连接词分三档。
#text 连接两个◣188◥：◣3157◥（并且）、◣2696◥（或者）、◣4711◥（而，两者对立、相反）。
#syntanode [n][我和TA]
#syntanode.0 [n] ◣4986◥
#syntanode.1 [x] ◣3157◥
#syntanode.2 [n] ◣2212◥
#syntanode [o][好吃或者昂贵的]
#syntanode.0 [o] ◣4430◥
#syntanode.1 [x] ◣2696◥
#syntanode.2 [o] ◣1266◥
#syntanode [n][美味却昂贵的蛋糕]
#syntanode.0 [o][美味却昂贵的]
#syntanode.0.0 [o] ◣4430◥
#syntanode.0.1 [x] ◣4711◥
#syntanode.0.2 [o] ◣1266◥
#syntanode.1 [n*] ◣4335◥
#text 连接两个不含◣4513◥/◣4639◥/◣3320◥的语块：◣892◥（并且）、◣3732◥（或者）、◣1361◥（而）。
#syntanode [v][喜欢很多，却买不起]
#syntanode.0 [v][喜欢很多]
#syntanode.0.0 [n] ◣2605◥
#syntanode.0.1 [v*] ◣726◥
#syntanode.1 [x] ◣1361◥
#syntanode.2 [v][买不起]
#syntanode.2.0 [v] ◣2733◥
#syntanode.2.1 [v*] ◣1670◥
#text 连接两个有可能含◣4513◥/◣4639◥/◣3320◥的语块（为了方便指代，这种我们叫它“分句”）：用◣3157,5316◥、◣2696,5316◥、◣4711,5316◥；不想分辨到底用哪个的话可以直接用通用的◣3147◥。
#syntanode [][我很多都喜欢，但买不起]
#syntanode.0 []
#syntanode.0.0 [n] ◣4986◥
#syntanode.0.1 [c] ◣1314◥
#syntanode.0.2 [v*]
#syntanode.0.2.0 [n] ◣2605◥
#syntanode.0.2.1 [v*] ◣726◥
#syntanode.1 [x] ◣3147◥
#syntanode.2 []
#syntanode.2.0 [v] ◣2733◥
#syntanode.2.1 [v*] ◣1670◥
#text 
#text ◣4892◥、◣2589◥、◣3137◥、◣2730◥、◣5228◥、◣1522◥、◣1329◥、◣3347◥等连接词一般来说有三种形式。以◣4892◥为例：
#text 分句◣4892◥分句：因为后面，所以前面。
#syntanode [][TA很不开心，因为失败了]
#syntanode.0 [v]
#syntanode.0.0 [n] ◣2212◥
#syntanode.0.1 [c] ◣1314◥
#syntanode.0.2 [o]
#syntanode.0.2.0 [o*] ◣58◥
#syntanode.0.2.1 [u] ◣1733◥
#syntanode.1 [x] ◣4892◥
#syntanode.2 [o]
#syntanode.2.0 [o*] ◣2562◥
#syntanode.2.1 [u] ◣4636◥
#text 分句◣4892,1100◥分句：因为前面，所以后面。
#syntanode [][因为失败了，所以TA很不开心]
#syntanode.0 [o]
#syntanode.0.0 [o*] ◣2562◥
#syntanode.0.1 [u] ◣4636◥
#syntanode.1 [x] ◣4892,1100◥
#syntanode.2 [v]
#syntanode.2.0 [n] ◣2212◥
#syntanode.2.1 [c] ◣1314◥
#syntanode.2.2 [o]
#syntanode.2.2.0 [o*] ◣58◥
#syntanode.2.2.1 [u] ◣1733◥
#text ◣"xxx",4892,4571◥：因为xxx。这里◣4892,4571◥是◣1080◥，和前面的◣4288◥一起组成◣4778◥，修饰后面的部分。
#syntanode [o][因为你而开心]
#syntanode.0 [u][因为你]
#syntanode.0.0 [n] ◣4633◥
#syntanode.0.1 [z] ◣4892,4571◥
#syntanode.1 [o*] ◣1706◥
#text 当然，能这么用不意味着常用，比如几乎不会有◣2730,1100◥这种奇怪的用法
#text 此外，有时候可能加上◣1972◥、◣2640◥等来形容这些连接词，比如（注意下面这些例子里这些词所加的位置）：
#text ◣4892,2640,4986,1314,726◥：只是因为我喜欢
#text ◣3902,5228,2640,1100,3603,140◥：试试就会了
#text ◣21,1329,1972,4571,4590,3764◥：只有人类除外的世界
#text 
#text ◣358◥连接两个分句，表示逻辑或时间上的先后。
#syntanode [][把蛋准备好后生火]
#syntanode.0 [v]
#syntanode.0.0 [n] ◣3246,662◥
#syntanode.0.1 [v*] ◣4484◥
#syntanode.1 [x] ◣358◥
#syntanode.2 [v] ◣1777◥`,Cn=new Set(["n","v","o","u","x","z","c"]),H=32;class r extends Error{constructor(t,e){super(e),this.line=t,this.name="GrammarFileError"}}const On=n=>typeof n=="number"?Number.isInteger(n):typeof n=="string",N=n=>({type:"plaintext",data:{value:n}}),Rn=n=>({type:"nortu",data:{tokens:n}}),L=n=>{const t=[];for(const e of n){if(e.type==="nortu"){t.push(e);continue}if(e.data.value==="")continue;const o=t[t.length-1];if((o==null?void 0:o.type)==="plaintext"){t[t.length-1]=N(o.data.value+e.data.value);continue}t.push(e)}return t},Fn=n=>{const t=L(n);return t.length===0?[N("")]:t},Wn=n=>n!==void 0&&n.trim()!==""?n:void 0,C=(n,t)=>{const e=Wn(t.meaning);return{...n===void 0?{}:{nodeType:n},...e===void 0?{}:{meaning:e},...t.isCore===!0?{isCore:!0}:{},...t.textSegments===void 0?{}:{textSegments:t.textSegments},subNodes:t.subNodes}},Xn=n=>n.isCore===!0?C(n.nodeType,{meaning:n.meaning,textSegments:n.textSegments,subNodes:n.subNodes}):n,Hn=n=>{if(n.length<2)return n.map(Xn);let t=!1;return n.map(e=>e.isCore!==!0?e:t?C(e.nodeType,{meaning:e.meaning,textSegments:e.textSegments,subNodes:e.subNodes}):(t=!0,e))},B=(n,t)=>{const e=Hn(n.subNodes.map(a=>B(a,!1))),o=n.textSegments;let s;if(o!==void 0&&o.length>0){const a=L(o);s=a.length===0?[N("")]:a}return C(n.nodeType,{meaning:n.meaning,isCore:t?void 0:n.isCore,textSegments:s===void 0&&e.length===0?[N("")]:s,subNodes:e})},In=n=>B(n,!0),D=(n,t)=>{let e;try{e=JSON.parse(`[${n}]`)}catch{throw new r(t,"◣…◥ 里的 tokens 不是合法的 JSON 数组元素写法")}if(!Array.isArray(e)||!e.every(On))throw new r(t,"◣…◥ 里的 tokens 只允许整数或字符串");return e},Ln=(n,t,e)=>{let o=!1,s=!1;for(let a=t;a<n.length;a+=1){const y=n[a];if(o){s?s=!1:y==="\\"?s=!0:y==='"'&&(o=!1);continue}if(y==='"'){o=!0;continue}if(y==="◥")return a;if(y==="◣")throw new r(e,"多余的 ◣：语块标记不能嵌套")}throw new r(e,"◣ 没有配对的 ◥")},V=(n,t)=>{const e=[];let o="",s=0;const a=()=>{o!==""&&(e.push(N(o)),o="")};for(;s<n.length;){const y=n[s];if(y==="◥")throw new r(t,"多余的 ◥：没有对应的 ◣");if(y!=="◣"){o+=y,s+=1;continue}a();const m=Ln(n,s+1,t),c=D(n.slice(s+1,m),t);e.push(Rn(c)),s=m+1}return a(),e},Bn=(n,t,e)=>{let o="",s=t;for(;s<n.length;){const a=n[s];if(a==="\\"){const y=n[s+1];if(y!=="\\"&&y!=="["&&y!=="]")throw new r(e,"释义里的反斜杠只能写成 \\\\、\\[ 或 \\]");o+=y,s+=2;continue}if(a==="[")throw new r(e,"释义里的 [ 要写成 \\[");if(a==="]")return{value:o,next:s+1};o+=a,s+=1}throw new r(e,"释义缺少结尾的 ]")},I=(n,t)=>{if(!n.startsWith("["))throw new r(t,"语法树节点必须以 [属性] 开头（没有类型就写 []）");const e=n.indexOf("]",1);if(e===-1)throw new r(t,"属性方括号缺少结尾的 ]");const o=n.slice(1,e);let s,a=!1;if(o!=="")if(o==="*")a=!0;else{const d=o.endsWith("*"),i=d?o.slice(0,-1):o;if(!Cn.has(i))throw new r(t,`未知的语法树节点类型：${i}（可用 n/v/o/u/x/z/c）`);s=i,a=d}let y=e+1,m;if(n[y]==="["){const d=Bn(n,y+1,t);m=d.value,y=d.next}let c;if(y<n.length){if(n[y]!==" ")throw new r(t,"属性 / 释义方括号后面要么结束，要么空一格再写节点自身文本");const d=V(n.slice(y+1),t);c=d.length===0?[N("")]:d}return{...s===void 0?{}:{nodeType:s},...m===void 0?{}:{meaning:m},...a?{isCore:!0}:{},...c===void 0?{}:{textSegments:c},subNodes:[]}},Dn=n=>n==="#syntanode"||n.startsWith("#syntanode ")||n.startsWith("#syntanode."),Vn=n=>{const t=n.startsWith("\uFEFF")?n.slice(1):n;try{const e=t.replace(/\r\n?/g,`
`);if(e==="")return{ok:!0,blocks:[{type:"text",data:{segments:[N("")]}}]};const o=e.split(`
`);o[o.length-1]===""&&o.pop();const s=[];let a=null,y=new Map;for(let c=0;c<o.length;c+=1){const d=o[c],i=c+1;if(d==="")throw new r(i,'空行不是合法块（空文本块写成 "#text "）');if(d==="#text"||d.startsWith("#text ")){a=null,y=new Map;const b=d==="#text"?"":d.slice(6),f=V(b,i);s.push({type:"text",data:{segments:f.length===0?[N("")]:f}});continue}if(d==="#nortu"||d.startsWith("#nortu ")){if(a=null,y=new Map,!d.startsWith("#nortu "))throw new r(i,"语块块缺少 ◣…◥（写成 #nortu ◣tokens◥）");const b=d.slice(7);if(!b.startsWith("◣")||!b.endsWith("◥"))throw new r(i,"语块块必须整行写成 #nortu ◣tokens◥");const f=D(b.slice(1,-1),i);s.push({type:"nortu",data:{tokens:f}});continue}if(Dn(d)){if(d==="#syntanode"||d.startsWith("#syntanode ")){if(!d.startsWith("#syntanode "))throw new r(i,"语法树根节点缺少 [属性]（没有类型就写 #syntanode []）");const g=I(d.slice(11),i);if(g.isCore===!0)throw new r(i,"语法树根节点不能标 *");a=g,y=new Map([["",g]]),s.push({type:"syntanode",data:{node:g}});continue}if(a===null)throw new r(i,"语法树子节点行前没有根节点（先写 #syntanode [...]）");const f=d.slice(11),z=f.indexOf(" ");if(z<=0)throw new r(i,"语法树子节点行缺少路径或 [属性]（形如 #syntanode.0 [c]）");const p=f.slice(0,z);if(!/^(0|[1-9]\d*)(\.(0|[1-9]\d*))*$/.test(p))throw new r(i,`语法树路径不合法：${p}（从 0 开始的数字路径，如 #syntanode.0 / #syntanode.0.1）`);const A=p.split(".").map(Number);if(A.length>H)throw new r(i,`语法树超过 ${H} 层`);const k=A.slice(0,-1).join("."),S=y.get(k);if(S===void 0)throw new r(i,`语法树路径 ${p} 的父节点不存在`);const x=S.subNodes.length;if(A[A.length-1]!==x)throw new r(i,`语法树路径 ${p} 的同级编号应为 ${x}（从 0 连续编号）`);const v=I(f.slice(z+1),i);S.subNodes.push(v),y.set(p,v);continue}throw new r(i,"未知的行：每块必须以 #text / #nortu / #syntanode 开头")}const m=s.map(c=>c.type==="syntanode"?{type:"syntanode",data:{node:In(c.data.node)}}:c.type==="text"?{type:"text",data:{segments:Fn(c.data.segments)}}:c);return{ok:!0,blocks:m.length===0?[{type:"text",data:{segments:[N("")]}}]:m}}catch(e){if(e instanceof r)return{ok:!1,error:`第 ${e.line} 行：${e.message}`};throw e}},Kn=Object.assign({"../../assets/grammar/o' ons.nobject":vn,"../../assets/grammar/ud、xu从句.nobject":ln,"../../assets/grammar/uv.nobject":un,"../../assets/grammar/xuz“从句”.nobject":gn,"../../assets/grammar/“动词时态”.nobject":hn,"../../assets/grammar/“时间状语从句”.nobject":mn,"../../assets/grammar/主宾 主被动.nobject":_n,"../../assets/grammar/人称 这 那.nobject":fn,"../../assets/grammar/使动.nobject":pn,"../../assets/grammar/其他“状语从句”.nobject":wn,"../../assets/grammar/副块及相关内容.nobject":bn,"../../assets/grammar/单复数.nobject":jn,"../../assets/grammar/否定.nobject":Nn,"../../assets/grammar/数字.nobject":zn,"../../assets/grammar/更 最 倍.nobject":An,"../../assets/grammar/来 去 对.nobject":Sn,"../../assets/grammar/疑问句.nobject":kn,"../../assets/grammar/的.nobject":En,"../../assets/grammar/能 可能.nobject":Tn,"../../assets/grammar/语块.nobject":Pn,"../../assets/grammar/语块组合一般规则.nobject":Gn,"../../assets/grammar/语块转换一般规则.nobject":Mn,"../../assets/grammar/连接词 关联词.nobject":$n}),K=[{title:"基础概念",topics:["语块","语块组合一般规则","语块转换一般规则"]},{title:"句子骨架",topics:["人称 这 那","单复数","主宾 主被动","的","uv","o' ons"]},{title:"谓语与句式",topics:["“动词时态”","使动","能 可能","否定","疑问句"]},{title:"修饰与扩展",topics:["副块及相关内容","更 最 倍","数字","来 去 对"]},{title:"从句",topics:["连接词 关联词","ud、xu从句","xuz“从句”","“时间状语从句”","其他“状语从句”"]}],Un="其他",Yn=/\.nobject$/i,qn=n=>n.slice(n.lastIndexOf("/")+1).replace(Yn,"").trim(),G=new Map;K.forEach((n,t)=>{n.topics.forEach((e,o)=>{G.set(e,{group:t,index:o})})});const Jn=Object.entries(Kn).flatMap(([n,t])=>{const e=Vn(t);return e.ok?[{key:n,id:0,title:qn(n),blocks:e.blocks}]:(console.error(`[grammar] ${n} 解析失败：${e.error}`),[])}),E=K.map(n=>({title:n.title,docs:[]})),P=[];for(const n of Jn){const t=G.get(n.title);t?E[t.group].docs.push(n):P.push(n)}for(const n of E)n.docs.sort((t,e)=>{var o,s;return(((o=G.get(t.title))==null?void 0:o.index)??0)-(((s=G.get(e.title))==null?void 0:s.index)??0)});P.length>0&&(P.sort((n,t)=>n.title.localeCompare(t.title,"zh-Hans-CN")),E.push({title:Un,docs:P}));const U=E.flatMap(n=>n.docs);U.forEach((n,t)=>{n.id=t+1});const ot=n=>{if(!(!n||!/^\d+$/.test(n)))return U.find(t=>t.id===Number(n))},Zn=new Map(E.flatMap(n=>n.docs.map(t=>[t.key,n.title]))),st=n=>n===void 0?"":Zn.get(n)??"";export{et as G,ot as a,st as b,E as c,U as g};

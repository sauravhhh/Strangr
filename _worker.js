// Strangr — anonymous stranger text chat. No signup, no message storage.
// Single Worker: serves the page, /ws goes to one Durable Object holding rooms in memory.

const HTML = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Strangr</title>
<meta name="description" content="Strangr — drop into a room with strangers. No sign-up.">
<meta name="theme-color" content="#fafafa">
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2064%2064%27%3E%3Crect%20x%3D%276%27%20y%3D%277%27%20width%3D%2752%27%20height%3D%2740%27%20rx%3D%2713%27%20fill%3D%27%237c5cff%27%2F%3E%3Cpath%20d%3D%27M20%2045l-3%2013%2017-13z%27%20fill%3D%27%237c5cff%27%2F%3E%3Crect%20x%3D%2719%27%20y%3D%2720%27%20width%3D%277%27%20height%3D%277%27%20fill%3D%27%23fff%27%2F%3E%3Crect%20x%3D%2738%27%20y%3D%2720%27%20width%3D%277%27%20height%3D%277%27%20fill%3D%27%23fff%27%2F%3E%3Crect%20x%3D%2726%27%20y%3D%2733%27%20width%3D%274%27%20height%3D%274%27%20fill%3D%27%23fff%27%2F%3E%3Crect%20x%3D%2730%27%20y%3D%2736%27%20width%3D%274%27%20height%3D%274%27%20fill%3D%27%23fff%27%2F%3E%3Crect%20x%3D%2734%27%20y%3D%2733%27%20width%3D%274%27%20height%3D%274%27%20fill%3D%27%23fff%27%2F%3E%3C%2Fsvg%3E">
<link rel="apple-touch-icon" href="data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2064%2064%27%3E%3Crect%20x%3D%276%27%20y%3D%277%27%20width%3D%2752%27%20height%3D%2740%27%20rx%3D%2713%27%20fill%3D%27%237c5cff%27%2F%3E%3Cpath%20d%3D%27M20%2045l-3%2013%2017-13z%27%20fill%3D%27%237c5cff%27%2F%3E%3Crect%20x%3D%2719%27%20y%3D%2720%27%20width%3D%277%27%20height%3D%277%27%20fill%3D%27%23fff%27%2F%3E%3Crect%20x%3D%2738%27%20y%3D%2720%27%20width%3D%277%27%20height%3D%277%27%20fill%3D%27%23fff%27%2F%3E%3Crect%20x%3D%2726%27%20y%3D%2733%27%20width%3D%274%27%20height%3D%274%27%20fill%3D%27%23fff%27%2F%3E%3Crect%20x%3D%2730%27%20y%3D%2736%27%20width%3D%274%27%20height%3D%274%27%20fill%3D%27%23fff%27%2F%3E%3Crect%20x%3D%2734%27%20y%3D%2733%27%20width%3D%274%27%20height%3D%274%27%20fill%3D%27%23fff%27%2F%3E%3C%2Fsvg%3E">
<style>
*{box-sizing:border-box;margin:0}html,body{height:100%}
body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#fafafa;color:#17171c;display:flex;flex-direction:column}
button{font:inherit;cursor:pointer}input,select{font:inherit}
header{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid #e7e7ec}
.logo{display:grid;place-items:center}.logoSvg{display:block}
h1{font-size:20px;letter-spacing:.2px}.sp{flex:1}
.pill{font-size:12px;color:#6b6b78;border:1px solid #e0e0e8;border-radius:99px;padding:5px 10px;white-space:nowrap}
.dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#43d17c;margin-right:6px}
main{flex:1;min-height:0;display:flex;flex-direction:column;max-width:760px;width:100%;margin:0 auto}
.screen{flex:1;min-height:0;display:flex;flex-direction:column;padding:18px 16px;overflow:auto}
.hidden{display:none!important}
.hero{font-size:34px;line-height:1.12;font-weight:800;margin:14px 0 8px}.hero em{color:#7c5cff;font-style:normal}
.sub{color:#6b6b78;margin-bottom:22px}
.me{display:flex;align-items:center;gap:12px;background:#ffffff;border:1px solid #e4e4ea;border-radius:16px;padding:12px;margin-bottom:18px}
.me b{font-size:17px}.me small{color:#6b6b78;display:block}
.ghost{background:none;border:1px solid #d8d8e2;color:#17171c;border-radius:10px;padding:8px 12px}
.modes{display:grid;gap:10px;margin-bottom:18px}
.mode{text-align:left;background:#ffffff;border:1.5px solid #e4e4ea;color:#17171c;border-radius:16px;padding:14px}
.mode b{font-size:17px}.mode span{display:block;color:#6b6b78;font-size:13px;margin-top:3px}
.mode.sel{border-color:#7c5cff;background:#f1ecff}
label{font-size:12px;color:#6b6b78;text-transform:uppercase;letter-spacing:.08em;display:block;margin:0 0 8px}
select{width:100%;background:#ffffff;color:#17171c;border:1px solid #e4e4ea;border-radius:12px;padding:12px;margin-bottom:18px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:24px}
.chip{background:#ffffff;border:1px solid #e0e0e8;color:#3d3d48;border-radius:99px;padding:8px 13px}
.chip.sel{background:#7c5cff;border-color:#7c5cff;color:#fff}
.go{background:#7c5cff;color:#fff;border:0;border-radius:16px;padding:16px;font-size:17px;font-weight:700;width:100%}
.go:disabled{opacity:.5}
.roombar{display:flex;align-items:center;gap:8px;padding:10px 16px;border-bottom:1px solid #e7e7ec;flex-wrap:wrap}
.members{display:flex;gap:6px;flex-wrap:wrap;padding:10px 16px;border-bottom:1px solid #e7e7ec}
.member{display:flex;align-items:center;gap:7px;background:#ffffff;border:1px solid #e4e4ea;border-radius:99px;padding:4px 11px 4px 4px;font-size:13px;color:#17171c}
.member.muted{opacity:.4;text-decoration:line-through}
#msgs{flex:1;overflow:auto;padding:14px 16px;display:flex;flex-direction:column;gap:10px}
.sys{align-self:center;color:#8a8a96;font-size:12.5px;text-align:center}
.msg{max-width:82%;background:#f0f0f4;border-radius:16px 16px 16px 5px;padding:9px 12px;align-self:flex-start;word-break:break-word}
.msg.mine{align-self:flex-end;background:#7c5cff;color:#fff;border-radius:16px 16px 5px 16px}
.msg .who{font-size:11.5px;color:#7c5cff;margin-bottom:2px;display:flex;gap:6px;align-items:center}
.msg.mine .who{color:#e6deff}
#typing{min-height:20px;padding:0 16px;color:#8a8a96;font-size:13px}
.composer{display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));border-top:1px solid #e7e7ec}
.composer input{flex:1;background:#ffffff;border:1px solid #e4e4ea;color:#17171c;border-radius:14px;padding:13px;min-width:0}
.send{background:#7c5cff;color:#fff;border:0;border-radius:14px;padding:0 18px;font-weight:700}
.small{padding:8px 12px;border-radius:10px}
</style></head><body>
<header><div class="logo"><svg class='logoSvg' width='34' height='34' role='img' aria-label='Strangr logo' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect x='6' y='7' width='52' height='40' rx='13' fill='#7c5cff'/><path d='M20 45l-3 13 17-13z' fill='#7c5cff'/><rect x='19' y='20' width='7' height='7' fill='#fff'/><rect x='38' y='20' width='7' height='7' fill='#fff'/><rect x='26' y='33' width='4' height='4' fill='#fff'/><rect x='30' y='36' width='4' height='4' fill='#fff'/><rect x='34' y='33' width='4' height='4' fill='#fff'/></svg></div><h1>Strangr</h1><div class="sp"></div><div class="pill"><span class="dot"></span><span id="stats">connecting</span></div></header>
<main>
<section id="lobby" class="screen">
  <div class="hero">Strangers in.<br><em>Names out.</em></div>
  <p class="sub">Anonymous text chat. Nothing is saved.</p>
  <div class="me"><span id="myAvatar"></span><div style="flex:1"><b id="myNick"></b><small id="myCountry"></small></div><button class="ghost" id="reroll">New look</button></div>
  <div class="modes" id="modes">
    <button class="mode sel" data-mode="crowd"><b>Crowd</b><span>One room, up to 10 strangers</span></button>
    <button class="mode" data-mode="duo"><b>1 : 1</b><span>Just you and one stranger</span></button>
    <button class="mode" data-mode="country"><b>My country</b><span>Strangers from your country only</span></button>
  </div>
  <label>Language</label>
  <select id="lang"><option value="any">Any language</option><option value="en">English</option><option value="hi">Hindi</option><option value="as">Assamese</option><option value="bn">Bengali</option></select>
  <label>Vibes · pick up to 3</label>
  <div class="chips" id="vibes"></div>
  <button class="go" id="go">Drop me in</button>
</section>
<section id="room" class="hidden" style="flex:1;min-height:0;display:flex;flex-direction:column">
  <div class="roombar"><b id="roomTitle">Room</b><span class="pill" id="roomCount"></span><div class="sp"></div>
  <button class="ghost small" id="next">Next</button><button class="ghost small" id="leave">Leave</button></div>
  <div class="members" id="members"></div>
  <div id="msgs"></div><div id="typing"></div>
  <form class="composer" id="composer"><input id="text" maxlength="500" placeholder="Say something" autocomplete="off"><button class="send">Send</button></form>
</section>
</main>
<script>
const $=id=>document.getElementById(id);
const ADJ=["quiet","velvet","amber","cosmic","mellow","swift","lucky","midnight","gentle","brave","curious","sleepy"];
const NOUN=["fox","river","comet","tiger","willow","panda","falcon","lotus","orbit","maple","cobra","pebble"];
const VIBES=["chill","funny","deep talks","music","movies","gaming","study","food","travel","sports","tech","random"];
let mode="crowd",tags=new Set(),muted=new Set(),members=new Map(),me=null,myCC="",typingTimer=null,lastTyping=0;
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
let nick=rnd(ADJ)+"-"+rnd(NOUN),seed=Math.random().toString(36).slice(2,10);
function hash(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function avatar(seed,size){let h=hash(seed);const next=()=>{h=Math.imul(h^h>>>15,2246822519);h^=h>>>13;return h>>>0};
 const hue=next()%360;let cells="";for(let y=0;y<5;y++)for(let x=0;x<3;x++){if(next()%100<48){cells+='<rect x="'+x+'" y="'+y+'" width="1" height="1"/>';if(x<2)cells+='<rect x="'+(4-x)+'" y="'+y+'" width="1" height="1"/>'}}
 return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 5 5" style="border-radius:8px;background:#e7e7ec" fill="hsl('+hue+',80%,65%)">'+cells+'</svg>'}
function flag(cc){if(!cc||cc.length!==2)return "";return String.fromCodePoint(...[...cc.toUpperCase()].map(c=>127397+c.charCodeAt(0)))}
function showMe(){$("myAvatar").innerHTML=avatar(seed,46);$("myNick").textContent=nick;$("myCountry").textContent=myCC?flag(myCC)+" "+myCC:""}
$("reroll").onclick=()=>{nick=rnd(ADJ)+"-"+rnd(NOUN);seed=Math.random().toString(36).slice(2,10);showMe()};
$("modes").onclick=e=>{const b=e.target.closest(".mode");if(!b)return;mode=b.dataset.mode;document.querySelectorAll(".mode").forEach(x=>x.classList.toggle("sel",x===b))};
for(const v of VIBES){const b=document.createElement("button");b.className="chip";b.textContent=v;b.onclick=()=>{if(tags.has(v)){tags.delete(v);b.classList.remove("sel")}else if(tags.size<3){tags.add(v);b.classList.add("sel")}};$("vibes").appendChild(b)}
showMe();
let ws;
function connect(){ws=new WebSocket(location.host.endsWith(".pages.dev")?"wss://strangr.saurabhh.workers.dev/ws":(location.protocol==="https:"?"wss://":"ws://")+location.host+"/ws");
 ws.onmessage=e=>onMsg(JSON.parse(e.data));
 ws.onclose=()=>{$("stats").textContent="reconnecting";setTimeout(connect,1500)};
 ws.onopen=()=>{}};
connect();setInterval(()=>{if(ws&&ws.readyState===1)ws.send(JSON.stringify({t:"ping"}))},25000);
function send(o){if(ws&&ws.readyState===1)ws.send(JSON.stringify(o))}
function sys(t){const d=document.createElement("div");d.className="sys";d.textContent=t;$("msgs").appendChild(d);$("msgs").scrollTop=1e9}
function renderMembers(){$("members").innerHTML="";for(const m of members.values()){const b=document.createElement("button");
 b.className="member"+(muted.has(m.id)?" muted":"");b.innerHTML=avatar(m.seed,24)+"<span></span>";
 b.querySelector("span").textContent=m.nick+" "+flag(m.cc)+(m.id===me?" (you)":"");
 b.title=m.id===me?"":"Tap to mute / unmute";
 b.onclick=()=>{if(m.id===me)return;muted.has(m.id)?muted.delete(m.id):muted.add(m.id);renderMembers()};
 $("members").appendChild(b)}
 $("roomCount").textContent=members.size+" here"}
function onMsg(m){
 if(m.t==="hello"){me=m.id;myCC=m.cc||"";showMe()}
 if(m.t==="stats"){$("stats").textContent=m.online+" online · "+m.rooms+" rooms"}
 if(m.t==="room"){$("lobby").classList.add("hidden");$("room").classList.remove("hidden");$("msgs").innerHTML="";muted.clear();
   members=new Map(m.members.map(x=>[x.id,x]));me=m.me;
   $("roomTitle").textContent=m.mode==="duo"?"1 : 1":m.mode==="country"?"My country":"Crowd room";
   renderMembers();sys(m.members.length>1?"You are in. Say hi.":"Waiting for strangers to wander in…")}
 if(m.t==="join"){members.set(m.member.id,m.member);renderMembers();sys(m.member.nick+" "+flag(m.member.cc)+" joined")}
 if(m.t==="left"){const x=members.get(m.id);members.delete(m.id);renderMembers();if(x)sys(x.nick+" left")}
 if(m.t==="msg"){if(muted.has(m.from))return;const who=members.get(m.from);const d=document.createElement("div");
   d.className="msg"+(m.from===me?" mine":"");d.innerHTML='<div class="who"></div><div class="body"></div>';
   d.querySelector(".who").textContent=(who?who.nick+" "+flag(who.cc):"stranger");
   d.querySelector(".body").textContent=m.text;$("msgs").appendChild(d);$("msgs").scrollTop=1e9;$("typing").textContent=""}
 if(m.t==="typing"){if(muted.has(m.from))return;const who=members.get(m.from);if(!who)return;
   $("typing").textContent=who.nick+" is typing…";clearTimeout(typingTimer);typingTimer=setTimeout(()=>$("typing").textContent="",2500)}
 if(m.t==="lobby"){$("room").classList.add("hidden");$("lobby").classList.remove("hidden")}
}
function find(){send({t:"find",mode,lang:$("lang").value,tags:[...tags],nick,seed})}
$("go").onclick=find;
$("next").onclick=find;
$("leave").onclick=()=>send({t:"leave"});
$("composer").onsubmit=e=>{e.preventDefault();const v=$("text").value.trim();if(!v)return;send({t:"msg",text:v});$("text").value=""};
$("text").oninput=()=>{const n=Date.now();if(n-lastTyping>2000){lastTyping=n;send({t:"typing"})}};
</script></body></html>`;

const MAX = { crowd: 10, duo: 2, country: 10 };
const LANGS = new Set(["any", "en", "hi", "as", "bn"]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/ws") {
      const headers = new Headers(request.headers);
      headers.set("x-strangr-cc", (request.cf && request.cf.country) || "");
      return fetch("https://strangr.saurabhh.workers.dev/ws", { method: request.method, headers });
    }
    if (url.pathname === "/" || url.pathname === "/index.html")
      return new Response(HTML, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    return new Response("not found", { status: 404 });
  }
};

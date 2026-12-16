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
button{font:inherit;cursor:pointer}input{font:inherit}
header{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid #e7e7ec}
.logo{display:grid;place-items:center}.logoSvg{display:block}
h1{font-size:20px;letter-spacing:.2px}.sp{flex:1}
.pill{font-size:12px;color:#6b6b78;border:1px solid #e0e0e8;border-radius:99px;padding:5px 10px;white-space:nowrap}
.dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#43d17c;margin-right:6px}
main{flex:1;min-height:0;display:flex;flex-direction:column;max-width:760px;width:100%;margin:0 auto}
.screen{flex:1;min-height:0;display:flex;flex-direction:column;padding:18px 16px;overflow:auto}
.hidden{display:none!important}
.hero{font-size:34px;line-height:1.12;font-weight:800;margin:14px 0 8px}.hero em{color:#7c5cff;font-style:normal}
.sub{color:#6b6b78;margin-bottom:14px}
.pals{display:flex;gap:8px;margin:0 0 20px}
.pals span{display:block;animation:bob 2.6s ease-in-out infinite}
@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
.me{display:flex;align-items:center;gap:12px;background:#ffffff;border:1px solid #e4e4ea;border-radius:16px;padding:12px;margin-bottom:18px}
.me b{font-size:17px}.me small{color:#6b6b78;display:block}
.ghost{background:none;border:1px solid #d8d8e2;color:#17171c;border-radius:10px;padding:8px 12px}
.modes{display:grid;gap:10px;margin-bottom:18px}
.mode{text-align:left;background:#ffffff;border:1.5px solid #e4e4ea;color:#17171c;border-radius:16px;padding:14px}
.mode b{font-size:17px}.mode span{display:block;color:#6b6b78;font-size:13px;margin-top:3px}
.mode.sel{border-color:#7c5cff;background:#f1ecff}
label{font-size:12px;color:#6b6b78;text-transform:uppercase;letter-spacing:.08em;display:block;margin:0 0 8px}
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
  <div class="pals" id="pals" aria-hidden="true"></div>
  <div class="me"><span id="myAvatar"></span><div style="flex:1"><b id="myNick"></b><small id="myCountry"></small></div><button class="ghost" id="reroll">New look</button></div>
  <div class="modes" id="modes">
    <button class="mode sel" data-mode="crowd"><b>Crowd</b><span>One room, up to 10 strangers</span></button>
    <button class="mode" data-mode="duo"><b>1 : 1</b><span>Just you and one stranger</span></button>
    <button class="mode" data-mode="country"><b>My country</b><span>Strangers from your country only</span></button>
  </div>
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
let mode="crowd",muted=new Set(),members=new Map(),me=null,myCC="",typingTimer=null,lastTyping=0;
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
let nick=rnd(ADJ)+"-"+rnd(NOUN),seed=Math.random().toString(36).slice(2,10);
function hash(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function avatar(seed,size){let h=hash(seed);const next=()=>{h=Math.imul(h^h>>>15,2246822519);h^=h>>>13;return h>>>0};
 const hue=next()%360,ear=next()%4,acc=next()%4,eyes=next()%2,mouth=next()%2;
 const body="hsl("+hue+",75%,68%)",dark="hsl("+hue+",55%,42%)",soft="hsl("+hue+",85%,92%)";
 let s='<svg width="'+size+'" height="'+size+'" viewBox="0 0 64 64" style="border-radius:22%;background:'+soft+'" role="img" aria-label="cute stranger">';
 if(ear===0)s+='<circle cx="15" cy="20" r="8" fill="'+body+'"/><circle cx="49" cy="20" r="8" fill="'+body+'"/><circle cx="15" cy="20" r="3.5" fill="#ffd6e0"/><circle cx="49" cy="20" r="3.5" fill="#ffd6e0"/>';
 if(ear===1)s+='<path d="M14 26 L18 8 L28 20 Z" fill="'+body+'"/><path d="M50 26 L46 8 L36 20 Z" fill="'+body+'"/><path d="M18 21 L20 13 L24 19 Z" fill="#ffd6e0"/><path d="M46 21 L44 13 L40 19 Z" fill="#ffd6e0"/>';
 if(ear===2)s+='<path d="M32 18 Q30 8 24 6" stroke="'+dark+'" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="23" cy="6" r="4" fill="#ffd93d"/>';
 if(ear===3)s+='<path d="M26 16 Q30 6 34 14 Q38 6 40 16" stroke="'+dark+'" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
 s+='<ellipse cx="32" cy="38" rx="21" ry="19" fill="'+body+'"/><ellipse cx="32" cy="46" rx="11" ry="8" fill="#ffffff" opacity=".55"/>';
 s+='<circle cx="19" cy="41" r="4" fill="#ff9eb5" opacity=".8"/><circle cx="45" cy="41" r="4" fill="#ff9eb5" opacity=".8"/>';
 if(eyes===0)s+='<circle cx="24" cy="35" r="3.2" fill="#26222e"/><circle cx="40" cy="35" r="3.2" fill="#26222e"/><circle cx="25.2" cy="33.8" r="1.1" fill="#fff"/><circle cx="41.2" cy="33.8" r="1.1" fill="#fff"/>';
 else s+='<path d="M20 36 Q24 31 28 36" stroke="#26222e" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M36 36 Q40 31 44 36" stroke="#26222e" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
 if(mouth===0)s+='<path d="M28 42 Q32 46 36 42" stroke="#26222e" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
 else s+='<ellipse cx="32" cy="43" rx="2.6" ry="3.2" fill="#26222e"/>';
 if(acc===1)s+='<path d="M44 14 L54 8 L54 20 Z M44 14 L36 8 L36 20 Z" fill="#ff6b9d"/><circle cx="44" cy="14" r="3" fill="#e14b7f"/>';
 if(acc===2)s+='<path d="M40 12 Q52 2 54 12 Q46 20 40 12Z" fill="#51cf66"/><path d="M40 12 Q47 10 53 11" stroke="#2f9e44" stroke-width="1.6" fill="none"/>';
 if(acc===3)s+='<path d="M48 6 l2.2 4.6 5 .7 -3.6 3.5 .9 5 -4.5-2.4 -4.5 2.4 .9-5 -3.6-3.5 5-.7Z" fill="#ffd93d"/>';
 return s+'</svg>'}
function flag(cc){if(!cc||cc.length!==2)return "";return String.fromCodePoint(...[...cc.toUpperCase()].map(c=>127397+c.charCodeAt(0)))}
function showMe(){$("myAvatar").innerHTML=avatar(seed,46);$("myNick").textContent=nick;$("myCountry").textContent=myCC?flag(myCC)+" "+myCC:""}
$("reroll").onclick=()=>{nick=rnd(ADJ)+"-"+rnd(NOUN);seed=Math.random().toString(36).slice(2,10);showMe()};
$("modes").onclick=e=>{const b=e.target.closest(".mode");if(!b)return;mode=b.dataset.mode;document.querySelectorAll(".mode").forEach(x=>x.classList.toggle("sel",x===b))};
showMe();
$("pals").innerHTML=["momo","piku","tara","bholu","nila"].map((s,i)=>'<span style="animation-delay:'+(i*0.35)+'s">'+avatar(s,42)+'</span>').join("");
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
function find(){send({t:"find",mode,lang:"any",tags:[],nick,seed})}
$("go").onclick=find;
$("next").onclick=find;
$("leave").onclick=()=>send({t:"leave"});
$("composer").onsubmit=e=>{e.preventDefault();const v=$("text").value.trim();if(!v)return;send({t:"msg",text:v});$("text").value=""};
$("text").oninput=()=>{const n=Date.now();if(n-lastTyping>2000){lastTyping=n;send({t:"typing"})}};
</script></body></html>`;

const MAX = { crowd: 10, duo: 2, country: 10 };
const LANGS = new Set(["any", "en", "hi", "as", "bn"]);

export class Rooms {
  constructor(state, env) {
    this.state = state;
    this.sessions = new Map(); // ws -> {id, nick, seed, cc, roomId, mode, lang, tags}
    this.rooms = new Map();    // id -> {id, mode, lang, tags, cc, members:Set<ws>}
    this.seq = 0;
  }
  async fetch(request) {
    if (request.headers.get("Upgrade") !== "websocket")
      return new Response("websocket only", { status: 426 });
    const url = new URL(request.url);
    const cc = (request.headers.get("x-strangr-cc") || "").toUpperCase().slice(0, 2);
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    server.accept();
    const s = { id: "u" + (++this.seq) + Math.random().toString(36).slice(2, 6),
      nick: "stranger", seed: "x", cc, roomId: null, mode: null, lang: "any", tags: [] };
    this.sessions.set(server, s);
    server.addEventListener("message", ev => { try { this.onMessage(server, JSON.parse(ev.data)); } catch {} });
    const drop = () => this.disconnect(server);
    server.addEventListener("close", drop);
    server.addEventListener("error", drop);
    this.send(server, { t: "hello", id: s.id, cc });
    this.broadcastStats();
    return new Response(null, { status: 101, webSocket: client });
  }
  send(ws, obj) { try { ws.send(JSON.stringify(obj)); } catch {} }
  stats() {
    let chatting = 0;
    for (const s of this.sessions.values()) if (s.roomId) chatting++;
    return { t: "stats", online: this.sessions.size, rooms: this.rooms.size, chatting };
  }
  broadcastStats() { const st = this.stats(); for (const ws of this.sessions.keys()) this.send(ws, st); }
  memberOf(s) { return { id: s.id, nick: s.nick, seed: s.seed, cc: s.cc }; }
  roomMembers(room) { return [...room.members].map(ws => this.memberOf(this.sessions.get(ws))); }
  compatible(room, s) {
    if (room.mode !== s.mode) return false;
    if (room.members.size >= MAX[room.mode]) return false;
    if (room.mode === "country" && room.cc !== s.cc) return false;
    if (room.lang !== "any" && s.lang !== "any" && room.lang !== s.lang) return false;
    if (room.tags.length && s.tags.length && !room.tags.some(t => s.tags.includes(t))) return false;
    return true;
  }
  leaveRoom(ws, notifySelf) {
    const s = this.sessions.get(ws);
    if (!s || !s.roomId) return;
    const room = this.rooms.get(s.roomId);
    s.roomId = null;
    if (room) {
      room.members.delete(ws);
      for (const other of room.members) this.send(other, { t: "left", id: s.id });
      if (!room.members.size) this.rooms.delete(room.id);
    }
    if (notifySelf) this.send(ws, { t: "lobby" });
  }
  find(ws, s) {
    this.leaveRoom(ws, false);
    let best = null, bestScore = -1;
    for (const room of this.rooms.values()) {
      if (!this.compatible(room, s)) continue;
      let score = room.members.size * 2;
      if (s.mode === "crowd") { // prefer rooms where your country is not present yet
        const ccs = new Set([...room.members].map(w => this.sessions.get(w).cc));
        if (!ccs.has(s.cc)) score += 5;
      }
      if (room.tags.some(t => s.tags.includes(t))) score += 3;
      if (score > bestScore) { bestScore = score; best = room; }
    }
    if (!best) {
      best = { id: "r" + (++this.seq) + Math.random().toString(36).slice(2, 6),
        mode: s.mode, lang: s.lang, tags: s.tags, cc: s.cc, members: new Set() };
      this.rooms.set(best.id, best);
    }
    best.members.add(ws);
    s.roomId = best.id;
    this.send(ws, { t: "room", id: best.id, mode: best.mode, max: MAX[best.mode],
      me: s.id, members: this.roomMembers(best) });
    for (const other of best.members)
      if (other !== ws) this.send(other, { t: "join", member: this.memberOf(s) });
    this.broadcastStats();
  }
  onMessage(ws, m) {
    const s = this.sessions.get(ws);
    if (!s) return;
    if (m.t === "ping") { this.send(ws, this.stats()); return; }
    if (m.t === "find") {
      s.mode = MAX[m.mode] ? m.mode : "crowd";
      s.lang = LANGS.has(m.lang) ? m.lang : "any";
      s.tags = Array.isArray(m.tags) ? m.tags.filter(t => typeof t === "string").slice(0, 3) : [];
      s.nick = String(m.nick || "stranger").slice(0, 24) || "stranger";
      s.seed = String(m.seed || "x").slice(0, 16);
      this.find(ws, s);
      return;
    }
    if (m.t === "leave") { this.leaveRoom(ws, true); this.broadcastStats(); return; }
    if (!s.roomId) return;
    const room = this.rooms.get(s.roomId);
    if (!room) return;
    if (m.t === "msg") {
      const text = String(m.text || "").slice(0, 500).trim();
      if (!text) return;
      for (const other of room.members)
        this.send(other, { t: "msg", from: s.id, text, ts: Date.now() });
    } else if (m.t === "typing") {
      for (const other of room.members)
        if (other !== ws) this.send(other, { t: "typing", from: s.id });
    }
  }
  disconnect(ws) {
    if (!this.sessions.has(ws)) return;
    this.leaveRoom(ws, false);
    this.sessions.delete(ws);
    this.broadcastStats();
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/ws") {
      const cc = request.headers.get("x-strangr-cc") || (request.cf && request.cf.country) || "";
      const id = env.ROOMS.idFromName("global");
      const stub = env.ROOMS.get(id);
      const headers = new Headers(request.headers);
      headers.set("x-strangr-cc", cc);
      return stub.fetch(new Request(request.url, { method: request.method, headers }));
    }
    if (url.pathname === "/" || url.pathname === "/index.html")
      return new Response(HTML, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    return new Response("not found", { status: 404 });
  }
};

/* ───────────────────────── STUDIO FIG. · 小红书模版 ───────────────────────── */

const LOGO_PATH = "M 43.214 0.999 C 43.094 4.972 41.419 9.669 38.576 14.01 C 36.032 17.893 31.124 22.973 24.046 29.051 C 21.675 31.086 18.654 33.759 17.331 34.991 C 8.636 43.086 3.248 51.216 1.171 59.374 C -0.197 64.75 -0.369 70.234 0.67 75.345 C 2.555 84.615 8.526 92.052 17.745 96.61 C 22.82 99.12 28.271 100.66 34.573 101.366 C 38.716 101.829 38.597 101.825 38.47 101.507 C 38.24 100.929 33.947 89.166 33.84 88.818 C 33.754 88.542 34.808 89.117 38.337 91.271 C 40.871 92.818 43.183 94.227 43.473 94.402 L 44.001 94.72 L 44.311 94.012 C 44.481 93.623 45.474 91.281 46.518 88.809 C 47.562 86.336 48.457 84.313 48.506 84.312 C 48.556 84.312 49.547 86.558 50.708 89.303 C 51.87 92.048 52.881 94.39 52.954 94.508 C 53.052 94.665 54.408 93.913 58.106 91.652 C 60.867 89.964 63.156 88.613 63.193 88.65 C 63.23 88.687 62.319 91.308 61.168 94.476 C 58.537 101.718 58.564 101.643 58.636 101.713 C 58.669 101.745 59.815 101.666 61.183 101.538 C 67.974 100.903 73.716 99.4 78.757 96.939 C 85.969 93.418 91.029 88.549 94.024 82.25 C 97.848 74.205 97.995 64.028 94.417 55.088 C 92.238 49.645 88.939 44.675 83.864 39.186 C 81.358 36.476 78.66 33.963 72.705 28.79 C 63.192 20.525 59.389 16.289 56.637 10.896 C 54.99 7.666 54.044 4.506 53.858 1.609 L 53.755 0 L 48.499 0 L 43.244 0 L 43.214 0.999 Z";
const logoSVG = (cls) => `<svg class="${cls}" viewBox="0 0 97 101.732" fill="currentColor"><path d="${LOGO_PATH}" fill-rule="evenodd"/></svg>`;

const BRAND = "STUDIO FIG.";
const STORE_KEY = "xhs_studiofig_v2";
const TITLE_MAX = 20, BODY_MAX = 1000;

/* ── Supabase ── */
const SUPA_URL = 'https://pfegjomofhqnyrnkdssc.supabase.co';
const SUPA_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBmZWdqb21vZmhxbnlybmtkc3NjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI2MTI5MjMsImV4cCI6MjA5ODE4ODkyM30.Hs7vOd33O3GeBRwtPLtHKgWAq58XoV4PwhKavI_Dzos';
const supa = supabase.createClient(SUPA_URL, SUPA_KEY);

function uid(){ return "p"+Math.random().toString(36).slice(2,9); }

/* ── factory content ── */
function samplePost(){
  return {
    id: uid(),
    name: "AI 设计手册",
    status: "draft",
    createdAt: Date.now(),
    capTitle: "AI设计手册",
    capBody: "UX 设计师必看 📒 这是一份关于 AI 产品设计的完整手册，从首次引导到对话式交互，帮你建立正确的设计心智模型。\n\n#UX设计 #AI产品 #设计干货 #交互设计",
    pages: [
      { id: uid(), type:"cover", title:"UX设计师必看：\n最全面的AI设计手册", img:"assets/sample-cover.png" },
      { id: uid(), type:"inner", title:"如何引导新用户发出第一个 Prompt 👉",
        body:"👉 设计重点：\n帮助用户构建第一个 prompt，降低认知负担，建立正确的心理模型。\n\n👉 交互思路：\n1. 灵感示例：提供可探索的 prompt 示例\n2. 对话式追问：通过追问澄清需求\n3. 输入框引导：用占位文案降低启动成本",
        img:"assets/sample-inner.png" },
      { id: uid(), type:"inner", title:"页面二标题 · 点这里直接改",
        body:"👉 这是一页内页模版。\n点击上方图片可以上传或拖拽替换；点击任意文字即可编辑。\n\n复制本页可以快速做出第 3、4、5 页，保持统一的版式与品牌风格。",
        img:"" },
      { id: uid(), type:"big", title:"大图页 · 1:1 正方形配图",
        body:"👉 适合手机截图、产品展示、重点画面。图片上传后可拖动裁切构图。",
        img:"" }
    ]
  };
}
function blankPost(){
  return {
    id: uid(), name:"未命名帖子", status:"draft", createdAt: Date.now(), capTitle:"", capBody:"",
    pages:[
      { id: uid(), type:"cover", title:"输入封面标题", img:"" },
      { id: uid(), type:"inner", title:"", body:"", img:"" }
    ]
  };
}

/* ── state: { posts:[...], currentId } ── */
let state = load();
function load(){
  try{
    const r = localStorage.getItem(STORE_KEY);
    if(r) return JSON.parse(r);
    // migrate v1 single-post
    const old = localStorage.getItem("xhs_studiofig_v1");
    if(old){
      const o = JSON.parse(old);
      const p = samplePost(); p.pages = o.pages || p.pages;
      return { posts:[p], currentId:null };
    }
  }catch(e){}
  return { posts:[ samplePost() ], currentId:null };
}
let _cloudT;
function save(){
  try{ localStorage.setItem(STORE_KEY, JSON.stringify(state)); }catch(e){}
  clearTimeout(_cloudT);
  _cloudT = setTimeout(cloudSave, 1500);
}
async function cloudSave(){
  try{
    const rows = state.posts.map(p=>({ id:p.id, data:p, updated_at:Date.now() }));
    if(rows.length) await supa.from('posts').upsert(rows, { onConflict:'id' });
  }catch(e){ console.warn('cloud save error', e); }
}
async function cloudLoad(){
  try{
    const { data, error } = await supa.from('posts').select('id, data, updated_at');
    if(error || !data || !data.length) return false;
    const posts = data.map(r=>r.data).filter(Boolean);
    if(!posts.length) return false;
    state.posts = posts;
    state.currentId = null;
    try{ localStorage.setItem(STORE_KEY, JSON.stringify(state)); }catch(e){}
    return true;
  }catch(e){ console.warn('cloud load error', e); return false; }
}

function curPost(){ return state.posts.find(p=>p.id===state.currentId); }

/* ───────────────────────── shared dom refs ───────────────────────── */
const deck = document.getElementById("deck");
const grid = document.getElementById("grid");
document.getElementById("brandLogo").innerHTML = logoSVG("");

/* ───────────────────────── view routing ───────────────────────── */
function goGallery(){
  syncCaption();
  // Directly read inner page titles from DOM before leaving editor
  const p = curPost();
  if(p){
    document.querySelectorAll(".pageblock").forEach(el=>{
      const pg = p.pages.find(x=>x.id===el.dataset.id); if(!pg) return;
      const t = el.querySelector(".i-title");
      if(t) pg.title = (t.textContent||"").replace(/\n/g," ").trim();
    });
    save();
  }
  syncFromDom();
  state.currentId = null; save();
  document.body.dataset.view = "gallery";
  renderGallery();
}
function openPost(id){
  const p = state.posts.find(x=>x.id===id); if(!p) return;
  state.currentId = id; save();
  document.body.dataset.view = "editor";
  loadCaption(); renderEditor();
  document.querySelector(".scroll").scrollTop = 0;
}

/* ───────────────────────── GALLERY ───────────────────────── */
function renderGallery(){
  grid.innerHTML = "";
  document.getElementById("galCount").textContent = `全部帖子 · ${state.posts.length}`;

  const sortedPosts = [...state.posts].sort((a,b)=>(b.createdAt||0)-(a.createdAt||0));
  sortedPosts.forEach(p=>{
    const cover = p.pages.find(x=>x.type==="cover") || p.pages[0];
    const displayName = (p.capTitle && p.capTitle.trim())
      ? p.capTitle.trim()
      : (p.name || "未命名帖子");
    const cardEl = document.createElement("div");
    cardEl.className = "post-card";
    cardEl.innerHTML = `
      <div class="post-thumb">
        <div class="thumb-scale">${coverHTML(cover)}</div>
        <span class="status ${p.status==="published"?"published":"draft"}" data-status title="点击切换发布状态"><span class="ic"></span>${p.status==="published"?"已发":"未发"}</span>
        <span class="count">${p.pages.length} 页</span>
      </div>
      <div class="post-meta">
        <span class="nm">${esc(displayName)}</span>
        <div class="card-actions">
          ${miniBtn("dup","复制","M9 9h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zM5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1")}
          ${miniBtn("del","删除","M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6","danger")}
        </div>
      </div>`;
    // open on thumbnail / name click
    cardEl.querySelector(".post-thumb").addEventListener("click", e=>{
      if(e.target.closest("[data-status]")) return;
      openPost(p.id);
    });
    cardEl.querySelector("[data-status]").addEventListener("click", e=>{
      e.stopPropagation();
      p.status = p.status==="published" ? "draft" : "published";
      save(); renderGallery();
      toast(p.status==="published" ? "已标记为「已发」" : "已标记为「未发」");
    });
    cardEl.querySelector(".nm").addEventListener("click", ()=> openPost(p.id));
    cardEl.querySelectorAll(".iconbtn").forEach(b=>{
      b.addEventListener("click", e=>{ e.stopPropagation(); galleryAction(b.dataset.act, p.id); });
    });
    grid.appendChild(cardEl);

    // scale the cover render to fit thumbnail width (robust: observe size)
    const thumb = cardEl.querySelector(".post-thumb");
    const sc = cardEl.querySelector(".thumb-scale");
    sc.style.width = "1514px"; sc.style.height = "2000px";
    fitThumb(thumb, sc);
    const tct = cardEl.querySelector(".c-title"); if(tct) requestAnimationFrame(()=>fitCoverTitle(tct));
  });

  // new-card tile — always first
  const add = document.createElement("div");
  add.className = "new-card";
  add.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg><span>新建帖子</span>`;
  add.addEventListener("click", createPost);
  grid.prepend(add);
}
function miniBtn(act,title,path,extra=""){
  return `<button class="iconbtn ${extra}" data-act="${act}" title="${title}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg></button>`;
}
function fitThumb(thumb, sc){
  const apply=()=>{ const w=thumb.clientWidth; if(w) sc.style.transform=`scale(${w/1514})`; };
  apply();
  if(window.ResizeObserver){ const ro=new ResizeObserver(apply); ro.observe(thumb); }
  requestAnimationFrame(apply);
  setTimeout(apply, 60);
}
function galleryAction(act, id){
  const i = state.posts.findIndex(p=>p.id===id);
  if(i<0) return;
  if(act==="dup"){
    const copy = JSON.parse(JSON.stringify(state.posts[i]));
    copy.id = uid(); copy.name = (copy.name||"未命名") + " 副本";
    copy.pages.forEach(pg=> pg.id = uid());
    state.posts.splice(i+1,0,copy); save(); renderGallery(); toast("已复制帖子");
  } else if(act==="del"){
    if(state.posts.length<=1){ toast("至少保留一个帖子"); return; }
    if(confirm(`删除帖子「${state.posts[i].name}」？`)){
      const deletedId = state.posts[i].id;
      state.posts.splice(i,1); save(); renderGallery(); toast("已删除帖子");
      supa.from('posts').delete().eq('id', deletedId).catch(e=>console.warn('cloud delete error',e));
    }
  }
}
function createPost(){
  const p = blankPost();
  state.posts.push(p); save();
  openPost(p.id); toast("已新建帖子");
}
document.getElementById("newPost").addEventListener("click", createPost);

/* ───────────────────────── caption panel ───────────────────────── */
const capTitle = document.getElementById("capTitle");
const capBody  = document.getElementById("capBody");
const titleCnt = document.getElementById("titleCnt");
const bodyCnt  = document.getElementById("bodyCnt");

function loadCaption(){
  const p = curPost(); if(!p) return;
  capTitle.value = p.capTitle || "";
  capBody.value  = p.capBody || "";
  updateCounters();
}
function updateCounters(){
  const tl = capTitle.value.length, bl = capBody.value.length;
  titleCnt.textContent = `${tl} / ${TITLE_MAX}`;
  bodyCnt.textContent  = `${bl} / ${BODY_MAX}`;
  titleCnt.className = "cnt" + (tl>=TITLE_MAX?" max":tl>=TITLE_MAX-2?" warn":"");
  bodyCnt.className  = "cnt" + (bl>=BODY_MAX?" max":bl>=BODY_MAX-50?" warn":"");
}
function syncCaption(){
  const p = curPost(); if(!p) return;
  p.capTitle = capTitle.value.slice(0,TITLE_MAX);
  p.capBody  = capBody.value.slice(0,BODY_MAX);
  save();
}
[capTitle, capBody].forEach(el=>{
  el.addEventListener("input", ()=>{ updateCounters(); debouncedCapSave(); });
});
const debouncedCapSave = debounce(syncCaption, 300);

document.getElementById("copyCaption").addEventListener("click", async ()=>{
  syncCaption();
  const p = curPost(); if(!p) return;
  const text = [p.capTitle, p.capBody].filter(Boolean).join("\n\n");
  try{ await navigator.clipboard.writeText(text); toast("已复制标题 + 文案"); }
  catch(e){
    const ta=document.createElement("textarea"); ta.value=text; document.body.appendChild(ta);
    ta.select(); document.execCommand("copy"); ta.remove(); toast("已复制标题 + 文案");
  }
});

document.getElementById("backBtn").addEventListener("click", goGallery);

/* ───────────────────────── EDITOR (pages) ───────────────────────── */
function stripHTML(html){ return String(html||"").replace(/<[^>]+>/g,"").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/\n/g," ").trim(); }

function syncFromDom(){
  const p = curPost(); if(!p) return;
  document.querySelectorAll(".pageblock").forEach(block=>{
    const id = block.dataset.id;
    const pg = p.pages.find(x=>x.id===id);
    if(!pg) return;
    const t = block.querySelector(".c-title, .i-title");
    const b = block.querySelector(".i-body");
    if(t) pg.title = serializeEditable(t);
    if(b) pg.body = serializeEditable(b);
  });
  const firstInner = p.pages.find(x=>x.type!=="cover");
  if(firstInner){
    const plain = stripHTML(firstInner.title);
    if(plain) p.name = plain;
  }
  save();
}

function renderEditor(){
  const p = curPost(); if(!p) return;
  deck.innerHTML = "";
  p.pages.forEach((pg, i)=>{
    const block = document.createElement("div");
    block.className = "pageblock";
    block.dataset.id = pg.id;
    const innerIndex = p.pages.slice(0,i+1).filter(x=>x.type!=="cover").length;
    const label = pg.type==="cover" ? "封面" : pg.type==="big" ? "大图页" : "内页";
    const num = pg.type==="cover" ? "" : `<span class="num">${innerIndex}</span>`;
    block.innerHTML = `
      <div class="pagebar">
        <span class="tag">${label} ${num}</span>
        <div class="toolbtns">
          ${btn("up","上移","M12 19V5M5 12l7-7 7 7")}
          ${btn("down","下移","M12 5v14M19 12l-7 7-7-7")}
          ${pg.type!=="cover"?btn("dup","复制本页","M9 9h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zM5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"):""}
          ${btn("dl","下载本页 PNG","M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3")}
          ${pg.type!=="cover"?btn("del","删除","M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6","danger"):""}
        </div>
      </div>
      <div class="stage">${pg.type==="cover"?coverHTML(pg):pg.type==="big"?bigHTML(pg):innerHTML(pg)}</div>`;
    deck.appendChild(block);
    wireBlock(block, pg);
    if(pg.type==="cover"){ const ct=block.querySelector(".c-title"); requestAnimationFrame(()=>fitCoverTitle(ct)); }
  });
  refreshToolStates();
}

function btn(act,title,path,extra=""){
  return `<button class="iconbtn ${extra}" data-act="${act}" title="${title}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg></button>`;
}
function slotDims(pg){ return pg.type==="cover" ? {W:1434,H:1086} : pg.type==="big" ? {W:1434,H:1434} : {W:1434,H:939}; }
function clamp(v,min,max){ return Math.max(min, Math.min(max, v)); }
function curScale(){ return parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--s")) || 0.29; }
function bgSize(pg){
  const {W,H}=slotDims(pg);
  const cs=Math.max(W/pg.iw, H/pg.ih);
  return { bw:pg.iw*cs*(pg.zoom||1), bh:pg.ih*cs*(pg.zoom||1) };
}
function imgStyle(pg){
  if(!pg.img) return "";
  const url = `url('${cssEsc(pg.img)}')`;
  if(pg.iw && pg.ih){
    const {W,H}=slotDims(pg);
    const {bw,bh}=bgSize(pg);
    let ox = pg.ox==null ? (W-bw)/2 : pg.ox;
    let oy = pg.oy==null ? (H-bh)/2 : pg.oy;
    ox=clamp(ox, W-bw, 0); oy=clamp(oy, H-bh, 0);
    return `background-image:${url};background-size:${bw.toFixed(1)}px ${bh.toFixed(1)}px;background-position:${ox.toFixed(1)}px ${oy.toFixed(1)}px;background-repeat:no-repeat;`;
  }
  return `background-image:${url};background-size:cover;background-position:center;`;
}
function applySlotStyle(slot,pg){ slot.setAttribute("style", imgStyle(pg)); }
function imgSlotHTML(pg, cls){
  const has = !!pg.img;
  return `<div class="imgslot ${cls} ${has?"has-img":""}" data-img style="${imgStyle(pg)}">
    ${ has ? cropBar() : `<div class="badge chrome">${camIcon()} 点击 / 拖拽 / 粘贴图片</div>` }
  </div>`;
}
function cropBar(){
  return `<div class="cropbar" data-cropbar>
    <span class="hintico">${moveIcon()} 拖动裁切</span>
    <button data-crop="out" title="缩小">${svgIc("M5 12h14")}</button>
    <button data-crop="in" title="放大">${svgIc("M12 5v14M5 12h14")}</button>
    <button data-crop="reset" title="复位">${svgIc("M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5")}</button>
    <button data-crop="replace" title="换图">${camIconStroke()}</button>
  </div>`;
}
function svgIc(p){ return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${p}"/></svg>`; }
function moveIcon(){ return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20"/></svg>`; }
function camIconStroke(){ return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`; }
function cssEsc(s){ return String(s).replace(/'/g,"\\'"); }
function camIcon(){ return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`; }
function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }

/* serialize a contenteditable to safe HTML: escaped text + \n line breaks + <span class="hl"> only */
function serializeEditable(el){
  let out="";
  (function walk(node){
    node.childNodes.forEach(n=>{
      if(n.nodeType===3){ out+=esc(n.nodeValue); }
      else if(n.nodeType===1){
        const tag=n.tagName.toLowerCase();
        if(tag==="br"){ out+="\n"; }
        else if(n.classList && n.classList.contains("hl")){ out+='<span class="hl">'; walk(n); out+="</span>"; }
        else if(tag==="div"||tag==="p"){ if(out && !/\n$/.test(out)) out+="\n"; walk(n); }
        else { walk(n); }
      }
    });
  })(el);
  return out.replace(/\n+$/,"");
}

/* 封面标题规则：最多 3 行、高度 ≤ 530px，超出自动缩小字号 */
const TITLE_MAX_H = 530, TITLE_MAX_LINES = 3, TITLE_BASE = 128, TITLE_MIN = 56;
function fitCoverTitle(el){
  if(!el) return;
  const scale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--font-scale")) || 1;
  const base = Math.round(TITLE_BASE*scale), min = Math.round(TITLE_MIN*scale);
  el.style.fontSize = base + "px";
  el.style.maxHeight = "none";
  let size = base;
  for(let g=0; g<120; g++){
    const cs = getComputedStyle(el);
    const lh = parseFloat(cs.lineHeight) || size*1.4;
    const lines = Math.max(1, Math.round(el.scrollHeight / lh));
    if(el.scrollHeight <= TITLE_MAX_H && lines <= TITLE_MAX_LINES) break;
    size -= 3;
    if(size <= min){ size = min; el.style.fontSize = size+"px"; break; }
    el.style.fontSize = size+"px";
  }
  // if 3 lines, apply extra -4px reduction
  {
    const cs2 = getComputedStyle(el);
    const lh2 = parseFloat(cs2.lineHeight) || size*1.4;
    const lines2 = Math.max(1, Math.round(el.scrollHeight / lh2));
    if(lines2 >= 3){ size = Math.max(min, size - 4); el.style.fontSize = size+"px"; }
  }
  el.style.maxHeight = "";   // restore CSS hard cap (530px / line-clamp)
}
window.refitTitles = function(){ document.querySelectorAll(".c-title").forEach(fitCoverTitle); };

function coverHTML(p){
  return `
  <div class="card cover">
    ${imgSlotHTML(p,'cover-img')}
    <div class="cover-text">
      <div class="c-title" contenteditable="true" data-ph="输入标题…">${p.title||""}</div>
      <div class="sep"></div>
      <div class="bottominfo">${logoSVG("logo")}<span class="brand">${BRAND}</span></div>
    </div>
    <div class="frame"></div>
  </div>`;
}
function innerHTML(p){
  return `
  <div class="card inner">
    ${imgSlotHTML(p,'inner-img')}
    <div class="inner-text">
      <div class="i-title" contenteditable="true" data-ph="小标题…">${p.title||""}</div>
      <div class="i-body" contenteditable="true" data-ph="正文内容…">${p.body||""}</div>
    </div>
    <div class="bottominfo">${logoSVG("logo")}<span class="brand">${BRAND}</span></div>
    <div class="frame"></div>
  </div>`;
}
function bigHTML(p){
  return `
  <div class="card inner big">
    ${imgSlotHTML(p,'big-img')}
    <div class="inner-text">
      <div class="i-title" contenteditable="true" data-ph="小标题…">${p.title||""}</div>
      <div class="i-body" contenteditable="true" data-ph="正文内容…">${p.body||""}</div>
    </div>
    <div class="bottominfo">${logoSVG("logo")}<span class="brand">${BRAND}</span></div>
    <div class="frame"></div>
  </div>`;
}

function wireBlock(block, pg){
  block.querySelectorAll("[contenteditable]").forEach(el=>{
    el.addEventListener("input", debounce(syncFromDom, 350));
    if(el.classList.contains("c-title")) el.addEventListener("input", ()=>fitCoverTitle(el));
    el.addEventListener("blur", syncFromDom);
    el.addEventListener("paste", e=>{
      e.preventDefault();
      const t = (e.clipboardData||window.clipboardData).getData("text/plain");
      document.execCommand("insertText", false, t);
    });
  });
  wireSlot(block, pg);
  block.querySelectorAll(".iconbtn").forEach(b=>{
    b.addEventListener("click", ()=> handleTool(b.dataset.act, pg.id));
  });

  // Direct name sync: first inner page title → gallery card name
  if(pg.type !== "cover"){
    const titleEl = block.querySelector(".i-title");
    if(titleEl){
      const syncName = ()=>{
        const post = curPost(); if(!post) return;
        const firstInner = post.pages.find(x=>x.type!=="cover");
        if(firstInner && firstInner.id === pg.id){
          const text = (titleEl.textContent||"").replace(/\n/g," ").trim();
          post.name = text || "未命名帖子";
          save();
        }
      };
      titleEl.addEventListener("input", syncName);
      titleEl.addEventListener("blur", syncName);
    }
  }
}

/* image picking */
let pickTarget = null;
let activeSlot = null;   // 鼠标当前悬停的图片位（用于粘贴上传）
const fileInput = document.getElementById("fileInput");
function pickImage(id){ pickTarget = id; fileInput.value=""; fileInput.click(); }
fileInput.addEventListener("change", ()=>{
  const f = fileInput.files[0];
  if(f && pickTarget) handleImageFile(pickTarget, f);
});
function readImage(file, cb){ const r=new FileReader(); r.onload=()=>cb(r.result); r.readAsDataURL(file); }
async function uploadImageFile(file){
  const ext = (file.type.split('/')[1]||'jpg').replace('jpeg','jpg');
  const path = `${uid()}.${ext}`;
  const { data, error } = await supa.storage.from('post-images').upload(path, file, { upsert:false });
  if(error) throw error;
  const { data:{ publicUrl } } = supa.storage.from('post-images').getPublicUrl(data.path);
  return publicUrl;
}
async function handleImageFile(id, file){
  toast('图片上传中…', true);
  try{
    const url = await uploadImageFile(file);
    setImg(id, url);
  }catch(e){
    console.error('image upload error', e);
    toast('图片上传失败，请重试');
  }
}

function ensureDims(pg, cb){
  if(pg.iw && pg.ih){
    if(pg.zoom==null) pg.zoom=1;
    if(pg.ox==null || pg.oy==null){ const {W,H}=slotDims(pg); const {bw,bh}=bgSize(pg); pg.ox=(W-bw)/2; pg.oy=(H-bh)/2; }
    cb && cb(); return;
  }
  const im=new Image();
  im.onload=()=>{ pg.iw=im.naturalWidth; pg.ih=im.naturalHeight; pg.zoom=pg.zoom||1;
    const {W,H}=slotDims(pg); const {bw,bh}=bgSize(pg); pg.ox=(W-bw)/2; pg.oy=(H-bh)/2; save(); cb && cb(); };
  im.src=pg.img;
}
function zoomAt(pg, slot, factor){
  if(!pg.iw) return;
  const {W,H}=slotDims(pg);
  const o=bgSize(pg);
  const fx=(W/2 - pg.ox)/o.bw, fy=(H/2 - pg.oy)/o.bh;
  pg.zoom=clamp((pg.zoom||1)*factor, 1, 5);
  const n=bgSize(pg);
  pg.ox=clamp(W/2 - fx*n.bw, W-n.bw, 0);
  pg.oy=clamp(H/2 - fy*n.bh, H-n.bh, 0);
  applySlotStyle(slot, pg); save();
}
function cropAction(act, pg, slot){
  if(act==="in") zoomAt(pg, slot, 1.15);
  else if(act==="out") zoomAt(pg, slot, 1/1.15);
  else if(act==="reset"){ pg.zoom=1; const {W,H}=slotDims(pg); const {bw,bh}=bgSize(pg); pg.ox=(W-bw)/2; pg.oy=(H-bh)/2; applySlotStyle(slot, pg); save(); toast("已复位"); }
  else if(act==="replace") pickImage(pg.id);
}
function wireSlot(block, pg){
  const slot = block.querySelector("[data-img]");
  if(!slot) return;
  slot.addEventListener("mouseenter", ()=> activeSlot = pg.id);
  slot.addEventListener("mouseleave", ()=>{ if(activeSlot===pg.id) activeSlot = null; });
  // drag-drop a file always works
  slot.addEventListener("dragover", e=>{ e.preventDefault(); slot.classList.add("drag"); });
  slot.addEventListener("dragleave", ()=> slot.classList.remove("drag"));
  slot.addEventListener("drop", e=>{
    e.preventDefault(); slot.classList.remove("drag");
    const f=[...(e.dataTransfer.files||[])].find(f=>f.type.startsWith("image/"));
    if(f) handleImageFile(pg.id, f);
  });

  if(!pg.img){ slot.addEventListener("click", ()=> pickImage(pg.id)); return; }

  ensureDims(pg, ()=> applySlotStyle(slot, pg));

  // crop toolbar
  slot.querySelectorAll("[data-crop]").forEach(b=>{
    b.addEventListener("click", e=>{ e.stopPropagation(); cropAction(b.dataset.crop, pg, slot); });
  });
  slot.querySelector("[data-cropbar]")?.addEventListener("pointerdown", e=> e.stopPropagation());

  // wheel to zoom
  slot.addEventListener("wheel", e=>{ e.preventDefault(); zoomAt(pg, slot, e.deltaY<0?1.08:1/1.08); }, {passive:false});

  // drag to reposition
  slot.addEventListener("pointerdown", e=>{
    if(e.target.closest("[data-cropbar]")) return;
    if(!pg.iw){ ensureDims(pg, ()=>applySlotStyle(slot,pg)); return; }
    e.preventDefault();
    slot.setPointerCapture(e.pointerId);
    slot.classList.add("grabbing");
    const s=curScale(), sx=e.clientX, sy=e.clientY, ox0=pg.ox, oy0=pg.oy;
    const {W,H}=slotDims(pg), {bw,bh}=bgSize(pg);
    const move=ev=>{
      pg.ox=clamp(ox0+(ev.clientX-sx)/s, W-bw, 0);
      pg.oy=clamp(oy0+(ev.clientY-sy)/s, H-bh, 0);
      applySlotStyle(slot, pg);
    };
    const up=()=>{ try{slot.releasePointerCapture(e.pointerId);}catch(_){}; slot.classList.remove("grabbing");
      slot.removeEventListener("pointermove",move); slot.removeEventListener("pointerup",up); save(); };
    slot.addEventListener("pointermove", move);
    slot.addEventListener("pointerup", up);
  });
}
function setImg(id, dataURL){
  syncFromDom();
  const p = curPost(); const pg = p && p.pages.find(x=>x.id===id);
  if(!pg) return;
  const im=new Image();
  im.onload=()=>{
    pg.img=dataURL; pg.iw=im.naturalWidth; pg.ih=im.naturalHeight; pg.zoom=1;
    const {W,H}=slotDims(pg); const {bw,bh}=bgSize(pg); pg.ox=(W-bw)/2; pg.oy=(H-bh)/2;
    save(); renderEditor(); toast("已替换图片，可拖动裁切");
  };
  im.src=dataURL;
}

function handleTool(act, id){
  syncFromDom();
  const p = curPost(); if(!p) return;
  const i = p.pages.findIndex(x=>x.id===id);
  if(i<0) return;
  const pg = p.pages[i];
  if(act==="up" && i>0) swap(p,i,i-1);
  else if(act==="down" && i<p.pages.length-1) swap(p,i,i+1);
  else if(act==="dup"){ const c={...pg,id:uid()}; p.pages.splice(i+1,0,c); save(); renderEditor(); toast("已复制本页"); }
  else if(act==="del"){ p.pages.splice(i,1); save(); renderEditor(); toast("已删除"); }
  else if(act==="dl") downloadOne(id);
}
function swap(p,a,b){ const t=p.pages[a]; p.pages[a]=p.pages[b]; p.pages[b]=t; save(); renderEditor(); }

document.getElementById("addInner").addEventListener("click", ()=>{
  syncFromDom();
  const p = curPost(); if(!p) return;
  p.pages.push({ id:uid(), type:"inner", title:"新内页标题", body:"在这里输入正文…", img:"" });
  save(); renderEditor(); toast("已添加内页");
  const last = deck.lastElementChild;
  if(last) last.scrollIntoView({behavior:"smooth", block:"center"});
});

const addBigBtn = document.getElementById("addBig");
if(addBigBtn) addBigBtn.addEventListener("click", ()=>{
  syncFromDom();
  const p = curPost(); if(!p) return;
  p.pages.push({ id:uid(), type:"big", title:"大图页标题", body:"一句话说明…", img:"" });
  save(); renderEditor(); toast("已添加大图内页（1:1）");
  const last = deck.lastElementChild;
  if(last) last.scrollIntoView({behavior:"smooth", block:"center"});
});

/* zoom */
const zoom = document.getElementById("zoom");
function applyZoom(){ document.documentElement.style.setProperty("--s",(zoom.value/1514).toString()); }
zoom.addEventListener("input", applyZoom); applyZoom();

function refreshToolStates(){
  const blocks=[...deck.children];
  blocks.forEach((b,i)=>{
    const up=b.querySelector('[data-act="up"]'); if(up) up.disabled=i===0;
    const dn=b.querySelector('[data-act="down"]'); if(dn) dn.disabled=i===blocks.length-1;
  });
}

/* ───────────────────────── export ───────────────────────── */
async function capture(cardEl){
  const prev=cardEl.style.transform;
  cardEl.style.transform="none";
  document.body.classList.add("exporting");
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const canvas=await html2canvas(cardEl,{width:1514,height:2000,windowWidth:1514,windowHeight:2000,scale:1,backgroundColor:null,useCORS:true,logging:false});
  document.body.classList.remove("exporting");
  cardEl.style.transform=prev;
  return canvas;
}
function fname(pages,p,idx){
  if(p.type==="cover") return "01_封面.png";
  const n = pages.slice(0,idx+1).filter(x=>x.type!=="cover").length;
  const label = p.type==="big" ? "大图页" : "内页";
  return String(idx+1).padStart(2,"0")+"_"+label+n+".png";
}
function blobOf(canvas){ return new Promise(res=>canvas.toBlob(res,"image/png")); }

async function downloadOne(id){
  syncFromDom();
  const block=deck.querySelector(`.pageblock[data-id="${id}"]`);
  const p=curPost(); const idx=p.pages.findIndex(x=>x.id===id);
  if(!block) return;
  toast("正在生成 PNG…", true);
  const canvas=await capture(block.querySelector(".card"));
  saveBlob(await blobOf(canvas), fname(p.pages,p.pages[idx],idx));
  toast("已下载");
}

document.getElementById("exportAll").addEventListener("click", async ()=>{
  syncFromDom();
  const p=curPost(); if(!p) return;
  toast("正在打包全部页面…", true);
  try{
    const zip=new JSZip();
    const blocks=[...deck.querySelectorAll(".pageblock")];
    for(let i=0;i<blocks.length;i++){
      const id=blocks[i].dataset.id;
      const idx=p.pages.findIndex(x=>x.id===id);
      const canvas=await capture(blocks[i].querySelector(".card"));
      zip.file(fname(p.pages,p.pages[idx],idx), await blobOf(canvas));
    }
    // include caption as a txt for convenience
    const cap=[p.capTitle,p.capBody].filter(Boolean).join("\n\n");
    if(cap) zip.file("文案.txt", cap);
    const out=await zip.generateAsync({type:"blob"});
    saveBlob(out, (p.name||"小红书帖子")+".zip");
    toast("已导出 "+blocks.length+" 页 (ZIP)");
  }catch(err){ console.error(err); toast("导出失败，请重试"); }
});

function saveBlob(blob,name){
  const a=document.createElement("a");
  a.href=URL.createObjectURL(blob); a.download=name;
  document.body.appendChild(a); a.click();
  setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}

/* ───────────────────────── utils ───────────────────────── */
function debounce(fn,ms){ let t; return (...a)=>{ clearTimeout(t); t=setTimeout(()=>fn(...a),ms); }; }
let toastT;
function toast(msg,busy){
  const el=document.getElementById("toast");
  el.textContent=msg; el.classList.toggle("busy",!!busy); el.classList.add("show");
  clearTimeout(toastT);
  if(!busy) toastT=setTimeout(()=>el.classList.remove("show"),1900);
}

/* ───────────────────────── highlight (选区高亮) ───────────────────────── */
const selBar = document.getElementById("selBar");
const selAddBtn = selBar.querySelector('[data-hl="add"]');
const selDelBtn = selBar.querySelector('[data-hl="del"]');
function selEditable(){
  const s = window.getSelection();
  if(!s || !s.rangeCount || s.isCollapsed) return null;
  let n = s.anchorNode; n = n && n.nodeType===3 ? n.parentElement : n;
  return n && n.closest ? n.closest('#deck [contenteditable]') : null;
}
function selHasHighlight(ed){
  const s = window.getSelection();
  let n = s.anchorNode; n = n && n.nodeType===3 ? n.parentElement : n;
  if(n && n.closest && n.closest(".hl")) return true;
  const range = s.getRangeAt(0);
  let hit = false;
  ed.querySelectorAll(".hl").forEach(sp=>{ if(range.intersectsNode(sp)) hit = true; });
  return hit;
}
function updateSelBar(){
  const ed = selEditable();
  if(!ed){ selBar.classList.remove("show"); return; }
  const r = window.getSelection().getRangeAt(0).getBoundingClientRect();
  if(r.width<1 && r.height<1){ selBar.classList.remove("show"); return; }
  const hl = selHasHighlight(ed);
  selAddBtn.style.display = hl ? "none" : "flex";
  selDelBtn.style.display = hl ? "flex" : "none";
  selBar.style.left = (r.left + r.width/2) + "px";
  selBar.style.top  = (r.top - 6) + "px";
  selBar.classList.add("show");
}
document.addEventListener("selectionchange", ()=>{ clearTimeout(window.__selT); window.__selT=setTimeout(updateSelBar,10); });
document.querySelector(".scroll")?.addEventListener("scroll", ()=> selBar.classList.remove("show"));
selBar.addEventListener("mousedown", e=> e.preventDefault());
selBar.querySelector('[data-hl="add"]').addEventListener("click", applyHighlight);
selBar.querySelector('[data-hl="del"]').addEventListener("click", clearHighlight);
function applyHighlight(){
  const ed = selEditable(); if(!ed) return;
  const sel = window.getSelection(); const range = sel.getRangeAt(0);
  const span = document.createElement("span"); span.className = "hl";
  try{ range.surroundContents(span); }
  catch(_){ const frag = range.extractContents(); span.appendChild(frag); range.insertNode(span); }
  ed.querySelectorAll(".hl .hl").forEach(inner=>{ while(inner.firstChild) inner.parentNode.insertBefore(inner.firstChild, inner); inner.remove(); });
  sel.removeAllRanges(); selBar.classList.remove("show");
  syncFromDom();
}
function clearHighlight(){
  const ed = selEditable(); if(!ed) return;
  const sel = window.getSelection(); const range = sel.getRangeAt(0);
  ed.querySelectorAll(".hl").forEach(span=>{
    if(range.intersectsNode(span)){ while(span.firstChild) span.parentNode.insertBefore(span.firstChild, span); span.remove(); }
  });
  ed.normalize(); sel.removeAllRanges(); selBar.classList.remove("show");
  syncFromDom();
}

/* ───────────────────────── 粘贴图片上传 ───────────────────────── */
document.addEventListener("paste", e=>{
  if(document.body.dataset.view!=="editor") return;
  const items = e.clipboardData && e.clipboardData.items;
  if(!items) return;
  let file = null;
  for(const it of items){ if(it.kind==="file" && it.type.startsWith("image/")){ file = it.getAsFile(); break; } }
  if(!file) return;
  e.preventDefault();
  const ae = document.activeElement;
  const blk = ae && ae.closest ? ae.closest(".pageblock") : null;
  const id = activeSlot || (blk ? blk.dataset.id : null);
  if(!id){ toast("把鼠标移到要替换的图片位上，再粘贴"); return; }
  handleImageFile(id, file);
});

/* boot */
async function init(){
  renderGallery();           // 先显示本地数据（快）
  const loaded = await cloudLoad();
  if(loaded) renderGallery(); // 云端数据加载完再刷新
}
init();

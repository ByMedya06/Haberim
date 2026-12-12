const DEFAULT_SOURCES = [
 {id:"google-tr",name:"Google Haberler · Türkiye",url:"https://news.google.com/rss?hl=tr&gl=TR&ceid=TR:tr",category:"Türkiye",language:"tr",active:true},
 {id:"google-world",name:"Google Haberler · Dünya",url:"https://news.google.com/rss/headlines/section/topic/WORLD?hl=tr&gl=TR&ceid=TR:tr",category:"Dünya",language:"tr",active:true},
 {id:"bbc-world",name:"BBC News · World",url:"https://feeds.bbci.co.uk/news/world/rss.xml",category:"Dünya",language:"en",active:true},
 {id:"verge",name:"The Verge",url:"https://www.theverge.com/rss/index.xml",category:"Teknoloji",language:"en",active:true},
 {id:"ars",name:"Ars Technica",url:"https://feeds.arstechnica.com/arstechnica/index",category:"Teknoloji",language:"en",active:true},
 {id:"macrumors",name:"MacRumors",url:"https://www.macrumors.com/macrumors.xml",category:"Apple",language:"en",active:true},
 {id:"9to5mac",name:"9to5Mac",url:"https://9to5mac.com/feed/",category:"Apple",language:"en",active:true},
 {id:"shiftdelete",name:"ShiftDelete",url:"https://shiftdelete.net/feed",category:"Teknoloji",language:"tr",active:true},
 {id:"teknoblog",name:"Teknoblog",url:"https://www.teknoblog.com/feed/",category:"Teknoloji",language:"tr",active:true},
 {id:"bloomberght",name:"Bloomberg HT",url:"https://www.bloomberght.com/rss",category:"Ekonomi",language:"tr",active:true}
];
const STORE_KEY="haberim.sources.v1";
const CACHE_KEY="haberim.news.v1";
const $=id=>document.getElementById(id);
let sources=loadSources(),allNews=[],visibleCount=15,selectedCategory="Tümü",refreshTimer=null,clockTimer=null;
function loadSources(){try{const v=JSON.parse(localStorage.getItem(STORE_KEY));const list=Array.isArray(v)?v:DEFAULT_SOURCES.map(x=>({...x}));const filtered=list.filter(s=>s.id!=="aa"&&!/anadolu\\s*ajansı/i.test(String(s.name||""))&&!/aa\\.com\\.tr/i.test(String(s.url||"")));if(filtered.length!==list.length)localStorage.setItem(STORE_KEY,JSON.stringify(filtered));return filtered;}catch{return DEFAULT_SOURCES.map(x=>({...x}));}}
function saveSources(){localStorage.setItem(STORE_KEY,JSON.stringify(sources));}
function escapeHtml(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function cleanText(html=""){const d=new DOMParser().parseFromString(String(html),"text/html");return (d.body.textContent||"").replace(/\s+/g," ").trim();}
function dateOf(v){const d=new Date(v);return Number.isNaN(d.getTime())?new Date():d;}
function formatTime(v){const d=dateOf(v),now=new Date(),diff=Math.max(0,now-d);if(diff<3600000)return Math.max(1,Math.floor(diff/60000))+" dk önce";if(diff<86400000)return Math.floor(diff/3600000)+" sa önce";return d.toLocaleDateString("tr-TR",{day:"numeric",month:"short"});}
function setStatus(t){$("feedStatus").textContent=t;}
function setUpdated(){const now=new Date();$("lastUpdated").textContent=now.toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"});localStorage.setItem("haberim.lastUpdated",now.toISOString());}
function updateClock(){const n=new Date();$("clockLabel").textContent=n.toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"});$("todayLabel").textContent=n.toLocaleDateString("tr-TR",{weekday:"long",day:"numeric",month:"long"}).toLocaleUpperCase("tr-TR");}
function safeLink(v){try{const u=new URL(v);return ["http:","https:"].includes(u.protocol)?u.href:"#";}catch{return "#";}}
function makeShortSummary(text){
 const clean=cleanText(text);
 if(!clean)return "";
 const sentences=clean.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[clean];
 let summary=sentences.slice(0,2).join(" ").trim();
 if(summary.length>360)summary=summary.slice(0,357).replace(/\\s+\\S*$/,"")+"…";
 return summary;
}
function isSportsNews(item){
 const source=(String(item.source||"")+" "+String(item.sourceId||"")+" "+String(item.link||"")).toLocaleLowerCase("tr-TR");
 if(source.includes("anadolu ajansı")||source.includes("anadoluajansı")||source.includes("aa.com.tr")||source.includes("source-aa"))return true;
 const category=String(item.category||"").toLocaleLowerCase("tr-TR");
 if(/spor|sports/.test(category))return true;
 const text=(String(item.title||"")+" "+String(item.description||"")).toLocaleLowerCase("tr-TR");
 const terms=/\\b(spor|sports?|futbol|futbolcu|futbolcular|football|soccer|basketbol|basketbolcu|basketball|voleybol|voleybolcu|volleyball|tenis|tenisçi|tennis|formula ?1|f1|motogp|ralli|şampiyonlar ligi|champions league|premier league|süper lig|birinci lig|ikinci lig|derbi|transfer|teknik direktör|antrenör|hakem|maç|karşılaşma|mücadele|galibiyet|mağlubiyet|beraberlik|gol|penaltı|ofsayt|kırmızı kart|sarı kart|kupa|turnuva|play-?off|olimpiyat|paralimpik|milli takım|millî takım|şampiyon|şampiyonluk|puan durumu|fikstür|kadrosu|ilk 11|ilk on bir|spor toto|uefa|fifa|nba|euroleague|voleybol ligi|basketbol ligi)\\b/i;
 return terms.test(text);
}
function parseTurkishNumber(value){const s=String(value??"").trim().replace(/\./g,"").replace(",",".");const n=Number(s);return Number.isFinite(n)?n:null;}
function money(value){return value==null?"—":new Intl.NumberFormat("tr-TR",{minimumFractionDigits:2,maximumFractionDigits:2}).format(value)+" ₺";}
function setMarketValue(id,value,detail){$(id).textContent=value;$(id+"Meta").textContent=detail;}
async function refreshMarkets(){
 const jobs=await Promise.allSettled([
  fetch("https://static.altinkaynak.com/public/Gold",{cache:"no-store"}).then(r=>{if(!r.ok)throw new Error("Gold");return r.json();}),
  fetch("https://static.altinkaynak.com/public/Currency",{cache:"no-store"}).then(r=>{if(!r.ok)throw new Error("Currency");return r.json();}),
  fetch("https://raw.githubusercontent.com/datasets/oil-prices/main/data/brent-daily.csv",{cache:"no-store"}).then(r=>{if(!r.ok)throw new Error("Brent");return r.text();})
 ]);
 const gold=jobs[0].status==="fulfilled"?jobs[0].value:[];
 const fx=jobs[1].status==="fulfilled"?jobs[1].value:[];
 const gram=gold.find(x=>x.Kod==="GA"),usd=fx.find(x=>x.Kod==="USD"),eur=fx.find(x=>x.Kod==="EUR");
 for(const [item,id,job] of [[gram,"goldPrice",jobs[0]],[usd,"usdPrice",jobs[1]],[eur,"eurPrice",jobs[1]]]){
  if(item)setMarketValue(id,money(parseTurkishNumber(item.Satis)),"Satış · "+(item.GuncellenmeZamani||"Altınkaynak"));
  else setMarketValue(id,"—",job.status==="rejected"?"Veri alınamadı":"Fiyat bulunamadı");
 }
 if(jobs[2].status==="fulfilled"){
  const rows=jobs[2].value.trim().split(/\r?\n/);let latest=null;
  for(let i=rows.length-1;i>0;i--){const parts=rows[i].split(",");const price=Number(parts[1]);if(parts[0]&&Number.isFinite(price)){latest={date:parts[0],price};break;}}
  if(latest)setMarketValue("brentPrice",new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}).format(latest.price)+" / varil","EIA günlük spot · "+new Date(latest.date+"T12:00:00").toLocaleDateString("tr-TR"));
  else setMarketValue("brentPrice","—","Brent verisi okunamadı");
 }else setMarketValue("brentPrice","—","Brent verisi alınamadı");
}
function normalizeItem(item,source){const title=cleanText(item.title||"");const link=safeLink(item.link||item.guid||"");const desc=makeShortSummary(item.description||item.content||item.contentSnippet||"");const pub=item.pubDate||item.isoDate||item.date||new Date().toISOString();return {id:link!=="#"?link:source.id+title,title,description:desc,link,source:source.name,sourceId:source.id,category:source.category,language:source.language,pubDate:dateOf(pub).toISOString()};}
async function fetchSource(source){const response=await fetch("https://proxy.cors.dev/"+source.url,{credentials:"omit",cache:"no-store"});if(!response.ok)throw new Error(response.headers.get("X-Cors-Error")||("HTTP "+response.status));const xml=new DOMParser().parseFromString(await response.text(),"application/xml");if(xml.querySelector("parsererror"))throw new Error("RSS/XML biçimi okunamadı");const items=[...xml.querySelectorAll("item, entry")].map(entry=>{const get=selector=>entry.querySelector(selector)?.textContent?.trim()||"";const linkNode=entry.querySelector("link[rel=alternate]")||entry.querySelector("link");return {title:get("title"),link:linkNode?.getAttribute("href")||linkNode?.textContent?.trim()||"",pubDate:get("pubDate")||get("published")||get("updated")||get("date"),description:get("description")||get("summary")||get("content")};});return items.map(x=>normalizeItem(x,source)).filter(x=>x.title&&x.link!=="#");}
async function translateToTurkish(text){
  if(!text)return text;
  try{
    const url="https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=tr&dt=t&q="+encodeURIComponent(text.slice(0,850));
    const response=await fetch(url,{cache:"no-store"});
    if(!response.ok)throw new Error("Çeviri servisi yanıt vermedi");
    const data=await response.json();
    return (data[0]||[]).map(part=>part[0]||"").join("")||text;
  }catch(error){return text;}
}
async function translateForeignNews(items){
  const targets=items.filter(item=>item.language&&item.language!=="tr").slice(0,18);
  let cursor=0;
  async function worker(){
    while(cursor<targets.length){
      const item=targets[cursor++];
      item.originalTitle=item.title;
      const translatedTitle=await translateToTurkish(item.title);
      item.title=translatedTitle;
      if(item.description)item.description=await translateToTurkish(item.description);
      item.translated=translatedTitle!==item.originalTitle;
    }
  }
  await Promise.all([worker(),worker(),worker()]);
}
async function refreshNews(){const active=sources.filter(s=>s.active);if(!active.length){allNews=[];renderNews();setStatus("Etkin kaynak bulunmuyor. Ayarlardan kaynak ekleyebilirsin.");return;}$("refreshBtn").disabled=true;$("refreshBtn").classList.add("spinning");setStatus(active.length+" kaynak kontrol ediliyor…");let good=0,failed=[];const results=await Promise.allSettled(active.map(fetchSource));const fetched=[];results.forEach((r,i)=>{if(r.status==="fulfilled"){good++;fetched.push(...r.value);}else failed.push(active[i].name);});const unique=new Map();fetched.forEach(item=>{const key=item.link||item.title;if(!unique.has(key))unique.set(key,item);});allNews=[...unique.values()].filter(item=>!isSportsNews(item)).sort((a,b)=>new Date(b.pubDate)-new Date(a.pubDate));await translateForeignNews(allNews);try{localStorage.setItem(CACHE_KEY,JSON.stringify(allNews));}catch{}visibleCount=15;renderNews();setUpdated();setStatus(good+" / "+active.length+" kaynak yanıt verdi · "+allNews.length+" haber");if(failed.length)setStatus(good+" / "+active.length+" kaynak yanıt verdi. Yanıt vermeyen: "+failed.slice(0,3).join(", ")+(failed.length>3?"…":""));$("refreshBtn").disabled=false;$("refreshBtn").classList.remove("spinning");}
function loadCache(){try{allNews=JSON.parse(localStorage.getItem(CACHE_KEY)||"[]");if(!Array.isArray(allNews))allNews=[];}catch{allNews=[];}const last=localStorage.getItem("haberim.lastUpdated");if(last)$("lastUpdated").textContent=new Date(last).toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"});renderNews();}
function renderNews(){const query=$("searchInput").value.trim().toLocaleLowerCase("tr-TR");let list=allNews.filter(n=>!isSportsNews(n)&&(selectedCategory==="Tümü"||n.category===selectedCategory)&&(!query||(n.title+" "+n.description+" "+n.source).toLocaleLowerCase("tr-TR").includes(query)));if($("sortSelect").value==="old")list.reverse();$("allCount").textContent=allNews.length;const host=$("newsList");if(!list.length){host.innerHTML='<div class="empty-state"><div class="empty-icon">✦</div><h3>Henüz haber yok</h3><p>Kaynakları kontrol etmek için yenile düğmesine bas. Bazı RSS adresleri geçici olarak yanıt vermeyebilir.</p></div>';$("loadMoreBtn").hidden=true;return;}const shown=list.slice(0,visibleCount);host.innerHTML=shown.map(n=>{const foreign=n.language!=="tr";return '<article class="news-card"><div><div class="news-meta"><span class="tag">'+escapeHtml(n.category)+'</span><span>'+escapeHtml(n.source)+'</span><span>·</span><span>'+(foreign?"Yabancı kaynak":"Türkçe kaynak")+'</span></div><h3>'+escapeHtml(n.title)+'</h3>'+(n.description?'<div class="summary-block"><span class="summary-heading">KISA ÖZET</span><p>'+escapeHtml(n.description)+'</p></div>':'<p class="summary-missing">Yayıncı bu haber için kısa açıklama paylaşmamış.</p>')+(n.translated?'<span class="translated-label">Türkçeye çevrildi</span>':"")+'<a class="source-link" href="'+escapeHtml(n.link)+'" target="_blank" rel="noopener noreferrer">Orijinal haber · isteğe bağlı ↗</a></div><div class="news-side"><time>'+escapeHtml(formatTime(n.pubDate))+'</time><a class="open-link" href="'+escapeHtml(n.link)+'" target="_blank" rel="noopener noreferrer" aria-label="Haberi aç">↗</a></div></article>';}).join("");$("loadMoreBtn").hidden=list.length<=visibleCount;}
function selectCategory(cat){selectedCategory=cat;document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.category===cat));$("feedTitle").textContent=cat==="Tümü"?"Tüm haberler":cat;visibleCount=15;renderNews();}
function renderSources(){const host=$("sourceList");$("sourceCount").textContent=sources.length+" kaynak";host.innerHTML=sources.map(s=>'<div class="source-row"><div class="source-info"><b>'+escapeHtml(s.name)+'</b><small>'+escapeHtml(s.category)+' · '+escapeHtml(s.url)+'</small></div><div class="source-actions"><input class="switch" type="checkbox" aria-label="'+escapeHtml(s.name)+' etkin" data-toggle="'+escapeHtml(s.id)+'" '+(s.active?"checked":"")+'><button class="delete-source" data-delete="'+escapeHtml(s.id)+'" title="Kaynağı sil">Sil</button></div></div>').join("");host.querySelectorAll("[data-toggle]").forEach(el=>el.addEventListener("change",()=>{const s=sources.find(x=>x.id===el.dataset.toggle);if(s){s.active=el.checked;saveSources();}}));host.querySelectorAll("[data-delete]").forEach(el=>el.addEventListener("click",()=>{sources=sources.filter(x=>x.id!==el.dataset.delete);saveSources();renderSources();}));}
function addSource(){const name=$("sourceName").value.trim(),url=$("sourceUrl").value.trim(),category=$("sourceCategory").value,language=$("sourceLanguage").value;const err=$("sourceError");err.textContent="";let parsed;try{parsed=new URL(url);}catch{err.textContent="Geçerli bir RSS adresi gir.";return;}if(!["https:","http:"].includes(parsed.protocol)){err.textContent="Adres http veya https ile başlamalı.";return;}if(!name){err.textContent="Kaynak adını yaz.";return;}if(sources.some(s=>s.url===url)){err.textContent="Bu RSS adresi zaten ekli.";return;}sources.push({id:"custom-"+Date.now(),name,url,category,language,active:true});saveSources();renderSources();$("sourceName").value="";$("sourceUrl").value="";err.textContent="Kaynak eklendi. Yenile ile kontrol edebilirsin.";}
function setup(){updateClock();clockTimer=setInterval(updateClock,30000);loadCache();renderSources();$("refreshBtn").addEventListener("click",refreshNews);$("settingsBtn").addEventListener("click",()=>{$("settingsDialog").showModal();renderSources();});$("closeSettings").addEventListener("click",()=>$("settingsDialog").close());$("addSourceBtn").addEventListener("click",addSource);$("resetSources").addEventListener("click",()=>{if(confirm("Kaynak listesini varsayılana döndürmek istiyor musun?")){sources=DEFAULT_SOURCES.map(x=>({...x}));saveSources();renderSources();}});document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>selectCategory(b.dataset.category)));$("searchInput").addEventListener("input",()=>{visibleCount=15;renderNews();});$("sortSelect").addEventListener("change",renderNews);$("loadMoreBtn").addEventListener("click",()=>{visibleCount+=15;renderNews();});document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&Date.now()-lastFetchAt>=15*60*1000){lastFetchAt=Date.now();refreshNews();refreshMarkets();}});refreshNews();refreshMarkets();lastFetchAt=Date.now();refreshTimer=setInterval(()=>{if(document.visibilityState==="visible"){lastFetchAt=Date.now();refreshNews();refreshMarkets();}},15*60*1000);}
let lastFetchAt=0;
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
document.addEventListener("DOMContentLoaded",setup);
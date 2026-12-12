const DEFAULT_SOURCES = [
 {id:"google-tr",name:"Google Haberler · Türkiye",url:"https://news.google.com/rss?hl=tr&gl=TR&ceid=TR:tr",category:"Türkiye",language:"tr",active:true},
 {id:"ankara",name:"Ankara Haberleri",url:"https://www.ankarahaberleri.net/rss.php",category:"Türkiye",language:"tr",active:true},
 {id:"mynet",name:"Mynet Son Dakika",url:"https://www.mynet.com/haber/rss/son-dakika",category:"Türkiye",language:"tr",active:true},
 {id:"sondakika",name:"Son Dakika",url:"https://rss.sondakika.com/rss_standart.asp",category:"Türkiye",language:"tr",active:true},
 {id:"haberler",name:"Haberler.com",url:"https://rss.haberler.com/rss.asp?kategori=sondakika",category:"Türkiye",language:"tr",active:true},
 {id:"bbc-tr",name:"BBC Türkçe",url:"https://feeds.bbci.co.uk/turkce/rss.xml",category:"Türkiye",language:"tr",active:true},
 {id:"diken",name:"Diken",url:"https://www.diken.com.tr/feed/",category:"Türkiye",language:"tr",active:true},
 {id:"dw-tr",name:"DW Türkçe",url:"https://rss.dw.com/rdf/rss-tur-all",category:"Dünya",language:"tr",active:true},
 {id:"haber7",name:"Haber7 Son Dakika",url:"https://sondakika.haber7.com/sondakika.rss",category:"Türkiye",language:"tr",active:true},
 {id:"cumhuriyet",name:"Cumhuriyet",url:"https://www.cumhuriyet.com.tr/rss/son_dakika.xml",category:"Türkiye",language:"tr",active:true},
 {id:"euronews",name:"Euronews Türkçe",url:"https://feeds.feedburner.com/euronews/tr/home",category:"Dünya",language:"tr",active:true},
 {id:"tgrt",name:"TGRT Haber",url:"https://www.tgrthaber.com.tr/feed/sondakika/index.rss",category:"Türkiye",language:"tr",active:true},
 {id:"yenisafak",name:"Yeni Şafak",url:"https://www.yenisafak.com/rss",category:"Türkiye",language:"tr",active:true},
 {id:"ahaber",name:"A Haber",url:"https://www.ahaber.com.tr/rss/gundem.xml",category:"Türkiye",language:"tr",active:true},
 {id:"cnnturk",name:"CNN Türk",url:"https://www.cnnturk.com/feed/rss/all/news",category:"Türkiye",language:"tr",active:true},
 {id:"hurriyet",name:"Hürriyet Gündem",url:"https://www.hurriyet.com.tr/rss/gundem",category:"Türkiye",language:"tr",active:true},
 {id:"ensonhaber",name:"Ensonhaber",url:"https://www.ensonhaber.com/rss/ensonhaber.xml",category:"Türkiye",language:"tr",active:true},
 {id:"haberturk",name:"Habertürk",url:"https://www.haberturk.com/rss",category:"Türkiye",language:"tr",active:true},
 {id:"haberglobal",name:"Haber Global",url:"https://haberglobal.com.tr/rss",category:"Türkiye",language:"tr",active:true},
 {id:"t24",name:"T24",url:"https://t24.com.tr/rss",category:"Türkiye",language:"tr",active:true},
 {id:"ntv",name:"NTV Son Dakika",url:"https://www.ntv.com.tr/son-dakika.rss",category:"Türkiye",language:"tr",active:true},
 {id:"sozcu",name:"Sözcü",url:"https://www.sozcu.com.tr/rss/tum-haberler.xml",category:"Türkiye",language:"tr",active:true},
 {id:"internethaber",name:"İnternet Haber",url:"https://www.internethaber.com/rss",category:"Türkiye",language:"tr",active:true},
 {id:"trt",name:"TRT Haber",url:"https://www.trthaber.com/sondakika.rss",category:"Türkiye",language:"tr",active:true},
 {id:"gazeteduvar",name:"Gazete Duvar",url:"https://www.gazeteduvar.com.tr/feed/",category:"Türkiye",language:"tr",active:true},
 {id:"gercekgundem",name:"Gerçek Gündem",url:"https://www.gercekgundem.com/rss",category:"Türkiye",language:"tr",active:true},
 {id:"halktv",name:"Halk TV",url:"https://halktv.com.tr/feed",category:"Türkiye",language:"tr",active:true},
 {id:"bianet",name:"Bianet",url:"https://bianet.org/bianet.rss",category:"Türkiye",language:"tr",active:true},
 {id:"google-world",name:"Google Haberler · Dünya",url:"https://news.google.com/rss/headlines/section/topic/WORLD?hl=tr&gl=TR&ceid=TR:tr",category:"Dünya",language:"tr",active:true},
 {id:"sputnik",name:"Sputnik Türkiye",url:"https://tr.sputniknews.com/export/rss2/archive/index.xml",category:"Dünya",language:"tr",active:true},
 {id:"irna",name:"IRNA Türkçe",url:"https://tr.irna.ir/rss",category:"Dünya",language:"tr",active:true},
 {id:"trendaz",name:"Trend.Az Türkçe",url:"https://tr.trend.az/rss/",category:"Dünya",language:"tr",active:true},
 {id:"voa",name:"Amerika'nın Sesi Türkçe",url:"https://voaturkce.com/rss",category:"Dünya",language:"tr",active:true},
 {id:"independent",name:"Independent Türkçe",url:"https://www.indyturk.com/rss.xml",category:"Dünya",language:"tr",active:true},
 {id:"ntv-ekonomi",name:"NTV Ekonomi",url:"https://www.ntv.com.tr/ekonomi.rss",category:"Ekonomi",language:"tr",active:true},
 {id:"haberturk-ekonomi",name:"Habertürk Ekonomi",url:"https://www.haberturk.com/rss/ekonomi.xml",category:"Ekonomi",language:"tr",active:true},
 {id:"hurriyet-ekonomi",name:"Hürriyet Ekonomi",url:"https://www.hurriyet.com.tr/rss/ekonomi",category:"Ekonomi",language:"tr",active:true},
 {id:"sabah-ekonomi",name:"Sabah Ekonomi",url:"https://www.sabah.com.tr/rss/ekonomi.xml",category:"Ekonomi",language:"tr",active:true},
 {id:"cnnturk-ekonomi",name:"CNN Türk Ekonomi",url:"https://www.cnnturk.com/feed/rss/ekonomi/news",category:"Ekonomi",language:"tr",active:true},
 {id:"ahaber-ekonomi",name:"A Haber Ekonomi",url:"https://www.ahaber.com.tr/rss/ekonomi.xml",category:"Ekonomi",language:"tr",active:true},
 {id:"dunya",name:"Dünya Gazetesi",url:"https://www.dunya.com/rss",category:"Ekonomi",language:"tr",active:true},
 {id:"bloomberght",name:"Bloomberg HT",url:"https://www.bloomberght.com/rss",category:"Ekonomi",language:"tr",active:true},
 {id:"bigpara",name:"Bigpara",url:"https://bigpara.hurriyet.com.tr/rss/",category:"Ekonomi",language:"tr",active:true},
 {id:"foreks",name:"Foreks",url:"https://www.foreks.com/rss",category:"Ekonomi",language:"tr",active:true},
 {id:"paraanaliz",name:"ParaAnaliz",url:"https://www.paraanaliz.com/feed/",category:"Ekonomi",language:"tr",active:true},
 {id:"paratic",name:"Paratic",url:"https://paratic.com/rss",category:"Ekonomi",language:"tr",active:true},
 {id:"paramedya",name:"ParaMedya",url:"https://paramedya.com/rss",category:"Ekonomi",language:"tr",active:true},
 {id:"capital",name:"Capital",url:"https://www.capital.com.tr/rss/all",category:"Ekonomi",language:"tr",active:true},
 {id:"ekoturk",name:"Ekotürk",url:"https://www.ekoturk.com/feed/",category:"Ekonomi",language:"tr",active:true},
 {id:"investing",name:"Investing.com",url:"https://tr.investing.com/rss/news.rss",category:"Ekonomi",language:"tr",active:true},
 {id:"paraborsa",name:"ParaBorsa",url:"https://www.paraborsa.net/feed/",category:"Ekonomi",language:"tr",active:true},
 {id:"borsatek",name:"BorsaTek",url:"https://www.borsatek.com/rss/",category:"Ekonomi",language:"tr",active:true},
 {id:"chip",name:"CHIP Online",url:"https://servis.chip.com.tr/chiponline.xml",category:"Teknoloji",language:"tr",active:true},
 {id:"shiftdelete",name:"ShiftDelete",url:"https://shiftdelete.net/feed",category:"Teknoloji",language:"tr",active:true},
 {id:"hwp",name:"Hardware Plus",url:"https://hwp.com.tr/feed",category:"Teknoloji",language:"tr",active:true},
 {id:"log",name:"LOG",url:"https://www.log.com.tr/rss",category:"Teknoloji",language:"tr",active:true},
 {id:"maxicep",name:"MaxiCep",url:"https://www.maxicep.com/rss",category:"Teknoloji",language:"tr",active:true},
 {id:"cepkolik",name:"Cepkolik",url:"https://www.cepkolik.com/feed/",category:"Teknoloji",language:"tr",active:true},
 {id:"digitalage",name:"Digital Age",url:"https://digitalage.com.tr/feed/",category:"Teknoloji",language:"tr",active:true},
 {id:"btdunyasi",name:"BT Dünyası",url:"https://btdunyasi.net/feed/",category:"Teknoloji",language:"tr",active:true},
 {id:"teknoblog",name:"Teknoblog",url:"https://www.teknoblog.com/feed/",category:"Teknoloji",language:"tr",active:true},
 {id:"technopat",name:"Technopat",url:"https://www.technopat.net/feed/",category:"Teknoloji",language:"tr",active:true},
 {id:"teknolojioku",name:"Teknolojioku",url:"https://www.teknolojioku.com/export/rss",category:"Teknoloji",language:"tr",active:true},
 {id:"evrimagaci",name:"Evrim Ağacı",url:"https://evrimagaci.com/rss",category:"Teknoloji",language:"tr",active:true},
 {id:"macrumors",name:"MacRumors",url:"https://feeds.macrumors.com/MacRumors-All",category:"Apple",language:"en",active:true},
 {id:"9to5mac",name:"9to5Mac",url:"https://9to5mac.com/feed/",category:"Apple",language:"en",active:true},
 {id:"macworld",name:"Macworld",url:"https://www.macworld.com/apple/news/feed",category:"Apple",language:"en",active:true},
 {id:"appleinsider",name:"AppleInsider",url:"https://appleinsider.com/rss/news/",category:"Apple",language:"en",active:true},
 {id:"iphoneblog",name:"The iPhone Blog",url:"https://feeds.feedburner.com/theiphoneblog",category:"Apple",language:"en",active:true},
 {id:"cnet",name:"CNET",url:"https://www.cnet.com/rss/news/",category:"Teknoloji",language:"en",active:true},
 {id:"cultofmac",name:"Cult of Mac",url:"https://www.cultofmac.com/feed/",category:"Apple",language:"en",active:true},
 {id:"idownloadblog",name:"iDownloadBlog",url:"https://www.idownloadblog.com/feed/",category:"Apple",language:"en",active:true},
 {id:"ioshacker",name:"iOS Hacker",url:"https://ioshacker.com/feed",category:"Apple",language:"en",active:true},
 {id:"pcworld",name:"PCWorld",url:"https://www.pcworld.com/feed",category:"Teknoloji",language:"en",active:true},
 {id:"macobserver",name:"The Mac Observer",url:"https://www.macobserver.com/feed/",category:"Apple",language:"en",active:true},
 {id:"theverge",name:"The Verge",url:"https://www.theverge.com/rss/index.xml",category:"Teknoloji",language:"en",active:true},
 {id:"ars",name:"Ars Technica · Apple",url:"https://feeds.arstechnica.com/arstechnica/apple",category:"Apple",language:"en",active:true},
 {id:"imore",name:"iMore",url:"https://www.imore.com/rss.xml",category:"Apple",language:"en",active:true},
 {id:"bbc-world",name:"BBC News · World",url:"https://feeds.bbci.co.uk/news/world/rss.xml",category:"Dünya",language:"en",active:true}
];
const STORE_KEY="haberim.sources.v1";
const CACHE_KEY="haberim.news.v2";
const $=id=>document.getElementById(id);
let sources=loadSources(),allNews=[],visibleCount=15,selectedCategory="Tümü",refreshTimer=null,clockTimer=null,sourceHealth={};
function loadSources(){try{const v=JSON.parse(localStorage.getItem(STORE_KEY));const list=Array.isArray(v)?v:[];const merged=[...list];DEFAULT_SOURCES.forEach(def=>{if(!merged.some(s=>s.id===def.id||s.url===def.url))merged.push({...def});});const filtered=merged.filter(s=>s.id!=="aa"&&!/anadolu\s*ajansı/i.test(String(s.name||""))&&!/aa\.com\.tr/i.test(String(s.url||"")));localStorage.setItem(STORE_KEY,JSON.stringify(filtered));return filtered;}catch{return DEFAULT_SOURCES.map(x=>({...x}));}}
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
 // RSS açıklamasını kesmeden kullan; kısa veya açıkça kırpılmış alıntıları ele.
 if(clean.length<100||/(?:…|\\.\\.\\.)\\s*$/.test(clean))return "";
 return clean;
}
function normalizeHeadline(value){return String(value||"").toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i").replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(w=>w.length>2&&!["son","dakika","gundem","haber","haberi","icin","ile","olan","daha","gore","yeni","latest","update"].includes(w)).join(" ");}
function isSportsNews(item){
 const source=(String(item.source||"")+" "+String(item.sourceId||"")+" "+String(item.link||"")).toLocaleLowerCase("tr-TR");
 if(source.includes("anadolu ajansı")||source.includes("anadoluajansı")||source.includes("aa.com.tr")||source.includes("source-aa"))return true;
 const category=String(item.category||"").toLocaleLowerCase("tr-TR");
 if(/spor|sports/.test(category))return true;
 const text=(String(item.title||"")+" "+String(item.description||"")).toLocaleLowerCase("tr-TR");
 const terms=/\b(spor|sports?|futbol|futbolcu|futbolcular|football|soccer|basketbol|basketbolcu|basketball|voleybol|voleybolcu|volleyball|tenis|tenisçi|tennis|formula ?1|f1|motogp|ralli|şampiyonlar ligi|champions league|premier league|süper lig|birinci lig|ikinci lig|derbi|transfer|teknik direktör|antrenör|hakem|maç|karşılaşma|mücadele|galibiyet|mağlubiyet|beraberlik|gol|penaltı|ofsayt|kırmızı kart|sarı kart|kupa|turnuva|play-?off|olimpiyat|paralimpik|milli takım|millî takım|şampiyon|şampiyonluk|puan durumu|fikstür|kadrosu|ilk 11|ilk on bir|spor toto|uefa|fifa|nba|euroleague|voleybol ligi|basketbol ligi)\b/i;
 return terms.test(text);
}
function isExcludedContent(item){
 const text=(String(item.title||"")+" "+String(item.description||"")).toLocaleLowerCase("tr-TR");
 // Magazin: ünlülerin özel hayatı, dedikodu ve magazin gündemi.
 const magazine=/(\\bmagazin\\b|\\bünlü(ler|nün|nün)?\\b|\\bşarkıcı(nın|sı|lar)?\\b|\\boyuncu(nun|su|lar)?\\b|\\binfluencer\\b|\\bsosyal medya fenomeni\\b|\\başkasıyla görüntülendi\\b|\\başkasıyla yakalandı\\b|\\başkasıyla aşk\\b|\\başkaldırdı\\b|\\başkaldıran ünlü\\b|\\başkalarının özel hayatı\\b|\\başkasıyla el ele\\b|\\başkasıyla samimi\\b|\\başkasıyla tatil\\b|\\başkasıyla barıştı\\b|\\başkasıyla ayrıldı\\b|\\başkasıyla evleniyor\\b|\\başkasıyla evlendi\\b|\\başkasıyla sevgili\\b|\\başkasıyla aşk yaşıyor\\b|\\başkasıyla görüntü\\b|\\başkasıyla yakalandı\\b|\\başkasıyla öpüşürken\\b|\\başkasıyla dudak dudağa\\b|\\başkasıyla romantik\\b|\\başkasıyla ilişki\\b|\\başkasıyla aşk iddiası\\b|\\başkasıyla aşk yaşadığı\\b|\\başkasıyla aşk yaşadığı\\b|\\başkasıyla aşk yaşadığı\\b|\\başkasıyla aşk yaşadığı\\b|\\başkasıyla aşk yaşadığı\\b|\\bboşanma iddiası\\b|\\bboşanıyor mu\\b|\\bsevgilisinden ayrıldı\\b|\\byeni aşkı\\b|\\başkasıyla aşk yaşıyor\\b|\\bihanet iddiası\\b|\\baldattı mı\\b|\\baldatma iddiası\\b|\\bözel hayatı\\b|\\başkasıyla yakalandı\\b|\\bilişkisi ortaya çıktı\\b|\\başkasıyla görüntülendi\\b|\\bkimdir\\b.{0,30}\\bsevgili\\b)/i.test(text);
 // 3. sayfa: adli vakalar, şiddet ve sansasyonel olaylar.
 const thirdPage=/(\\bcinayet\\b|\\böldürüldü\\b|\\böldürdü\\b|\\bkatledildi\\b|\\bşüpheli ölüm\\b|\\bölü bulundu\\b|\\bceset\\b|\\bcesedi\\b|\\bkavga(ya|da|sı)?\\b|\\byaralandı\\b|\\byaralı(lar)?\\b|\\bbıçaklandı\\b|\\bsilah(la|lı)? saldırı\\b|\\bkurşunlandı\\b|\\bgasp( edildi|çı|çılar)?\\b|\\bhırsızlık\\b|\\bsoygun\\b|\\bkaçırıldı\\b|\\bkaçırma\\b|\\btecavüz\\b|\\bcinsel saldırı\\b|\\btaciz( iddiası)?\\b|\\bşiddet( gördü| uyguladı| olayı)?\\b|\\bintihar( etti| girişimi| teşebbüsü)?\\b|\\bzehirlen(di|me)\\b|\\buyuşturucu operasyonu\\b|\\bkaçakçılık operasyonu\\b|\\bçocuğa istismar\\b|\\baile içi şiddet\\b|\\bkadın cinayeti\\b|\\btrafik kazasında hayatını kaybetti\\b|\\bkazada öldü\\b|\\bölümlü kaza\\b|\\bdehşet saçtı\\b|\\bkan donduran\\b|\\bkanlı olay\\b|\\bvahşet\\b|\\bşoke eden olay\\b|\\bkomşular arasında kavga\\b)/i.test(text);
 return magazine||thirdPage;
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
async function fetchSource(source){const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),12000);let response;try{response=await fetch("https://proxy.cors.dev/"+source.url,{credentials:"omit",cache:"no-store",signal:controller.signal});}finally{clearTimeout(timeout);}if(!response.ok)throw new Error(response.headers.get("X-Cors-Error")||("HTTP "+response.status));const xml=new DOMParser().parseFromString(await response.text(),"application/xml");if(xml.querySelector("parsererror"))throw new Error("RSS/XML biçimi okunamadı");const items=[...xml.querySelectorAll("item, entry")].map(entry=>{const get=selector=>entry.querySelector(selector)?.textContent?.trim()||"";const linkNode=entry.querySelector("link[rel=alternate]")||entry.querySelector("link");return {title:get("title"),link:linkNode?.getAttribute("href")||linkNode?.textContent?.trim()||"",pubDate:get("pubDate")||get("published")||get("updated")||get("date"),description:get("description")||get("summary")||get("content")};});return items.slice(0,6).map(x=>normalizeItem(x,source)).filter(x=>x.title&&x.link!=="#"&&x.description.length>=100);}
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
  const targets=items.filter(item=>item.language&&item.language!=="tr").slice(0,6);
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
async function refreshNews(){const active=sources.filter(s=>s.active);if(!active.length){allNews=[];renderNews();setStatus("Etkin kaynak bulunmuyor. Ayarlardan kaynak ekleyebilirsin.");return;}$("refreshBtn").disabled=true;$("refreshBtn").classList.add("spinning");setStatus(active.length+" kaynak kontrol ediliyor…");let good=0,failed=[];const results=new Array(active.length);let cursor=0;async function sourceWorker(){while(cursor<active.length){const index=cursor++;try{results[index]={status:"fulfilled",value:await fetchSource(active[index])};}catch(error){results[index]={status:"rejected",reason:error};}}}await Promise.all(Array.from({length:Math.min(2,active.length)},()=>sourceWorker()));const fetched=[];results.forEach((r,i)=>{if(r.status==="fulfilled"){good++;fetched.push(...r.value);sourceHealth[active[i].id]={ok:true,count:r.value.length,message:r.value.length+" haber"};}else{failed.push(active[i].name);sourceHealth[active[i].id]={ok:false,count:0,message:String(r.reason?.message||"Erişim hatası").slice(0,90)};}});renderSources();const unique=[],seenLinks=new Set(),seenTitles=new Set(),buckets=new Map();fetched.filter(item=>!isSportsNews(item)&&!isExcludedContent(item)).forEach(item=>{if(seenLinks.has(item.link))return;seenLinks.add(item.link);const titleKey=normalizeHeadline(item.title);if(!titleKey||seenTitles.has(titleKey))return;const words=titleKey.split(" ").filter(Boolean);const bucketKey=words.slice(0,2).join(" ");const candidates=buckets.get(bucketKey)||[];const a=new Set(words);let duplicate=false;for(const existing of candidates){const b=new Set(existing.key.split(" ").filter(Boolean));if(a.size<4||b.size<4)continue;let overlap=0;a.forEach(word=>{if(b.has(word))overlap++;});if(overlap/Math.min(a.size,b.size)>=0.82&&overlap/Math.max(a.size,b.size)>=0.62){duplicate=true;break;}}if(!duplicate){const entry={key:titleKey,item};candidates.push(entry);buckets.set(bucketKey,candidates);seenTitles.add(titleKey);unique.push(item);}});allNews=unique.sort((a,b)=>new Date(b.pubDate)-new Date(a.pubDate)).slice(0,400);await translateForeignNews(allNews);allNews=allNews.filter(item=>!isExcludedContent(item));try{localStorage.setItem(CACHE_KEY,JSON.stringify(allNews));}catch{}visibleCount=15;renderNews();setUpdated();setStatus(good+" / "+active.length+" kaynak yanıt verdi · "+allNews.length+" haber");if(failed.length)setStatus(good+" / "+active.length+" kaynak yanıt verdi. Yanıt vermeyen: "+failed.slice(0,3).join(", ")+(failed.length>3?"…":""));$("refreshBtn").disabled=false;$("refreshBtn").classList.remove("spinning");}
function loadCache(){try{allNews=JSON.parse(localStorage.getItem(CACHE_KEY)||"[]");if(!Array.isArray(allNews))allNews=[];allNews=allNews.filter(n=>!isSportsNews(n)&&!isExcludedContent(n)&&n.description&&n.description.length>=100);}catch{allNews=[];}const last=localStorage.getItem("haberim.lastUpdated");if(last)$("lastUpdated").textContent=new Date(last).toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"});renderNews();}
function renderNews(){const query=$("searchInput").value.trim().toLocaleLowerCase("tr-TR");let list=allNews.filter(n=>!isSportsNews(n)&&!isExcludedContent(n)&&(selectedCategory==="Tümü"||n.category===selectedCategory)&&(!query||(n.title+" "+n.description+" "+n.source).toLocaleLowerCase("tr-TR").includes(query)));if($("sortSelect").value==="old")list.reverse();$("allCount").textContent=allNews.length;const host=$("newsList");if(!list.length){host.innerHTML='<div class="empty-state"><div class="empty-icon">✦</div><h3>Henüz haber yok</h3><p>Kaynakları kontrol etmek için yenile düğmesine bas. Bazı RSS adresleri geçici olarak yanıt vermeyebilir.</p></div>';$("loadMoreBtn").hidden=true;return;}const shown=list.slice(0,visibleCount);host.innerHTML=shown.map(n=>{const foreign=n.language!=="tr";return '<article class="news-card"><div><div class="news-meta"><span class="tag">'+escapeHtml(n.category)+'</span><span>'+escapeHtml(n.source)+'</span><span>·</span><span>'+(foreign?"Yabancı kaynak":"Türkçe kaynak")+'</span></div><h3>'+escapeHtml(n.title)+'</h3>'+'<div class="summary-block"><span class="summary-heading">HABERİN AÇIKLAMASI</span><p>'+escapeHtml(n.description)+'</p></div>'++(n.translated?'<span class="translated-label">Türkçeye çevrildi</span>':"")+'<a class="source-link" href="'+escapeHtml(n.link)+'" target="_blank" rel="noopener noreferrer">Orijinal haber · isteğe bağlı ↗</a></div><div class="news-side"><time>'+escapeHtml(formatTime(n.pubDate))+'</time><a class="open-link" href="'+escapeHtml(n.link)+'" target="_blank" rel="noopener noreferrer" aria-label="Haberi aç">↗</a></div></article>';}).join("");$("loadMoreBtn").hidden=list.length<=visibleCount;}
function selectCategory(cat){selectedCategory=cat;document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.category===cat));$("feedTitle").textContent=cat==="Tümü"?"Tüm haberler":cat;visibleCount=15;renderNews();}
function renderSources(){const host=$("sourceList");$("sourceCount").textContent=sources.length+" kaynak";host.innerHTML=sources.map(s=>{const health=sourceHealth[s.id];const status=health?(health.ok?" · ✓ "+health.message:" · ✕ "+health.message):" · Henüz kontrol edilmedi";return '<div class="source-row"><div class="source-info"><b>'+escapeHtml(s.name)+'</b><small>'+escapeHtml(s.category)+' · '+escapeHtml(s.url)+escapeHtml(status)+'</small></div><div class="source-actions"><input class="switch" type="checkbox" aria-label="'+escapeHtml(s.name)+' etkin" data-toggle="'+escapeHtml(s.id)+'" '+(s.active?"checked":"")+'><button class="delete-source" data-delete="'+escapeHtml(s.id)+'" title="Kaynağı sil">Sil</button></div></div>';}).join("");host.querySelectorAll("[data-toggle]").forEach(el=>el.addEventListener("change",()=>{const s=sources.find(x=>x.id===el.dataset.toggle);if(s){s.active=el.checked;saveSources();}}));host.querySelectorAll("[data-delete]").forEach(el=>el.addEventListener("click",()=>{sources=sources.filter(x=>x.id!==el.dataset.delete);saveSources();renderSources();}));}
function addSource(){const name=$("sourceName").value.trim(),url=$("sourceUrl").value.trim(),category=$("sourceCategory").value,language=$("sourceLanguage").value;const err=$("sourceError");err.textContent="";let parsed;try{parsed=new URL(url);}catch{err.textContent="Geçerli bir RSS adresi gir.";return;}if(!["https:","http:"].includes(parsed.protocol)){err.textContent="Adres http veya https ile başlamalı.";return;}if(!name){err.textContent="Kaynak adını yaz.";return;}if(sources.some(s=>s.url===url)){err.textContent="Bu RSS adresi zaten ekli.";return;}sources.push({id:"custom-"+Date.now(),name,url,category,language,active:true});saveSources();renderSources();$("sourceName").value="";$("sourceUrl").value="";err.textContent="Kaynak eklendi. Yenile ile kontrol edebilirsin.";}
function setup(){updateClock();clockTimer=setInterval(updateClock,30000);loadCache();renderSources();$("refreshBtn").addEventListener("click",refreshNews);$("settingsBtn").addEventListener("click",()=>{$("settingsDialog").showModal();renderSources();});$("closeSettings").addEventListener("click",()=>$("settingsDialog").close());$("addSourceBtn").addEventListener("click",addSource);$("resetSources").addEventListener("click",()=>{if(confirm("Kaynak listesini varsayılana döndürmek istiyor musun?")){sources=DEFAULT_SOURCES.map(x=>({...x}));saveSources();renderSources();}});document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>selectCategory(b.dataset.category)));$("searchInput").addEventListener("input",()=>{visibleCount=15;renderNews();});$("sortSelect").addEventListener("change",renderNews);$("loadMoreBtn").addEventListener("click",()=>{visibleCount+=15;renderNews();});lastFetchAt=Date.now();setStatus("Hazır · Haberleri yüklemek için Yenile düğmesine bas.");document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&Date.now()-lastFetchAt>=15*60*1000){lastFetchAt=Date.now();refreshNews();refreshMarkets();}});refreshTimer=setInterval(()=>{if(document.visibilityState==="visible"){lastFetchAt=Date.now();refreshNews();refreshMarkets();}},15*60*1000);}
let lastFetchAt=0;
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
document.addEventListener("DOMContentLoaded",setup);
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
const CACHE_KEY="haberim.news.v7";
const $=id=>document.getElementById(id);
let sources=loadSources(),allNews=[],visibleCount=15,selectedCategory="Tümü",refreshTimer=null,clockTimer=null,sourceHealth={};
function loadSources(){try{const v=JSON.parse(localStorage.getItem(STORE_KEY));const list=Array.isArray(v)?v:[];const merged=[...list];DEFAULT_SOURCES.forEach(def=>{if(!merged.some(s=>s.id===def.id||s.url===def.url))merged.push({...def});});const filtered=merged.filter(s=>s.id!=="aa"&&!/anadolu\s*ajansı/i.test(String(s.name||""))&&!/aa\.com\.tr/i.test(String(s.url||"")));localStorage.setItem(STORE_KEY,JSON.stringify(filtered));return filtered;}catch{return DEFAULT_SOURCES.map(x=>({...x}));}}
function saveSources(){localStorage.setItem(STORE_KEY,JSON.stringify(sources));}
function escapeHtml(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function cleanText(html=""){const d=new DOMParser().parseFromString(String(html),"text/html");return (d.body.textContent||"").replace(/\s+/g," ").trim();}
function dateOf(v){const d=new Date(v);return Number.isNaN(d.getTime())?new Date():d;}
const NEWS_MAX_AGE=48*60*60*1000;
function isNewsFresh(item,now=Date.now()){const published=Date.parse(item?.pubDate||"");return Number.isFinite(published)&&published<=now+6*60*60*1000&&now-published<=NEWS_MAX_AGE;}
function formatTime(v){const d=dateOf(v),now=new Date(),diff=Math.max(0,now-d);if(diff<3600000)return Math.max(1,Math.floor(diff/60000))+" dk önce";if(diff<86400000)return Math.floor(diff/3600000)+" sa önce";return d.toLocaleDateString("tr-TR",{day:"numeric",month:"short"});}
function setStatus(t){$("feedStatus").textContent=t;}
function setUpdated(){const now=new Date();$("lastUpdated").textContent=now.toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"});localStorage.setItem("haberim.lastUpdated",now.toISOString());}
function updateClock(){const n=new Date();$("clockLabel").textContent=n.toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"});$("todayLabel").textContent=n.toLocaleDateString("tr-TR",{weekday:"long",day:"numeric",month:"long"}).toLocaleUpperCase("tr-TR");}
function safeLink(v){try{const u=new URL(v);return ["http:","https:"].includes(u.protocol)?u.href:"#";}catch{return "#";}}
function makeShortSummary(text,title="",sourceId=""){
 const clean=cleanText(text);
 if(!clean)return "";
 const lower=clean.toLocaleLowerCase("tr-TR");
 const placeholders=["yayıncı bu haber için kısa açıklama paylaşmamış","bu haber için kısa açıklama paylaşmamış","kısa açıklama paylaşmamış","açıklama bulunmuyor","açıklama mevcut değil","no description available","no summary available","read more","devamını oku"];
 if(placeholders.some(value=>lower.includes(value)))return "";
 if(clean.length<70||/(?:…|\.{3})\s*$/.test(clean))return "";
 if(title&&normalizeHeadline(clean)===normalizeHeadline(title))return "";
 if(/(?:prof\.?|doç\.?|dr\.?|av\.?|uzm\.?|genel başkan yardımcısı|bakan yardımcısı|yönetim kurulu başkanı)\s*$/i.test(clean))return "";
 return clean;
}
function appleHeadlineTokens(value){
 return new Set(normalizeHeadline(value).split(" ").filter(word=>word.length>2&&!["apple","iphone","ipad","mac","ios","guncelleme","duyurdu","geldi","olacak","icin","yeni"].includes(word)));
}
function isDuplicateAppleStory(item, accepted){
 const tokens=appleHeadlineTokens(item.title);
 if(tokens.size<3)return false;
 for(const prior of accepted){
  if(prior.category!=="Apple")continue;
  const other=appleHeadlineTokens(prior.title);
  if(other.size<3)continue;
  let overlap=0;
  tokens.forEach(word=>{if(other.has(word))overlap++;});
  const smaller=overlap/Math.min(tokens.size,other.size);
  const larger=overlap/Math.max(tokens.size,other.size);
  if(smaller>=0.78&&larger>=0.52)return true;
  if(smaller>=0.9)return true;
 }
 return false;
}
function limitAppleSummary(value,max=300){
 const text=String(value||"").replace(/\\s+/g," ").trim();
 if(text.length<=max)return text;
 const segment=text.slice(0,max+1);
 const sentenceEnd=Math.max(segment.lastIndexOf(". "),segment.lastIndexOf("! "),segment.lastIndexOf("? "));
 if(sentenceEnd>=170)return segment.slice(0,sentenceEnd+1).trim();
 const wordEnd=segment.lastIndexOf(" ");
 return (segment.slice(0,wordEnd>0?wordEnd:max).trim().replace(/[.,;:!?-]+$/,"")+"…");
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
 const category=String(item.category||"").toLocaleLowerCase("tr-TR");
 if(category.includes("magazin")||category.includes("3. sayfa"))return true;
 const text=(String(item.title||"")+" "+String(item.description||"")).toLocaleLowerCase("tr-TR");
 // Magazin: özel hayat, dedikodu ve ilişki gündemi. Sanat/kültür haberleri tek başına elenmez.
 const magazineTerms=["magazin","aşk hayatı","aşk iddiası","yeni aşkı","sevgilisiyle","sevgilisinden ayrıldı","sevgili oldu","boşanma iddiası","boşanıyor mu","boşandı mı","aldatma iddiası","ihanet iddiası","aldattı mı","ilişkisi ortaya çıktı","öpüşürken görüntülendi","dudak dudağa","el ele görüntülendi","samimi görüntüler","tatilde görüntülendi","özel hayatı","sosyal medya fenomeni","influencer"];
 // 3. sayfa: adli vakalar, şiddet, ağır suçlar ve sansasyonel olaylar.
 const thirdPageTerms=["cinayet","öldürüldü","öldürdü","katledildi","şüpheli ölüm","ölü bulundu","ceset","cesedi","kavga","yaralandı","yaralılar","bıçaklandı","silahla saldırı","kurşunlandı","gasp","hırsızlık","soygun","kaçırıldı","kaçırma","tecavüz","cinsel saldırı","taciz iddiası","intihar etti","intihar girişimi","intihar teşebbüsü","zehirlenme","uyuşturucu operasyonu","kaçakçılık operasyonu","çocuğa istismar","aile içi şiddet","kadın cinayeti","trafik kazasında hayatını kaybetti","kazada öldü","dehşet saçtı","kan donduran","vahşet","komşular arasında kavga"];
 return magazineTerms.some(term=>text.includes(term))||thirdPageTerms.some(term=>text.includes(term));
}
function parseTurkishNumber(value){
 if(value==null)return null;
 if(typeof value==="number")return Number.isFinite(value)&&value>0?value:null;
 const s=String(value).trim().replace(/\s/g,"");
 if(!s||s==="-"||s==="—")return null;
 const normalized=s.includes(",")?s.replace(/\./g,"").replace(",","."):s.replace(/\./g,"");
 const n=Number(normalized);
 return Number.isFinite(n)&&n>0?n:null;
}
function money(value){return value==null?"—":new Intl.NumberFormat("tr-TR",{minimumFractionDigits:2,maximumFractionDigits:2}).format(value)+" ₺";}
function setMarketValue(id,value,detail){$(id).textContent=value;$(id+"Meta").textContent=detail;}
async function fetchMarketJson(url){
 const request=async target=>{const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),10000);try{const response=await fetch(target,{cache:"no-store",signal:controller.signal});if(!response.ok)throw new Error("HTTP "+response.status);return await response.json();}finally{clearTimeout(timer);}};
 try{return await request(url);}catch(directError){return await request("https://proxy.cors.dev/"+url);}
}
async function fetchMarketText(url){
 const request=async target=>{const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),10000);try{const response=await fetch(target,{cache:"no-store",signal:controller.signal});if(!response.ok)throw new Error("HTTP "+response.status);return await response.text();}finally{clearTimeout(timer);}};
 try{return await request(url);}catch(directError){return await request("https://proxy.cors.dev/"+url);}
}
async function refreshMarkets(){
 const jobs=await Promise.allSettled([
  fetchMarketJson("https://static.altinkaynak.com/public/Gold"),
  fetchMarketJson("https://static.altinkaynak.com/public/Currency"),
  fetchMarketJson("https://americasoilwatch.com/api/v1/brent")
 ]);
 const asArray=data=>Array.isArray(data)?data:(Array.isArray(data?.data)?data.data:(Array.isArray(data?.result)?data.result:Object.values(data||{}).filter(x=>x&&typeof x==="object")));
 let gold=jobs[0].status==="fulfilled"?asArray(jobs[0].value):[];
 let fx=jobs[1].status==="fulfilled"?asArray(jobs[1].value):[];
 let fallback=null;
 if(!gold.some(x=>String(x.Kod||x.code||"").toUpperCase()==="GA")||!fx.some(x=>["USD","EUR"].includes(String(x.Kod||x.code||"").toUpperCase()))){
  try{fallback=await fetchMarketJson("https://api.gramhane.com/v1/prices.json");}catch{}
 }
 const gram=gold.find(x=>String(x.Kod||x.code||"").toUpperCase()==="GA")||gold.find(x=>/gram altın/i.test(String(x.Aciklama||x.name||"")));
 const usd=fx.find(x=>String(x.Kod||x.code||"").toUpperCase()==="USD");
 const eur=fx.find(x=>String(x.Kod||x.code||"").toUpperCase()==="EUR");
 const displayMarket=(item,id,job,label,fallbackValue)=>{
  const value=parseTurkishNumber(item?.Satis??item?.satis??item?.sell)??parseTurkishNumber(fallbackValue);
  if(value!=null)setMarketValue(id,money(value),"Satış · "+(item?.GuncellenmeZamani||item?.updatedAt||(fallbackValue!=null?"Gramhane yedek veri":"Altınkaynak")));
  else setMarketValue(id,"—",job.status==="rejected"?"Veri alınamadı":label+" bulunamadı");
 };
 displayMarket(gram,"goldPrice",jobs[0],"Gram altın",fallback?.kurlar?.ALTIN?.satis);
 displayMarket(usd,"usdPrice",jobs[1],"Dolar",fallback?.kurlar?.USD?.satis);
 displayMarket(eur,"eurPrice",jobs[1],"Euro",fallback?.kurlar?.EUR?.satis);
 if(jobs[2].status==="fulfilled"){
  const quote=jobs[2].value||{};
  const price=Number(quote.priceUsd);
  const observedAt=quote.observedAt?new Date(quote.observedAt):null;
  if(Number.isFinite(price)&&price>0&&observedAt&&!Number.isNaN(observedAt.getTime())){
   const date=observedAt.toLocaleDateString("tr-TR",{day:"2-digit",month:"2-digit",year:"numeric"});
   const time=observedAt.toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit",timeZone:"Europe/Istanbul"});
   const contract=quote.contractLabel||quote.contract||"En yakın vade";
   const provider=quote.dataSource||quote.provider||"Piyasa verisi";
   setMarketValue("brentPrice",new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}).format(price)+" / varil","Son işlem · "+date+" "+time+" · "+contract+" · "+provider);
  }else setMarketValue("brentPrice","—","Brent verisi geçersiz");
 }else setMarketValue("brentPrice","—","Brent verisi alınamadı");
}
function normalizeItem(item,source){
 const title=cleanText(item.title||"");
 const link=safeLink(item.link||item.guid||"");
 const desc=makeShortSummary(item.description||item.content||item.contentEncoded||item.summary||item.contentSnippet||"",title,source.id);
 const pub=item.pubDate||item.isoDate||item.date||new Date().toISOString();
 return {id:link!=="#"?link:source.id+title,title,description:desc,link,source:source.name,sourceId:source.id,category:source.category,language:source.language,pubDate:dateOf(pub).toISOString()};
}
async function fetchSource(source){const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),12000);let response;try{response=await fetch("https://proxy.cors.dev/"+source.url,{credentials:"omit",cache:"no-store",signal:controller.signal});}finally{clearTimeout(timeout);}if(!response.ok)throw new Error(response.headers.get("X-Cors-Error")||("HTTP "+response.status));const xml=new DOMParser().parseFromString(await response.text(),"application/xml");if(xml.querySelector("parsererror"))throw new Error("RSS/XML biçimi okunamadı");const items=[...xml.querySelectorAll("item, entry")].map(entry=>{
 const get=selector=>entry.querySelector(selector)?.textContent?.trim()||"";
 const linkNode=entry.querySelector("link[rel=alternate]")||entry.querySelector("link");
 const encoded=[...entry.children].find(node=>node.localName==="encoded"||node.tagName.toLowerCase()==="content:encoded")?.textContent||"";
 const title=get("title");
 const candidates=[get("description"),get("summary"),encoded,get("content")].filter(Boolean);
 const description=candidates.map(value=>makeShortSummary(value,title,source.id)).filter(Boolean).sort((x,y)=>y.length-x.length)[0]||"";
 return {title,link:linkNode?.getAttribute("href")||linkNode?.textContent?.trim()||"",pubDate:get("pubDate")||get("published")||get("updated")||get("date"),description};
});
return items.slice(0,5).map(x=>normalizeItem(x,source)).filter(x=>x.title&&x.link!=="#"&&x.description);
}
async function translateToTurkish(text){
 if(!text)return text;
 const input=String(text).slice(0,4500);
 const url="https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=tr&dt=t&q="+encodeURIComponent(input);
 const request=async target=>{
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),12000);
  try{
   const response=await fetch(target,{cache:"no-store",signal:controller.signal});
   if(!response.ok)throw new Error("Çeviri servisi HTTP "+response.status);
   const data=await response.json();
   const translated=(data[0]||[]).map(part=>part[0]||"").join("").trim();
   if(!translated)throw new Error("Boş çeviri yanıtı");
   return translated;
  }finally{clearTimeout(timer);}
 };
 let lastError=null;
 for(let attempt=0;attempt<3;attempt++){
  if(attempt)await new Promise(resolve=>setTimeout(resolve,900*attempt));
  try{return await request(url);}
  catch(directError){
   lastError=directError;
   try{return await request("https://proxy.cors.dev/"+url);}
   catch(proxyError){lastError=proxyError;}
  }
 }
 console.warn("Haberim çeviri başarısız:",lastError);
 return "";
}
async function translateForeignNews(items){
 const foreign=items.filter(item=>item.language&&item.language!=="tr");
 const apple=foreign.filter(item=>item.category==="Apple").slice(0,10);
 const other=foreign.filter(item=>item.category!=="Apple").slice(0,6);
 const targets=[...new Set([...apple,...other])];
 let cursor=0;
 async function worker(){
  while(cursor<targets.length){
   const item=targets[cursor++];
   const originalTitle=item.originalTitle||item.title;
   const originalDescription=item.originalDescription||item.description||"";
   const translatedTitle=await translateToTurkish(originalTitle);
   const titleChanged=!!translatedTitle&&normalizeHeadline(translatedTitle)!==normalizeHeadline(originalTitle);
   let translatedDescription="";
   let descriptionChanged=!originalDescription;
   if(originalDescription){
    translatedDescription=await translateToTurkish(originalDescription);
    descriptionChanged=!!translatedDescription&&translatedDescription.trim()!==originalDescription.trim();
   }
   item.originalTitle=originalTitle;
   item.originalDescription=originalDescription;
   if(titleChanged)item.title=translatedTitle.trim();
   if(descriptionChanged&&originalDescription)item.description=translatedDescription.trim();
   item.translated=titleChanged&&descriptionChanged;
   item.translationFailed=!item.translated;
  }
 }
 // Translate Apple stories one by one to avoid rate limits and preserve title/description boundaries.
 await worker();
}
async function refreshNews(){
 const button=$("refreshBtn");
 if(button.disabled)return;
 const active=sources.filter(s=>s.active);
 if(!active.length){allNews=[];renderNews();setStatus("Etkin kaynak bulunmuyor. Ayarlardan kaynak ekleyebilirsin.");return;}
 button.disabled=true;
 button.classList.add("spinning");
 setStatus(active.length+" kaynak kontrol ediliyor…");
 let good=0,failed=[];
 try{
  const results=new Array(active.length);
  let cursor=0;
  async function sourceWorker(){
   while(cursor<active.length){
    const index=cursor++;
    try{results[index]={status:"fulfilled",value:await fetchSource(active[index])};}
    catch(error){results[index]={status:"rejected",reason:error};}
   }
  }
  await Promise.all(Array.from({length:Math.min(3,active.length)},()=>sourceWorker()));
  const fetched=[];
  results.forEach((r,i)=>{
   if(r.status==="fulfilled"){good++;fetched.push(...r.value);sourceHealth[active[i].id]={ok:true,count:r.value.length,message:r.value.length+" haber"};}
   else{failed.push(active[i].name);sourceHealth[active[i].id]={ok:false,count:0,message:String(r.reason?.message||"Erişim hatası").slice(0,90)};}
  });
  renderSources();
  const unique=[],seenLinks=new Set(),seenTitles=new Set(),buckets=new Map();
  const recentFetched=fetched.filter(item=>isNewsFresh(item));
  const usableFetched=recentFetched.length?recentFetched:fetched;
  if(!recentFetched.length&&fetched.length)setStatus("Son 48 saatte haber bulunamadı; kaynakların sunduğu en yeni haberler gösteriliyor…");
  usableFetched.filter(item=>!isSportsNews(item)&&!isExcludedContent(item)).forEach(item=>{
   if(seenLinks.has(item.link))return;
   seenLinks.add(item.link);
   const titleKey=normalizeHeadline(item.title);
   if(!titleKey||seenTitles.has(titleKey))return;
   if(item.category==="Apple"&&isDuplicateAppleStory(item,unique))return;
   const words=titleKey.split(" ").filter(Boolean),bucketKey=words.slice(0,2).join(" ");
   const candidates=buckets.get(bucketKey)||[],wordSet=new Set(words);
   let duplicate=false;
   for(const existing of candidates){
    const other=new Set(existing.key.split(" ").filter(Boolean));
    if(wordSet.size<4||other.size<4)continue;
    let overlap=0;wordSet.forEach(word=>{if(other.has(word))overlap++;});
    if(overlap/Math.min(wordSet.size,other.size)>=0.82&&overlap/Math.max(wordSet.size,other.size)>=0.62){duplicate=true;break;}
   }
   if(!duplicate){candidates.push({key:titleKey,item});buckets.set(bucketKey,candidates);seenTitles.add(titleKey);unique.push(item);}
  });
  unique.sort((a,b)=>new Date(b.pubDate)-new Date(a.pubDate));
  // Türkçe haberleri çeviri bekletmeden hemen göster.
  allNews=unique.filter(item=>item.language==="tr").slice(0,400);
  visibleCount=15;renderNews();
  setStatus(good+" / "+active.length+" kaynak yanıt verdi · Türkçe haberler gösteriliyor; yabancı kaynaklar çevriliyor…");
  await translateForeignNews(unique);
  allNews=unique.filter(item=>{
   item.description=makeShortSummary(item.description,item.title,item.sourceId);
   return !!item.description&&!isExcludedContent(item)&&(item.language==="tr"||item.translated);
  }).slice(0,400);
  try{localStorage.setItem(CACHE_KEY,JSON.stringify(allNews));}catch{}
  visibleCount=15;renderNews();setUpdated();
  setStatus(good+" / "+active.length+" kaynak yanıt verdi · "+allNews.length+" haber");
  if(failed.length)setStatus(good+" / "+active.length+" kaynak yanıt verdi. Yanıt vermeyen: "+failed.slice(0,3).join(", ")+(failed.length>3?"…":""));
 }catch(error){
  console.error("Haberim yenileme hatası:",error);
  setStatus("Haberler alınırken hata oluştu: "+String(error?.message||error).slice(0,100));
 }finally{
  button.disabled=false;
  button.classList.remove("spinning");
 }
}
function loadCache(){try{allNews=JSON.parse(localStorage.getItem(CACHE_KEY)||"[]");if(!Array.isArray(allNews))allNews=[];const cachedUnique=[];allNews=allNews.filter(n=>{n.description=makeShortSummary(n.description,n.title,n.sourceId);if(!isNewsFresh(n)||!n.description||isSportsNews(n)||isExcludedContent(n)||(n.language!=="tr"&&!n.translated))return false;if(n.category==="Apple"&&isDuplicateAppleStory(n,cachedUnique))return false;cachedUnique.push(n);return true;});localStorage.setItem(CACHE_KEY,JSON.stringify(allNews));}catch{allNews=[];}const last=localStorage.getItem("haberim.lastUpdated");if(last)$("lastUpdated").textContent=new Date(last).toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"});renderNews();}
function renderNews(){const query=$("searchInput").value.trim().toLocaleLowerCase("tr-TR");let list=allNews.filter(n=>!isSportsNews(n)&&!isExcludedContent(n)&&(selectedCategory==="Tümü"||n.category===selectedCategory)&&(!query||(n.title+" "+n.description+" "+n.source).toLocaleLowerCase("tr-TR").includes(query)));if($("sortSelect").value==="old")list.reverse();$("allCount").textContent=allNews.length;const host=$("newsList");if(!list.length){host.innerHTML='<div class="empty-state"><div class="empty-icon">✦</div><h3>Henüz haber yok</h3><p>Kaynakları kontrol etmek için yenile düğmesine bas. Bazı RSS adresleri geçici olarak yanıt vermeyebilir.</p></div>';$("loadMoreBtn").hidden=true;return;}const shown=list.slice(0,visibleCount);host.innerHTML=shown.map(n=>{const foreign=n.language!=="tr";return '<article class="news-card"><div><div class="news-meta"><span class="tag">'+escapeHtml(n.category)+'</span><span>'+escapeHtml(n.source)+'</span><span>·</span><span>'+(foreign?"Yabancı kaynak":"Türkçe kaynak")+'</span></div><h3>'+escapeHtml(n.title)+'</h3>'+'<div class="summary-block"><span class="summary-heading">HABERİN AÇIKLAMASI</span><p class="news-description" style="max-height:135px!important;font-size:18px!important;line-height:1.5!important;overflow-y:auto!important;overflow-x:hidden!important;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding-right:7px">'+escapeHtml(n.description)+'</p></div>'+(n.translated?'<span class="translated-label">Türkçeye çevrildi</span>':"")+'<a class="source-link" href="'+escapeHtml(n.link)+'" target="_blank" rel="noopener noreferrer">Orijinal haber · isteğe bağlı ↗</a></div><div class="news-side"><time>'+escapeHtml(formatTime(n.pubDate))+'</time><a class="open-link" href="'+escapeHtml(n.link)+'" target="_blank" rel="noopener noreferrer" aria-label="Haberi aç">↗</a></div></article>';}).join("");$("loadMoreBtn").hidden=list.length<=visibleCount;}
function selectCategory(cat){selectedCategory=cat;document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.category===cat));$("feedTitle").textContent=cat==="Tümü"?"Tüm haberler":cat;visibleCount=15;renderNews();}
function renderSources(){const host=$("sourceList");$("sourceCount").textContent=sources.length+" kaynak";host.innerHTML=sources.map(s=>{const health=sourceHealth[s.id];const status=health?(health.ok?" · ✓ "+health.message:" · ✕ "+health.message):" · Henüz kontrol edilmedi";return '<div class="source-row"><div class="source-info"><b>'+escapeHtml(s.name)+'</b><small>'+escapeHtml(s.category)+' · '+escapeHtml(s.url)+escapeHtml(status)+'</small></div><div class="source-actions"><input class="switch" type="checkbox" aria-label="'+escapeHtml(s.name)+' etkin" data-toggle="'+escapeHtml(s.id)+'" '+(s.active?"checked":"")+'><button class="delete-source" data-delete="'+escapeHtml(s.id)+'" title="Kaynağı sil">Sil</button></div></div>';}).join("");host.querySelectorAll("[data-toggle]").forEach(el=>el.addEventListener("change",()=>{const s=sources.find(x=>x.id===el.dataset.toggle);if(s){s.active=el.checked;saveSources();}}));host.querySelectorAll("[data-delete]").forEach(el=>el.addEventListener("click",()=>{sources=sources.filter(x=>x.id!==el.dataset.delete);saveSources();renderSources();}));}
function addSource(){const name=$("sourceName").value.trim(),url=$("sourceUrl").value.trim(),category=$("sourceCategory").value,language=$("sourceLanguage").value;const err=$("sourceError");err.textContent="";let parsed;try{parsed=new URL(url);}catch{err.textContent="Geçerli bir RSS adresi gir.";return;}if(!["https:","http:"].includes(parsed.protocol)){err.textContent="Adres http veya https ile başlamalı.";return;}if(!name){err.textContent="Kaynak adını yaz.";return;}if(sources.some(s=>s.url===url)){err.textContent="Bu RSS adresi zaten ekli.";return;}sources.push({id:"custom-"+Date.now(),name,url,category,language,active:true});saveSources();renderSources();$("sourceName").value="";$("sourceUrl").value="";err.textContent="Kaynak eklendi. Yenile ile kontrol edebilirsin.";}

const THEME_KEY="haberim.theme.v1";
const VALID_THEMES=["night","light","graphite","purple","emerald","rose","sand"];
function applyTheme(theme){
 const selected=VALID_THEMES.includes(theme)?theme:"night";
 document.documentElement.dataset.theme=selected;
 document.documentElement.style.colorScheme=selected==="light"||selected==="sand"?"light":"dark";
 const picker=$("themeSelect");
 if(picker&&picker.value!==selected)picker.value=selected;
 try{localStorage.setItem(THEME_KEY,selected);}catch{}
}
function loadTheme(){
 let saved="night";
 try{saved=localStorage.getItem(THEME_KEY)||"night";}catch{}
 applyTheme(saved);
}
function setup(){loadTheme();$("themeSelect").addEventListener("change",event=>applyTheme(event.target.value));updateClock();clockTimer=setInterval(updateClock,30000);loadCache();renderSources();$("refreshBtn").addEventListener("click",()=>{const button=$("refreshBtn");button.classList.remove("tap-feedback");void button.offsetWidth;button.classList.add("tap-feedback");setTimeout(()=>button.classList.remove("tap-feedback"),650);refreshNews();refreshMarkets();});$("settingsBtn").addEventListener("click",()=>{$("settingsDialog").showModal();renderSources();});$("closeSettings").addEventListener("click",()=>$("settingsDialog").close());$("addSourceBtn").addEventListener("click",addSource);$("resetSources").addEventListener("click",()=>{if(confirm("Kaynak listesini varsayılana döndürmek istiyor musun?")){sources=DEFAULT_SOURCES.map(x=>({...x}));saveSources();renderSources();}});document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>selectCategory(b.dataset.category)));$("searchInput").addEventListener("input",()=>{visibleCount=15;renderNews();});$("sortSelect").addEventListener("change",renderNews);$("loadMoreBtn").addEventListener("click",()=>{visibleCount+=15;renderNews();});lastFetchAt=Date.now();setStatus("Haberler yükleniyor…");refreshNews();refreshMarkets();document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&Date.now()-lastFetchAt>=15*60*1000){lastFetchAt=Date.now();refreshNews();refreshMarkets();}});refreshTimer=setInterval(()=>{if(document.visibilityState==="visible"){lastFetchAt=Date.now();refreshNews();refreshMarkets();}},15*60*1000);}
let lastFetchAt=0;
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
document.addEventListener("DOMContentLoaded",setup);
/* ===== ASW MEDICARE PRO website settings — change these lines only ===== */
const SITE = {
  // Paste your Google Apps Script "Web app" URL here (see SETUP.txt, step 2)
  sheetUrl: "https://script.google.com/macros/s/AKfycbzsA7i3jhio6iue-NBujNHHo1jiWiswLawb4SD2AgI3fzsQMXGKvMl6LDsYy8UZLj2dbg/exec",
  // Trial installers (GitHub release files — see SETUP.txt, step 3)
  download64: "https://github.com/mininathmhaske-svg/asw-medicare-updates/releases/latest/download/AswMedicarePro_Setup.exe",
  download32: "https://github.com/mininathmhaske-svg/asw-medicare-updates/releases/latest/download/AswMedicarePro_Setup_32bit.exe",
  version: "1.3.7",
  email: "aswmedicareprosupport@gmail.com",
  prices: { "6m": 5999, "1y": 9999 },
  reception: { "6m": 999, "1y": 1999 }
};
/* ======================================================================= */

function sendToSheet(data){
  // Saves a form to your Google Sheet. Never blocks the customer if it fails.
  if(!SITE.sheetUrl || SITE.sheetUrl.indexOf("http")!==0) return Promise.resolve();
  const body = new URLSearchParams(data);
  body.append("page", location.pathname);
  body.append("time", new Date().toLocaleString("en-IN"));
  return fetch(SITE.sheetUrl,{method:"POST",mode:"no-cors",body}).catch(()=>{});
}
function check(form){
  let ok = true, first = null;
  form.querySelectorAll("[data-rule]").forEach(inp=>{
    const f = inp.closest(".field"), v = inp.value.trim(), r = inp.dataset.rule;
    let good = v.length>0;
    if(r==="mobile"){ const d=v.replace(/\D/g,"").replace(/^(91|0)(?=\d{10}$)/,""); good=/^[6-9]\d{9}$/.test(d); if(good) inp.value=d; }
    if(r==="email") good=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    if(r==="min2") good=v.length>=2;
    if(r==="tick") good=inp.checked;
    f && f.classList.toggle("bad",!good);
    if(!good){ ok=false; first=first||inp; }
  });
  if(first) first.focus();
  return ok;
}
function money(n){ return "₹" + Number(n).toLocaleString("en-IN"); }
function save(key,obj){ try{ sessionStorage.setItem(key,JSON.stringify(obj)); }catch(e){} }
function load(key){ try{ return JSON.parse(sessionStorage.getItem(key)||"null"); }catch(e){ return null; } }
document.addEventListener("DOMContentLoaded",()=>{
  document.querySelectorAll("[data-email]").forEach(a=>{a.textContent=SITE.email;a.href="mailto:"+SITE.email;});
  document.querySelectorAll("[data-ver]").forEach(e=>e.textContent=SITE.version);
  document.querySelectorAll("[data-year]").forEach(e=>e.textContent=new Date().getFullYear());
});

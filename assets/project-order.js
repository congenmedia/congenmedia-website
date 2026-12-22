// Shared service catalogue and quote calculator. All base prices are in USD.
(function(){
"use strict";
const root=document.getElementById("order");
if(!root)return;
const mail="congenmedia@gmail.com", instagram="https://ig.me/m/congenmedia";
const items={
 reel:{name:"Reels & Shorts",price:50,unit:"reel",short:"Vertical video up to 60 sec",time:"24–48 h per reel",details:["Opening hook and tight cuts","Animated captions and sound design","Cover frame and 1080 × 1920 export"],color:"#295eee",icon:'<rect x="5" y="2" width="14" height="20" rx="3"/><path d="m10 9 5 3-5 3z" fill="currentColor"/><path d="M10 5h4"/>'},
 youtube:{name:"YouTube editing",price:150,unit:"video",short:"Long-form video up to 15 min",time:"3–5 days per video",details:["Story edit, B-roll and audio cleanup","Chapters and captions","Thumbnail for your video"],color:"#de3964",icon:'<rect x="2" y="4" width="20" height="16" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>'},
 motion:{name:"Motion graphics",price:165,unit:"piece",short:"Product, UI or logo animation",time:"3–5 days per piece",details:["Storyboard and style frames","Custom animation in your brand style","Sound design and final video"],color:"#7845d7",icon:'<path d="M3 18C3 6 14 18 20 5M5 8l7-4m0 16 7-4"/><rect x="2" y="16" width="4" height="4" rx=".5"/><rect x="18" y="3" width="4" height="4" rx=".5"/><circle cx="12" cy="12" r="2.4" fill="currentColor"/>'},
 thumb:{name:"Thumbnails",price:17,unit:"cover",short:"YouTube thumbnail or reel cover",time:"24 h per cover",details:["Custom layout and image retouching","Title styled for mobile screens","Upload-ready cover image"],color:"#c55912",icon:'<rect x="2.5" y="3.5" width="19" height="17" rx="3"/><circle cx="8.5" cy="9" r="1.6"/><path d="m3 18 5-5 3 3 5-6 5 6"/>'},
 ads:{name:"Video ads",price:89,unit:"ad",short:"One ad with three hooks",time:"2–4 days per ad set",details:["Three openings for testing","Captions, sound and a call to action","Vertical, square and feed exports"],color:"#087b70",icon:'<path d="M3 10h5l12-6v16L8 14H3zM8 10v4m-3 0 2 6h4l-2-5"/>'},
 custom:{name:"Custom project",price:0,short:"Mixed orders, content plans or SEO",time:"Agreed with your brief",details:["Choose a mix of services or formats","Tell us your goals and deadline","Get a tailored quote before work starts"],color:"#485875",icon:'<path d="M3 5h18M3 12h18M3 19h18"/><path fill="white" d="M6 3h3v4H6zm9 7h3v4h-3zM8 17h3v4H8z"/>'},
 starter:{name:"Starter",price:549,short:"8 reels or shorts a month",time:"Monthly delivery",details:["8 edited vertical videos","Captions, on-screen text and sound","Two revisions per video"],color:"#295eee",icon:'<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>'},
 growth:{name:"Growth",price:1299,short:"16 reels and 8 carousels",time:"Monthly delivery",details:["16 reels and 8 carousels","Motion graphics, covers and captions","Content planning, posting and reports","Three revisions per video"],color:"#7845d7",icon:'<path d="m3 17 7-7 4 4 7-8M14 6h7v7"/>'},
 pro:{name:"Pro",price:2649,short:"30 reels and 2 YouTube edits",time:"Monthly delivery",details:["30 reels, carousels and stories","Two long-form YouTube edits","Ad creatives and thumbnails","Social management, SEO and a dedicated manager"],color:"#de3964",icon:'<path d="m12 2 3 7 7 .5-5.4 5 1.5 7L12 18l-6.1 3.5 1.5-7-5.4-5L9 9z"/>'},
 smm:{name:"Social management",price:549,short:"Planning, posting and reports",time:"Ongoing monthly service",details:["Content calendar for your channels","Caption writing and post scheduling","Monthly performance report"],color:"#087b70",icon:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-12 5 2 2 4-4"/>'}
};
const detailsKeys={reel:"reels",youtube:"youtube",motion:"motion",thumb:"thumbnails",ads:"ads",smm:"social"};
const aliases={reels:"reel",thumbnails:"thumb",social:"smm",plans:"custom",seo:"custom"};
const usd=n=>"$"+n.toLocaleString("en-US");
function total(id,n){
 const item=items[id];
 if(!item.unit)return item.price;
 return Math.round(item.price*n*(n >= 16 ? 0.8 : n >= 8 ? 0.88 : 1));
}
const arrow='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>';
const check='<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 8 3.3 3.3L13 4.7"/></svg>';
const monthly=id=>!items[id].unit&&id!=="custom";
function card(id){
 const i=items[id];
 return `<button type="button" class="oq-card" data-id="${id}" aria-pressed="false" style="--tint:${i.color}">
  <span class="oq-icon"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i.icon}</svg></span>
  <span class="oq-choice">${check}</span>
  <span class="oq-name">${i.name}</span>
  <span class="oq-desc">${i.short}</span>
  <span class="oq-rate">${i.price?`From <strong>${usd(i.price)}</strong> / ${i.unit||"month"}`:`<strong>Get a quote</strong>`}</span>
 </button>`;
}
const heading=root.dataset.page==="home"?"h2":"h1";
root.innerHTML=`<div class="wrap">
 <div class="oq-head">
  <div><p class="oq-label">Services &amp; pricing</p>
   <${heading} class="oq-title">Build your <span>project.<i></i><i></i><i></i><i></i></span></${heading}>
   <p>Choose a service to see what’s included and how much it costs.</p>
  </div>
  <a class="oq-work" href="/work"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z" fill="currentColor"/></svg>View our work</a>
 </div>
 <div class="oq-layout">
  <div class="oq-options">
   <div class="oq-modes" role="group" aria-label="Order type">
    <button type="button" data-month="0">One-time project</button><button type="button" data-month="1">Monthly plans</button>
   </div>
   <div class="oq-grid" role="group" aria-label="Select a service">${Object.keys(items).map(card).join("")}</div>
   <p class="oq-note" id="oq-note"></p>
   <p class="oq-more"><a id="oq-details" hidden></a><a href="#svc-plans">Content plans ↗</a><a href="#svc-seo">SEO ↗</a><button class="oq-help-chat" type="button">Ask Con-Gen ↗</button></p>
  </div>
  <aside class="oq-summary" tabindex="-1" aria-labelledby="oq-service">
   <div class="oq-top"><span class="oq-label">Your estimate</span><span class="oq-currency">USD</span></div>
   <div id="oq-price" aria-live="polite" aria-atomic="true"></div>
   <div class="oq-track" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
   <div class="oq-row"><h3 id="oq-service"></h3><button type="button" class="oq-change">Change</button></div>
   <div id="oq-qty" class="oq-row">
    <label for="oq-count">Quantity</label>
    <div class="oq-step"><button type="button" aria-label="Decrease quantity">−</button><input id="oq-count" type="number" min="1" max="999" step="1" inputmode="numeric" value="1"><button type="button" aria-label="Increase quantity">+</button></div>
   </div>
   <div id="oq-calculation"></div>
   <ul id="oq-includes"></ul>
   <p class="oq-time"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span></span></p>
   <button type="button" class="oq-next">Start order ${arrow}</button>
   <small>We confirm the final price before you pay.</small>
  </aside>
 </div>
</div>
<dialog class="oq-dialog" aria-labelledby="oq-dialog-title">
 <button type="button" class="oq-close" aria-label="Close order brief">×</button>
 <p class="oq-label">Order request</p>
 <h2 id="oq-dialog-title">Your project brief</h2>
 <div class="oq-review"><strong></strong><span></span></div>
 <label for="oq-notes">Project details <span>(optional)</span></label>
 <textarea id="oq-notes" maxlength="600" rows="4" placeholder="What’s the goal? Add a deadline or a link to your footage."></textarea>
 <a class="oq-next" id="oq-send">Open email draft ${arrow}</a>
 <p class="oq-help">Press Send in your email app to request a quote from <b>${mail}</b>.</p>
 <div class="oq-alt"><button type="button" id="oq-copy">Copy brief</button><a href="${instagram}" target="_blank" rel="noopener noreferrer">Instagram DM ↗</a></div>
 <p class="oq-help" id="oq-status" role="status">Prefer Instagram? Copy your brief and paste it into a DM.</p>
 <textarea id="oq-manual" rows="4" readonly hidden aria-label="Copy your order request"></textarea>
</dialog>`;
const $=selector=>root.querySelector(selector);
const cards=[...root.querySelectorAll("[data-id]")], modes=[...root.querySelectorAll("[data-month]")];
const count=$("#oq-count"),minus=$(".oq-step button:first-child"),plus=$(".oq-step button:last-child");
const dialog=$("dialog"),notes=$("#oq-notes"),status=$("#oq-status"),manual=$("#oq-manual");
let active,quantity=1;
const last=["reel","starter"], counts={};
function update(){
 const item=items[active],value=total(active,quantity);
 $("#oq-price").innerHTML=item.price?`<strong>${usd(value)}</strong><span>${monthly(active)?"/ month":""}</span>`:`<strong>Custom quote</strong>`;
 $("#oq-calculation").textContent=item.unit?`${quantity} × ${usd(item.price)}`+(quantity>=8?`  ·  ${quantity>=16?20:12}% volume discount`:""):"";
 $(".oq-track").style.setProperty("--head",(monthly(active)?[27,51,78,63][["starter","growth","pro","smm"].indexOf(active)]:Math.min(94,21+quantity*4))+"%");
 minus.disabled=quantity<=1;plus.disabled=quantity>=999;
 counts[active]=quantity;
}
function select(id){
 active=id;
 const item=items[id],m=monthly(id);
 last[+m]=id;
 modes.forEach(b=>b.setAttribute("aria-pressed",Number(b.dataset.month)===+m));
 cards.forEach(b=>{b.hidden=monthly(b.dataset.id)!==m;b.setAttribute("aria-pressed",b.dataset.id===id)});
 $("#oq-note").textContent=m?"Plans are priced per month in USD. Need a different mix? Choose Custom project under One-time project.":"Order 8 or more of the same item for 12% off, or 16 or more for 20% off. Custom projects are quoted separately.";
 const spec=$("#oq-details");
 spec.hidden=!detailsKeys[id];
 spec.href="#svc-"+detailsKeys[id];
 spec.textContent=item.name+" details ↗";
 $("#oq-service").textContent=item.name;
 $("#oq-includes").innerHTML=item.details.map(line=>`<li>${check}${line}</li>`).join("");
 $(".oq-time span").textContent=item.time;
 $("#oq-qty").hidden=!item.unit;
 quantity=counts[id]||1;count.value=quantity;
 $(".oq-summary .oq-next").innerHTML=(item.price?"Start order":"Request a quote")+" "+arrow;
 update();
}
const moveTo=el=>{el.focus({preventScroll:true});el.scrollIntoView({block:"start"})};
modes.forEach((b,n)=>b.onclick=()=>select(last[n]));
cards.forEach(b=>b.onclick=()=>{
 select(b.dataset.id);
 if(matchMedia("(max-width: 820px), (max-height: 760px)").matches)moveTo($(".oq-summary"));
});
$(".oq-change").onclick=()=>{ $(".oq-options").scrollIntoView({block:"start"});$('.oq-card[aria-pressed="true"]').focus({preventScroll:true}) };
function setCount(n){quantity=Math.min(999,Math.max(1,Math.floor(n)||1));count.value=quantity;update()}
minus.onclick=()=>setCount(quantity-1);plus.onclick=()=>setCount(quantity+1);
count.oninput=()=>{if(count.validity.valid&&count.value){quantity=+count.value;update()}};
count.onchange=count.onblur=()=>setCount(+count.value);
const description=()=>items[active].name+(items[active].unit?" × "+quantity:"");
const estimate=()=>items[active].price?`${usd(total(active,quantity))} USD${monthly(active)?" / month":""} estimated`:"Custom quote requested";
const brief=()=>["Hi Con-Gen Media,",`I’d like a quote for ${description()}.`,items[active].short,estimate(),notes.value.trim(),"Please confirm the final price and delivery date."].filter(Boolean).join("\n");
function refresh(){
 manual.hidden=true;manual.value="";
 status.textContent="Prefer Instagram? Copy your brief and paste it into a DM.";
 $("#oq-send").href="mailto:"+mail+"?subject="+encodeURIComponent("Project request – "+description())+"&body="+encodeURIComponent(brief());
}
notes.oninput=refresh;
$(".oq-summary .oq-next").onclick=()=>{
 $(".oq-review strong").textContent=description();
 $(".oq-review span").textContent=estimate();
 refresh();dialog.showModal();
};
$(".oq-close").onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
$("#oq-copy").onclick=async()=>{
 const text=brief();
 try{await navigator.clipboard.writeText(text);status.textContent="Brief copied. Open Instagram DM, paste it and press Send."}
 catch{manual.value=text;manual.hidden=false;manual.focus();manual.select();status.textContent="Copy the selected text, then paste and send it in Instagram."}
};
select(root.dataset.page==="packages"?"starter":"reel");
$(".oq-help-chat").onclick=()=>window.cgOpen?.();
if("IntersectionObserver" in window){
 new IntersectionObserver(([entry])=>root.classList.toggle("oq-active",entry.isIntersecting),{rootMargin:"-92px 0px -28px 0px"}).observe(root);
}
window.congenOrder={items,total,usd,choose(key){
 const id=aliases[key]||key;
 if(Object.hasOwn(items,id))select(id);
}};
})();

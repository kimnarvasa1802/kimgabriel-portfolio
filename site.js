// Shared script for index.html and work.html. Kept in a file (not inline) so the
// Content-Security-Policy in _headers can use script-src 'self' without hashes.
(function(){
  // The email address is built here, never written in the HTML, so simple scrapers can't harvest it.
  var EMAIL=["contact","kimpose.com"].join("@");
  function mailto(subject){return "mailto:"+EMAIL+"?subject="+encodeURIComponent(subject)}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

  // "Email me" links: data-mail holds the subject; without JS they point to the contact section.
  function fillMail(root){
    root.querySelectorAll("a[data-mail]").forEach(function(a){a.href=mailto(a.getAttribute("data-mail")||"Website inquiry")});
  }
  fillMail(document);

  // "Email me" opens a small chooser: a mailto link does nothing on devices with no email app set up.
  var mm=null,mmFrom=null;
  function closeMail(){if(mm){mm.remove();mm=null;if(mmFrom)mmFrom.setAttribute("aria-expanded","false")}}
  function openMail(a){
    closeMail();
    var sub=a.getAttribute("data-mail")||"Website inquiry",e=encodeURIComponent(EMAIL),su=encodeURIComponent(sub);
    mm=document.createElement("div");mm.className="mail-menu";mm.setAttribute("role","dialog");mm.setAttribute("aria-label","Email Kim");
    mm.innerHTML='<p>'+esc(EMAIL)+'</p>'+
      '<a target="_blank" rel="noopener" href="https://mail.google.com/mail/?view=cm&fs=1&to='+e+'&su='+su+'">Gmail</a>'+
      '<a target="_blank" rel="noopener" href="https://outlook.live.com/mail/0/deeplink/compose?to='+e+'&subject='+su+'">Outlook</a>'+
      '<a href="'+mailto(sub)+'">Email app</a>'+
      '<button type="button">Copy address</button>';
    document.body.appendChild(mm);
    var r=a.getBoundingClientRect(),w=mm.offsetWidth,h=mm.offsetHeight;
    var left=Math.min(Math.max(8,r.left),innerWidth-w-8),top=r.bottom+8;
    if(top+h>innerHeight-8)top=Math.max(8,r.top-h-8);
    mm.style.left=left+"px";mm.style.top=top+"px";
    mmFrom=a;a.setAttribute("aria-expanded","true");
    var cb=mm.querySelector("button");
    cb.addEventListener("click",function(){
      var done=function(){cb.textContent="Copied"};
      if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(EMAIL).then(done,function(){});
      else{var rg=document.createRange();rg.selectNodeContents(mm.querySelector("p"));var sl=getSelection();sl.removeAllRanges();sl.addRange(rg);cb.textContent="Selected"}
    });
    mm.querySelectorAll("a").forEach(function(x){x.addEventListener("click",function(){setTimeout(closeMail,0)})});
    mm.querySelector("a").focus();
  }
  document.addEventListener("click",function(ev){
    var a=ev.target.closest&&ev.target.closest("a[data-mail]");
    if(a){ev.preventDefault();if(mm&&mmFrom===a)closeMail();else openMail(a);return}
    if(mm&&!mm.contains(ev.target))closeMail();
  });
  document.addEventListener("keydown",function(ev){if(ev.key==="Escape"&&mm){var f=mmFrom;closeMail();if(f)f.focus()}});
  addEventListener("scroll",closeMail,{passive:true});addEventListener("resize",closeMail);
  document.querySelectorAll("[data-email]").forEach(function(c){c.textContent=EMAIL});
  document.querySelectorAll(".mail-line[hidden]").forEach(function(s){s.hidden=false});

  // Copy button: clipboard API when available, otherwise select the address so the user can copy it.
  document.querySelectorAll("[data-copy]").forEach(function(b){
    var label=b.textContent;
    function selectText(){
      var c=b.previousElementSibling;if(!c)return;
      var r=document.createRange();r.selectNodeContents(c);var s=getSelection();s.removeAllRanges();s.addRange(r);
      b.textContent="Selected";setTimeout(function(){b.textContent=label},2000);
    }
    b.addEventListener("click",function(){
      if(!navigator.clipboard||!window.isSecureContext){selectText();return}
      navigator.clipboard.writeText(EMAIL).then(function(){
        b.textContent="Copied";setTimeout(function(){b.textContent=label},1500);
      },selectText);
    });
  });

  var yr=document.getElementById("yr");if(yr)yr.textContent=new Date().getFullYear();

  // Home page: service explorer tabs.
  var stabs=document.getElementById("svctabs"),spanel=document.getElementById("svcpanel");
  if(stabs&&spanel){
    var S=[{"id": "small", "ic": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M16 3v4M8 3v4M3 10h18\"/><path d=\"M9 15l2 2 4-4\"/>", "n": "Small business website", "sub": "1 to 5 pages with booking", "t": "A 1 to 5 page website that brings in bookings", "p": "Run a local business or service? I build a clean 1 to 5 page website with online booking, so customers can find you, trust you and book you from their phone.", "f": ["Home, Services, About, Contact and a booking page", "Online booking: a calendar tool like Calendly, or a form that emails you each request", "A simple dashboard to see and manage booking requests", "Click-to-call, WhatsApp and Google Map", "Mobile-friendly, with basic SEO and your Google Business Profile linked", "Free quote first, and I keep it updated if you want"], "b": ["Local businesses", "Service providers", "Clinics and salons", "Rentals"], "s": ["WordPress", "Next.js", "React", "Calendly", "Tailwind CSS"]},{"id":"idea","ic":"<path d=\"M9 18h6M10 21h4\"/><path d=\"M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z\"/>","n":"Your business idea","sub":"From idea to a working site","t":"Turn your business idea into a working website or store","p":"Have an idea, or a business that needs more customers? Tell me what you want to achieve and I will build the website or store around it and keep it updated.","f":["Plan the pages and features with you","Build it on Shopify, WordPress or a custom site","Test it and launch it","Keep updating and improving it as the business grows"],"b":["New business ideas","Business owners","Growing businesses"],"s":["Shopify","WordPress","React","Next.js"]},{"id":"shopify","ic":"<path d=\"M6 7h12l1 13H5L6 7z\"/><path d=\"M9 7a3 3 0 0 1 6 0\"/>","n":"Shopify stores","sub":"Customize, add features, manage","t":"A Shopify store that looks great and is easy to run","p":"Already have a store? I customize your theme in Shopify Liquid, build custom sections and features, and keep it updated, so it is cleaner and easier to buy from on a phone.","f":["Theme customization in Shopify Liquid","Custom sections and features","Product listing and image setup","Mobile layout fixes","Ongoing store updates and management"],"b":["Online brands","Dealers and retailers","Wellness and supplements"],"s":["Shopify","Liquid","HTML/CSS","JavaScript"]},{"id":"wordpress","ic":"<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/><path d=\"M4 9h16M9 9v11\"/>","n":"WordPress websites","sub":"Customize, add features, manage","t":"A professional site your team can edit","p":"I customize and manage WordPress sites with page builders, so they look credible and stay easy to update.","f":["Page and theme changes","Elementor and Bricks pages","ACF fields for simple content editing","Booking buttons, quote forms and click-to-call","Updates and fixes"],"b":["Service businesses","Professional firms","Rental companies"],"s":["WordPress","Elementor","Bricks","PHP","ACF"]},{"id": "custom", "ic": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><circle cx=\"12\" cy=\"12\" r=\".6\"/>", "n": "Custom websites and web apps", "sub": "React, Next.js and TypeScript", "t": "A custom website or web app when a template is not the right fit", "p": "I build websites and web apps from scratch with React, Next.js and TypeScript, planned as a spec and built around one clear goal.", "f": ["Landing pages for ads and campaigns", "Web apps, dashboards and custom tools", "Forms, booking and click-to-call buttons", "Fast, mobile-first pages", "Planned as a spec, then built and tested", "Deployed on Vercel or Cloudflare"], "b": ["Google and Facebook ads", "Lead generation", "New businesses", "Custom tools"], "s": ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vercel", "Cloudflare"]},{"id":"manage","ic":"<path d=\"M14 6a4 4 0 0 0-5 5l-5 5 3 3 5-5a4 4 0 0 0 5-5l-3 3-2-2 3-3z\"/>","n":"Store and website management","sub":"Updates, fixes and new features","t":"Hand over the day-to-day work on your site","p":"I keep your website or online store updated, fixed and improving, so you can focus on your business.","f":["Product listing and uploads","Content, photo and price updates","Bug fixes and small changes","New features when you need them"],"b":["Busy owners","Stores with frequent updates","Sites that feel outdated"],"s":["Shopify","WordPress"]},{"id":"migration","ic":"<path d=\"M4 8h13l-3-3M20 16H7l3 3\"/>","n":"Website migration","sub":"Between website builders","t":"Move your website to a new website builder","p":"At IONOS I migrated 200+ websites (700+ pages) on my own, from one website builder to another.","f":["Moving a site from one website builder to another","Checking pages and content after the move","Fixing issues after the move"],"b":["Changing website builder","Rebuilding on a new platform"],"s":["Website builders"]}];
    function sicon(d){return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>'}
    function tags(p){return '<div class="tags nomt">'+p.s.map(function(x){return '<span>'+esc(x)+'</span>'}).join("")+'</div>'}
    // The tablist role is set here, so before JS runs there is no empty tablist, only the static service list.
    stabs.setAttribute("role","tablist");
    stabs.innerHTML=S.map(function(x,i){return '<button type="button" role="tab" id="tab-'+x.id+'" aria-selected="'+(i===0)+'" aria-controls="svcpanel" tabindex="'+(i===0?0:-1)+'" data-i="'+i+'"><span class="ti">'+sicon(x.ic)+'</span><span class="tt"><b>'+esc(x.n)+'</b><small>'+esc(x.sub)+'</small></span></button>'}).join("");
    spanel.setAttribute("role","tabpanel");
    function showSvc(i){
      var x=S[i];
      stabs.querySelectorAll("button").forEach(function(b,j){b.setAttribute("aria-selected",j===i?"true":"false");b.tabIndex=j===i?0:-1});
      spanel.setAttribute("aria-labelledby","tab-"+x.id);
      spanel.innerHTML='<span class="kind">'+esc(x.n)+'</span><h3>'+esc(x.t)+'</h3><p class="pitch">'+esc(x.p)+'</p>'+
        '<ul class="checks cols">'+x.f.map(function(f){return '<li>'+esc(f)+'</li>'}).join("")+'</ul>'+
        '<div class="sv-row"><span class="sv-l">Best for</span><div class="chips">'+x.b.map(function(f){return '<span>'+esc(f)+'</span>'}).join("")+'</div></div>'+
        '<div class="sv-row"><span class="sv-l">Built with</span>'+tags(x)+'</div>'+
        '<div class="cta-row"><a class="btn btn-primary" target="_blank" rel="noopener" href="https://wa.me/639506316980?text='+encodeURIComponent("Hi Kim, I'd like to talk about "+x.n+".")+'">Message me about this &rarr;</a><a class="btn btn-ghost" data-mail="'+esc("Inquiry: "+x.n)+'" href="#start">Email me</a></div>';
      fillMail(spanel);
      spanel.classList.remove("in");void spanel.offsetWidth;spanel.classList.add("in");
    }
    stabs.addEventListener("click",function(e){var b=e.target.closest("button");if(b)showSvc(+b.getAttribute("data-i"))});
    stabs.addEventListener("keydown",function(e){
      var k=e.key,bs=[].slice.call(stabs.querySelectorAll("button")),c=bs.indexOf(document.activeElement);if(c<0)return;
      var n=k==="ArrowRight"||k==="ArrowDown"?(c+1)%bs.length:k==="ArrowLeft"||k==="ArrowUp"?(c-1+bs.length)%bs.length:k==="Home"?0:k==="End"?bs.length-1:-1;
      if(n>-1){e.preventDefault();bs[n].focus();showSvc(n)}
    });
    showSvc(0);
  }

  // Work page: filter project cards by type.
  var grid=document.getElementById("grid"),lede=document.getElementById("plede");
  if(grid&&lede){
    var base=lede.textContent,btns=document.querySelectorAll(".filters button");
    btns.forEach(function(b){
      b.addEventListener("click",function(){
        btns.forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});
        var f=b.getAttribute("data-f"),n=0,cards=grid.querySelectorAll(".card");
        cards.forEach(function(c){c.hidden=!(f==="all"||c.getAttribute("data-c").split(" ").indexOf(f)>-1);if(!c.hidden)n++});
        lede.textContent=f==="all"?base:"Showing "+n+" of "+cards.length+": "+b.firstChild.textContent.trim().toLowerCase()+".";
      });
    });
  }

  // Live clocks in the "Why me" card; the dot is on during my working hours (9 PM to 6 AM Manila).
  var clocks=document.getElementById("clocks"),live=document.getElementById("live");
  if(clocks&&live&&window.Intl){
    var tick=function(){
      var now=new Date();
      clocks.querySelectorAll("dd[data-tz]").forEach(function(d){d.textContent=new Intl.DateTimeFormat("en-US",{timeZone:d.getAttribute("data-tz"),hour:"numeric",minute:"2-digit"}).format(now)});
      var h=+new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Manila",hour:"numeric",hourCycle:"h23"}).format(now),on=h>=21||h<6;
      live.classList.toggle("on",on);
      live.lastChild.textContent=on?"In my working hours now":"Back at 9 PM Philippine time";
    };
    try{tick();clocks.hidden=false;setInterval(tick,30000)}catch(e){}
  }
})();

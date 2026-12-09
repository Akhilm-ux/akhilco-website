(() => {
  const cfg = window.AKHILCO || {};
  const path = location.pathname.replace(/\/+$/, "") || "/";
  const active = (href) => path === href.replace(/\/+$/, "") || (href !== "/" && path.startsWith(href));
  const navItems = [["Home","/"],["Services","/services/"],["Our Work","/work/"],["Packages","/packages/"],["About","/about/"],["Contact","/contact/"]];
  const header = `
    <div class="announcement">Independent creative company · Taking on select projects</div>
    <header class="header"><div class="wrap nav">
      <a class="brand" href="/">AKHIL <span>&</span> CO.</a>
      <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>
      <nav class="navlinks" aria-label="Main navigation">${navItems.map(([n,h])=>`<a class="${active(h)?"active":""}" href="${h}">${n}</a>`).join("")}</nav>
      <a class="navcta" href="/contact/">Start a project ↗</a>
    </div></header>`;
  const footer = `
    <footer class="footer"><div class="wrap">
      <div class="footer-top">
        <div><h2>AKHIL <em>&</em> CO.</h2><p>Independent creative company crafting thoughtful websites and digital experiences.</p><p>Ideas into experiences.</p></div>
        <div class="footer-col"><span class="footer-label">Explore</span><a href="/services/">Services</a><a href="/packages/">Packages</a><a href="/work/">Selected work</a><a href="/about/">About</a><a href="/contact/">Start a project</a></div>
        <div class="footer-col"><span class="footer-label">Get in touch</span><a href="mailto:${cfg.email || "hello@akhilco.in"}">${cfg.email || "hello@akhilco.in"}</a>${cfg.whatsapp?`<a target="_blank" rel="noopener" href="https://wa.me/${cfg.whatsapp}">WhatsApp ↗</a>`:""}${cfg.instagram?`<a target="_blank" rel="noopener" href="${cfg.instagram}">Instagram ↗</a>`:""}<a href="/privacy-policy/">Privacy policy</a><a href="/terms/">Terms</a></div>
      </div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Akhil & Co. All rights reserved.</span><span>Designed with intention. Built with purpose.</span></div>
    </div></footer>`;
  document.getElementById("site-header")?.insertAdjacentHTML("afterbegin",header);
  document.getElementById("site-footer")?.insertAdjacentHTML("afterbegin",footer);
  const toggle = document.querySelector(".menu-toggle");
  toggle?.addEventListener("click",()=>{const nav=document.querySelector(".navlinks");const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰";});
  document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
  document.querySelectorAll("[data-email]").forEach(el=>{el.href=`mailto:${cfg.email||"hello@akhilco.in"}`;el.textContent=cfg.email||"hello@akhilco.in";});
  document.querySelectorAll("[data-package]").forEach(el=>el.addEventListener("click",()=>{const f=document.querySelector("#package");if(f){f.value=el.dataset.package;}}));
  const packageContainer=document.querySelector("[data-packages]");
  if(packageContainer && cfg.packages){
    packageContainer.innerHTML=cfg.packages.map((p,i)=>`<article class="price-card ${p.popular?"featured":""}">
      <span class="eyebrow">${p.popular?"Most popular":"Website package"} · 0${i+1}</span><h3>${p.name}</h3><div class="price">${p.price}</div><div class="price-caption">${p.audience}</div>
      <ul>${p.features.map(x=>`<li>${x}</li>`).join("")}</ul><p class="price-caption">Estimated delivery: ${p.timeline}</p><a class="btn" href="/contact/?package=${encodeURIComponent(p.name)}">Enquire about this package ↗</a></article>`).join("");
  }
  const form=document.querySelector("#enquiry-form");
  if(form){
    const params=new URLSearchParams(location.search);
    if(params.get("package")){const el=form.querySelector("#package");if(el)el.value=params.get("package");}
    form.addEventListener("submit",async(e)=>{
      e.preventDefault();
      const status=form.querySelector(".form-status"),button=form.querySelector("button[type=submit]");
      if(!form.reportValidity())return;
      const data=Object.fromEntries(new FormData(form).entries());
      button.disabled=true;button.textContent="Sending…";status.textContent="";
      try{
        const response=await fetch("/api/enquiry",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
        const result=await response.json().catch(()=>({}));
        if(!response.ok)throw new Error(result.error||"We couldn't send your enquiry. Please email us instead.");
        form.reset();status.textContent="Thank you. Your project enquiry has been received. We'll be in touch.";status.style.color="#315f3e";
      }catch(err){status.textContent=err.message;status.style.color="#9b3e32";}
      finally{button.disabled=false;button.textContent="Send project enquiry ↗";}
    });
  }
})();

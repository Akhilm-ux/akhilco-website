(() => {
  const cfg = window.AKHILCO || {};
  const path = location.pathname.replace(/\/+$/, "") || "/";
  const active = (href) => path === href.replace(/\/+$/, "") || (href !== "/" && path.startsWith(href));
  const navItems = [["Home","/"],["Services","/services/"],["Our Work","/work/"],["Packages","/packages/"],["About","/about/"],["Contact","/contact/"]];
  const header = `
    <div class="announcement">Independent creative company · Taking on select projects worldwide</div>
    <header class="header"><div class="wrap nav">
      <a class="brand" href="/" aria-label="Akhil & Co. home"><img src="/assets/akhilco-mark.png" alt="" class="brand-mark"><span class="brand-name">Akhil <b>&</b> Co.</span></a>
      <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>
      <nav class="navlinks" aria-label="Main navigation">${navItems.map(([n,h])=>`<a class="${active(h)?"active":""}" href="${h}">${n}</a>`).join("")}</nav>
      <a class="navcta" href="/contact/">Start a project <span>↗</span></a>
    </div></header>`;
  const footer = `
    <footer class="footer"><div class="wrap">
      <div class="footer-top">
        <div class="footer-brand"><a class="footer-lockup" href="/" aria-label="Akhil & Co. home"><img src="/assets/akhilco-mark.png" alt="" class="footer-mark"><span>Akhil <b>&</b> Co.</span></a><p>Independent creative practice for distinctive websites and digital experiences.</p><p>India · Working worldwide</p><p><a href="mailto:${cfg.email || "hello@akhilco.in"}">${cfg.email || "hello@akhilco.in"}</a></p></div>
        <div class="footer-col"><span class="footer-label">Pages</span><a href="/">Home</a><a href="/work/">Selected work</a><a href="/services/">Services</a><a href="/packages/">Packages</a><a href="/about/">About</a></div>
        <div class="footer-col"><span class="footer-label">Start</span><a href="/contact/">Start a project ↗</a><a href="/contact/">Request a proposal</a><a href="/packages/">Website packages</a><a href="/privacy-policy/">Privacy policy</a><a href="/terms/">Terms</a></div>
        <div class="footer-col"><span class="footer-label">Specialties</span><a href="/services/">Website design</a><a href="/services/">Website development</a><a href="/services/">Landing pages</a><a href="/services/">Website redesign</a><a href="mailto:${cfg.email || "hello@akhilco.in"}">Write to us ↗</a></div>
      </div><div class="footer-bottom"><span>● BOOKING NEW PROJECTS &nbsp;&nbsp; © ${new Date().getFullYear()} AKHIL & CO.</span><span>Independent by design. Built with purpose.</span></div>
    </div></footer>`;
  document.getElementById("site-header")?.insertAdjacentHTML("afterbegin",header);
  document.getElementById("site-footer")?.insertAdjacentHTML("afterbegin",footer);
  // Brief, subtle tactile feedback on primary CTA clicks (no cursor effects).
  document.addEventListener("click", (event) => {
    const cta = event.target.closest(".btn, .navcta");
    if (!cta || cta.hasAttribute("disabled")) return;
    cta.classList.remove("is-clicked");
    void cta.offsetWidth; // restart the short animation on repeated clicks
    cta.classList.add("is-clicked");
    cta.addEventListener("animationend", () => cta.classList.remove("is-clicked"), { once: true });
  });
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
    const packageSelect=form.querySelector("#package");
    const preview=form.querySelector("#package-preview");
    const renderPackagePreview=()=>{
      if(!packageSelect || !preview) return;
      const selected=packageSelect.value;
      const pkg=(cfg.packages||[]).find(item=>item.name===selected);
      if(!pkg){preview.classList.add("hidden");return;}
      preview.classList.remove("hidden");
      preview.querySelector("#package-preview-price").textContent=pkg.price;
      preview.querySelector("#package-preview-name").textContent=pkg.name;
      preview.querySelector("#package-preview-audience").textContent=pkg.audience;
      preview.querySelector("#package-preview-meta").textContent=`Estimated delivery · ${pkg.timeline}`;
      const featureList=preview.querySelector("#package-preview-features");
      featureList.replaceChildren();
      (pkg.features||[]).slice(0,3).forEach(feature=>{
        const li=document.createElement("li");li.textContent=feature;featureList.appendChild(li);
      });
      preview.querySelector("#package-preview-note").textContent=pkg.name==="Custom Website"
        ? "We'll discuss your requirements and send a tailored quotation before work begins."
        : "A quick overview only. Final scope, deliverables and any additional costs will be confirmed in your proposal.";
    };
    packageSelect?.addEventListener("change",renderPackagePreview);
    if(params.get("package") && packageSelect){packageSelect.value=params.get("package");}
    renderPackagePreview();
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


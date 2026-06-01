var M=Object.defineProperty;var O=(t,e,s)=>e in t?M(t,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):t[e]=s;var h=(t,e,s)=>O(t,typeof e!="symbol"?e+"":e,s);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))c(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const u of n.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&c(u)}).observe(document,{childList:!0,subtree:!0});function s(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function c(i){if(i.ep)return;i.ep=!0;const n=s(i);fetch(i.href,n)}})();const B="/api";async function W(){const t=await fetch(`${B}/admin?active_only=true`);if(!t.ok)throw new Error("Не удалось загрузить услуги");return t.json()}async function j(t){const e=await fetch(`${B}/applications/submit`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(!e.ok){const s=await e.json().catch(()=>({})),c=typeof s=="object"&&s&&"detail"in s?JSON.stringify(s.detail):e.statusText;throw new Error(c||"Ошибка отправки заявки")}}const w="autello_visit_count";class G{constructor(){h(this,"startedAt",Date.now());h(this,"buttonClicks",{});h(this,"sectionHovers",{});h(this,"fieldsFocused",{});this.initVisitCount(),this.bindGlobalClicks()}initVisitCount(){const e=Number(sessionStorage.getItem(w)||"0");sessionStorage.setItem(w,String(e+1))}bindGlobalClicks(){document.addEventListener("click",e=>{const s=e.target.closest("[data-track]");s!=null&&s.dataset.track&&this.trackClick(s.dataset.track)},!0)}trackClick(e){this.buttonClicks[e]=(this.buttonClicks[e]||0)+1}trackFieldFocus(e){this.fieldsFocused[e]=(this.fieldsFocused[e]||0)+1}trackSectionHover(e){this.sectionHovers[e]=(this.sectionHovers[e]||0)+1}bindSectionHover(e,s){s.addEventListener("mouseenter",()=>this.trackSectionHover(e))}getMetrics(e={}){return{time_on_page_seconds:Math.round((Date.now()-this.startedAt)/1e3),button_clicks:{...this.buttonClicks},section_hovers:{...this.sectionHovers},fields_focused:{...this.fieldsFocused},return_visit_count:Number(sessionStorage.getItem(w)||"1"),page_url:location.href,referrer:document.referrer||null,screen:{w:window.innerWidth,h:window.innerHeight},language:navigator.language,...e}}}function U(t){const e=t.querySelector(".phone-input__field");if(!e)throw new Error("phone input not found");return e.addEventListener("input",()=>{let s=e.value.replace(/\D/g,"");(s.startsWith("7")||s.startsWith("8"))&&(s=s.slice(1)),e.value=s.slice(0,10)}),e.addEventListener("paste",s=>{var n;s.preventDefault();let i=(((n=s.clipboardData)==null?void 0:n.getData("text"))||"").replace(/\D/g,"");(i.startsWith("7")||i.startsWith("8"))&&(i=i.slice(1)),e.value=i.slice(0,10)}),e}function R(t){let e=t.value.replace(/\D/g,"");return(e.startsWith("7")||e.startsWith("8"))&&(e=e.slice(1)),`+7${e.slice(0,10)}`}function V(t){t.value=""}const z=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;function J(t,e,s=[]){if(!C(t,"name").value.trim())return{id:"name",message:"Укажите имя"};if(e.value.replace(/\D/g,"").length<10)return{id:"phone",message:"Введите номер полностью — 10 цифр после +7"};const n=C(t,"email").value.trim();return n?z.test(n)?s.length?K(t,"preferred_contact_method").value?null:{id:"preferred_contact_method",message:"Выберите способ связи"}:{id:"services-summary",message:"Выберите хотя бы одну услугу"}:{id:"email",message:"Укажите корректный адрес почты"}:{id:"email",message:"Укажите почту"}}function C(t,e){return t.elements.namedItem(e)}function K(t,e){return t.elements.namedItem(e)}function q(t,e){var c,i,n,u,_;if(t.querySelectorAll(".field--invalid").forEach(y=>{y.classList.remove("field--invalid")}),!e)return;const s=document.getElementById(e);(c=s==null?void 0:s.closest(".field"))==null||c.classList.add("field--invalid"),e==="phone"&&((n=(i=document.getElementById("phone-wrap"))==null?void 0:i.closest(".field"))==null||n.classList.add("field--invalid")),e==="services-summary"&&((u=document.getElementById("services-field"))==null||u.classList.add("field--invalid"),(_=document.querySelector(".services-pane"))==null||_.scrollIntoView({behavior:"smooth",block:"nearest"})),s==null||s.focus()}const v=5e4,L=5e6,X=5e4,g=new G;function f(t){return new Intl.NumberFormat("ru-RU",{style:"currency",currency:"RUB",maximumFractionDigits:0}).format(t)}function Y(t){return t.length?t.map(e=>`
    <article class="service-card" role="listitem" data-service-id="${e.id}" data-track="service_${e.id}" title="${I(e.title)}" tabindex="0" aria-pressed="false">
      <span class="service-card__check" aria-hidden="true"></span>
      <h3 class="service-card__title">${I(e.title)}</h3>
      <p class="service-card__price">${I(e.price)}</p>
    </article>`).join(""):`
      <div class="services-empty">
        <span class="services-empty__icon" aria-hidden="true">◇</span>
        <p>Список услуг обновляется. Вы можете оставить заявку — мы уточним детали при связи.</p>
      </div>`}function I(t){const e=document.createElement("div");return e.textContent=t,e.innerHTML}function b(t){return Number(t)}function Q(t){return t.map(e=>({...e,id:b(e.id)})).sort((e,s)=>e.sort_order-s.sort_order||e.id-s.id)}function $(t,e){const s=document.getElementById("toast");s&&(s.textContent=t,s.className=`toast toast--${e} toast--visible`,setTimeout(()=>s.classList.remove("toast--visible"),5e3))}function Z(t){const e=Q(t),s=document.getElementById("app");if(!s)return;s.innerHTML=`
    <div class="scene">
      <div class="scene__orb scene__orb--1" aria-hidden="true"></div>
      <div class="scene__orb scene__orb--2" aria-hidden="true"></div>
      <div class="scene__orb scene__orb--3" aria-hidden="true"></div>
      <div class="scene__orb scene__orb--4" aria-hidden="true"></div>

    <div class="shell">
      <header class="site-brand" data-section="hero">
        <div class="site-brand__inner">
          <div class="site-brand__row">
            <span class="site-brand__logo" aria-hidden="true"></span>
            <div class="site-brand__titles">
              <h1 class="site-brand__name">Autéllo Barskiy</h1>
              <p class="site-brand__slogan">Премиальный уход за вашим автомобилем</p>
            </div>
          </div>
          <p class="site-brand__lead">
            Детейлинг, сервис и сопровождение премиум-класса. Оставьте заявку — выберите одну или несколько услуг слева.
          </p>
        </div>
      </header>

      <main class="workspace">
        <section class="card services-pane" data-section="services" aria-labelledby="services-heading">
          <div class="card__header">
            <h2 id="services-heading" class="card__title">Услуги</h2>
            <p class="card__subtitle">Можно выбрать несколько — нажмите повторно, чтобы снять</p>
          </div>
          <div class="services-scroll">
            <div class="services-grid" role="list">${Y(e)}</div>
          </div>
        </section>

        <section class="card form-pane" data-section="form">
          <div class="card__header">
            <h2 class="card__title">Заявка</h2>
            <p class="card__subtitle">Поля со звёздочкой обязательны. Данные не покидают сервер.</p>
          </div>

          <form id="lead-form" class="form">
            <div class="form-grid">
              <div class="field">
                <label for="name">Имя <span class="req">*</span></label>
                <input id="name" name="name" type="text" required maxlength="120" autocomplete="name" />
              </div>
              <div class="field">
                <label for="phone">Телефон <span class="req">*</span></label>
                <div class="phone-input" id="phone-wrap">
                  <span class="phone-input__prefix" aria-hidden="true">+7</span>
                  <input
                    id="phone"
                    name="phone"
                    class="phone-input__field"
                    type="tel"
                    inputmode="numeric"
                    required
                    maxlength="10"
                    minlength="10"
                    autocomplete="tel-national"
                    placeholder="912 345 67 89"
                    aria-describedby="phone-hint"
                  />
                </div>
                <span id="phone-hint" class="field-hint">10 цифр после +7</span>
              </div>

              <div class="field">
                <label for="email">Почта <span class="req">*</span></label>
                <input id="email" name="email" type="email" required maxlength="255" autocomplete="email" />
              </div>
              <div class="field">
                <label for="preferred_contact_method">Способ связи <span class="req">*</span></label>
                <div class="select-wrap">
                  <select id="preferred_contact_method" name="preferred_contact_method" required class="select-fluent">
                    <option value="">Выберите…</option>
                    <option value="Telegram">Telegram</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Телефон">Телефон</option>
                    <option value="Email">Email</option>
                  </select>
                </div>
              </div>

              <div class="field field--full" id="services-field">
                <label for="services-summary">Выбранные услуги <span class="req">*</span></label>
                <p id="services-summary" class="services-summary" role="status">
                  Не выбрано — отметьте услуги в списке слева
                </p>
              </div>

              <div class="field field--full budget-block">
                <label for="budget">Бюджет <span class="req">*</span></label>
                <div class="budget-row">
                  <span class="budget-value" id="budget-display">${f(v)}</span>
                </div>
                <div class="budget-slider">
                  <input
                    id="budget"
                    name="budget"
                    type="range"
                    min="${v}"
                    max="${L}"
                    step="${X}"
                    value="${v}"
                    data-track="budget_slider"
                    aria-valuemin="${v}"
                    aria-valuemax="${L}"
                  />
                </div>
                <div class="budget-labels">
                  <span>${f(v)}</span>
                  <span>${f(L)}</span>
                </div>
              </div>

              <div class="field field--full">
                <label for="comments">Комментарии</label>
                <textarea id="comments" name="comments" rows="3" placeholder="Дополнительные пожелания"></textarea>
              </div>
            </div>

            <footer class="form-footer">
              <button type="submit" class="btn-primary" data-track="submit">Отправить заявку</button>
            </footer>
          </form>
        </section>
      </main>

      <footer class="page-footer">
        <span>Конфиденциальность контура</span>
        <span class="page-footer__dot" aria-hidden="true">·</span>
        <span>Доступ к данным только через защищённый backend</span>
      </footer>
    </div>
    </div>

    <div id="toast" class="toast" role="status" aria-live="polite"></div>
  `,document.querySelectorAll("[data-section]").forEach(a=>{g.bindSectionHover(a.getAttribute("data-section"),a)});const c=new Set,i=document.getElementById("services-summary"),n=document.getElementById("services-field");function u(){return e.filter(a=>c.has(b(a.id)))}function _(){const a=u();if(!a.length){i.textContent="Не выбрано — отметьте услуги в списке слева",i.classList.remove("services-summary--active");return}i.classList.add("services-summary--active"),i.textContent=a.map(r=>`${r.title} (${r.price})`).join(" · ")}function y(){document.querySelectorAll(".service-card[data-service-id]").forEach(a=>{const r=a,o=b(r.dataset.serviceId??""),l=c.has(o);r.classList.toggle("service-card--selected",l),r.setAttribute("aria-pressed",l?"true":"false")}),_(),n.classList.remove("field--invalid")}function D(a){const r=b(a);c.has(r)?c.delete(r):c.add(r),y(),g.trackClick(`service_toggle_${a}`)}function F(){c.clear(),y()}document.querySelectorAll(".service-card[data-service-id]").forEach(a=>{const r=()=>D(Number(a.dataset.serviceId));a.addEventListener("click",r),a.addEventListener("keydown",o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),r())})});const N=document.getElementById("phone-wrap"),E=U(N),m=document.getElementById("budget"),x=document.getElementById("budget-display");function S(){const a=Number(m.min),r=Number(m.max),o=Number(m.value),l=(o-a)/(r-a)*100;m.style.setProperty("--budget-pct",`${l}%`),m.setAttribute("aria-valuenow",String(o))}function T(){x.textContent=f(Number(m.value)),S(),g.trackClick("budget_slider")}m.addEventListener("input",T),S(),document.querySelectorAll("#lead-form input, #lead-form textarea, #lead-form select").forEach(a=>{a.addEventListener("focus",()=>{const r=a.name;r&&g.trackFieldFocus(r)}),a.addEventListener("input",()=>{var r;(r=a.closest(".field"))==null||r.classList.remove("field--invalid")}),a.addEventListener("change",()=>{var r;(r=a.closest(".field"))==null||r.classList.remove("field--invalid")})});const p=document.getElementById("lead-form");p.addEventListener("submit",async a=>{var A;a.preventDefault();const r=p.querySelector(".btn-primary"),o=J(p,E,[...c]);if(o){q(p,o.id),$(o.message,"error");return}q(p,null),r.disabled=!0;const l=new FormData(p),H=((A=l.get("comments"))==null?void 0:A.trim())||null,k=u().map(d=>({id:b(d.id),title:d.title,price:d.price})),P={application:{name:l.get("name").trim(),phone:R(E),email:l.get("email").trim(),budget:f(Number(l.get("budget"))),preferred_contact_method:l.get("preferred_contact_method"),comments:H,selected_services:k},behavior:{metrics:g.getMetrics({selected_service_ids:k.map(d=>d.id),selected_service_titles:k.map(d=>d.title)})}};try{await j(P),$("Заявка принята. Мы свяжемся с вами в ближайшее время.","success"),p.reset(),V(E),F(),m.value=String(v),x.textContent=f(v),S()}catch(d){$(d instanceof Error?d.message:"Не удалось отправить заявку","error")}finally{r.disabled=!1}})}async function ee(){let t=[];try{t=await W()}catch{t=[]}Z(t)}ee();

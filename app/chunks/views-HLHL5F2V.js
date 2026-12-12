import{A as na,B as j,C as ja,D as x,E as Pa,F as Ha,G as Ca,I as la,J as da,K as oa,b as Y,d as J,f as Z,g as aa,j as sa,l as I,m as U,n as Na,o as ta,p as ea,q as f,r as ia,s as La,t as A,u as D,v as Ra,w as Oa,x as B,y as Fa,z as Ba}from"./chunk-P4WRAIYH.js";import{a as E,d as X,g as a,h as M}from"./chunk-HIHOJLBL.js";import"./chunk-UKJVQKO3.js";import{c as F}from"./chunk-YA2BFV5H.js";import{a as O,b as z,d as T,e as V,f as Q}from"./chunk-2GADSWIZ.js";import{f as ra}from"./chunk-72ISTZNG.js";import{f as ca}from"./chunk-26RA7RY3.js";import"./chunk-OMG375VP.js";import{E as l,a as h,b as G,c as K,e as L,g as W,j as n,m as C,v as g,w as _,x as k,y as b,z as R}from"./chunk-WYJCD52Y.js";import"./chunk-IHRIUEAN.js";function rs(s){let t=s.bikeSel;if(!t)return na(s);let e=s.position?C(s.position.lat,s.position.lon,t.lat,t.lon):null,i=e!=null?Math.max(1,Math.round(e/1e3/4.8*60)):null;return`
    ${j(t.name,`${t.networkName||a("bikeshare")} \xB7 ${a("bikesAvailable",{n:t.bikes})}`,s)}
    <div class="sheet-body">
      <div class="row gap-8">
        <div class="stat grow"><strong>${t.bikes}</strong><small>${a("bikesFree")}</small></div>
        <div class="stat grow"><strong>${t.docks}</strong><small>${a("docksFree")}</small></div>
        ${t.ebikes?`<div class="stat grow"><strong>${t.ebikes}</strong><small>${a("ebikes")}</small></div>`:""}
        ${e!=null?`<div class="stat grow"><strong>${b(e,s.lang)}</strong><small>${a("walkMinutes",{n:i})}</small></div>`:""}
      </div>
      ${t.bikes<=0?`<div class="card warn mt-12 row gap-8">${l("info",16)}<span class="small">${a("noBikesHere")}</span></div>`:""}
      <div class="row gap-8 mt-12">
        <button class="btn primary grow" data-act="bike-route">${l("route",16)} ${a("routes")}</button>
        <button class="btn" data-act="bike-center">${l("target",16)}</button>
      </div>
      <div class="tiny muted mt-12">${l("info",12)} ${a("bikeLiveNote")}${t.company?` \xB7 ${n(t.company)}`:""}</div>
    </div>`}function cs(s){let t=s.stopSel;if(!t)return"";let e=t.stop,i=s.favorites.some(o=>Math.abs(o.lat-e.lat)<2e-4&&Math.abs(o.lon-e.lon)<2e-4),d=T({operator:e.operator,agency:e.mode==="metro"?"":(t.departures[0]||{}).agency,regionId:s.regionId,mode:e.mode});e.mode==="metro"&&!O(d)&&(d=T({regionId:s.regionId,mode:"metro"})||d);let p=d.id!=="transit";return s.sheetSnap==="peek"?j(e.name,`${A(e.mode)}${e.code?` \xB7 ${n(e.code)}`:""}${e.distance!=null?` \xB7 ${b(e.distance)}`:""}`,s):`
    <div class="sheet-sticky row-between">
      <div class="row gap-8" style="min-width:0">
        ${e.mode==="metro"&&O(d)?z(O(d),32,""):f(e.mode,32)}
        <div class="grow">
          <div class="h3 truncate">${n(e.name)}</div>
          <div class="tiny muted">${A(e.mode)}${e.code?` \xB7 ${n(e.code)}`:""}${e.distance!=null?` \xB7 ${b(e.distance)}`:""}</div>
        </div>
      </div>
      <div class="row gap-6">
        <button class="icon-btn ghost icon-btn ghost ${i?"warn-text":""}" data-act="fav-stop" aria-label="${a("savePlace")}">${l("star",19)}</button>
        <button class="icon-btn ghost" data-act="sheet-down" aria-label="${a("collapse")}">${l("chevronDown",19)}</button>
        <button class="icon-btn ghost" data-act="sheet-close" aria-label="${a("close")}">${l("close",19)}</button>
      </div>
    </div>

    <div class="row gap-8 mt-12">
      <button class="btn sm primary grow" data-act="route-to-stop">${l("route",16)} ${a("routes")}</button>
      <button class="btn sm grow" data-act="stop-center">${l("target",16)} ${a("youAreHere")}</button>
    </div>

    ${t.airport?`<button class="btn sm block mt-8" data-act="stop-airport">${l("plane",16)} ${n(t.airport.iata||"")} ${n(t.airport.name||a("airport"))} \xB7 ${a("flDepartures")}</button>`:""}

    ${(()=>{let o=[];return(t.departures||[]).forEach(c=>{c.line&&!o.some(u=>u.line===c.line)&&o.push(c)}),o.length?`
      <div class="row-between mt-16">
        <div class="sheet-h">${a("line")}</div>
        <div class="tiny muted">${a("officialColors")}</div>
      </div>
      <div class="line-list mt-8">${o.slice(0,8).map(c=>{let u=T({agency:c.agency,agencyId:c.agencyId,operator:e.operator,regionId:s.regionId,mode:c.mode||e.mode}),v=!!(Q(c.line,{agency:c.agency,regionId:s.regionId})||c.color);return`
        <div class="line-row">
          ${f(c.mode||e.mode,26)}
          ${B(c,s,{large:!1})}
          <span class="truncate tiny muted grow">${n(c.headsign||"")}</span>
          ${c.realTime?'<span class="pill cyan fs-9" style="padding:2px 6px">RT</span>':""}
          ${v?'<span class="tiny muted fs-9">\u25CF</span>':""}
        </div>`}).join("")}</div>
      <div class="tiny muted mt-8" style="display:flex;gap:6px;align-items:flex-start">${l("info",12)}<span>${a("colorsNote")}</span></div>`:""})()}

    <div class="row-between mt-16">
      <div class="sheet-h">${a("departures")}</div>
      <div class="row gap-6">
        <button class="mode-chip" data-act="stop-more">${a("moreDepartures")}</button>
        <button class="icon-btn ghost" data-act="stop-refresh" aria-label="${a("refresh")}">${l("refresh",17)}</button>
      </div>
    </div>
    ${t.loading?x(4):t.error?`<div class="card error mt-8 small">${a("stopNotFound")}</div>`:t.departures.length?t.departures.map(o=>ga(o,s)).join(""):`<div class="empty small">${a("noDepartures")}</div>`}
    <div class="tiny muted mt-8">${l("info",12)} ${a("scheduled")} \xB7 MOTIS</div>
  `}function ga(s,t={}){let e=s.real||s.scheduled,i=s.delay>45,d=s.delay<-45,p=Math.round((new Date(e).getTime()-Date.now())/6e4);return`
    <div class="departure">
      <div class="dep-time">${g(e)}<small>${p<=0?a("now2"):`${p} min`}</small></div>
      ${f(s.mode||"bus",24)}
      ${s.tripId?`<button class="tap" data-act="open-line" data-trip="${n(s.tripId)}" data-line="${n(s.line||"")}" data-headsign="${n(s.headsign||"")}" data-from="${n(t.stopSel&&t.stopSel.stop&&t.stopSel.stop.name||"")}" data-to="${n(s.headsign||"")}" data-color="${n(s.color||"")}" data-mode="${n(s.mode||"bus")}" style="border:0;background:none;padding:0">${B(s,t)}</button>`:B(s,t)}
      <div class="grow" style="min-width:0">
        <div class="truncate fs-12" style="font-weight:560">${n(s.headsign||s.lineLong||"")}</div>
        <div class="tiny muted truncate">${s.platform?`${a("platform")} ${n(s.platform)}`:""}${s.realTime?`${s.platform?" \xB7 ":""}RT`:""}</div>
      </div>
      <div class="dep-delay ${i?"late":d?"ontime":"muted"}" style="text-align:right">
        ${s.cancelled?a("cancelled"):i?`+${Math.round(s.delay/60)} min`:s.realTime?a("onTime"):""}
      </div>
    </div>`}function ps(s){let t=s.vehicleSel;if(!t)return"";let e=s.vehicleRoute&&s.vehicleRoute.route,i=T({operator:t.operator,operatorName:t.operatorName,agency:e&&e.agency||"",feedId:t.feedId,regionId:s.regionId});if(s.sheetSnap==="peek")return j(t.line?`${a("line")} ${t.line}`:a("vehicle"),`${A(t.mode)}${t.headsign?` \xB7 ${t.headsign}`:""}`,s);let d=e?Y(e,t.lat,t.lon):null,p=d?d.stops:e&&e.stops||[],o=d&&d.nextIndex>=0?p[d.nextIndex]:null,c=d?d.totalM:e&&e.distance||0,u=d?Math.max(0,d.totalM-d.progressM):0;return`
    <div class="sheet-sticky row-between">
      <div class="row gap-8" style="min-width:0">
        ${f(t.mode,34)}
        ${t.line?D(t.line,t.color,{large:!0,ctx:{regionId:s.regionId,operator:t.operator}}):""}
        <div class="grow">
          <div class="h3 truncate">${n(t.line?`${a("line")} ${t.line}`:a("vehicle"))}</div>
          <div class="tiny muted truncate">${A(t.mode)}${t.headsign?` \xB7 ${n(t.headsign)}`:""}</div>
        </div>
      </div>
      <div class="row gap-6">
        <button class="icon-btn ghost" data-act="sheet-down" aria-label="${a("collapse")}">${l("chevronDown",19)}</button>
        <button class="icon-btn ghost" data-act="sheet-close">${l("close",19)}</button>
      </div>
    </div>

    <div class="row gap-8 mt-12 wrap">
      ${t.simulated?`<span class="pill amber">${a("simulatedBadge")}</span>`:""}
      ${t.headsign?`<span class="pill">${l("arrowRight",12)} ${n(t.headsign)}</span>`:""}
    </div>

    <div class="sheet-h mt-16">${a("liveRoute")}</div>
    ${s.vehicleRoute&&s.vehicleRoute.loading?'<div class="card tight mt-8"><div class="skel" style="width:60%"></div><div class="skel mt-8" style="width:85%;height:10px"></div></div>':""}
    ${e?`
      <div class="card tight mt-8">
        <div class="row-between">
          <span class="small" style="font-weight:600">${n(e.line||"")} ${e.to?`\u2192 ${n(e.to)}`:""}</span>
          <span class="pill ${e.simulated||e.match==="approx"||e.observed?"amber":"cyan"}">${e.simulated?a("scheduleBadge"):e.observed?a("routeObserved"):e.match==="approx"?a("routeApproximate"):a("liveBadge")}</span>
        </div>
        <div class="tiny muted mt-4 truncate">${e.from?`${n(e.from)} \u2192 `:""}${n(e.to||"")}</div>
        <div class="tiny muted mt-4">${e.departure?`${g(e.departure,s.lang)} \u2192 ${g(e.arrival,s.lang)}`:""}${c?` \xB7 ${b(c,s.lang)}`:""}${p.length?` \xB7 ${p.length} ${a("stops")}`:""}</div>
        ${d&&d.totalM>0?`
        <div class="mt-8">
          <div class="row-between tiny muted">
            <span>${a("routeProgress")} \xB7 ${Math.round(d.fraction*100)}%</span>
            <span>${o?`${a("nextStopVehicle")}: ${n(o.name)}${o.remainingM!=null?` \xB7 ${b(o.remainingM,s.lang)}`:""}`:""}</span>
          </div>
          <div style="height:7px;border-radius:99px;background:rgba(148,163,184,0.25);overflow:hidden;margin-top:4px">
            <div style="height:100%;width:${Math.round(d.fraction*100)}%;border-radius:99px;background:${n(e.color||"#22d3ee")}"></div>
          </div>
          <div class="tiny muted mt-4">${b(u,s.lang)} ${a("toDestination")}</div>
        </div>`:""}
        <div class="row gap-8 mt-8">
          <button class="btn sm grow" data-act="vehicle-route-fit">${l("expand",15)} ${a("centerRoute")}</button>
          <button class="btn sm" data-act="vehicle-route-hide">${a("hideRoute")}</button>
        </div>
      </div>`:""}
    ${s.vehicleRoute&&!s.vehicleRoute.loading&&!e?`<div class="tiny muted mt-8">${a("routeNotFound")}</div>`:""}

    ${p.length?`
      <div class="row-between mt-16">
        <div class="h3">${a("lineStops")}</div>
        <div class="tiny muted">${p.length} ${a("stops")}</div>
      </div>
      <div class="card tight mt-8" style="max-height:280px;overflow:auto">
        ${p.map((v,m)=>{let r=v.state==="passed",y=v.state==="next";return`
          <div class="row gap-8" style="padding:4px 0;${y?"font-weight:650":""};opacity:${r?.5:1}">
            <span class="leg-dot" style="--rail-color:${r?"#94a3b8":y?"#22d3ee":e.color||"#475569"};width:8px;height:8px;border-width:2px;margin:0"></span>
            <span class="grow truncate small">${n(v.name)}</span>
            ${y?`<span class="pill cyan fs-9" style="padding:1px 6px">${a("nextStopVehicle")}</span>`:""}
            <span class="tiny muted">${v.time?`${v.estimated?"\u2248":""}${g(v.time,s.lang)}`:""}${!r&&v.remainingM!=null&&m>0?` \xB7 ${b(v.remainingM,s.lang)}`:""}</span>
          </div>`}).join("")}
      </div>`:""}

    <div class="card mt-12">
      <div class="row-between"><span class="small muted">${a("vehicle")}</span><span class="small">${n(t.label||t.id.split(":").pop())}</span></div>
      ${t.simulated?`
      <div class="row-between mt-8"><span class="small muted">${a("departure")}</span><span class="small">${t.scheduledDeparture?g(t.scheduledDeparture,s.lang):"\u2013"}</span></div>
      <div class="row-between mt-8"><span class="small muted">${a("arrival")}</span><span class="small">${t.scheduledArrival?g(t.scheduledArrival,s.lang):"\u2013"}</span></div>
      <div class="row-between mt-8"><span class="small muted">${a("destination")}</span><span class="small truncate" style="max-width:60%">${n(t.toName||t.headsign||"\u2013")}</span></div>
      `:`
      <div class="row-between mt-8"><span class="small muted">${a("speed")}</span><span class="small">${t.speed!=null&&Number.isFinite(t.speed)?`${Math.round(t.speed)} ${a("kmh")}`:"\u2013"}</span></div>
      `}
      <div class="row-between mt-8"><span class="small muted">${a("lastUpdate")}</span><span class="small">${R(t.updatedAt,s.lang)}</span></div>
      <div class="row-between mt-8"><span class="small muted">${a("feed")}</span><span class="small truncate" style="max-width:60%">${n(t.feedLabel||"")}</span></div>
      ${t.delay!=null&&t.delay>45?`<div class="row-between mt-8"><span class="small muted">${a("delay")}</span><span class="small danger-text">+${Math.round(t.delay/60)} min</span></div>`:""}
    </div>

    <div class="row gap-8 mt-12">
      <button class="btn sm primary grow" data-act="follow-vehicle">${l("target",16)} ${a("followVehicle")}</button>
      <button class="btn sm grow" data-act="route-to-vehicle">${l("route",16)} ${a("routes")}</button>
    </div>
    <div class="tiny muted mt-8">${n(t.attribution||"")}</div>
  `}function vs(s){return`
    <div class="screen-head">
      <button class="icon-btn ghost" data-act="close-screen">${l("chevronLeft",20)}</button>
      <div class="grow">
        <div class="field">
          ${l("search",18)}
          <input id="search-input" type="search" inputmode="search" autocomplete="off" placeholder="${a("searchAddress")}" value="${n(s.search.query)}" aria-label="${a("searchAddress")}" />
          <button class="icon-btn ghost" data-act="search-clear" style="width:30px;height:30px">${l("close",15)}</button>
        </div>
      </div>
    </div>
    <div class="screen-body" id="search-body">${ba(s)}</div>`}function ba(s){let t=s.search,e=s.history,i=s.favorites;return`
      ${t.query.length<2?`
        ${i.length?`<div class="h2" style="margin-top:6px">${a("favorites")}</div>
          ${i.map(ma).join("")}`:""}
        ${e.length?`<div class="row-between"><div class="h2">${a("history")}</div><button class="tiny accent-link" data-act="clear-history">${a("clear")}</button></div>
          ${e.map(ua).join("")}`:""}
        ${!i.length&&!e.length?`
          <div class="card mt-16 row gap-12">${l("sparkles",22)}<div><div class="h3">${a("searchPlaceholder")}</div><div class="tiny muted mt-4">${a("suggestion")}: ${n(M(s.region.name))}</div></div></div>
          <div class="row gap-8 mt-12 wrap">
            ${["Atocha","Plaza Mayor","Aeropuerto"].map(d=>`<button class="mode-chip" data-act="search-quick" data-q="${d}">${l("search",14)} ${d}</button>`).join("")}
          </div>`:""}
      `:""}

      ${t.loading?x(5):""}
      ${!t.loading&&t.query.length>=2&&!t.results.length?`<div class="empty">${l("search",26)}<div class="small">${a("searchNoResults")}</div></div>`:""}
      ${t.results.length?`<div class="h2" style="margin-top:6px">${a("results")}</div>${t.results.map(ha).join("")}`:""}
  `}function ha(s,t){return`
    <div class="list-item">
      ${s.kind==="stop"?f("bus",30):`<span class="list-icon">${l(s.kind==="address"?"home":"target",18)}</span>`}
      <button class="grow col" style="align-items:flex-start;text-align:left" data-act="search-use" data-i="${t}">
        <span class="truncate fs-135" style="font-weight:580">${n(s.name)}</span>
        <span class="tiny muted truncate" style="max-width:230px">${n(s.address||s.country||"")}</span>
      </button>
      <button class="icon-btn ghost" data-act="search-save" data-i="${t}" aria-label="${a("save")}">${l("star",17)}</button>
    </div>`}function ua(s){return`
    <div class="list-item">
      <span class="list-icon">${l("clock",18)}</span>
      <button class="grow col" style="align-items:flex-start;text-align:left" data-act="use-place" data-lat="${s.lat}" data-lon="${s.lon}" data-name="${n(s.name)}">
        <span class="truncate fs-135">${n(s.name)}</span>
        <span class="tiny muted truncate">${n(s.address||"")}</span>
      </button>
      ${l("chevronRight",16)}
    </div>`}function ma(s){return`
    <div class="list-item">
      <span class="list-icon">${l(s.kind==="home"?"home":s.kind==="work"?"work":"star",18)}</span>
      <button class="grow col" style="align-items:flex-start;text-align:left" data-act="use-place" data-lat="${s.lat}" data-lon="${s.lon}" data-name="${n(s.name)}">
        <span class="truncate fs-135">${n(s.name)}</span>
        <span class="tiny muted truncate">${n(s.address||(s.kind==="home"?a("home"):s.kind==="work"?a("work"):a("saved")))}</span>
      </button>
      <button class="icon-btn ghost" data-act="fav-remove" data-id="${n(s.id)}" aria-label="${a("delete")}">${l("trash",16)}</button>
    </div>`}function us(s){let t=s.route;return`
    <div class="screen-head">
      <button class="icon-btn ghost" data-act="close-screen">${l("chevronLeft",20)}</button>
      <div class="grow">
        <div class="screen-title fs-18">${a("routes")}</div>
        <div class="screen-sub">${a("fastest")} \xB7 ${a("best")}</div>
      </div>
    </div>
    <div class="screen-body">
      <div class="card">
        <div class="row gap-10" style="align-items:stretch">
          <div class="col" style="justify-content:space-around;padding:6px 0">
            <span class="field-dot"></span>
            <span class="field-dot end"></span>
          </div>
          <div class="col grow gap-8">
            <button class="field" data-act="pick-origin" style="border:0;background:rgba(255,255,255,0.04)">
              <span class="grow truncate fs-14" style="text-align:left">${n(t.from?t.from.name:a("myLocation"))}</span>
            </button>
            <button class="field" data-act="pick-destination" style="border:0;background:rgba(255,255,255,0.04)">
              <span class="grow truncate fs-14" style="text-align:left;${t.to?"":"color:#64748b"}">${n(t.to?t.to.name:a("searchPlaceholder"))}</span>
            </button>
          </div>
          <button class="icon-btn ghost" data-act="swap-places" aria-label="swap" style="align-self:center">${l("swap",18)}</button>
        </div>
      </div>

      <div class="chips-scroll mt-12">
        ${[["transit","modeTransit","bus"],["walk","modeWalk","walk"],["bike","modeBike","bike"],["car","modeCar","car"],["air","modeAir","plane"]].map(([e,i,d])=>`
          <button class="mode-chip ${t.mode===e?"active":""}" data-act="route-mode" data-mode="${e}">${l(d,15)} ${a(i)}</button>`).join("")}
      </div>

      ${t.mode==="air"?`<div class="card tight mt-8 row gap-8">${l("info",16)}<span class="tiny muted">${a("airNoteReal")}</span></div>`:""}
      ${t.mode==="transit"?`<div class="chips-scroll">
        ${[["fastest","prefFastest"],["transfers","prefTransfers"],["walk","prefWalk"],["accessible","prefAccessible"],["bike","prefBike"]].map(([e,i])=>`
          <button class="mode-chip ${t.pref===e?"active":""}" data-act="route-pref" data-pref="${e}">${a(i)}</button>`).join("")}
      </div>`:""}

      <div class="row gap-8 mt-8 wrap">
        <button class="mode-chip ${t.arriveBy?"":"active"}" data-act="route-when" data-arrive="0">${a("leaving")}</button>
        <button class="mode-chip ${t.arriveBy?"active":""}" data-act="route-when" data-arrive="1">${a("arriveBy")}</button>
      </div>
      <div class="row gap-8 mt-8">
        <input class="field fs-125" id="route-date" type="date" value="${n(t.dateLabel||"")}" style="height:38px;min-height:38px;flex:1;padding:0 10px" aria-label="${a("date")}" />
        <input class="field fs-125" id="route-time" type="time" value="${n(t.timeLabel)}" style="height:38px;min-height:38px;flex:0 0 108px;padding:0 10px" aria-label="${a("arrival")}" />
      </div>

      <button class="btn primary block mt-12" data-act="plan" ${t.to?"":"disabled"}>${l("route",17)} ${a("plan")}</button>

      ${t.loading?`<div class="mt-16">${x(3)}</div>`:""}
      ${t.error?`<div class="card error mt-12 row gap-8">${l("alert",18)}<div class="small">${a("routeError")}</div></div>`:""}
      ${!t.loading&&!t.error&&t.searched&&!t.itineraries.length?`<div class="empty mt-16">${l("route",28)}<div class="small">${a("noRoutes")}</div></div>`:""}

      ${(t.incidents||[]).length?Sa(t.incidents,s):""}
      ${t.itineraries.length?`<div class="h2">${t.itineraries.length} ${a("routes")}</div>`:""}
      ${t.itineraries.map((e,i)=>ya(e,i,s)).join("")}

      <div class="tiny muted center mt-16">${a("dataBy")}: MOTIS \xB7 OpenStreetMap \xB7 ${a("madeWith")}</div>
    </div>`}function ya(s,t,e){let i=e.route.selected===t,d=(e.route.incidentsByItinerary||[])[t]||{byLeg:{},total:0},p=s.warnings||[],o=p.filter(m=>m.type==="longWait").sort((m,r)=>r.minutes-m.minutes)[0],c=p.find(m=>m.type==="tightTransfer"),u=t===0,v=s.delay>60;return`
    <div class="card tap itin mt-8" data-act="itin-select" data-i="${t}" style="${i?"border-color:rgba(0,242,254,0.3)":""}">
      <div class="row-between">
        <div class="itin-head">
          <span class="col" style="align-items:flex-start;gap:1px">
            <span class="tiny muted">${a("departureLabel")}</span>
            <span class="itin-time">${g(s.startTime,e.lang)}</span>
          </span>
          <span class="muted" style="margin:0 4px">\u2192</span>
          <span class="col" style="align-items:flex-start;gap:1px">
            <span class="tiny muted">${a("arrivesAt")}</span>
            <span class="itin-time">${g(s.endTime,e.lang)}</span>
          </span>
        </div>
        <div class="col" style="align-items:flex-end">
          <span class="pill ${u?"cyan":""}">${k(s.duration,e.lang)}</span>
          ${s.estimatedFallback?`<span class="pill" style="margin-top:4px;background:#f59e0b;color:#1a1206">${a("estimatedRoute")}</span>`:s.estimated?`<span class="tiny muted" style="margin-top:3px">${a("estimatedTime")}</span>`:v?`<span class="tiny danger-text" style="margin-top:3px">+${Math.round(s.delay/60)} min</span>`:s.realtime?`<span class="tiny success-text" style="margin-top:3px">\u25CF ${a("realtime")}</span>`:""}
        </div>
      </div>

      <div class="itin-route">
        ${fa(s,e)}
      </div>
      ${wa(s,e)}
      ${s.estimatedFallback?`<div class="tiny warn-text mt-4 row gap-6">${l("alert",13)} ${a("estimatedRouteFallback")}</div>`:""}

      <div class="itin-foot mt-8">
        <div class="tiny muted itin-meta">
          ${s.transfers?`${s.transfers} ${s.transfers===1?a("transfer"):a("transfers")}`:a("best")}
          ${Number(s.distance)>30&&Number(s.distance)!==Number(s.walkDistance)?` \xB7 ${b(s.distance,e.lang)}`:""}
          ${s.walkDistance>30?` \xB7 ${b(s.walkDistance,e.lang)} ${a("walk")}`:""}
          ${s.cancelled?` \xB7 ${a("cancelled")}`:""}
        </div>
        <span class="itin-badges">
          ${d.total?`<span class="pill amber" style="padding:2px 6px">\u26A0 ${a("routeIncidentsCount",{n:d.total})}</span>`:""}
          ${o?`<span class="pill" style="padding:2px 6px">${a("longWait",{n:o.minutes})}</span>`:""}
          ${c?`<span class="pill" style="padding:2px 6px">${a("tightTransfer",{n:c.minutes})}</span>`:""}
          ${(e.tripAlerts||[]).some(m=>m.itineraryId===s.id)?`<span class="pill amber" style="padding:2px 6px">${l("bell",11)}</span>`:""}
          ${i?"":`<span class="tiny accent-link">${a("steps")} ${l("chevronDown",13)}</span>`}
        </span>
        <button class="btn sm primary itin-start" data-act="start-nav" data-i="${t}">${l("nav",14)} ${a("start")}</button>
      </div>

      ${i?`
        <div class="row gap-8 mt-12 itin-actions">
          <button class="btn primary grow" data-act="start-nav" data-i="${t}">${l("nav",17)} ${a("start")}</button>
          <button class="btn" data-act="trip-alert-open" data-i="${t}" aria-label="${a("addTripAlert")}">${l("bell",17)}</button>
          <button class="btn" data-act="save-route" data-i="${t}" aria-label="${a("saveRoute")}">${l("star",17)}</button>
          <button class="btn" data-act="itin-close" data-i="${t}" aria-label="${a("hideSteps")}">${l("chevronUp",17)}</button>
        </div>
        <div class="divider"></div>
        ${ka(s,e,d)}`:""}
    </div>`}function wa(s,t={}){if(!s.air||!s.flight)return"";let e=s.flight,d=!s.estimated&&!!e.real?`<span class="pill green" style="padding:2px 7px">${a("flightReal")}</span>`:`<span class="pill amber" style="padding:2px 7px">${a("flightEstimated")}</span>`,p=e.number?`<span class="tiny" style="font-weight:600">${n(e.number)}</span>`:"",o=e.source==="opensky"?" \xB7 OpenSky":e.source==="adsb"?" \xB7 ADS-B":e.source?" \xB7 VRS":"",c=[e.from,...(e.via||[]).filter(Boolean),e.to].join(" \u2192 "),u=e.stops?`<span class="tiny muted">${e.stops} ${a("transfers")}</span>`:"";return`
    <div class="row gap-8 mt-8" style="align-items:center;flex-wrap:wrap">
      <span class="tiny muted">${l("plane",13)} ${n(c)}</span>
      ${u}
      ${p}
      <span class="tiny">${g(e.scheduled,t.lang)} \u2192 ${g(e.arrived,t.lang)}</span>
      ${d}
      <span class="tiny muted">${o}</span>
    </div>`}function fa(s,t={}){let e=[];return s.legs.forEach((i,d)=>{i.type==="walk"?e.push(`<span class="walkbit">${l("walk",13)}${b(i.distance)}</span>`):i.type==="air"?e.push(`<span class="walkbit" style="color:#7dd3fc">${l("plane",13)}${n(i.line||a("flight"))}</span>`):i.type==="airport"?e.push(`<span class="walkbit">${l("clock",13)}${k(i.duration,t.lang)}</span>`):i.type==="car"||i.type==="bike"?e.push(`<span class="walkbit">${l(i.type,13)}${k(i.duration,t.lang)}</span>`):e.push(D(i.line,i.color,{ctx:{agency:i.agency,regionId:t.regionId}})),d<s.legs.length-1&&i.type!=="walk"&&e.push('<span class="itin-arrow">\u203A</span>')}),e.join("")}function ka(s,t,e){let i=e&&e.byLeg||{};return s.legs.map((d,p)=>{let o=d.type==="walk",c=d.type==="air",u=d.type==="airport",v=d.color||(o?"#7dd3fc":"#22d3ee"),m=p===s.legs.length-1,r=[];d.duration&&r.push(k(d.duration,t.lang)),d.distance&&(o||["bike","car","air"].includes(d.type))&&r.push(b(d.distance,t.lang)),!o&&d.intermediateStops&&d.intermediateStops.length&&r.push(`${d.intermediateStops.length} ${a("stops")}`);let w=["bus","trolleybus","tram","metro","monorail","rail","ferry","cable","funicular","coach","minibus"].includes(d.type)?T({agency:d.agency,regionId:t.regionId}):null;return d.startTime&&r.push(g(d.startTime,t.lang)),`
      <div class="leg-row" style="margin-top:${p?8:0}px">
        <div class="leg-rail">
          <span class="leg-dot" style="--rail-color:${v}"></span>
          ${m?"":`<span class="leg-line ${o?"dashed":""}" style="--rail-color:${v}"></span>`}
        </div>
        <div class="leg-body">
          <div class="row gap-8">
            ${u?`<span class="tiny accent-link">${l("clock",14)}</span>`:o?`<span class="tiny accent-link">${l("walk",14)}</span>`:d.tripId?`<button class="tap" data-act="open-line" data-trip="${n(d.tripId)}" data-line="${n(d.line||"")}" data-headsign="${n(d.headsign||"")}" data-from="${n(d.from.name||"")}" data-to="${n(d.to.name||"")}" data-color="${n(d.color||"")}" data-mode="${n(d.type||"bus")}" style="border:0;background:none;padding:0">${D(d.line,d.color,{ctx:{agency:d.agency,regionId:t.regionId}})}</button>`:D(d.line,d.color,{ctx:{agency:d.agency,regionId:t.regionId}})}
            <div class="grow">
              <div class="leg-title">${n(o?d.distance?`${a("walk")} ${b(d.distance,t.lang)}`:a("walk"):c?`${a("flight")} ${d.line||""}`:d.bikeShare?`${a("bikeshare")} \xB7 ${d.bikeShare.network||""}`:d.line?`${a("line")} ${n(d.line)}`:A(d.type))}${!o&&d.headsign?` <span class="muted small">\u2192 ${n(d.headsign)}</span>`:""}</div>
              <div class="leg-meta">${o?"":u?n(d.from.name||""):`${n(d.from.name||"")} \u2192 ${n(d.to.name||"")}`}</div>
            </div>
          </div>
          ${(i[p]||[]).map($=>`<div class="tiny warn-text row gap-6 mt-4" style="align-items:flex-start"><span aria-hidden="true">\u26A0</span><span>${n($.title||$.road||a("incidents"))}${$.description?` \xB7 ${n(String($.description).slice(0,140))}`:""}</span></div>`).join("")}
          ${(s.warnings||[]).filter($=>$.legIndex===p&&($.type==="longWait"||$.type==="tightTransfer")).map($=>`<div class="tiny warn-text row gap-6 mt-4">${l("alert",13)}<span>${$.type==="longWait"?a("longWait",{n:$.minutes}):a("tightTransfer",{n:$.minutes})}</span></div>`).join("")}
          <div class="leg-meta row gap-6" style="flex-wrap:wrap">${!o&&w&&w.id!=="transit"?V(w,15):""}<span>${r.join(" \xB7 ")}${!o&&!c&&d.agency?` \xB7 ${n(d.agency)}`:""}${c&&d.estimated?` \xB7 ${a("estimatedTime")}`:""}${c&&d.terminal?` \xB7 ${a("terminal")} ${n(d.terminal)}`:""}${c&&d.gate?` \xB7 ${a("gate")} ${n(d.gate)}`:""}${d.realTime?" \xB7 RT":""}${d.cancelled?` \xB7 ${a("cancelled")}`:""}</span>${!o&&d.from&&d.from.track?`<span class="pill cyan">${a("platform")} ${n(d.from.track)}</span>`:""}${d.bikeShare?`<span class="pill green">${a("bikesAvailable",{n:d.bikeShare.bikes})}</span><span class="pill green">${a("docksFree")}: ${d.bikeShare.docks}</span>`:""}</div>
        </div>
      </div>${m?"":(()=>{let $=s.legs[p+1],S=d.endTime&&$&&$.startTime?Math.max(0,Math.round((new Date($.startTime).getTime()-new Date(d.endTime).getTime())/6e4)):null;return d.type==="airport"||$.type==="airport"?"":`<div class="leg-transfer">${l("transfer",13)}<span>${a("transfer")}${S!=null?` \xB7 ${S} min`:""} \xB7 ${n(d.to.name||"")}</span></div>`})()}`}).join("")}function ms(s){return`
    <div class="screen-head">
      <div class="grow">
        <div class="screen-title">${a("saved")}</div>
        <div class="screen-sub">${a("favorites")} \xB7 ${a("offlinePacks")}</div>
      </div>
    </div>
    <div class="screen-body">
      <div class="row gap-8">
        <button class="card tight tap grow center" data-act="save-kind" data-kind="home">
          <div class="tint-cyan">${l("home",20)}</div>
          <div class="tiny mt-4">${a("home")}</div>
        </button>
        <button class="card tight tap grow center" data-act="save-kind" data-kind="work">
          <div class="violet-text">${l("work",20)}</div>
          <div class="tiny mt-4">${a("work")}</div>
        </button>
      </div>

      <div class="h2">${a("favorites")}</div>
      ${s.favorites.length?s.favorites.map(ma).join(""):`<div class="empty small">${a("noFavorites")}</div>`}

      <div class="row-between">
        <div class="h2">${a("history")}</div>
        ${s.history.length?`<button class="tiny accent-link" data-act="clear-history">${a("clear")}</button>`:""}
      </div>
      ${s.history.length?s.history.slice(0,6).map(ua).join(""):`<div class="empty small">${a("suggestion")}</div>`}

      <div class="h2">${a("savedRoutes")}</div>
      ${(s.savedRoutes||[]).length?(s.savedRoutes||[]).map((t,e)=>`
        <div class="card mt-8">
          <div class="row-between">
            <button class="row gap-8 grow" data-act="saved-route-open" data-idx="${e}" style="background:transparent;border:0;padding:0;text-align:left;min-width:0">
              <span class="list-icon">${l("route",18)}</span>
              <span class="grow" style="min-width:0">
                <span class="small truncate" style="display:block;font-weight:600">${n(t.name||"")}</span>
                <span class="tiny muted truncate">${k(t.itinerary.duration||0,s.lang)} \xB7 ${b(t.itinerary.distance||0,s.lang)}</span>
              </span>
            </button>
            <button class="icon-btn ghost danger-text" data-act="saved-route-delete" data-idx="${e}" aria-label="${a("delete")}">${l("trash",16)}</button>
          </div>
        </div>`).join(""):`<div class="tiny muted">${a("savedRoutesHint")}</div>`}

      <div class="h2">${a("offlinePacks")}</div>
      <div class="card">
        <div class="row-between">
          <div class="row gap-8">
            <span class="list-icon">${l("download",18)}</span>
            <div>
              <div class="h3">${n(M(s.region.name))}</div>
              <div class="tiny muted">${s.regionPacks.find(t=>t.regionId===s.regionId)?`${s.regionPacks.find(t=>t.regionId===s.regionId).stops} ${a("packSize")}`:a("downloadCity")}</div>
            </div>
          </div>
          ${s.downloading===s.regionId?`<div class="pill cyan">${Math.round((s.downloadProgress||0)*100)}%</div>`:s.regionPacks.find(t=>t.regionId===s.regionId)?`<span class="row gap-8"><span class="pill green">${l("check",13)} ${a("downloaded")}</span><button class="icon-btn ghost danger-text" data-act="delete-pack" data-region="${s.regionId}" aria-label="${a("delete")}">${l("trash",17)}</button></span>`:`<button class="btn sm" data-act="download-region" data-region="${s.regionId}">${l("download",15)} ${a("download")}</button>`}
        </div>
        ${s.downloading===s.regionId?`<div class="nav-timeline" style="margin-top:12px"><i style="width:${Math.round((s.downloadProgress||0)*100)}%"></i></div>`:""}
      </div>

      <button class="btn wide mt-12" data-act="open-downloads">${l("download",16)} ${a("downloadMapsOffline")}</button>
      <div class="tiny muted mt-16">${l("info",12)} ${a("offlineNote")}</div>
    </div>`}function $s(s){let e=(s.flightAlerts||[]).filter(i=>i.at>(Number(s.flightAlertsReadAt)||0)).length;return`
    <div class="screen-head">
      <div class="grow">
        <div class="screen-title">${a("profile")}</div>
        <div class="screen-sub">${a("openSource")} \xB7 GPL-3.0</div>
      </div>
      <button class="icon-btn ghost" data-act="legal-open" data-doc="about">${l("info",19)}</button>
    </div>
    <div class="screen-body">
      <div class="h2">${a("appearance")}</div>
      <div class="card">
        <div class="row gap-8">
          ${[["dark","moon",a("themeDark")],["light","sun",a("themeLight")],["auto","auto",a("themeAuto")]].map(([i,d,p])=>`
            <button class="mode-chip grow" style="justify-content:center;${s.theme===i?"background:linear-gradient(150deg,#a5f3fc,#22d3ee);color:#04121b;border-color:transparent":""}" data-act="set-theme" data-theme="${i}">
              ${l(d,15)} ${p}
            </button>`).join("")}
        </div>
        <div class="tiny muted mt-8" style="display:flex;gap:6px;align-items:flex-start">${l("info",12)}<span>${a("lightMapNote")}</span></div>
      </div>

      <div class="h2">${a("settings")}</div>
      <div class="card">
        <div class="row-between">
          <div class="row gap-8"><span class="list-icon">${l("settings",17)}</span><span class="small">${a("language")}</span></div>
          <button class="pill cyan" data-act="open-language">${n((E.find(i=>i.id===s.lang)||E[0]).label)} ${l("chevronDown",13)}</button>
        </div>
        <div class="divider"></div>
        <div class="row-between">
          <div class="row gap-8"><span class="list-icon">${l("thermometer",17)}</span><span class="small">${a("temperature")}</span></div>
          <div class="row gap-6">
            <button class="mode-chip ${s.tempUnit!=="f"?"active":""}" data-act="set-temp-unit" data-unit="c">\xB0C</button>
            <button class="mode-chip ${s.tempUnit==="f"?"active":""}" data-act="set-temp-unit" data-unit="f">\xB0F</button>
          </div>
        </div>
        <div class="divider"></div>
        <div class="row-between">
          <div class="row gap-8"><span class="list-icon">${l("gauge",17)}</span><span class="small">${a("speedUnits")}</span></div>
          <div class="row gap-6">
            <button class="mode-chip ${s.speedUnitSetting==="auto"?"active":""}" data-act="set-speed-unit" data-unit="auto">${a("speedUnitsAutoShort")}</button>
            <button class="mode-chip ${s.speedUnitSetting==="kmh"?"active":""}" data-act="set-speed-unit" data-unit="kmh">km/h</button>
            <button class="mode-chip ${s.speedUnitSetting==="mph"?"active":""}" data-act="set-speed-unit" data-unit="mph">mph</button>
          </div>
        </div>
        <div class="tiny muted mt-8">${a("speedUnitsHelp")}</div>
        <div class="divider"></div>
        <div class="row-between">
          <div class="grow"><div class="small">${a("speedoAlways")}</div><div class="tiny muted">${a("speedoAlwaysHelp")}</div></div>
          <button class="toggle ${s.speedoAlways?"on":""}" data-act="toggle" data-key="speedoAlways" aria-label="${a("speedoAlways")}"></button>
        </div>
        <div class="divider"></div>
        <div class="row-between">
          <div class="grow"><div class="small">${a("speedoSigns")}</div><div class="tiny muted">${a("speedoSignsHelp")}</div></div>
          <button class="toggle ${s.speedoSigns?"on":""}" data-act="toggle" data-key="speedoSigns" aria-label="${a("speedoSigns")}"></button>
        </div>
        <div class="divider"></div>
        <div class="row-between">
          <div class="row gap-8"><span class="list-icon">${l("layers",17)}</span><span class="small">${a("mapStyle")}</span></div>
          <select class="field fs-12" id="style-select" style="height:38px;min-height:38px;flex:0 0 150px;padding:0 10px">
            ${K.map(i=>G[i]).filter(Boolean).map(i=>`<option value="${i.id}" ${s.mapStyle===i.id?"selected":""}>${n(M(i.label))}</option>`).join("")}
          </select>
        </div>
        <div class="divider"></div>
        <div class="row-between">
          <div class="grow"><div class="small">${a("view3d")}</div><div class="tiny muted">${a("view3dHelp")}</div></div>
          <button class="toggle ${s.mode3d?"on":""}" data-act="toggle" data-key="mode3d" aria-label="${a("view3d")}"></button>
        </div>
        <div class="divider"></div>
        <div class="row-between">
          <div class="grow"><div class="small">${a("showLines")}</div><div class="tiny muted">${a("showLinesHelp")}</div></div>
          <button class="toggle ${s.showLines?"on":""}" data-act="toggle" data-key="showLines" aria-label="${a("showLines")}"></button>
        </div>
        <div class="divider"></div>
        <div class="row-between">
          <div class="grow"><div class="small">${a("showFlights")}</div><div class="tiny muted">${s.flightStatus==="unavailable"?a("flightsNativeOnly"):a("showFlightsHelp")}</div></div>
          <button class="toggle ${s.showFlights?"on":""}" data-act="toggle" data-key="showFlights" aria-label="${a("showFlights")}"></button>
        </div>
        <div class="divider"></div>
        <button class="row-between" style="width:100%" data-act="open-flight-key">
          <span class="row gap-8"><span class="list-icon">${l("plane",17)}</span>
            <span><span class="small" style="display:block">${a("flightSchedules")}</span><span class="tiny muted">${a("flightKeyConfigured")}</span></span>
          </span>
          <span class="pill green">${a("freeBadge")}</span>
        </button>
        <div class="divider"></div>
        <div class="row-between">
          <div class="row gap-8"><span class="list-icon">${l("bus",17)}</span><span class="small">${a("region")}</span></div>
          <button class="pill cyan" data-act="open-region">${n(M(s.region.name))} ${l("chevronDown",13)}</button>
        </div>
        <div class="divider"></div>
        <div class="row-between">
          <div class="grow"><div class="small">${a("notifications")}</div><div class="tiny muted">${a("navNotificationTitle")}</div></div>
          <button class="toggle ${s.notifications?"on":""}" data-act="toggle" data-key="notifications" aria-label="${a("notifications")}"></button>
        </div>
        <div class="divider"></div>
        <div class="row-between">
          <div class="grow"><div class="small">${a("showScheduled")}</div><div class="tiny muted">${a("showScheduledHelp")}</div></div>
          <button class="toggle ${s.showScheduled?"on":""}" data-act="toggle" data-key="showScheduled" aria-label="${a("showScheduled")}"></button>
        </div>
      </div>

      <div class="h2 row-between">
        <span>${a("flightAlerts")}${e?` <span class="badge-count" style="background:linear-gradient(140deg,#67e8f9,#22d3ee);color:#04121b">${e}</span>`:""}</span>
        ${e?`<button class="tiny accent-link" data-act="flight-alerts-read">${a("markRead")}</button>`:""}
      </div>
      <div class="card">
        <div class="row-between">
          <div class="grow"><div class="small">${a("flightAlertsEnabled")}</div><div class="tiny muted">${a("flightAlertsHelp")}</div></div>
          <button class="toggle ${s.flightAlertsEnabled?"on":""}" data-act="toggle" data-key="flightAlertsEnabled" aria-label="${a("flightAlertsEnabled")}"></button>
        </div>
        <div class="divider"></div><button class="row-between" style="width:100%" data-act="open-flight-key">
          <span class="row gap-8">${l("info",16)}<span class="small">${a("freeSourcesTitle")}</span></span>
          <span class="pill green">${a("freeBadge")}</span>
        </button>
        ${(s.watchedAirports||[]).filter(i=>i.watched).length?`<div class="divider"></div>
          <div class="tiny muted mb-8">${a("watchedAirports")}</div>
          ${(s.watchedAirports||[]).filter(i=>i.watched).map(i=>`
            <div class="list-item" style="padding:8px 0">
              <span class="list-icon" style="width:32px;height:32px;border-radius:10px">${l("plane",16)}</span>
              <button class="grow col" style="align-items:flex-start;background:transparent;border:0;padding:0" data-act="flight-alert-open" data-iata="${n(i.iata)}">
                <span class="small" style="font-weight:600">${n(i.iata)} \xB7 ${n(i.city||i.name||"")}</span>
                <span class="tiny muted truncate" style="max-width:210px">${n(i.name||"")}</span>
              </button>
              ${i.saved?`<span class="pill green">${a("savedAirport")}</span>`:""}
              <button class="icon-btn ghost" data-act="flight-airport-remove" data-iata="${n(i.iata)}" aria-label="${a("remove")}">${l("close",15)}</button>
            </div>`).join("")}`:`<div class="divider"></div><div class="tiny muted">${a("noWatchedAirports")}</div>`}
        ${(s.flightAlerts||[]).length?`<div class="divider"></div>
          <div class="row-between"><span class="tiny muted">${a("recentFlightAlerts")}</span><button class="tiny accent-link" data-act="flight-alerts-clear">${a("clear")}</button></div>
          ${(s.flightAlerts||[]).slice(0,6).map(i=>`
            <button class="list-item" style="width:100%;padding:8px 0" data-act="flight-alert-open" data-iata="${n(i.iata)}">
              <span class="list-icon" style="width:30px;height:30px;border-radius:9px;color:${i.kind==="cancelled"?"#fb7185":i.kind==="delay"?"#fbbf24":"#67e8f9"}">${l(i.kind==="cancelled"?"alert":i.kind==="delay"?"clock":"bell",15)}</span>
              <span class="grow col" style="align-items:flex-start;text-align:left">
                <span class="small" style="font-weight:600">${n(i.number||"")} \xB7 ${n(i.iata)}</span>
                <span class="tiny muted">${n(Ta(i,a))} \xB7 ${R(i.at,s.lang)}</span>
              </span>
              ${l("chevronRight",14)}
            </button>`).join("")}`:""}
      </div>

      <div class="h2">${a("guidance")}</div>
      <div class="card">
        <div class="row gap-8" style="align-items:flex-start">
          <span class="list-icon">${l("volume",17)}</span>
          <div class="grow">
            <div class="small">${a("guidanceMode")}</div>
            <div class="tiny muted">${a("voicePreciseHelp")}</div>
          </div>
        </div>
        <div class="row gap-6 mt-8 wrap">
          ${[["voice","volume",a("guidanceVoice")],["both","vibrate",a("guidanceBoth")],["vibrate","vibrate",a("guidanceVibrate")]].map(([i,d,p])=>`
            <button class="mode-chip ${(s.guidanceMode||"voice")===i?"active":""}" data-act="set-guidance-mode" data-mode="${i}">${l(d,14)} ${p}</button>`).join("")}
        </div>
        <div class="divider"></div>
        ${[["muteCar","car",a("guideCar"),a("guideCarHelp")],["muteBike","bike",a("guideBike"),a("guideBikeHelp")],["muteTransit","bus",a("guideTransit"),a("guideTransitHelp")]].map(([i,d,p,o])=>`
          <div class="row-between" style="padding:7px 0">
            <div class="row gap-8" style="min-width:0">
              <span class="list-icon" style="width:32px;height:32px;border-radius:10px">${l(d,16)}</span>
              <div style="min-width:0">
                <div class="small">${p}</div>
                <div class="tiny muted">${o}</div>
              </div>
            </div>
            <button class="toggle ${s[i]?"on":""}" data-act="toggle" data-key="${i}" aria-label="${p}"></button>
          </div>`).join("")}
        <div class="divider"></div>
        <div class="row-between">
          <div class="grow">
            <div class="small">${a("stopsBefore")}</div>
            <div class="tiny muted">${a("stopsBeforeHelp")}</div>
          </div>
          <div class="row gap-6">
            <button class="icon-btn" data-act="stops-before" data-delta="-1" aria-label="-">${l("minus",16)}</button>
            <span class="pill cyan">${Number(s.announceStopsBefore)||1}</span>
            <button class="icon-btn" data-act="stops-before" data-delta="1" aria-label="+">${l("plus",16)}</button>
          </div>
        </div>
        <div class="divider"></div>
        <button class="row-between" style="width:100%" data-act="voice-test">
          <span class="row gap-8"><span class="list-icon">${l("volume",17)}</span><span class="small">${a("voiceTest")}</span></span>
          <span class="pill ${s.voiceGuidance?"green":"pink"}">${s.voiceGuidance?a("voiceOn"):a("voiceOff")}</span>
        </button>
        ${s.voiceMissing?`<div class="divider"></div>
        <div class="tiny" style="display:flex;gap:6px;align-items:flex-start">${l("alert",13)}<span>${a("voiceMissing",{lang:s.voiceLangLabel||""})}</span></div>
        <button class="row-between" style="width:100%" data-act="voice-install">
          <span class="row gap-8"><span class="list-icon">${l("download",17)}</span><span class="small">${a("voiceInstall")}</span></span>
        </button>`:""}
      </div>

      <div class="row-between">
        <div class="h2">${a("tripAlerts")}</div>
        ${(s.tripAlerts||[]).length?`<button class="tiny accent-link" data-act="trip-alerts-clear">${a("clear")}</button>`:""}
      </div>
      <div class="card">
        <div class="tiny muted" style="display:flex;gap:6px;align-items:flex-start">${l("bell",13)}<span>${a("tripAlertsHelp")}</span></div>
        ${(s.tripAlerts||[]).length?(s.tripAlerts||[]).map(i=>{let d=(s.tripAlertInfos||{})[i.id]||{};return`
          <div class="list-item" style="padding:9px 0">
            <span class="list-icon" style="color:${d.status==="leave-now"?"#fbbf24":""}">${l("bell",16)}</span>
            <div class="grow" style="min-width:0">
              <div class="small truncate">${n(i.boarding.name)}${i.line?` \xB7 ${a("line")} ${n(i.line)}`:""}</div>
              <div class="tiny muted">${g(i.departAt,s.lang)} \xB7 ${a("leaveBy")} ${g(new Date(d.leaveByMs||Date.now()).toISOString(),s.lang)}${d.walkMinutes!=null?` \xB7 ${a("walkMinutes",{n:d.walkMinutes})}`:""}</div>
            </div>
            <span class="pill ${d.status==="leave-now"?"amber":"cyan"}">${d.minutesToLeave!=null?`${Math.max(0,d.minutesToLeave)}\u2032`:"\u2014"}</span>
            <button class="icon-btn ghost danger-text" data-act="trip-alert-remove" data-id="${n(i.id)}" aria-label="${a("deleteAlert")}">${l("trash",15)}</button>
          </div>`}).join(""):`<div class="empty small" style="padding:14px 4px">${a("noTripAlerts")}</div>`}
      </div>

      <div class="row-between">
        <div class="h2">${a("scheduledAlerts")}</div>
      </div>
      <div class="card">
        <div class="tiny muted" style="display:flex;gap:6px;align-items:flex-start">${l("bell",13)}<span>${a("scheduledAlertsHelp")}</span></div>
        <div class="mt-12">
          <input id="sched-title" class="field" placeholder="${a("alertTitlePlaceholder")}" aria-label="${a("alertTitle")}" maxlength="80" />
          <div class="row gap-8 mt-8">
            <input id="sched-date" type="date" class="field" style="flex:1" value="${(()=>{let i=new Date;return`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`})()}" aria-label="${a("alertDate")}" />
            <input id="sched-time" type="time" class="field" style="flex:0 0 118px" value="${(()=>{let i=new Date(Date.now()+36e5);return`${String(i.getHours()).padStart(2,"0")}:${String(i.getMinutes()).padStart(2,"0")}`})()}" aria-label="${a("alertTime")}" />
          </div>
          <div class="row gap-6 mt-8 wrap">
            ${da.map(i=>`<button class="mode-chip ${(s.schedRepeat||"once")===i?"active":""}" data-act="sched-repeat" data-repeat="${i}">${a(i==="once"?"repeatOnce":i==="daily"?"repeatDaily":i==="weekdays"?"repeatWeekdays":"repeatWeekly")}</button>`).join("")}
          </div>
          <button class="btn primary block mt-12" data-act="sched-alert-save">${l("bell",16)} ${a("saveScheduledAlert")}</button>
        </div>
        ${(s.scheduledAlerts||[]).length?(s.scheduledAlerts||[]).map(i=>{let d=i.enabled?oa(i):null;return`
          <div class="list-item" style="padding:9px 0">
            <span class="list-icon" style="color:${i.enabled?"":"#64748b"}">${l("bell",16)}</span>
            <div class="grow" style="min-width:0">
              <div class="small truncate">${n(i.title)}</div>
              <div class="tiny muted">${i.done?a("alertDone"):d?`${a("nextAlertAt")}: ${_(new Date(d).toISOString(),s.lang)}`:a("alertDisabled")} \xB7 ${a(i.repeat==="once"?"repeatOnce":i.repeat==="daily"?"repeatDaily":i.repeat==="weekdays"?"repeatWeekdays":"repeatWeekly")}</div>
            </div>
            <button class="pill ${i.enabled?"green":"pink"}" data-act="sched-alert-toggle" data-id="${n(i.id)}">${i.enabled?a("alertEnabled"):a("alertDisabled")}</button>
            <button class="icon-btn ghost danger-text" data-act="sched-alert-remove" data-id="${n(i.id)}" aria-label="${a("deleteAlert")}">${l("trash",15)}</button>
          </div>`}).join(""):`<div class="empty small" style="padding:14px 4px">${a("noScheduledAlerts")}</div>`}
      </div>

      <div class="h2">${a("settings")}</div>
      <div class="card">
        <button class="row-between" style="width:100%" data-act="toggle-hc" aria-pressed="${s.hcMode?"true":"false"}">
          <span class="row gap-8"><span class="list-icon">${l("eye",17)}</span><span class="small">${a("hcMode")}</span></span>
          <span class="pill ${s.hcMode?"green":""}">${s.hcMode?a("enabled"):a("disable")}</span>
        </button>
        <div class="tiny muted mt-8">${a("hcModeHelp")}</div>
        <div class="divider"></div>
        <div class="tiny muted">${a("widgetHint")}</div>
      </div>

      <div class="h2">${a("carMode")}</div>
      <div class="card">
        <button class="row-between" style="width:100%" data-act="open-car-mode">
          <span class="row gap-8"><span class="list-icon">${l("car",17)}</span><span class="small">${a("openCarMode")}</span></span>
          <span class="pill cyan">${a("openLink")} ${l("chevronRight",13)}</span>
        </button>
        <div class="tiny muted mt-8">${a("carModeHelp")}</div>
      </div>

      <div class="row-between">
        <div class="h2">${a("liveFeedsStatus")}</div>
        <button class="tiny accent-link" data-act="open-feeds">${a("seeAll")}</button>
      </div>
      <div class="card">
        ${s.feedsStatus.slice(0,4).map(i=>`
          <div class="row-between" style="padding:6px 0">
            <div class="grow" style="min-width:0">
              <div class="small truncate">${n(i.label)}</div>
              <div class="tiny muted truncate">${i.active?i.count?`${i.count} ${a("vehiclesShown")}`:a("noFeedHere"):a("feedFiltered")}</div>
            </div>
            <span class="pill ${i.error?"pink":i.count?"green":""}">${i.error?a("error"):i.count||"\u2014"}</span>
          </div>`).join("")}
      </div>

      <div class="h2">${a("about")}</div>
      <div class="card">
        <button class="row-between" style="width:100%;padding:6px 0" data-act="legal-open" data-doc="privacy">
          <span class="row gap-8"><span class="list-icon">${l("shield",17)}</span><span class="small">${a("privacyPolicy")}</span></span>${l("chevronRight",16)}
        </button>
        <div class="divider"></div>
        <button class="row-between" style="width:100%;padding:6px 0" data-act="legal-open" data-doc="terms">
          <span class="row gap-8"><span class="list-icon">${l("info",17)}</span><span class="small">${a("termsOfUse")}</span></span>${l("chevronRight",16)}
        </button>
        <div class="divider"></div>
        <button class="row-between" style="width:100%;padding:6px 0" data-act="legal-open" data-doc="licenses">
          <span class="row gap-8"><span class="list-icon">${l("sparkles",17)}</span><span class="small">${a("licenses")}</span></span>${l("chevronRight",16)}
        </button>
        <div class="divider"></div>
        <button class="row-between" style="width:100%;padding:6px 0" data-act="legal-open" data-doc="legal">
          <span class="row gap-8"><span class="list-icon">${l("info",17)}</span><span class="small">${a("legalNotice")}</span></span>${l("chevronRight",16)}
        </button>
        <div class="divider"></div>
        <button class="row-between" style="width:100%;padding:6px 0" data-act="open-diagnostics">
          <span class="row gap-8"><span class="list-icon">${l("settings",17)}</span><span class="small">${a("diagnostics")}</span></span>${l("chevronRight",16)}
        </button>
        <div class="divider"></div>
        <button class="row-between" style="width:100%;padding:6px 0" data-act="wipe-data">
          <span class="row gap-8"><span class="list-icon">${l("trash",17)}</span><span class="small">${a("wipeData")}</span></span>${l("chevronRight",16)}
        </button>
      </div>

      <div class="h2">${a("privacy")}</div>
      <div class="card">
        <button class="row-between" style="width:100%" data-act="toggle-counts" aria-pressed="${s.countsEnabled!==!1?"true":"false"}">
          <span class="row gap-8"><span class="list-icon">${l("shield",17)}</span><span class="small">${a("countsTitle")}</span></span>
          <span class="pill ${s.countsEnabled!==!1?"green":""}">${s.countsEnabled!==!1?a("enabled"):a("disable")}</span>
        </button>
        <div class="tiny muted mt-8">${a("countsHelp")}</div>
      </div>

      ${Object.values(h.social).some(Boolean)?`<div class="h2">${a("followUs")}</div>
      <div class="card social-card">
        <div class="social-title">${a("socialNetworks")}</div>
        <div class="social-row">
          ${[["facebook","fb","Facebook",h.social.facebook],["instagram","ig","Instagram",h.social.instagram],["tiktok","tt","TikTok",h.social.tiktok],["x","x","X",h.social.x],["threads","th","Threads",h.social.threads]].filter(([,,,i])=>i).map(([i,d,p,o])=>`
            <a class="social-btn ${d}" href="${n(o)}" target="_blank" rel="noopener noreferrer" aria-label="${p}" title="${p}">
              ${l(i,20)}<span>${p}</span>
            </a>`).join("")}
        </div>
      </div>`:""}

      <div class="tiny muted center mt-16">Rutivo v${h.version} \xB7 ${h.build}<br/>${a("noAds")}</div>
    </div>`}function pa(s){try{if(typeof Intl<"u"&&Intl.DisplayNames)return new Intl.DisplayNames([X()],{type:"region"}).of(s)||s}catch{}return s}function va(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim()}function gs(s){let t=va(s.regionQuery||""),e=s.regionLimit||100,i=new Set((s.regionPacks||[]).map(v=>v.regionId)),d=v=>t?va(`${v.name.es||""} ${v.name.en||""} ${pa(v.country)} ${v.country}`).includes(t):!0,p=[...W].sort((v,m)=>{let r=y=>y.id===s.regionId?0:i.has(y.id)?1:2;return r(v)-r(m)}),o=!!s.regionDownloadMode,c=o&&!t?p.filter(v=>v.id===s.regionId||v.id===s.downloading||v.id===s.lastDownloaded):p.filter(d),u=c.slice(0,o?5:e);return`
    <div class="modal-head"><div class="modal-title">${s.regionDownloadMode?a("offlinePacks"):a("activeRegion")}</div><button class="icon-btn ghost" data-act="close-modal">${l("close",18)}</button></div>
    <div class="field mb-12">${l("search",17)}<input id="region-filter" placeholder="${a("search")}" value="${n(s.regionQuery||"")}" /></div>
    <div class="tiny muted mb-8">${s.regionDownloadMode&&!t?`${i.size} ${a("downloaded")} \xB7 ${a("downloadSearchHint")}`:`${c.length} ${a("citiesAvailable")}`}</div>
    <div id="region-list">
      ${u.map(v=>{let m=(s.regionPacks||[]).some(r=>r.regionId===v.id);return`
        <div class="list-item" style="width:100%">
          <button class="row gap-8 grow" data-act="choose-region" data-region="${v.id}" style="background:transparent;border:0;padding:0;text-align:left;min-width:0">
            <span class="list-icon">${l("map",18)}</span>
            <span class="grow" style="text-align:left;min-width:0">
              <span class="small" style="display:block">${n(M(v.name))}</span>
              <span class="tiny muted">${n(pa(v.country))} \xB7 ${L.filter(r=>xa(r.bbox,v.bbox)).map(r=>r.label.split("\xB7")[1].trim()).join(", ")||a("scheduledOnly")}</span>
            </span>
          </button>
          ${s.downloading===v.id?`<span class="pill cyan">${Math.round((s.downloadProgress||0)*100)}%</span>`:m?`<span class="pill green">${a("downloaded")}</span><button class="icon-btn ghost" data-act="delete-pack" data-region="${v.id}" aria-label="${a("delete")}">${l("trash",15)}</button>`:`<button class="icon-btn ghost" data-act="download-region" data-region="${v.id}" aria-label="${a("download")}">${l("download",16)}</button>`}
          ${s.regionId===v.id?`<span class="pill cyan">${a("enabled")}</span>`:l("chevronRight",16)}
        </div>`}).join("")}
      ${!o&&c.length>u.length?`<button class="btn wide mt-12" data-act="region-more">${a("seeAll")} (${c.length-u.length})</button>`:""}
      ${o&&t&&c.length>u.length?`<div class="tiny muted mt-8">${a("downloadMoreHint")}</div>`:""}
    </div>`}function bs(s){let t=[["bus",a("bus"),a("legendBus")],["trolleybus",a("trolleybus"),a("legendTrolleybus")],["tram",a("tram"),a("legendTram")],["metro",a("metro"),a("legendMetro")],["monorail",a("monorail"),a("legendMonorail")],["rail",a("rail"),a("legendRail")],["ferry",a("ferry"),a("legendFerry")],["cable",a("cable"),a("legendCable")],["funicular",a("funicular"),a("legendFunicular")],["coach",a("coach"),a("legendCoach")],["minibus",a("minibus"),a("legendMinibus")],["taxi",a("taxi"),a("legendTaxi")],["bikeshare",a("bikeshare"),a("legendBikeshare")],["air",a("flight"),a("legendAir")]];return`
    <div class="modal-head"><div class="modal-title">${a("legend")}</div><button class="icon-btn ghost" data-act="close-modal">${l("close",18)}</button></div>
    ${t.map(([e,i,d])=>`
      <div class="legend-row">
        ${f(e,30)}
        <span class="grow small">${i}</span>
        <span class="tiny muted" style="max-width:55%;text-align:right">${d}</span>
      </div>`).join("")}
    <div class="h3 mt-16">${a("operators")}</div>
    ${L.map(e=>`
      <div class="legend-row">
        <span class="op-chip" style="background:${e.opColor||"#38bdf8"}">${n(e.opCode||"")}</span>
        <span class="grow small truncate">${n(e.opName||e.label)}</span>
        <span class="tiny muted">${e.kind==="gtfs-rt"||e.kind==="json"||e.kind==="nextbus"?a("liveBadge"):""}</span>
      </div>`).join("")}
    <div class="h3 mt-16">${a("incidents")}</div>
    <div class="card tight">
      <div class="row-between" style="padding:4px 0">
        <div class="row gap-8 grow">
          <span class="legend-incident" style="background:#dc2626">!</span>
          <span class="small">${a("roadClosure")}</span>
        </div>
      </div>
      <div class="row-between" style="padding:4px 0">
        <div class="row gap-8 grow">
          <span class="legend-incident" style="background:#f59e0b">!</span>
          <span class="small">${a("roadworks")}</span>
        </div>
      </div>
      <div class="row-between" style="padding:4px 0">
        <div class="row gap-8 grow">
          <span class="legend-incident" style="background:#eab308">!</span>
          <span class="small">${a("roadWarning")}</span>
        </div>
      </div>
      <div class="row-between" style="padding:4px 0">
        <div class="row gap-8 grow">
          <span class="legend-incident" style="background:#8b5cf6">!</span>
          <span class="small">${a("transitAlert")}</span>
        </div>
      </div>
      <div class="divider"></div>
      <div class="row-between">
        <div class="grow">
          <div class="small">${a("showIncidents")}</div>
          <div class="tiny muted">${a("showIncidentsHelp")}</div>
        </div>
        <button class="toggle ${s.showIncidents!==!1?"on":""}" data-act="toggle" data-key="showIncidents" aria-label="${a("showIncidents")}"></button>
      </div>
    </div>
    <div class="h3 mt-16">${a("traffic")}</div>
    <div class="card tight">
      ${[["#f08c1e","trafficSlow"],["#d92d20","trafficJam"]].map(([e,i])=>`
      <div class="row-between" style="padding:4px 0">
        <div class="row gap-8 grow">
          <span class="legend-traffic" style="background:${e}"></span>
          <span class="small">${a(i)}</span>
        </div>
      </div>`).join("")}
      <div class="tiny muted" style="padding:2px 0 4px">${a("trafficUnpainted")}</div>
      <div class="divider"></div>
      <div class="row-between">
        <div class="grow">
          <div class="small">${a("showTraffic")}</div>
          <div class="tiny muted">${s.trafficStatus==="measuring"?a("trafficMeasuring"):s.trafficAvailable?a("showTrafficHelp"):a("trafficNoData")}</div>
        </div>
        <button class="toggle ${s.showTraffic!==!1?"on":""}" data-act="toggle" data-key="showTraffic" aria-label="${a("showTraffic")}"></button>
      </div>
    </div>
    <div class="card tight mt-12">
      <div class="row gap-8">${l("info",16)}<span class="tiny muted">${a("legendScheduled")}</span></div>
    </div>`}function Sa(s,t){let e=s.slice(0,4),i=s.some(d=>d.severity==="closure");return`
    <div class="card mt-12" style="border-color:${i?"rgba(220,38,38,0.45)":"rgba(245,158,11,0.35)"}">
      <div class="row gap-8">
        <span style="color:${i?"#f87171":"#fbbf24"}">${l("alert",20)}</span>
        <div class="grow">
          <div class="h3">${a("incidentsOnRoute",{n:s.length})}</div>
          ${i?`<div class="tiny" style="color:#f87171">${a("routeHasClosure")}</div>`:`<div class="tiny muted">${a("incidentsNearRoute")}</div>`}
        </div>
      </div>
      <div class="mt-8">
        ${e.map(d=>`
          <button class="list-item" style="width:100%;text-align:left" data-act="incident-open" data-id="${n(d.id)}">
            <span class="legend-incident" style="background:${d.severity==="closure"?"#dc2626":d.severity==="transit"?"#8b5cf6":d.severity==="warning"?"#eab308":"#f59e0b"}">!</span>
            <span class="grow" style="min-width:0">
              <span class="small truncate" style="display:block">${n(d.title||d.road||a("incidents"))}</span>
              <span class="tiny muted truncate" style="display:block">${n(`${d.road?`${d.road} \xB7 `:""}${ta[d.source]||"OpenStreetMap"}`)}</span>
            </span>
            ${l("chevronRight",15)}
          </button>`).join("")}
        ${s.length>e.length?`<div class="tiny muted mt-4">${a("incidentsMore",{n:s.length-e.length})}</div>`:""}
      </div>
    </div>`}function hs(s){let t=s.trafficSel||{},e={fluido:a("trafficFluid"),denso:a("trafficDense"),lento:a("trafficSlow"),atasco:a("trafficJam")}[t.level]||a("traffic"),i={fluido:"#2e9e5b",denso:"#e3b505",lento:"#f08c1e",atasco:"#d92d20"}[t.level]||"#64748b",d=t.at?Math.max(0,Math.round((Date.now()-Number(t.at))/6e4)):null,p=t.kind==="official"?a("trafficOfficialSource",{name:t.officialName||""}):a("trafficMeasuredSource",{n:t.probes||0});return`
    <div class="modal-head">
      <div class="modal-title">${n(t.name||a("traffic"))}</div>
      <button class="icon-btn ghost" data-act="close-modal">${l("close",18)}</button>
    </div>
    <div class="row gap-8 mb-8">
      <span class="pill" style="background:${i};color:#fff">${n(e)}</span>
      ${t.speedKmh?`<span class="pill">${a("trafficSpeedNow",{kmh:t.speedKmh})}</span>`:""}
      ${t.lengthM?`<span class="pill">${a("trafficStretchLen",{n:t.lengthM})}</span>`:""}
      ${t.carga!==""&&t.carga!=null?`<span class="pill">${a("trafficLoad",{n:t.carga})}</span>`:""}
    </div>
    <div class="card tight mt-12">
      <div class="row-between"><span class="tiny muted">${a("incidentsSource")}</span><span class="small">${n(p)}</span></div>
      ${d!=null?`<div class="divider"></div><div class="row-between"><span class="tiny muted">${a("trafficUpdated")}</span><span class="small">${a("trafficMinutesAgo",{n:d})}</span></div>`:""}
    </div>
    <div class="tiny muted mt-12">${l("info",12)} ${a("trafficMethod")}</div>`}function ys(s){let t=s.incidentsSel||{},e=t.severity||"works",i=e==="closure"?"#dc2626":e==="transit"?"#8b5cf6":e==="warning"?"#eab308":"#f59e0b",d=e==="closure"?a("roadClosure"):e==="transit"?a("transitAlert"):e==="warning"?a("roadWarning"):a("roadworks"),p=t.source==="gtfs"?`GTFS-RT${t.feedLabel?` \xB7 ${t.feedLabel}`:""}`:ea[t.source]||"OpenStreetMap",o=s.position&&Number.isFinite(t.lat)&&Number.isFinite(t.lon)?C([s.position.lon,s.position.lat],[t.lon,t.lat]):null,c=m=>{if(!m)return"";try{let r=typeof m=="number"?new Date(m):new Date(String(m));return Number.isNaN(r.getTime())?String(m):r.toLocaleString(s.lang||"es",{dateStyle:"medium",timeStyle:"short"})}catch{return String(m)}},u=c(t.start),v=c(t.end);return`
    <div class="modal-head">
      <div class="modal-title">${n(t.title||d)}</div>
      <button class="icon-btn ghost" data-act="close-modal">${l("close",18)}</button>
    </div>
    <div class="row gap-8 mb-8">
      <span class="pill" style="background:${i};color:#fff">${n(d)}</span>
      ${t.road?`<span class="pill">${n(t.road)}</span>`:""}
      ${o!=null?`<span class="pill">${a("distanceFromYou",{d:b(o,s.lang)})}</span>`:""}
    </div>
    ${t.description?`<div class="modal-text small">${n(t.description)}</div>`:`<div class="empty small">${a("incidentNoDetails")}</div>`}
    <div class="card tight mt-12">
      ${u?`<div class="row-between"><span class="tiny muted">${a("incidentStart")}</span><span class="small">${n(u)}</span></div>`:""}
      ${u&&v?'<div class="divider"></div>':""}
      ${v?`<div class="row-between"><span class="tiny muted">${a("incidentEnd")}</span><span class="small">${n(v)}</span></div>`:""}
      ${u||v?'<div class="divider"></div>':""}
      <div class="row-between"><span class="tiny muted">${a("incidentsSource")}</span><span class="small">${n(p)}</span></div>
    </div>
    <div class="modal-actions">
      <button class="btn" data-act="close-modal">${a("close")}</button>
      <button class="btn primary" data-act="incident-center">${l("locate",16)} ${a("centerOnMap")}</button>
    </div>`}function ws(s){return`
    <div class="modal-head"><div class="modal-title">${a("liveFeedsStatus")}</div><button class="icon-btn ghost" data-act="close-modal">${l("close",18)}</button></div>
    ${s.feedsStatus.map(t=>`
      <div class="card tight mb-8">
        <div class="row-between">
          <div class="small">${n(t.label)}</div>
          <span class="pill ${t.error?"pink":t.count?"green":""}">${t.error?a("error"):t.count?`${t.count}`:"\u2014"}</span>
        </div>
        <div class="tiny muted mt-4">${n(t.attribution||"")}</div>
        <div class="tiny muted">${a("dataLicense")}: ${n(t.license||"")}${t.at?` \xB7 ${a("updated")} ${R(t.at,s.lang)}`:""}</div>
      </div>`).join("")}
    <div class="tiny muted mt-8">${a("noLiveData")}</div>`}function fs(s){let t=s.legalDoc||"privacy";return`
    <div class="modal-head"><div class="modal-title">${t==="privacy"?a("privacyPolicy"):t==="terms"?a("termsOfUse"):t==="licenses"?a("licenses"):t==="legal"?a("legalNotice"):a("about")}</div><button class="icon-btn ghost" data-act="close-modal">${l("close",18)}</button></div>
    <div class="modal-text">${Ma(t,s)}</div>`}function Ma(s,t){let e="2026-12-12";return s==="privacy"?`
      <p><strong>${a("privacyPolicy")}</strong> \xB7 ${e}</p>
      <p>Rutivo es una aplicaci\xF3n de c\xF3digo abierto, sin \xE1nimo de lucro y sin publicidad. No hay cuentas ni datos personales.</p>
      <h3>Qu\xE9 datos se tratan</h3>
      <ul>
        <li><strong>Ubicaci\xF3n:</strong> se usa en el dispositivo para mostrarte en el mapa, calcular rutas y guiarte. Solo se env\xEDa a los servicios de rutas si t\xFA pulsas "Planificar" (como parada de origen), y se env\xEDa en el \xE1rea visible a los feeds de veh\xEDculos para filtrar. No se guarda historial de ubicaci\xF3n en ning\xFAn servidor.</li>
        <li><strong>B\xFAsquedas y favoritos:</strong> se guardan en el almacenamiento local del tel\xE9fono. Puedes borrarlos desde Perfil.</li>
        <li><strong>Sin datos personales:</strong> la app no pide nombre, correo ni contrase\xF1a, y no hay formularios de alta.</li>
        <li><strong>Sin anal\xEDtica de terceros:</strong> no hay SDK de anal\xEDtica, ni publicidad, ni rastreadores, ni identificadores publicitarios.</li>
        <li><strong>Conteos an\xF3nimos de uso:</strong> una vez al d\xEDa la app puede enviar solo n\xFAmeros agregados por ciudad y d\xEDa (aperturas, salidas consultadas, rutas iniciadas e incidencias vistas) para mostrar a ayuntamientos y operadores que Rutivo se usa. No se env\xEDa qui\xE9n eres, ni tu ubicaci\xF3n, ni tus rutas, ni ning\xFAn identificador. Puedes desactivarlo en Perfil \u2192 Privacidad \u2192 Conteos an\xF3nimos de uso; al desactivarlo se descartan los conteos pendientes.</li>
      </ul>
      <h3>Servicios de terceros</h3>
      <p>Al usar el mapa, la b\xFAsqueda o las rutas se realizan peticiones directas a: OpenFreeMap/OpenStreetMap (teselas), Transitous/MOTIS (rutas y salidas), Photon (direcciones), Overpass (paradas) y los feeds de veh\xEDculos indicados en la app. Estos servicios reciben tu IP y la consulta. Consulta sus pol\xEDticas para m\xE1s informaci\xF3n.</p>
      <h3>Permisos</h3>
      <p>Ubicaci\xF3n mientras se usa la app. Durante la navegaci\xF3n, un servicio en primer plano con notificaci\xF3n visible mantiene las indicaciones y el aviso de bajada con la pantalla apagada. La app no pide ubicaci\xF3n en segundo plano. Puedes revocar los permisos en Ajustes de Android.</p>
      <h3>Derechos</h3>
      <p>Tus datos personales est\xE1n solo en tu dispositivo: puedes eliminarlos desde Perfil \u2192 Borrar datos, o desinstalando la app. Los conteos agregados ya enviados son n\xFAmeros por ciudad y d\xEDa, sin forma de relacionarlos contigo.</p>
      ${h.privacyUrl?`<p><a class="btn ghost block mt-16" href="${h.privacyUrl}" target="_blank" rel="noopener">${a("privacyPolicy")} \xB7 rutivo.eu</a></p>`:""}
      <p>Contacto: <a href="mailto:${h.contact}">${h.contact}</a></p>`:s==="terms"?`
      <p><strong>${a("termsOfUse")}</strong> \xB7 ${e}</p>
      <p>Rutivo se ofrece "tal cual", sin garant\xEDas, como proyecto sin \xE1nimo de lucro. Los horarios, rutas y posiciones provienen de terceros y pueden contener errores o retrasos. No sustituye a la informaci\xF3n oficial del operador.</p>
      <p>No uses la navegaci\xF3n mientras conduces. Respeta las normas de tu operador y las tarifas oficiales.</p>
      <p>Los datos se ofrecen bajo las licencias de cada fuente (ver Licencias y atribuciones). El c\xF3digo es software libre bajo GPL-3.0-or-later; puedes copiarlo, modificarlo y redistribuirlo manteniendo la misma licencia.</p>
      <p>No hay publicidad ni compra dentro de la app. No se recopilan datos personales; solo conteos agregados an\xF3nimos por ciudad y d\xEDa, desactivables en Perfil \u2192 Privacidad.</p>`:s==="legal"?`
      <p><strong>${a("legalNotice")}</strong> \xB7 ${e}</p>
      <p>${n(a("legalMarksBody"))}</p>
      <p>Contacto: <a href="mailto:${h.contact}">${h.contact}</a></p>`:s==="licenses"?`
      <p><strong>${a("licenses")}</strong></p>
      <h3>Mapa</h3>
      <p>\xA9 OpenStreetMap contributors (ODbL). Teselas: OpenFreeMap, esquema OpenMapTiles (CC-BY 4.0), estilos Liberty/Bright/Positron/Dark.</p>
      <h3>Rutas y salidas</h3>
      <p>Transitous \xB7 MOTIS 2 (AGPL-3.0). Datos GTFS de las agencias participantes, cada una con su licencia.</p>
      <h3>Direcciones</h3>
      <p>Photon (Komoot) sobre datos de OpenStreetMap.</p>
      <h3>Paradas</h3>
      <p>OpenStreetMap v\xEDa Overpass API (ODbL).</p>
      <h3>Veh\xEDculos en directo</h3>
      ${L.map(i=>`<p><strong>${n(i.label)}</strong><br/>${n(i.attribution)} \xB7 ${n(i.license)}</p>`).join("")}
      <h3>Software</h3>
      <p>MapLibre GL JS (BSD-3-Clause) \xB7 Inter (OFL-1.1) \xB7 resto de dependencias con licencias permisivas. C\xF3digo de Rutivo: GPL-3.0-or-later.</p>`:`
    <p><strong>${h.name} v${h.version}</strong> \xB7 ${h.build}</p>
    <p>${a("appIntro")}</p>
    <h3>${a("noAds")}</h3>
    <p>${a("madeWith")}</p>
    <h3>${a("coverage")}</h3>
    <p>Rutas, salidas en tiempo real y direcciones: global (MOTIS/Transitous). Veh\xEDculos en directo: ${L.map(i=>i.label.split("\xB7")[1].trim()).join(", ")}.</p>
    <h3>Legal</h3>
    <p>Software libre GPL-3.0-or-later. Datos bajo licencias abiertas. Sin publicidad.</p>`}function ks(s){let t=s.pickedPlace||{},e=s.pickedPlaceName||"";return`
    <div class="modal-head">
      <div class="modal-title">${a("placeMarked")}</div>
      <button class="icon-btn ghost" data-act="close-modal">${l("close",18)}</button>
    </div>
    <div class="card tight">
      <div class="row gap-8" style="min-width:0">
        <span class="list-icon">${l("pin",18)}</span>
        <div class="grow" style="min-width:0">
          <div class="small truncate" style="font-weight:620">${n(e||a("markedPoint"))}</div>
          <div class="tiny muted">${t.lat!=null?`${Number(t.lat).toFixed(5)}, ${Number(t.lon).toFixed(5)}`:""}</div>
        </div>
      </div>
    </div>
    <div class="col gap-8 mt-12">
      <button class="btn primary block" data-act="place-route">${l("route",17)} ${a("goHere")}</button>
      <button class="btn block" data-act="place-fav">${l("star",17)} ${a("saveAsFavorite")}</button>
    </div>
    <div class="tiny muted center mt-12">${a("longPressHint")}</div>`}function Ss(s){let t=s.tripAlertDraft||{},e=Number(t.leadMinutes)||3,i=t.boarding||{};return`
    <div class="modal-head">
      <div class="modal-title">${a("addTripAlert")}</div>
      <button class="icon-btn ghost" data-act="close-modal">${l("close",18)}</button>
    </div>
    <div class="card tight">
      <div class="row-between"><span class="small muted">${a("boardingStop")}</span><span class="small truncate" style="max-width:60%;text-align:right">${n(i.name||"")}</span></div>
      <div class="row-between mt-8"><span class="small muted">${a("departureTime")}</span><span class="small">${t.departAt?g(t.departAt,s.lang):"\u2013"}</span></div>
      <div class="row-between mt-8"><span class="small muted">${a("walkTimeToStop")}</span><span class="small">${t.walkMinutes!=null?a("walkMinutes",{n:t.walkMinutes}):"\u2013"}</span></div>
    </div>
    <div class="h3 mt-16">${a("minutesBefore")}</div>
    <div class="row gap-6 mt-8 wrap">
      ${la.map(d=>`
        <button class="mode-chip ${e===d?"active":""}" data-act="trip-alert-lead" data-min="${d}">${d} min</button>`).join("")}
    </div>
    <div class="tiny muted mt-8" style="display:flex;gap:6px;align-items:flex-start">${l("info",12)}<span>${a("tripAlertsHelp")}</span></div>
    <div class="modal-actions">
      <button class="btn" data-act="close-modal">${a("cancel")}</button>
      <button class="btn primary" data-act="trip-alert-save">${l("bell",16)} ${a("saveAlert")}</button>
    </div>`}function Ms(s){return`
    <div class="modal-head"><div class="modal-title">${n(s.modal.title||"")}</div><button class="icon-btn ghost" data-act="close-modal">${l("close",18)}</button></div>
    <div class="modal-text">${n(s.modal.body||"")}</div>
    <div class="modal-actions">
      <button class="btn" data-act="close-modal">${a("cancel")}</button>
      <button class="btn primary" data-act="${s.modal.action||"noop"}">${n(s.modal.confirm||a("yes"))}</button>
    </div>`}function As(s,t){if(!s.active)return"";let e=s.step||{},i=s.distanceToStep!=null?b(s.distanceToStep,t.lang):"",d=e.type==="board"?ia[e.mode]||"bus":e.type==="alight"||e.type==="arrive"?"flag":e.direction==="TURN_LEFT"||e.direction==="SLIGHTLY_LEFT"?"turnLeft":e.direction==="TURN_RIGHT"||e.direction==="SLIGHTLY_RIGHT"?"turnRight":e.direction==="UTURN_LEFT"||e.direction==="UTURN_RIGHT"?"uturn":"arrowUp",p=s.itinerary?s.itinerary.duration:1,o=Math.max(0,Math.min(100,100-s.remainingDuration/Math.max(1,p)*100)),c=!!s.estimated,u=e.type==="board"?`${a("takeLine")} ${n(e.line||"")}`:e.type==="alight"?`${a("getOffAt")} ${n(e.stopName||"")}`:e.type==="arrive"?a("arrived"):Aa(e,t);return`
    <div class="nav-top">
      <div class="nav-instruction ${c?"estimated":""}">
        <div class="nav-icon ${c?"estimated":""}">${l(c?"nav":d,24)}</div>
        <div class="grow">
          <div class="nav-inst-text">${u}</div>
          ${t.navRecalculating?`<div class="nav-inst-sub accent-link">${l("refresh",11)} ${a("recalculating")}</div>`:""}
          <div class="nav-inst-sub">
            ${c?`<span class="nav-est-pill">${a("estimatedBadge")}</span>`:""}
            ${i?`${i} \xB7 `:""}${e.type==="board"?`${a("platform")} ${n(e.track||"\u2014")}`:e.type==="alight"?e.endTime?g(e.endTime,t.lang):"":s.position?t.gpsWeak?a("weakGps"):a("following"):a("acquireGps")}
          </div>
        </div>
        <button class="icon-btn ghost" data-act="nav-end" aria-label="${a("endNav")}">${l("close",18)}</button>
      </div>
    </div>
    <button class="icon-btn" id="nav-reroute" data-act="nav-reroute" aria-label="${a("reroute")}">${l("refresh",20)}</button>
    <button class="icon-btn" id="nav-recenter" data-act="nav-recenter" aria-label="${a("recenter")}">${l("locate",20)}</button>
    <div class="nav-bottom">
      <div class="nav-timeline"><i style="width:${o}%"></i></div>
      <div class="nav-card">
        <div class="grow">
          <div class="nav-eta">${s.eta?g(s.eta,t.lang):"--:--"}</div>
          <div class="nav-meta">${a("arrivesAt")} \xB7 ${k(Math.max(0,s.remainingDuration),t.lang)} \xB7 ${b(Math.max(0,s.remainingDistance),t.lang)}</div>
          ${c?`<div class="tiny warn-text" style="margin-top:3px">${a("estimatedNote")}</div>`:""}
          ${s.nextStop?`<div class="tiny accent-link" style="margin-top:3px">${l("flag",11)} ${a("getOffAt")} ${n(s.nextStop.name||"")}${s.nextStop.distance?` \xB7 ${b(s.nextStop.distance,t.lang)}`:""}</div>`:""}
        </div>
        <button class="btn sm" data-act="share-trip" aria-label="${a("shareTrip")}">${l("share",15)} ${a("shareTrip")}</button>
        <button class="btn sm danger" data-act="nav-end">${a("endNav")}</button>
      </div>
    </div>`}function Aa(s,t){if(s.type==="walk"||s.type==="bike"||s.type==="car"){let e=null;try{e=JSON.parse(s.text)}catch{e=null}return e?`${a(e.dir||"continueStraight")}${e.street?` \xB7 ${n(e.street)}`:""}${e.to?` ${a("towards")} ${n(e.to)}`:""}`:n(J(s.text,{t:a,fallback:a("walk")}))}return a("navigation")}function Ta(s,t){return s?s.kind==="cancelled"?t("flightAlertCancelledBody"):s.kind==="delay"?`+${s.minutes||0} min`:s.kind==="gate"?`${t("gate")} ${s.gate||""}`:s.kind==="boarding"?t("flBoarding"):s.kind==="diverted"?t("flDiverted"):"":""}function Ts(s){let t=s.weather&&s.weather.data,e=!!s.weather&&s.weather.loading,i=t?t.kind:"partly",d=I(t?t.temp:null,s.tempUnit),p=s.position?a("myLocation"):M(s.region.name),o=(t&&t.nextHours?t.nextHours:[]).slice(0,6),c=m=>Number.isFinite(Number(m))?`${Math.round(Number(m))}`:"\u2013",u=s.air&&s.air.data,v=u?sa(u.aqi):null;return`
    <div class="modal-head">
      <div class="modal-title">${a("weather")}</div>
      <button class="icon-btn ghost" data-act="close-modal" aria-label="${a("close")}">${l("close",18)}</button>
    </div>

    <div class="weather-hero">
      <div class="weather-hero-art">${U(i,66)}</div>
      <div class="grow" style="min-width:0">
        <div class="weather-temp">${d}</div>
        <div class="small" style="font-weight:620">${t?a(aa(i)):a("weatherUnavailable")}</div>
        <div class="tiny muted truncate">${n(p)}${t&&t.stale?` \xB7 ${a("offline")}`:""}</div>
      </div>
    </div>

    ${t?`
      <div class="stats-grid mt-12">
        <div class="stat">
          <span class="tiny muted">${a("feelsLike")}</span>
          <strong>${I(t.feels,s.tempUnit)}</strong>
        </div>
        <div class="stat">
          <span class="tiny muted">${a("humidity")}</span>
          <strong>${c(t.humidity)}%</strong>
        </div>
        <div class="stat">
          <span class="tiny muted">${a("wind")}</span>
          <strong>${c(t.wind)} km/h</strong>
        </div>
        <div class="stat">
          <span class="tiny muted">${a("today")}</span>
          <strong>${I(t.max,s.tempUnit)} <span class="muted fs-12">/ ${I(t.min,s.tempUnit)}</span></strong>
        </div>
      </div>

      ${o.length?`
        <div class="h3 mt-16">${a("nextHours")}</div>
        <div class="wx-hours">
          ${o.map(m=>`
            <div class="wx-hour">
              <span class="tiny muted">${g(m.time,s.lang)}</span>
              ${U(Ia(m),26)}
              <span class="small" style="font-weight:640">${I(m.temp,s.tempUnit)}</span>
            </div>`).join("")}
        </div>`:""}

      <div class="card tight mt-12">
        <div class="row-between">
          <span class="small muted">${a("airQuality")}</span>
          ${u&&u.aqi!=null?`<span class="aqi-badge" style="--aqi:${v.color}">${Math.round(u.aqi)} \xB7 ${a(v.labelKey)}</span>`:`<span class="tiny muted">${s.air&&s.air.loading?a("loading"):"\u2013"}</span>`}
        </div>
        ${u&&u.aqi!=null?`
          <div class="aqi-bar mt-8"><i style="width:${Math.min(100,Math.max(4,u.aqi))}%;background:${v.color}"></i></div>
          <div class="row wrap gap-8 mt-8">
            <span class="aqi-pill">PM2.5 \xB7 ${c(u.pm25)}</span>
            <span class="aqi-pill">PM10 \xB7 ${c(u.pm10)}</span>
            <span class="aqi-pill">O\u2083 \xB7 ${c(u.ozone)}</span>
            <span class="aqi-pill">NO\u2082 \xB7 ${c(u.no2)}</span>
          </div>
          <div class="tiny muted mt-6">\xB5g/m\xB3 \xB7 ${a("airQuality")} europea</div>`:""}
      </div>

      <div class="tiny muted mt-12 row gap-6">${l("info",12)}<span>Open-Meteo \xB7 ${g(new Date(t.at).toISOString(),s.lang)}</span></div>
    `:`
      <div class="empty small mt-12">${e?a("loading"):a("weatherUnavailable")}</div>
    `}

    <div class="modal-actions">
      <button class="btn" data-act="weather-refresh">${l("refresh",16)} ${a("refresh")}</button>
      <button class="btn primary" data-act="close-modal">${a("close")}</button>
    </div>`}function Ia(s){return Z(s.code,s.isDay!==!1)}function Is(s){let t=s.aircraft||[],e=new Map;t.forEach(o=>{let c=o.airlineCode||o.airlineIata||o.airlineIcao;if(!c)return;let u=e.get(c)||{code:c,name:o.airlineName||c,iata:o.airlineIata||"",icao:o.airlineIcao||"",count:0};u.count+=1,e.set(c,u)});let i=[...e.values()].sort((o,c)=>c.count-o.count),d=new Set(s.airlineFilter||[]),p=s.airlineFilter&&s.airlineFilter.length?t.filter(o=>d.has(o.airlineCode||o.airlineIata||o.airlineIcao)).length:t.length;return`
    <div class="modal-head">
      <div class="modal-title">${a("airlines")}</div>
      <button class="icon-btn ghost" data-act="close-modal" aria-label="${a("close")}">${l("close",18)}</button>
    </div>
    <div class="tiny muted">${a("airlineFilter")} \xB7 ${p}/${t.length}</div>
    <div class="airline-filter-list mt-10">
      <button class="airline-filter-row ${d.size?"":"active"}" data-act="airline-clear">
        <span class="airline-logo-fallback all" aria-hidden="true">\u2708</span>
        <span class="grow small" style="font-weight:600">${a("allAirlines")}</span>
        <span class="tiny muted">${t.length}</span>
      </button>
      ${i.length?i.map(o=>`
        <button class="airline-filter-row ${d.has(o.code)?"active":""}" data-act="airline-toggle" data-code="${n(o.code)}">
          ${o.iata||o.icao?F(o.iata,o.icao,30,"airline-logo-sm"):`<span class="airline-logo-fallback">${n(o.code.slice(0,2))}</span>`}
          <span class="grow col" style="align-items:flex-start;gap:2px;min-width:0">
            <span class="truncate small" style="font-weight:600">${n(o.name)}</span>
            <span class="tiny muted">${n(o.code)} \xB7 ${o.count}</span>
          </span>
          ${d.has(o.code)?`<span class="filter-check">${l("check",15)}</span>`:""}
        </button>`).join(""):`<div class="empty small">${a("noAirlines")}</div>`}
    </div>
    <div class="modal-actions">
      <button class="btn" data-act="airline-clear">${a("allAirlines")}</button>
      <button class="btn primary" data-act="close-modal">${a("close")}</button>
    </div>`}function Ds(s){let t=s.lineSel||{},e=`
    <div class="modal-head">
      <div class="row gap-10 grow">
        ${f(t.mode||"bus",36)}
        <div class="grow" style="min-width:0">
          <div class="modal-title truncate row gap-8">
            ${t.line?D(t.line,t.color,{large:!0}):""}
            <span class="truncate">${n(t.headsign||a("line"))}</span>
          </div>
          <div class="tiny muted truncate">${n(a("fullRoute"))}${t.stops&&t.stops.length?` \xB7 ${t.stops.length} ${a("stops")}`:""}</div>
        </div>
      </div>
      <button class="icon-btn ghost" data-act="close-modal">${l("close",18)}</button>
    </div>`;if(t.loading)return`${e}<div class="mt-12">${x(4)}</div>`;if(t.error){let o=t.error==="noTrip"?a("noStops"):a("routeError");return`${e}<div class="empty small mt-12" style="padding:18px 4px">${n(o)}</div>`}let i=t.stops||[],d=t.origin||i[0]||null,p=t.destination||(i.length>1?i[i.length-1]:null);return`${e}
    <div class="card tight mt-12">
      <div class="row-between">
        <span class="col" style="align-items:flex-start">
          <span class="tiny muted">${a("departureLabel")}</span>
          <span class="small" style="font-weight:600">${n(d&&d.name?d.name:t.fromName||"\u2014")}</span>
        </span>
        <span class="itin-time">${d&&d.time?g(d.time,s.lang):"--:--"}</span>
      </div>
      <div class="row-between mt-8">
        <span class="col" style="align-items:flex-start">
          <span class="tiny muted">${a("arrivesAt")}</span>
          <span class="small" style="font-weight:600">${n(p&&p.name?p.name:t.toName||"\u2014")}</span>
        </span>
        <span class="itin-time">${p&&p.time?g(p.time,s.lang):"--:--"}</span>
      </div>
    </div>
    ${i.length?`<div class="h2 mt-16">${a("stops")}</div>
    <div class="mt-8">
      ${i.map((o,c)=>`
        <div class="row gap-10" style="padding:7px 0;border-bottom:1px solid rgba(255,255,255,0.06)">
          <span class="leg-dot" style="--rail-color:${c===0||c===i.length-1?"#22d3ee":"#64748b"}"></span>
          <span class="grow small truncate">${n(o.name||"")}</span>
          <span class="tiny muted">${o.time?g(o.time,s.lang):""}</span>
        </div>`).join("")}
    </div>`:""}
    <div class="tiny muted center mt-16">${a("dataBy")}: MOTIS \xB7 OpenStreetMap</div>`}function xs(s){let t=s.aircraftSel||{},e=s.aircraftInfo||{},i=e.data||{},d=String(t.callsign||t.hex||a("aircraft")).trim(),p=t.altitudeM!=null?t.altitudeM:Math.round((Number(t.altitude)||0)*.3048),o=t.altitudeFt!=null?t.altitudeFt:Math.round(Number(t.altitude)||0),c=t.speedKmh!=null?t.speedKmh:Math.round((Number(t.speed)||0)*1.852),u=t.speedKt!=null?t.speedKt:Math.round(Number(t.speed)||0),v=Number.isFinite(Number(t.bearing))?Math.round((Number(t.bearing)%360+360)%360):null,m=v!=null?ra(v):"",r=i.airline||"",y={adsbdb:"adsbdb.com",hexdb:"hexdb.io","adsb.lol":"adsb.lol",openflights:"OpenFlights"}[i.airlineSource]||"",w=i.origin||null,$=i.destination||null,S=N=>{if(!N)return"";let P=N.iata||N.icao||"",H=N.city||N.name||"";return H&&H!==P?`${P} \xB7 ${H}`:P},q=w&&$?`${n(S(w))} \u2192 ${n(S($))}`:"";return`
    <div class="modal-head">
      <div class="modal-title" style="display:flex;align-items:center;gap:8px;min-width:0">
        <span style="display:grid;place-items:center;width:30px;height:30px;border-radius:10px;background:rgba(255,122,0,.16);color:#ff8a00;flex:none">${l("plane",18)}</span>
        <span class="truncate">${n(d)}</span>
      </div>
      <button class="icon-btn ghost" data-act="close-modal" aria-label="${a("close")}">${l("close",18)}</button>
    </div>

    <div class="card tight">
      <div class="row gap-8" style="align-items:center;min-width:0">
        ${i.airlineIata||i.airlineIcao?F(i.airlineIata||"",i.airlineIcao||"",42,"airline-logo-lg"):`<span class="airline-mono">${n((r||d).slice(0,2).toUpperCase())}</span>`}
        <div class="grow" style="min-width:0">
          <div class="row-between gap-8">
            <div class="small truncate" style="font-weight:640">${n(r||(e.loading?a("loading"):a("noAirline")))}</div>
            ${r?`<span class="pill cyan" style="flex:none">${a("estimated")}</span>`:""}
          </div>
          <div class="tiny muted mt-4">${a("estimatedAirline")}${y?` \xB7 ${n(y)}`:""}</div>
        </div>
      </div>
      ${q?`
        <div class="row gap-8 mt-10" style="align-items:center">
          <span class="tiny muted">${a("route")}</span>
          <span class="small grow truncate" style="text-align:right;font-weight:560">${q}</span>
        </div>`:""}
    </div>

    <div class="stats-grid mt-12">
      <div class="stat">
        <span class="tiny muted">${a("altitude")}</span>
        <strong>${p.toLocaleString(s.lang||"es")} m</strong>
        <small>${o.toLocaleString(s.lang||"es")} ft</small>
      </div>
      <div class="stat">
        <span class="tiny muted">${a("speed")}</span>
        <strong>${c.toLocaleString(s.lang||"es")} km/h</strong>
        <small>${u.toLocaleString(s.lang||"es")} kt</small>
      </div>
      <div class="stat">
        <span class="tiny muted">${a("heading")}</span>
        <strong>${v!=null?`${v}\xB0`:"\u2013"}</strong>
        <small>${m||"\u2013"}</small>
      </div>
      <div class="stat">
        <span class="tiny muted">${a("dataSource")}</span>
        <strong class="fs-12">${n(t.provider||"ADS-B")}</strong>
        <small>${t.verticalRate?`${t.verticalRate>0?"\u2191":"\u2193"} ${Math.abs(Math.round(t.verticalRate))} ft/min`:a("aircraftLive")}</small>
      </div>
    </div>

    <div class="card tight mt-12">
      <div class="row-between"><span class="small muted">${a("model")}</span><span class="small truncate" style="max-width:62%;text-align:right">${n(i.model||t.model||"\u2013")}</span></div>
      <div class="row-between mt-8"><span class="small muted">${a("tailNumber")}</span><span class="small">${n(i.registration||"\u2013")}</span></div>
      <div class="row-between mt-8"><span class="small muted">Hex</span><span class="small">${n(String(t.hex||"\u2013").toUpperCase())}</span></div>
      ${i.owner&&i.owner!==r?`<div class="row-between mt-8"><span class="small muted">${a("airline")}</span><span class="small truncate" style="max-width:62%;text-align:right">${n(i.owner)}</span></div>`:""}
    </div>

    ${e.loading&&!(i.airline||i.model||i.registration)?`<div class="tiny muted center mt-12">${l("refresh",13)} ${a("loading")}</div>`:""}
    ${e.error?`<div class="tiny muted center mt-12">${a("error")} \xB7 ${a("retry")}</div>`:""}

    <div class="modal-actions">
      <button class="btn" data-act="aircraft-refresh">${l("refresh",16)} ${a("refresh")}</button>
      <button class="btn primary" data-act="close-modal">${a("close")}</button>
    </div>`}function Da(s){let t=s.airportDaily||[];if(s.airportDailyError&&!t.length)return`<div class="card error mt-12 row gap-8">${l("alert",18)}<div class="small">${a("flDailyError")}</div></div>
      <button class="btn block mt-8" data-act="airport-daily-retry">${l("refresh",16)} ${a("retry")}</button>`;if(!t.length)return`<div class="empty small" style="padding:18px 4px">${s.airportDailyLoading?a("loading"):a("flDailyEmpty")}</div>`;let e=ca(t,s.airportDailyQuery||""),i=Math.max(20,s.airportDailyShown||80),p=e.slice(0,i).map(o=>`
        <button class="list-item" data-act="airport-daily-dest" data-iata="${n(o.iata)}" style="padding:9px 0;background:none;border:0;width:100%;text-align:left">
          <span class="mode-badge" style="--mode-color:#38bdf8;width:28px;height:28px;border-radius:9px">${l("plane",15)}</span>
          <span class="grow col" style="align-items:flex-start;min-width:0">
            <span class="small truncate" style="font-weight:600">${n(o.city||o.name||o.iata)} <span class="muted">(${n(o.iata)})</span></span>
            <span class="tiny muted truncate">${n((o.airlines||[]).slice(0,4).join(" \xB7 "))}${o.minutes?` \xB7 ${a("flTypical")} ${k(o.minutes*60,s.lang)}`:""}</span>
            ${o.live?`<span class="tiny success-text truncate">${n(o.live.number||"")} \xB7 ${g(o.live.revised||o.live.scheduled,s.lang)} \xB7 ${n(a($a(o.live.status)))}</span>`:o.typical?`<span class="tiny muted truncate">${a("flUsualTime",{time:g(new Date(new Date().setHours(Math.floor(o.typical.minutes/60),o.typical.minutes%60,0,0)).toISOString(),s.lang)})}</span>`:`<span class="tiny muted truncate">${a("flDailyEstimate")}</span>`}
          </span>
          ${o.live?`<span class="pill green">${a("flLiveToday")}</span>`:`<span class="pill">${a("routeHere")}</span>`}
        </button>`).join("");return`<div class="tiny muted mt-8">${a("flDailyCount",{n:e.length})}</div>${p}
    ${e.length>i?`<button class="btn block mt-8" data-act="airport-daily-more">${a("flDailyMore")} (${e.length-i})</button>`:""}`}function Ns(s){let t=s.airportSel||{},e=s.airportBoard||{},i=s.airportTab||"departures",d=s.airportFlights||[],p=!0,o=e.history||{departures:[],arrivals:[]},c=i==="arrivals"?s.airportSchedArrivals||[]:s.airportSchedDepartures||[],u=c.length?c:i==="arrivals"?e.arrivals||[]:e.departures||[],v=r=>`<span class="pill ${r.status==="cancelled"?"pink":["delayed","diverted"].includes(r.status)?"amber":["departed","arrived"].includes(r.status)?"green":r.status==="boarding"?"cyan":""}">${n(a($a(r.status)))}</span>`,m=r=>`
    <div class="list-item flight-row" style="padding:9px 0">
      <div class="flight-time">
        <b>${r.scheduled?g(r.scheduled,s.lang):"\u2014"}</b>
        ${r.revised&&r.scheduled&&r.revised!==r.scheduled?`<span class="tiny ${r.delayMin?"danger-text":"muted"}">${g(r.revised,s.lang)}</span>`:r.estimated&&r.scheduled?'<span class="tiny muted">\u2248</span>':""}
      </div>
      ${r.airlineIata||r.airlineIcao?F(r.airlineIata||"",r.airlineIcao||"",24,"airline-logo-xs"):""}
      <div class="grow" style="min-width:0">
        <div class="small truncate"><b>${n(r.number||"\u2014")}</b> <span class="muted">\xB7 ${n(r.airline||"")}</span></div>
        <div class="tiny muted truncate">${(r.kind||i)==="arrivals"?a("from"):a("to")} ${n(r.airportCity||r.airportName||r.airportIata||"")}${r.airportIata?` (${n(r.airportIata)})`:""}</div>
        <div class="tiny muted">${r.terminal?`${a("terminal")} ${n(r.terminal)}`:""}${r.gate?` \xB7 ${a("gate")} ${n(r.gate)}`:""}${r.aircraft?` \xB7 ${n(r.aircraft)}`:""}</div>
      </div>
      <div class="col" style="align-items:flex-end;gap:4px">${v(r)}${r.delayMin?`<span class="pill ${r.delayMin>=45?"pink":"amber"}">+${r.delayMin} min</span>`:""}</div>
    </div>`;return`
    <div class="modal-head">
      <div class="row gap-10 grow">
        <span class="mode-badge" style="--mode-color:#38bdf8;width:36px;height:36px;border-radius:12px">${l("plane",20)}</span>
        <div class="grow" style="min-width:0">
          <div class="modal-title truncate">${n(t.iata||"")} \xB7 ${n(t.name||a("airport"))}</div>
          <div class="tiny muted truncate">${n(t.city||"")}${t.lat!=null?` \xB7 ${Number(t.lat).toFixed(3)}, ${Number(t.lon).toFixed(3)}`:""}</div>
        </div>
      </div>
      <button class="icon-btn ghost ${(s.watchedAirports||[]).some(r=>r.iata===t.iata&&r.watched)?"accent":""}" data-act="${(s.watchedAirports||[]).some(r=>r.iata===t.iata&&r.watched)?"airport-unwatch":"airport-watch"}" aria-label="${a("flightAlerts")}">
        ${l((s.watchedAirports||[]).some(r=>r.iata===t.iata&&r.watched)?"bell":"bellOff",18)}
      </button>
      <button class="icon-btn ghost ${(s.watchedAirports||[]).some(r=>r.iata===t.iata&&r.saved)?"accent":""}" data-act="airport-save" aria-label="${a("savedAirport")}">
        ${l("star",18)}
      </button>
      <button class="icon-btn ghost" data-act="close-modal">${l("close",18)}</button>
    </div>
    <button class="btn sm primary block mt-8" data-act="airport-route-full">${l("route",16)} ${a("fullRoute")} \xB7 ${n(t.iata||"")}</button>
    <div class="row gap-8 mt-8">
      <button class="btn sm grow" data-act="airport-route">${l("route",16)} ${a("routeHere")}</button>
      <button class="btn sm grow" data-act="airport-zoom">${l("locate",16)} ${a("tabMap")}</button>
      <button class="btn sm" data-act="airport-refresh" aria-label="${a("refresh")}">${l("refresh",16)}</button>
    </div>
    <div class="tiny ${(s.watchedAirports||[]).some(r=>r.iata===t.iata&&r.watched)?"success-text":"muted"} mt-8 row gap-6">
      ${l((s.watchedAirports||[]).some(r=>r.iata===t.iata&&r.watched)?"bell":"bellOff",13)}
      <span>${(s.watchedAirports||[]).some(r=>r.iata===t.iata&&r.watched)?a("airportWatching"):a("airportWatchHint")}</span>
    </div>
    <div class="segmented mt-12">
      ${[["departures",a("flDepartures"),"arrowUp"],["daily",a("flDaily"),"calendar"],["arrivals",a("flArrivals"),"arrowDown"],["history",a("flHistory"),"clock"],["connections",a("connections"),"bus"],["live",a("flLive"),"plane"]].map(([r,y,w])=>`
        <button class="segment ${i===r?"active":""}" data-act="airport-tab" data-tab="${r}">${l(w,14)} ${y}</button>`).join("")}
    </div>
    ${!p&&i!=="live"?`<div class="tiny muted mt-8" style="display:flex;gap:6px;align-items:flex-start">${l("info",12)}<span>${a("publicBoardNote")}</span></div>`:""}
    ${i==="daily"?`
      <div class="tiny muted mt-8">${a("flDailyNote")}</div>
      <div class="field mt-8">${l("search",16)}<input id="airport-daily-search" type="search" inputmode="search" autocomplete="off"
        placeholder="${n(a("flDailySearch"))}" value="${n(s.airportDailyQuery||"")}" aria-label="${n(a("flDailySearch"))}" /></div>
      <div id="airport-daily-list">${Da(s)}</div>
      <div class="tiny muted mt-12 row gap-6">${l("info",13)}<span>VRS Standing Data \xB7 CC0 \xB7 ADS-B</span></div>
    `:i==="history"?`
      <div class="tiny muted mt-8">${a("flHistoryNote")}</div>
      ${o.departures.length||o.arrivals.length?`
        ${o.departures.length?`<div class="sheet-h mt-8">${a("flDepartures")}</div>${o.departures.slice(0,30).map(m).join("")}`:""}
        ${o.arrivals.length?`<div class="sheet-h mt-8">${a("flArrivals")}</div>${o.arrivals.slice(0,30).map(m).join("")}`:""}
      `:`<div class="empty small" style="padding:18px 4px">${a("flHistoryEmpty")}</div>`}
    `:i==="connections"?(()=>{let r=s.airportStops||[],y=s.airportStopsLoading,w=`<div class="tiny muted mt-8">${a("stopsNearby")}</div>`;return r.length?`${w}${r.map(($,S)=>`
        <button class="list-item" data-act="airport-stop" data-idx="${S}" style="padding:9px 0;background:none;border:0;width:100%;text-align:left">
          ${$.mode==="metro"?f("metro",28):f($.mode||"bus",28)}
          <span class="grow col" style="align-items:flex-start;min-width:0">
            <span class="small truncate" style="font-weight:600">${n($.name||"")}</span>
            <span class="tiny muted truncate">${A($.mode||"bus")}${$.code?` \xB7 ${n($.code)}`:""}${$.operator?` \xB7 ${n($.operator)}`:""}</span>
          </span>
          <span class="pill">${b($.distance||0)}</span>
        </button>`).join("")}
      <div class="tiny muted mt-12 row gap-6">${l("info",13)}<span>${a("departures")} \xB7 ${a("routes")}</span></div>`:`${w}<div class="empty small" style="padding:18px 4px">${y?a("loading"):a("noStops")}</div>`})():i==="live"?`
      <div class="tiny muted mt-8 mb-8">${a("liveFlightsHelp")}</div>
      ${d.length?d.map(r=>`
        <div class="list-item" style="padding:8px 0">
          <span class="mode-badge" style="--mode-color:#38bdf8;width:28px;height:28px;border-radius:9px">${l("plane",15)}</span>
          <span class="grow col" style="align-items:flex-start">
            <span class="small" style="font-weight:600">${n(r.callsign||r.hex||"\u2014")}</span>
            <span class="tiny muted">${n(r.model||a("aircraft"))} \xB7 ${Math.round(r.altitudeM!=null?r.altitudeM:(r.altitude||0)*.3048)} m \xB7 ${Math.round(r.speedKmh!=null?r.speedKmh:(r.speed||0)*1.852)} km/h</span>
          </span>
          <span class="pill">${b(r.distance)}</span>
        </div>`).join(""):`<div class="empty small" style="padding:14px 4px">${s.aircraftLoading?a("loadingFlights"):a("noFlights")}</div>`}
      <div class="tiny muted mt-12 row gap-6">${l("info",13)}<span>ADS-B \xB7 adsb.lol</span></div>
    `:u.length?`
      <div class="tiny muted mt-8">${e.loading?a("flBoardUpdating"):`${a("flightBoardUpdated")} ${g(new Date(e.at||Date.now()).toISOString(),s.lang)}`} \xB7 ${e.source==="opensky"?"OpenSky":"adsb.lol \xB7 ADS-B"}</div>
      ${u.slice(0,40).map(m).join("")}
    `:e.loading?`<div class="tiny muted mt-8">${a("flBoardUpdating")}</div><div class="mt-12">${x(4)}</div>`:e.error?`
      <div class="card error mt-12 row gap-8">${l("alert",18)}<div class="small">${a("flightBoardError")}<br/><span class="tiny muted">${n(String(e.error).slice(0,120))}</span></div></div>
      <button class="btn block mt-8" data-act="airport-refresh">${l("refresh",16)} ${a("retry")}</button>
    `:`<div class="empty small" style="padding:18px 4px">${a("noFlightsBoard")}</div>`}
  `}function $a(s){return{scheduled:"flScheduled",delayed:"flDelayed",cancelled:"flCancelled",boarding:"flBoarding",gateClosed:"flGateClosed",departed:"flDeparted",arrived:"flArrived",expected:"flExpected",diverted:"flDiverted",unknown:"flUnknown"}[s]||"flUnknown"}function Ls(s){let t=[["Transitous / MOTIS","freeSrcMotis"],["OpenStreetMap + Overpass","freeSrcOsm"],["OpenFreeMap","freeSrcTiles"],["OSRM \xB7 routing.openstreetmap.de","freeSrcRouting"],["Photon (Komoot)","freeSrcGeocode"],["adsb.lol + adsbdb + OpenSky","freeSrcFlights"],["Open-Meteo","freeSrcWeather"],["GTFS abiertos (Entur, Renfe, MBTA\u2026)","freeSrcLive"]];return`
    <div class="modal-head">
      <div class="modal-title">${a("freeSourcesTitle")}</div>
      <button class="icon-btn ghost" data-act="close-modal">${l("close",18)}</button>
    </div>
    <div class="modal-text small">${a("freeSourcesHelp")}</div>
    <div class="mt-12">
      ${t.map(([e,i])=>`<div class="row-between" style="padding:7px 0;border-bottom:1px solid var(--line)">
        <span class="small" style="font-weight:580">${e}</span>
        <span class="tiny muted" style="text-align:right">${a(i)}</span>
      </div>`).join("")}
    </div>
    <div class="modal-actions">
      <button class="btn primary" data-act="close-modal">${a("close")}</button>
    </div>`}function xa(s,t){return!(s[2]<t[0]||s[0]>t[2]||s[3]<t[1]||s[1]>t[3])}export{ea as INCIDENT_LABELS,ta as INCIDENT_SHORT,Na as MODE_COLORS,ia as MODE_ICON,xs as aircraftModal,Is as airlinesModal,Da as airportDailyList,Ns as airportModal,Ms as confirmModal,ga as departureRow,Ba as dock,ws as feedsModal,Ls as freeSourcesModal,Ca as guide,ys as incidentModal,xa as intersects,ya as itineraryCard,Pa as languageGate,Ha as languageModal,ka as legTimeline,fs as legalModal,bs as legendModal,D as lineBadge,B as lineBadgeFor,Ds as lineModal,f as modeBadge,La as modeIcon,A as modeLabel,As as navHUD,ja as nextAlertCard,Ra as operatorOf,Oa as operatorTag,j as peekRow,ks as placeModal,$s as profileScreen,gs as regionModal,us as routesScreen,ms as savedScreen,ba as searchBody,vs as searchScreen,rs as sheetBike,na as sheetHome,cs as sheetStop,ps as sheetVehicle,x as skeletons,Fa as topbar,hs as trafficModal,Ss as tripAlertModal,Ts as weatherModal};

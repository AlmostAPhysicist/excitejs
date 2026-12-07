import"./reactor-BbvqANad.js";import{i as e,n as t,r as n,t as r}from"./index_bubble-DaWV7Lig.js";import{d as i,f as a}from"./content-D9ROElSQ.js";import{n as o,t as s}from"./overview-BN1WeGtL.js";import{n as c,t as l}from"./history-B8Ax-zan.js";import{n as u,t as d}from"./hadrons-BP8Cpy9W.js";import{n as f,t as p}from"./forces-C0xOvWjU.js";import{n as m,t as h}from"./leptons-DYhDZvyC.js";import{n as g,t as _}from"./higgs-DJC7CzCo.js";import{n as v,t as y}from"./spin-BcS-rJuq.js";import{n as b,t as x}from"./beyond-Cpk097mr.js";import{n as S,t as C}from"./names-u-ojSW-P.js";var w=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`),T=[[`overview.html`,`Overview`,o+s],[`history.html`,`History`,l+c],[`hadrons.html`,`Hadrons`,d+u],[`forces.html`,`Forces`,p+f],[`leptons.html`,`Leptons`,h+m],[`higgs.html`,`Higgs`,_+g],[`spin.html`,`Spin`,y+v],[`beyond.html`,`Beyond`,x+b],[`names.html`,`Names`,C+S]],E=new Map;for(let[e,t,n]of T){let r=new Set([...n.matchAll(/references\.html#([\w-]+)/g)].map(e=>e[1]));for(let n of r)E.set(n,[...E.get(n)??[],[e,t]])}var D=[{group:`Textbooks and reviews`,id:`books`,thought:`Where should I read more?`,lede:`Where to read further. Griffiths is the spine of the history page; the Particle Data Group is the source of the numbers.`},{group:`Original papers`,id:`papers`,thought:`Where were the discoveries published?`,lede:`The papers where the discoveries and the theories first appeared, in order of publication.`},{group:`Letters, lectures and recollections`,id:`letters`,thought:`Who said what, and where?`,lede:`Words people said or wrote outside the journals. Some were checked against a secondary source, which is named.`},{group:`Web pages and data`,id:`web`,thought:`Which web pages are quoted?`,lede:`Pages from CERN, the Nobel Foundation and others, quoted verbatim as they stood when this site was written.`}];function O(e){let t=E.get(e.id)??[],n=e.url?` <a class="ref-link" href="${e.url}" target="_blank" rel="noopener">${e.url.startsWith(`https://doi.org/`)?`doi:${e.url.slice(16)}`:new URL(e.url).hostname.replace(/^www\./,``)}</a>`:``;return`<li class="ref" id="${e.id}">
      <span class="ref-n">${a(e.id)}</span>
      <div class="ref-body">
        <p>${w(e.authors)}, <i>${w(e.title)}</i>, ${w(e.venue)} (${w(e.year)}).${n}</p>
        ${e.via?`<p class="ref-note">Quoted via ${w(e.via)}.</p>`:``}
        ${e.note?`<p class="ref-note">${w(e.note)}</p>`:``}
        ${t.length?`<p class="ref-cited">Cited on ${t.map(([e,t])=>`<a href="${e}">${t}</a>`).join(`, `)}</p>`:``}
      </div>
    </li>`}var k=String.raw`
<header class="pp-hero">
  <p class="pp-kicker">References</p>
  <h1>Sources</h1>
  <p class="pp-lede">Every quotation on this site is copied from the source listed here, and every number not otherwise marked is from the Particle Data Group. The superscript numbers on each page link to these entries; each entry links back to the pages that cite it.</p>
</header>`,A=D.map(e=>{let t=i.filter(t=>t.group===e.group);return`<section class="sec" id="${e.id}" data-title="${e.group}" data-thought="${e.thought}">
      <header><h2>${e.group}</h2></header>
      <p class="prose muted">${e.lede}</p>
      <ol class="refs">${t.map(O).join(``)}</ol>
    </section>`}).join(`
`),j=t(`references`);j.insertAdjacentHTML(`beforeend`,k);var M=document.createElement(`div`);M.className=`with-index`;var N=document.createElement(`div`);N.className=`flow`,N.innerHTML=A,M.append(r(N),N),j.append(M),e(j),n();
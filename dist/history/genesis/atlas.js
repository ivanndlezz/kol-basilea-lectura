import {people,personById,unions,branches,periods,places,placeById,childrenOf,placesOf,regionLabels,placeNames,siblingLinks} from "./data.js";
const $=selector=>document.querySelector(selector);
const content=$("#atlas-content"),dialog=$("#detail"),detailBody=$("#detail-body");
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
const button=(cls,text,click)=>{const b=el("button",cls,text);b.type="button";b.addEventListener("click",click);return b};
const params=new URLSearchParams(location.search);
const state={tab:params.get("view")==="places"?"places":"people",branch:branches.some(b=>b.id===params.get("branch"))?params.get("branch"):"origins",mode:["time","map","directory"].includes(params.get("mode"))?params.get("mode"):"time"};
let lastFocus=null,pendingTarget=null;
function persist(){const url=new URL(location.href);url.searchParams.set("view",state.tab);if(state.tab==="people"){url.searchParams.set("branch",state.branch);url.searchParams.delete("mode")}else{url.searchParams.set("mode",state.mode);url.searchParams.delete("branch")}history.replaceState(null,"",url)}
function setTab(tab){state.tab=tab;render();window.scrollTo({top:0,behavior:"instant"})}
function field(k,v){const f=el("div","field");f.append(el("dt",null,k),el("dd",null,v));return f}
function linked(label,fn){const b=button("detail-link",null,fn);b.append(el("span",null,label),el("span",null,"›"));return b}
function readerLink(ref){const [chapter,verse]=ref.match(/\d+/g)||["1","1"];const a=el("a","detail-link");a.href="../../?book=genesis&chapter="+chapter+"&verse="+(verse||1);a.append(el("span",null,"Leer Génesis "+ref),el("span",null,"↗"));return a}
function openDetail(name,ref){lastFocus=document.activeElement;$("#detail-title").textContent=name;$("#detail-ref").textContent=ref;detailBody.replaceChildren();if(!dialog.open)dialog.showModal()}
function closeForNavigation(fn){pendingTarget=fn;dialog.close()}
dialog.querySelector(".close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener("close",()=>{if(pendingTarget){const fn=pendingTarget;pendingTarget=null;fn()}else if(lastFocus?.isConnected)lastFocus.focus()});
function selectThenFocus(selector){const target=content.querySelector(selector);if(target){target.focus({preventScroll:true});target.scrollIntoView({block:"center",behavior:"instant"})}}
function branchFor(id){
 if(id>=91)return "others";
 if([88,89,90].includes(id))return "abraham";
 let ancestor=personById.get(id),seen=new Set();
 while(ancestor&&!seen.has(ancestor.id)){seen.add(ancestor.id);if(ancestor.id===65)return "abraham";if(ancestor.id===25)return "shem";if(ancestor.id===26)return "ham";if(ancestor.id===27)return "japheth";ancestor=personById.get(ancestor.parent)}
 return "origins";
}
function goPerson(id){closeForNavigation(()=>{state.branch=branchFor(id);setTab("people");selectThenFocus('[data-person="'+id+'"]')})}
function goPlace(id){closeForNavigation(()=>{state.mode="time";setTab("places");selectThenFocus('[data-place="'+id+'"]')})}
function showPerson(id){
 const p=personById.get(id);if(!p)return;
 openDetail(p.name,"Génesis "+p.ref);
 const ownUnions=unions.filter(u=>u.partners.includes(id));
 const mothers=unions.filter(u=>u.children.includes(id)).flatMap(u=>u.partners).filter(v=>v!==p.parent);
 const parents=[p.parent,...mothers].filter(Boolean);
 const partners=ownUnions.flatMap(u=>u.partners.filter(v=>v!==id));
 const kids=[...new Set([...childrenOf(id).map(c=>c.id),...ownUnions.flatMap(u=>u.children)])];
 const siblings=siblingLinks.filter(s=>s.people.includes(id)).flatMap(s=>s.people.filter(v=>v!==id));
 const desc={3:"Hijo de Adán y Eva. El relato lo vincula con la fundación de la ciudad de Enoc y menciona a su esposa sin nombrarla.",5:"Hijo de Caín. Comparte su nombre con la ciudad de Enoc.",51:"Descendiente de Cus, asociado con las primeras ciudades de Sinar.",99:"Aliado de Abram y hermano de Escol y Aner; Aner queda fuera de este primer inventario.",100:"Hermano de Mamre y aliado de Abram."};
 if(desc[id])detailBody.append(el("p","detail-description",desc[id]));
 const fields=el("dl","fields");fields.append(field("Primera mención",String(id)),field("Identificación",p.sex==="f"?"Mujer nombrada":"Hombre nombrado"));detailBody.append(fields);
 for(const [label,ids] of [["Progenitores",parents],["Pareja",partners],["Descendencia registrada",kids],["Hermanos",siblings]]){
  if(ids.length){detailBody.append(el("h3","detail-section",label));for(const related of ids){const person=personById.get(related);detailBody.append(linked(person.name,()=>goPerson(related)))}}
 }
 const related=placesOf(id);if(related.length){detailBody.append(el("h3","detail-section","Lugares relacionados"));related.forEach(x=>detailBody.append(linked(x.name,()=>goPlace(x.id))))}
 detailBody.append(readerLink(p.ref));
}
const placeDescription={1:"Ciudad fundada por Caín y llamada como su hijo Enoc. Su ubicación y número de pobladores son desconocidos.",2:"Ciudad asociada con el inicio del reino de Nimrod. Génesis 11 relata la construcción de Babel.",18:"Lugar de origen de la familia de Taré, antes de trasladarse hacia Harán.",19:"Lugar donde residió la familia de Taré antes del viaje de Abram a Canaán.",32:"Salem aparece asociada con Melquisedec, rey y sacerdote. Melquisedec queda fuera de este primer inventario de cien personajes."};
function showPlace(id){
 const p=placeById.get(id);if(!p)return;openDetail(p.name,"Génesis "+p.ref);
 if(placeDescription[id])detailBody.append(el("p","detail-description",placeDescription[id]));
 const fields=el("dl","fields");fields.append(field("Primera mención",String(p.id)),field("Región",p.regionLabel),field("Ubicación",placeNames[p.certainty]),field("Población","Indeterminada"));
 if(p.evidence==="indirect")fields.append(field("Evidencia","Mención indirecta"));
 detailBody.append(fields);
 if(p.personIds.length){detailBody.append(el("h3","detail-section","Personajes relacionados"));p.personIds.forEach(id=>detailBody.append(linked(personById.get(id).name,()=>goPerson(id))))}
 detailBody.append(readerLink(p.ref));
}
function personNode(id){const p=personById.get(id);const b=button("person"+(p.sex==="f"?" female":""),p.name,()=>showPerson(id));b.dataset.person=id;b.setAttribute("aria-label",p.name+", Génesis "+p.ref);return b}
function familyTree(ids,branch,root=true){
 const ul=el("ul",root?"tree":"");for(const id of ids){
  const li=el("li");const couples=unions.filter(u=>u.partners[0]===id);
  const children=branch.stop.includes(id)?[]:childrenOf(id).map(p=>p.id);
  const single=couples.length===1?couples[0]:null;
  if(single){const row=el("div","union");row.append(personNode(id),el("span","relation","+"),personNode(single.partners[1]));li.append(row)}
  else li.append(personNode(id));
  if(couples.length>1&&!branch.stop.includes(id)){
   const wives=el("ul","");for(const union of couples){const wife=el("li","spouse-branch");const row=el("div","union");row.append(personNode(union.partners[1]),el("span","relation","+ esposa"));wife.append(row);if(union.children.length)wife.append(familyTree(union.children,branch,false));wives.append(wife)}li.append(wives);
   const other=children.filter(v=>!couples.some(u=>u.children.includes(v)));if(other.length)li.append(familyTree(other,branch,false));
  }else if(children.length){li.append(familyTree(children,branch,false))}
  ul.append(li);
 }return ul;
}
function renderPeople(){
 const chips=el("nav","chips");chips.setAttribute("aria-label","Linajes");for(const branch of branches){const b=button("",branch.label,()=>{state.branch=branch.id;render()});b.setAttribute("aria-pressed",String(branch.id===state.branch));chips.append(b)}
 const branch=branches.find(b=>b.id===state.branch);
 content.append(chips,el("p","reference","Génesis "+branch.ref),familyTree(branch.roots,branch));
 const legend=el("div","legend");for(const [label,cls] of [["Hombre",""],["Mujer","f"]]){const s=el("span");s.append(el("i",cls),document.createTextNode(label));legend.append(s)}legend.append(el("span",null,"+ Pareja"));content.append(legend);
 if(branch.id==="others")content.append(el("p","footnote","El texto no establece su pertenencia a los linajes anteriores. Mamre y Escol son hermanos (Gn. 14:13)."));
}
function placeNode(p,dir=false){const b=button("place",null,()=>showPlace(p.id));b.dataset.place=p.id;b.dataset.region=p.region;const name=p.name+(p.certainty==="uncertain"?"*":"")+(p.evidence==="indirect"?"†":"");
 const copy=el("span","place-copy");copy.append(el("span","place-name",name),el("span","place-ref","Gn. "+p.ref+(dir?" · "+p.regionLabel:p.personIds.length===1?" · "+personById.get(p.personIds[0]).name:"")));b.append(el("span","index",String(p.id)),copy);return b}
function regionGroup(region,label,items){const g=el("section","space "+region);g.append(el("h3",null,label));items.forEach(p=>g.append(placeNode(p)));g.append(el("p","population","◌ Población indeterminada"));return g}
function geoAxis(withLabels=true){const axis=el("div","geo-axis");axis.append(el("span",null,"Oeste"),el("i"),el("span",null,"Este"));content.append(axis);if(withLabels){const labels=el("div","geo-labels");["Egipto","Levante y Edom","Mesopotamia"].forEach(n=>labels.append(el("span",null,n)));content.append(labels)}}
function renderTimeline(){geoAxis();const timeline=el("div","timeline");for(const period of periods){const s=el("section","period");s.append(el("h2",null,period.title),el("p","reference","Génesis "+period.ref));const groups=el("div","spaces");period.groups.forEach(g=>groups.append(regionGroup(g.region,g.label,g.places.map(row=>placeById.get(row[0])))));s.append(groups);if(period.note)s.append(el("p","note",period.note));timeline.append(s)}content.append(timeline)}
function renderMap(){geoAxis(false);content.append(el("p","reference","Esquema regional · sin escala cartográfica"));const grid=el("div","regional-map");for(const region of ["egypt","levant","mesopotamia","unknown"]){grid.append(regionGroup(region,regionLabels[region],places.filter(p=>p.region===region)))}content.append(grid)}
function renderDirectory(){const input=el("input","search");input.type="search";input.placeholder="Buscar lugares";input.setAttribute("aria-label","Buscar lugares");const list=el("div","directory");content.append(input,list);const normalized=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();const update=()=>{const q=normalized(input.value.trim());const filtered=places.filter(p=>normalized(p.name+" "+p.regionLabel+" "+p.ref).includes(q));list.replaceChildren(...filtered.map(p=>placeNode(p,true)));if(!filtered.length)list.append(el("p","muted","No se encontraron lugares."))};input.addEventListener("input",update);update()}
function renderPlaces(){const views=el("nav","view-tabs");views.setAttribute("aria-label","Vista de lugares");for(const [id,label] of [["time","Cronología"],["map","Mapa"],["directory","Directorio"]]){const b=button("",label,()=>{state.mode=id;render()});b.setAttribute("aria-pressed",String(state.mode===id));views.append(b)}content.append(views);const legend=el("div","legend");const first=el("span");first.append(el("b","index","1"),document.createTextNode("Primera mención"));const pop=el("span");pop.append(el("i","dotted"),document.createTextNode("Población indeterminada"));legend.append(first,pop);content.append(legend);
 if(state.mode==="time")renderTimeline();else if(state.mode==="map")renderMap();else renderDirectory();
 content.append(el("p","footnote","* Ubicación incierta o aproximada. † Mención indirecta. Las superficies no representan población ni área territorial."));
}
function render(){document.querySelectorAll("[data-tab]").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.tab===state.tab)));content.setAttribute("aria-labelledby","tab-"+state.tab);content.replaceChildren();if(state.tab==="people")renderPeople();else renderPlaces();persist()}
document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>setTab(b.dataset.tab)));
$(".info").addEventListener("click",()=>{openDetail("Acerca del Atlas","Génesis 2–50");detailBody.append(el("p","detail-description","Inventario editorial inicial: 100 personas nombradas y 50 lugares o asentamientos. Las genealogías no son un censo. Génesis 10 incluye antepasados epónimos de pueblos, y la clasificación de algunas localidades es provisional."),el("p","detail-description","La numeración indica primera mención en el texto, no fecha histórica. Las áreas geográficas son esquemáticas y las poblaciones permanecen indeterminadas. El catálogo de personajes se detiene en Génesis 14:13."))});
render();

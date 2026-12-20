'use strict';
// Julkinen lukukopio. Vanhasta projektikansiosta säilyvät osiot.
const pages = [
 ['home','Yleiskatsaus','M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z'],
 ['concept','Pelin konsepti','M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9z M10 22h4','Kolme vaihtoehtoa. Mitä vastapuoli valitsee?'],
 ['gdd','Pelisuunnitelma','M12 6Q7 3 2 5v15q5-2 10 0 5-2 10 0V5q-5-2-10 1v14','Perusidea, esimerkkikierros ja alustava toteutus.'],
 ['mechanics','Säännöt ja mekaniikka','M5 4v16M12 4v16M19 4v16M2 9h6m1 6h6m1-8h6','Perinteinen kivi–paperi–sakset lähtökohtana.'],
 ['ui','Käyttöliittymä ja UX','M2 4h20v16H2z M2 9h20M9 9v11','Näkymät, navigaatio ja saavutettavuus.'],
 ['visuals','Ilme ja ääni','M3 13v-2a9 9 0 0 1 18 0v2M3 13h4v8H5a2 2 0 0 1-2-2z M21 13h-4v8h2a2 2 0 0 0 2-2z','Visuaalinen tyyli, grafiikka ja äänimaailma.'],
 ['technical','Tekninen suunnittelu','M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18','Alustava ajatus selaimessa pelattavasta versiosta.'],
 ['sources','Deep Research','M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6','Tutkimushavainnot ja lähteet.'],
 ['decisions','Päätösloki','M9 4H4v17h16V4h-5M9 2h6v5H9z M8 14l3 3 5-6','Vahvistetut päätökset ja niiden perustelut.'],
 ['roadmap','Roadmap','M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2z M9 3v15M15 6v15','Oma verkkosivu ja myöhemmin mahdollisesti itch.io.'],
 ['tasks','Kehityksen tilanne','M4 20v-6h3v6z M11 20V9h3v11z M18 20V4h3v16z','Peli on suunnitteluvaiheessa.']
];
const sections = {
 concept: [
  ['Kivi, paperi vai sakset?', 'Jokainen valinta voittaa yhden ja häviää toiselle. Jos arvelet vastapuolen valitsevan kiven, paperi tuntuu varmalta. Mutta entä jos vastapuoli ennakoi sen ja valitseekin sakset?'],
  ['Pelin lähtökohta', 'Rock, Paper, Scissors pohjautuu tuttuun kivi–paperi–sakset-peliin. Sen jännitys syntyy siitä, että oma valinta täytyy tehdä ennen kuin näkee vastapuolen valinnan.']
 ],
 gdd: [
  ['Perusidea', 'Kivi, paperi ja sakset muodostavat kolmikon, jossa mikään valinta ei ole muita vahvempi. Pelaaja yrittää ennakoida vastapuolen siirron ja valita sen voittavan vaihtoehdon.'],
  ['Esimerkki perinteisestä pelistä', 'Valitset sakset. Jos vastapuoli valitsee paperin, voitat. Kiveä vastaan häviät, ja kahdet sakset tuottavat tasapelin.'],
  ['Alustava toteutus', 'Ensimmäinen ajatus on selaimessa pelattava versio, jonka voisi avata suoraan linkistä. Peli olisi aluksi omalla verkkosivulla. Myöhemmin sen voisi julkaista myös itch.io:ssa.']
 ],
 mechanics: [
  ['Perinteisen pelin säännöt', 'Molemmat valitsevat kiven, paperin tai sakset ja paljastavat valintansa yhtä aikaa. Sama valinta johtaa tasapeliin.'],
  ['Kolme voittavaa paria', 'Kivi murskaa sakset. Sakset leikkaavat paperin. Paperi peittää kiven.']
 ],
 technical: [
  ['Selainversio omalla sivulla', 'Alustava ajatus on tarjota peli omassa webhotellissa. Pelaaja voisi avata pelin linkistä selaimeen ilman erillistä asennusta.'],
  ['Mahdollinen julkaisu itch.io:ssa', 'Myöhemmin peli voisi saada oman sivun itch.io:ssa. Yksi vaihtoehto olisi tarjota sama selainversio pelattavaksi suoraan pelisivulla.']
 ],
 roadmap: [
  ['Nyt · Alkusuunnitelma', 'Pelin lähtökohtana on kivi–paperi–sakset. Ensimmäinen suunnitelma hahmottelee, miten peliä voisi pelata verkossa.'],
  ['Ensimmäinen julkaisu · Oma verkkosivu', 'Alustavana tavoitteena on julkaista selainversio omassa webhotellissa.'],
  ['Myöhemmin · itch.io', 'Mahdollinen toinen julkaisupaikka on itch.io, jossa peli voisi tavoittaa uusia pelaajia.']
 ],
 tasks: [
  ['Suunnitteluvaihe', 'Pelistä on olemassa alkusuunnitelma. Pelattavaa versiota ei vielä ole.']
 ]
};
const $ = id => document.getElementById(id);
const icon = p => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p[2]}"/></svg>`;
const groups = {0:'Peli',1:'Suunnittelu',7:'Seuranta'};
$('nav').innerHTML = pages.map((p,i) => (groups[i] ? `<small>${groups[i]}</small>` : '') +
 `<a href="#${p[0]}">${icon(p)}${p[1]}</a>`).join('');
const card = p => `<a class="card" href="#${p[0]}"><span>${icon(p)}</span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 19L19 5M6 5h13v13"/></svg></i><h3>${p[1]}</h3><p>${p[3]}</p></a>`;
function home(){
 return `<section class="hero"><div><small>Pelin alkusuunnitelma</small><h1>Rock, Paper,<br>Scissors</h1><a class="cta" href="#gdd">Lue pelisuunnitelma　→</a></div><img src="trio.svg" alt=""></section>
 <section class="summary">
 <div><small>Perusidea</small><h2>Kivi, paperi vai sakset?</h2>
 <p>Kivi voittaa sakset, sakset paperin ja paperi kiven. Mikään valinta ei takaa voittoa. Osaatko arvata, mitä vastapuoli valitsee?</p>
 <a href="#concept">Tutustu pelin ideaan →</a></div>
 <div><small>Alustava toteutus</small><h2>Suoraan selaimeen</h2>
 <p>Ensimmäisen version voisi avata linkistä omalla verkkosivulla ilman asennusta. Myöhemmin peli voisi löytyä myös itch.io:sta.</p>
 <a href="#technical">Lue julkaisuvaihtoehdoista →</a></div>
 </section>
 <h2>Pelisuunnitelma</h2><section class="grid">${pages.filter(p=>sections[p[0]]).map(card).join('')}</section>`;
}
function render(){
 const p = pages.find(x=>x[0]===location.hash.slice(1)) || pages[0];
 const i = pages.indexOf(p);
 const next = pages.slice(i+1).find(item=>sections[item[0]]) || pages[0];
 $('crumb').textContent=p[1];
 document.title=p[1]+' – Rock, Paper, Scissors';
 for(const a of $('nav').querySelectorAll('a')) a.setAttribute('aria-current',a.hash==='#'+p[0]?'page':'false');
 $('content').innerHTML = i===0 ? home() : `<article><a href="#home">← Yleiskatsaus</a>
 <div class="intro">${icon(p)}<h1>${p[1]}</h1>${sections[p[0]] ? `<p>${p[3]}</p>` : ""}</div>
 <div class="entries">${(sections[p[0]] || []).map(([title,body]) =>
  `<section><h2>${title}</h2><p>${body}</p></section>`).join('')}</div>
 <a class="cta" href="#${next[0]}">${next[1]}　→</a></article>`;
 $('content').focus({preventScroll:true});
 window.scrollTo(0,0);
}
function menu(open){
 $('side').classList.toggle('open',open);
 $('menu').setAttribute('aria-expanded',String(open));
}
$('menu').onclick=()=>menu(!$('side').classList.contains('open'));
$('side').addEventListener('click',e=>{if(e.target.closest('a')) menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && $('side').classList.contains('open')) {menu(false);$('menu').focus()}});
window.addEventListener('hashchange',render);
render();

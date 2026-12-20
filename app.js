'use strict';
// Julkinen lukukopio. Vanhasta projektikansiosta säilyvät osiot.
const pages = [
 ['home','Yleiskatsaus','M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z'],
 ['concept','Pelin konsepti','M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9z M10 22h4','Ydinidea, kohderyhmä ja tavoitteet.'],
 ['gdd','Pelisuunnitelma','M12 6Q7 3 2 5v15q5-2 10 0 5-2 10 0V5q-5-2-10 1v14','Game Design Document (GDD)'],
 ['mechanics','Säännöt ja mekaniikka','M5 4v16M12 4v16M19 4v16M2 9h6m1 6h6m1-8h6','Pelin kulku, säännöt ja vuorovaikutus.'],
 ['ui','Käyttöliittymä ja UX','M2 4h20v16H2z M2 9h20M9 9v11','Näkymät, navigaatio ja saavutettavuus.'],
 ['visuals','Ilme ja ääni','M3 13v-2a9 9 0 0 1 18 0v2M3 13h4v8H5a2 2 0 0 1-2-2z M21 13h-4v8h2a2 2 0 0 0 2-2z','Visuaalinen tyyli, grafiikka ja äänimaailma.'],
 ['technical','Tekninen suunnittelu','M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18','Tekniset vaatimukset, arkkitehtuuri ja testaus.'],
 ['sources','Deep Research','M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6','Tutkimushavainnot ja lähteet.'],
 ['decisions','Päätösloki','M9 4H4v17h16V4h-5M9 2h6v5H9z M8 14l3 3 5-6','Vahvistetut päätökset ja niiden perustelut.'],
 ['roadmap','Roadmap','M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2z M9 3v15M15 6v15','Suunnittelun vaiheet ja tavoitteet.'],
 ['tasks','Kehityksen tilanne','M4 20v-6h3v6z M11 20V9h3v11z M18 20V4h3v16z','Projektin nykyinen vaihe ja seuraavat askeleet.']
];
const sections = {
 gdd: [
  ['Projektin nimi', 'Rock, Paper, Scissors'],
  ['Suunnitelman tila', 'Pelisuunnitelmaa ei ole vielä hyväksytty.']
 ],
 sources: [
  ['Lähtöaineisto', 'Suunnittelun pohjaksi kootaan aiemmat Deep Research -raportit, ChatGPT-keskustelut ja muut suunnittelumuistiinpanot.'],
  ['Aineiston käsittely', 'Säilytämme alkuperäiset raportit ja lähdeviitteet. Yhdistämme päällekkäiset havainnot ja kirjaamme ristiriidat avoimiksi kysymyksiksi. Pidämme tekoälyn ehdotukset erillään hyväksytyistä päätöksistä.']
 ],
 decisions: [
  ['Yhteinen projektikansio', 'Kehittäjät ylläpitävät suunnitelmia GitHubissa. Näin molemmilla on käytössään sama versio ja muutosten historia.'],
  ['Julkinen portaali', 'GitHub Pages korvaa aiemman Sites-portaalin, jossa oli toistuvia yhteysongelmia. Julkaisemme täällä vain erikseen hyväksyttyä sisältöä. Lukemiseen ei tarvita käyttäjätiliä.'],
  ['Työn seuranta', 'Tehtävät kirjataan GitHub Issuesiin. Niiden seurantaan on valittu GitHub Projects.'],
  ['Toteutuksen aloitus', 'Pelin ohjelmointi alkaa vasta, kun pelisuunnitelma on hyväksytty ja toteutusta on pyydetty erikseen.']
 ],
 roadmap: [
  ['Suunnitteluympäristö', 'Yhteinen dokumentaatio ja julkinen portaali ovat käytössä. Seuraavaksi perustamme tehtävätaulun GitHub Projectsiin.'],
  ['Aineiston kokoaminen', 'Kokoamme aiemmat suunnitelmat ja tutkimukset sekä tarkistamme niiden lähteet.'],
  ['Pelisuunnitelma', 'Yhdistämme aineiston yhdeksi pelisuunnitelmaksi ja käymme avoimet kysymykset läpi ennen hyväksyntää.']
 ],
 tasks: [
  ['Valmis', 'Suunnitteluportaali on julkaistu ja testattu tietokoneen ja puhelimen näyttöleveyksillä. Dokumenttipohjat, aineiston tuontiohjeet ja yhteistyökäytännöt ovat valmiit.'],
  ['Seuraavaksi', 'Kokoamme kuusi ensimmäistä tehtävää yhteiselle GitHub Projects -taululle. Ne koskevat työympäristöä, aineiston kokoamista, konseptin arviointia ja perehdytystä.'],
  ['Pelin toteutus', 'Ohjelmointia ei ole aloitettu.']
 ]
};
const $ = id => document.getElementById(id);
const icon = p => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p[2]}"/></svg>`;
const groups = {0:'Projekti',1:'Suunnittelu',7:'Seuranta'};
$('nav').innerHTML = pages.map((p,i) => (groups[i] ? `<small>${groups[i]}</small>` : '') +
 `<a href="#${p[0]}">${icon(p)}${p[1]}</a>`).join('');
const card = p => `<a class="card" href="#${p[0]}"><span>${icon(p)}</span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 19L19 5M6 5h13v13"/></svg></i><h3>${p[1]}</h3><p>${p[3]}</p></a>`;
function home(){
 return `<section class="hero"><div><small>Suunnitteluportaali</small><h1>Rock, Paper,<br>Scissors</h1><a class="cta" href="#tasks">Kehityksen tilanne　→</a></div><img src="trio.svg" alt=""></section>
 <div class="summary"><p>Rock, Paper, Scissors on kahden kehittäjän harrasteprojekti. Suunnitteluportaali on valmis, ja seuraavaksi kokoamme tehtävät yhteiselle taululle.</p>
 <a href="#roadmap">Katso etenemissuunnitelma →</a></div>
 <h2>Suunnittelu</h2><section class="grid">${pages.slice(1,7).map(card).join('')}</section>
 <h2>Projektin seuranta</h2><section class="grid links">${pages.slice(7).map(card).join('')}</section>`;
}
function render(){
 const p = pages.find(x=>x[0]===location.hash.slice(1)) || pages[0];
 const i = pages.indexOf(p);
 $('crumb').textContent=p[1];
 document.title=p[1]+' – Rock, Paper, Scissors';
 for(const a of $('nav').querySelectorAll('a')) a.setAttribute('aria-current',a.hash==='#'+p[0]?'page':'false');
 $('content').innerHTML = i===0 ? home() : `<article><a href="#home">← Yleiskatsaus</a>
 <div class="intro">${icon(p)}<h1>${p[1]}</h1>${sections[p[0]] ? `<p>${p[3]}</p>` : ""}</div>
 <div class="entries">${(sections[p[0]] || []).map(([title,body]) =>
  `<section><h2>${title}</h2><p>${body}</p></section>`).join('')}</div>
 <a class="cta" href="#${pages[i+1]?.[0]||'home'}">${pages[i+1]?.[1]||'Yleiskatsaus'}　→</a></article>`;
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

'use strict';
// Julkinen lukukopio. Vanhasta projektikansiosta säilyvät osiot.
const pages = [
 ['home','Yleiskatsaus','M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z'],
 ['concept','Pelin konsepti','M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9z M10 22h4','Yksi puuttuva pilkku muuttaa koko pelin.'],
 ['gdd','Pelisuunnitelma','M12 6Q7 3 2 5v15q5-2 10 0 5-2 10 0V5q-5-2-10 1v14','Pelin ydin, saavutukset ja kosmeettiset ostokset.'],
 ['mechanics','Säännöt ja mekaniikka','M5 4v16M12 4v16M19 4v16M2 9h6m1 6h6m1-8h6','Kaksi valintaa, yksi voittava siirto.'],
 ['modes','Pelimuodot','M9 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M1 20v-3a5 5 0 0 1 10 0v3M21 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M13 20v-3a5 5 0 0 1 10 0v3','Tietokonevastustajat, moninpeli ja kaverihaaste.'],
 ['ui','Käyttöliittymä ja UX','M2 4h20v16H2z M2 9h20M9 9v11','Näkymät, navigaatio ja saavutettavuus.'],
 ['visuals','Ilme ja ääni','M3 13v-2a9 9 0 0 1 18 0v2M3 13h4v8H5a2 2 0 0 1-2-2z M21 13h-4v8h2a2 2 0 0 0 2-2z','Absurdia kilpailua täysin vakavalla naamalla.'],
 ['technical','Tekninen suunnittelu','M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18','Alustava ajatus selaimessa pelattavasta versiosta.'],
 ['sources','Deep Research','M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6','Miksi kaksi järkevää pelaajaa päätyy aina tasapeliin?'],
 ['decisions','Päätösloki','M9 4H4v17h16V4h-5M9 2h6v5H9z M8 14l3 3 5-6','Vahvistetut päätökset ja niiden perustelut.'],
 ['roadmap','Roadmap','M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2z M9 3v15M15 6v15','Oma verkkosivu ja myöhemmin mahdollisesti itch.io.'],
 ['tasks','Kehityksen tilanne','M4 20v-6h3v6z M11 20V9h3v11z M18 20V4h3v16z','Peli on suunnitteluvaiheessa.']
];
const sections = {
 concept: [
  ['Komediallinen sosiaalinen koe', 'Kumpikin tietää parhaan siirron jo ennen ensimmäistä kierrosta. Pelin vitsi on siinä, että ennemmin tai myöhemmin joku saattaa valita paperisakset ihan vain nähdäkseen, mitä tapahtuu.'],
  ['Yksi pilkku vähemmän', 'Rock, Paper Scissors. Ensimmäinen vaihtoehto on kivi. Toinen on paperisakset. Paperia ei ole, joten kivelle ei löydy voittajaa.'],
  ['Kumpi kyllästyy ensin?', 'Molemmat valitsevat kiven. Tasapeli. Sama uudestaan. Vielä kerran. Tiedät täsmälleen, miten vältät tappion. Kuinka monta tasapeliä jaksat ennen kuin kokeilet saksia?']
 ],
 gdd: [
  ['Kivi vastaan paperisakset', 'Kaksi pelaajaa valitsee salaa joko kiven tai paperisakset. Valinnat paljastuvat yhtä aikaa. Kivi voittaa sakset, samat valinnat tuottavat tasapelin.'],
  ['Hermoilla pelataan', 'Kivellä et voi hävitä. Voittaaksesi tarvitset kuitenkin vastustajan, joka valitsee sakset. Entä jos kumpikin kyllästyy tasapeleihin täsmälleen samalla kierroksella?'],
  ['Yksin tai vastakkain', 'Pelaa kolmea erilaista tietokonevastustajaa vastaan tai kohtaa toinen pelaaja reaaliajassa. Kaverin voi haastaa linkillä ilman asennusta tai rekisteröitymistä.'],
  ['Saavutukset ja tilastot', 'Voitot, tappiot, tasapelit ja ennätysputket tallentuvat tilastoihin. Tulostauluilla voi vertailla tuloksia. Saavutukset palkitsevat myös kaikkein absurdeimmista pelitavoista.'],
  ['Ilmainen pelata', 'Mahdolliset ostokset ovat vapaaehtoisia ja kosmeettisia. Golden Rock, Diamond Scissors ja keräilypaketit muuttaisivat ulkonäköä. Timanttisaksetkin häviävät tavalliselle kivelle. Free to play. Pay to look equally overpowered.'],
  ['Alustava toteutus', 'Alustava julkaisusuunnitelma on selainpeli omalla verkkosivulla ja myöhemmin mahdollisesti itch.io:ssa.']
 ],
 mechanics: [
  ['Salainen valinta', 'Kumpikin valitsee kiven tai paperisakset näkemättä toisen valintaa. Valinnat paljastetaan samanaikaisesti.'],
  ['Kivi vastaan paperisakset', 'Kivi voittaa. Aina.'],
  ['Kivi vastaan kivi', 'Tasapeli. Kumpikin teki parhaan mahdollisen valinnan.'],
  ['Paperisakset vastaan paperisakset', 'Tasapeli. Kumpikin päätti ottaa riskin juuri samalla kierroksella.']
 ],
 modes: [
  ['Yksinpeli', 'Kolme tietokonevastustajaa valitsee kiven 50, 90 tai 100 prosentin todennäköisyydellä. Viimeistä vastaan tasapeli on paras mahdollinen tulos.'],
  ['Reaaliaikainen moninpeli', 'Kaksi pelaajaa pelaa vastakkain omilla laitteillaan. Kumpikin näkee vastustajan siirron vasta yhteisessä paljastuksessa.'],
  ['Kaverihaaste', 'Jaa haastelinkki kenelle tahansa. Vastustaja pääsee mukaan ilman asennusta tai rekisteröitymistä.']
 ],
 visuals: [
  ['Huippu-urheilun vakavuudella', 'Ilme on minimalistinen ja viimeistelty. Peli suhtautuu kahden kiven väliseen tasapeliin kuin maailman tärkeimpään e-urheilufinaaliin.']
 ],
 sources: [
  ['Miksi kivi on ylivoimainen?', 'Jos vastustaja valitsee kiven, omalla kivellä saat tasapelin ja saksilla häviät. Jos vastustaja valitsee sakset, kivellä voitat ja saksilla päädyt tasapeliin. Kivi antaa siis paremman tuloksen kummassakin tapauksessa.'],
  ['Ainoa tasapaino', 'Kun voitto on tasapeliä parempi ja tasapeli tappiota parempi, kivi on aina paras siirto. Vain tilanteessa kivi vastaan kivi kumpikaan ei voi parantaa tulostaan vaihtamalla yksin valintaansa. Peliteoriassa tätä kutsutaan Nashin tasapainoksi.'],
  ['Miksi kukaan valitsisi sakset?', 'Kuvittele, että takana on 30 tasapeliä. Vieläkö haluat välttää tappion, vai kiinnostaisiko jo enemmän nähdä, valitseeko toinenkin sakset? Tästä syntyy pelin sosiaalinen koe.']
 ],
 decisions: [
  ['Kaksi vaihtoehtoa', 'Pelaaja voi valita kiven tai paperisakset. Kivi voittaa sakset kaikissa pelimuodoissa.'],
  ['Samat mahdollisuudet kaikille', 'Pelaaminen on ilmaista. Maksullisista tuotteista ei saa kilpailuetua.']
 ],
 technical: [
  ['Selainversio omalla sivulla', 'Alustava ajatus on tarjota peli omassa webhotellissa. Pelaaja voisi avata pelin linkistä selaimeen ilman erillistä asennusta.'],
  ['Mahdollinen julkaisu itch.io:ssa', 'Myöhemmin peli voisi saada oman sivun itch.io:ssa. Yksi vaihtoehto olisi tarjota sama selainversio pelattavaksi suoraan pelisivulla.']
 ],
 roadmap: [
  ['Alustava julkaisu', 'Ensimmäinen ajatus on julkaista peli omassa webhotellissa ja myöhemmin mahdollisesti itch.io:ssa. Tavoitteena on pitää ylläpitokulut pieninä.'],
  ['Pidemmällä aikavälillä', 'Keräiltävät esineet, uudet saavutukset, turnaukset ja etenemisjärjestelmät voisivat tuoda lisää tavoiteltavaa. Yksi asia pysyy samana. Kivi voittaa sakset.']
 ],
 tasks: [
  ['Alkusuunnitelma', 'Perussäännöt ja pelimuodot on kuvattu. Julkaisupaikat ja kosmeettiset ostokset ovat alustavia ideoita. Pelattavaa versiota ei vielä ole.']
 ]
};
const $ = id => document.getElementById(id);
const icon = p => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p[2]}"/></svg>`;
const groups = {0:'Peli',1:'Suunnittelu',8:'Seuranta'};
$('nav').innerHTML = pages.map((p,i) => (groups[i] ? `<small>${groups[i]}</small>` : '') +
 `<a href="#${p[0]}">${icon(p)}${p[1]}</a>`).join('');
const card = p => `<a class="card" href="#${p[0]}"><span>${icon(p)}</span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 19L19 5M6 5h13v13"/></svg></i><h3>${p[1]}</h3><p>${p[3]}</p></a>`;
function home(){
 return `<section class="hero"><div><small>Pelin alkusuunnitelma</small><h1>Rock,<br>Paper Scissors</h1><p class="tagline"><em>One missing comma. <span>(In)finite possibilities.</span></em></p><a class="cta" href="#gdd">Lue pelisuunnitelma　→</a></div><img src="duel.svg" alt=""></section>
 <section class="summary">
 <div><small>Perusidea</small><h2>Kumpi kyllästyy ensin?</h2>
 <p>Kivi vai paperisakset? Paperia ei ole. Kivi voittaa sakset aina. Siitä alkaa sosiaalinen koe. Kuinka monta tasapeliä jaksat ennen kuin valitset sakset?</p>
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
 document.title=p[1]+' – Rock, Paper Scissors';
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

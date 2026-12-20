'use strict';
// Julkinen lukukopio. Vanhasta projektikansiosta säilyvät osiot.
const pages = [
 ['home','Yleiskatsaus','M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z'],
 ['concept','Pelin konsepti','M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9z M10 22h4','Yksi puuttuva pilkku muuttaa koko pelin.'],
 ['gdd','Pelisuunnitelma','M12 6Q7 3 2 5v15q5-2 10 0 5-2 10 0V5q-5-2-10 1v14','Pelin ydin, ensimmäinen versio ja mahdolliset lisät.'],
 ['mechanics','Säännöt ja mekaniikka','M5 4v16M12 4v16M19 4v16M2 9h6m1 6h6m1-8h6','Kaksi valintaa, yksi voittava siirto.'],
 ['modes','Pelimuodot','M9 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M1 20v-3a5 5 0 0 1 10 0v3M21 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M13 20v-3a5 5 0 0 1 10 0v3','Tietokonevastustajat, moninpeli ja kaverihaaste.'],
 ['achievements','Saavutukset','M7 3h10v6a5 5 0 0 1-10 0zM7 5H3q0 7 5 7m9-7h4q0 7-5 7m-4 2v6m-5 1h10','Ennätysputket ja kahdeksan saavutusehdotusta.'],
 ['ui','Käyttöliittymä ja UX','M2 4h20v16H2z M2 9h20M9 9v11','Haastelinkistä suoraan pelihuoneeseen.'],
 ['visuals','Ilme ja ääni','M3 13v-2a9 9 0 0 1 18 0v2M3 13h4v8H5a2 2 0 0 1-2-2z M21 13h-4v8h2a2 2 0 0 0 2-2z','Absurdia kilpailua täysin vakavalla naamalla.'],
 ['technical','Tekninen suunnittelu','M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18','Miten siirrot pysyvät salassa paljastukseen asti?'],
 ['sources','Deep Research','M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6','Miksi kaksi järkevää pelaajaa päätyy aina tasapeliin?'],
 ['decisions','Päätösloki','M9 4H4v17h16V4h-5M9 2h6v5H9z M8 14l3 3 5-6','Vahvistetut päätökset ja niiden perustelut.'],
 ['roadmap','Roadmap','M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2z M9 3v15M15 6v15','Oma verkkosivu ja myöhemmin mahdollisesti itch.io.'],
 ['tasks','Kehityksen tilanne','M4 20v-6h3v6z M11 20V9h3v11z M18 20V4h3v16z','Peli on suunnitteluvaiheessa.']
];
// Taulukoihin viedään vain tämän tiedoston toimitettua sisältöä.
function table(head, rows) {
 return `<table><thead><tr>${head.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead>
 <tbody>${rows.map(([key,...values])=>`<tr><th scope="row">${key}</th>${values.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
const sections = {
 concept: [
  ['Komediallinen sosiaalinen koe', 'Kumpikin tietää parhaan siirron jo ennen ensimmäistä kierrosta. Pelin vitsi on siinä, että ennemmin tai myöhemmin joku saattaa valita paperisakset ihan vain nähdäkseen, mitä tapahtuu.'],
  ['Yksi pilkku vähemmän', 'Kun sanoista ”kivi, paperi, sakset” poistaa yhden pilkun, jäljelle jäävät kivi ja paperisakset. Paperisakset ovat tavalliset paperin leikkaamiseen tarkoitetut sakset. Paperi itse jäi pois pelistä.'],
  ['Kumpi kyllästyy ensin?', 'Molemmat valitsevat kiven. Tasapeli. Sama uudestaan. Vielä kerran. Tiedät täsmälleen, miten vältät tappion. Kuinka monta tasapeliä jaksat ennen kuin kokeilet saksia?']
 ],
 gdd: [
  ['Kaksi valintaa, yksi voittava strategia', 'Rock, Paper Scissors on puhelimelle suunniteltu selainpeli. Valitse salaa kivi tai paperisakset. Kun molemmat ovat valinneet, siirrot paljastuvat yhtä aikaa. Kivi voittaa sakset. Samat valinnat tuottavat tasapelin.'],
  ['Kierros 101', 'Olette kumpikin valinneet kiven sata kertaa peräkkäin. Tiedät, miten välttää tappio myös tällä kierroksella. Mutta mitä jos toinenkin valitsee juuri nyt sakset?'],
  ['Ensimmäisen version tavoitteet', 'Yksinpelissä vastassa on kolme tietokonevastustajaa. Reaaliaikaisessa kaksinpelissä kaveri pääsee mukaan linkillä omalta laitteeltaan. Pelin on tarkoitus avautua selaimessa ilman asennusta tai käyttäjätiliä. <a href="#modes">Tutustu pelimuotoihin →</a>'],
  ['Mitä sadasta tasapelistä saa?', 'Tilastoihin jää oma ennätys. Yksi saavutusehdotus on <em>Immovable Objects</em>, jonka saisi sadasta peräkkäisestä tasapelistä. Tulostauluilla voisi vertailla tuloksia. <a href="#achievements">Katso kaikki kahdeksan ehdotusta →</a>'],
  ['Ilmainen pelata', 'Mahdolliset ostokset vaihtaisivat ulkonäköä tai tehosteita. Kilpailuetua niistä ei saa. <em lang="en">Free to play. Pay to look equally overpowered.</em>'],
  ['Kosmeettisia tuoteideoita', 'Tuotteet ovat luonnoksia. Myös teemoja, pelaajamerkkejä sekä animaatio- ja äänipaketteja voisi harkita.',table(['Idea','Kuvausteksti'],[
   ['Golden Rock','Same rock. More capitalism.'],['Diamond Scissors','Still loses to a rock.'],['Rock Collector Pack','Six rocks. Exactly one strategy.'],['Founder’s Edition','Investing in the future of rock.']
  ])],
  ['Ensimmäinen julkaisupaikka', 'Tavoitteena on oma verkkosivusto. Englanti on alustava ehdotus pelin ensimmäiseksi kieleksi. <a href="#roadmap">Katso julkaisusuunnitelma →</a>']
 ],
 mechanics: [
  ['Salainen valinta', 'Pelaajat valitsevat kiven tai paperisakset toisiltaan salassa. Kumpikin näkee molemmat valinnat vasta, kun toinenkin on tehnyt siirtonsa.'],
  ['Kaikki neljä lopputulosta', 'Kivi voittaa sakset jokaisessa pelimuodossa. Tämä sääntö pysyy myös tulevissa versioissa.',table(['Pelaaja 1','Pelaaja 2','Tulos'],[
   ['Kivi','Kivi','Tasapeli'],['Kivi','Paperisakset','Pelaaja 1 voittaa'],['Paperisakset','Kivi','Pelaaja 2 voittaa'],['Paperisakset','Paperisakset','Tasapeli']
  ])]
 ],
 modes: [
  ['Yksinpeli', 'Kolmatta vastustajaa vastaan paras mahdollinen tulos on tasapeli. Vastustajien nimet, persoonallisuudet ja ulkoasut ovat vielä avoinna.',table(['Vastustaja','Kivi','Paperisakset'],[
   ['1','50 %','50 %'],['2','90 %','10 %'],['3','100 %','0 %']
  ])],
  ['Reaaliaikainen kaksinpeli', 'Kaksi pelaajaa voi osallistua eri laitteilla ja selaimilla. Palvelin ratkaisee kierroksen ja paljastaa valinnat molemmille yhtä aikaa.'],
  ['Kaverihaaste', 'Luo haastelinkki ja lähetä se kaverille. Linkki avaa saman pelihuoneen suoraan selaimessa. Mukaan pääsee ilman asennusta tai rekisteröitymistä.']
 ],
 achievements: [
  ['Tilastot ja tulostaulut', 'Ensimmäisen version tavoitteena on kirjata voitot, tappiot ja tasapelit sekä kunkin tuloksen peräkkäiset putket ja omat ennätykset. Tulostaulujen sarjat ja laskentasäännöt ovat vielä avoinna.'],
  ['Kahdeksan alustavaa saavutusta', 'Nimet ja ehdot ovat esimerkkejä. Myös täysin ennakoitavasta tappiosta voisi saada palkinnon.',table(['Saavutus','Avaamisehto'],[
   ['Geological Commitment','Valitse kivi 100 kertaa peräkkäin.'],['Against All Odds','Häviä vastustajalle, joka valitsee aina kiven.'],['Mutual Disappointment','Valitkaa molemmat paperisakset samalla kierroksella.'],['Unstoppable Force','Voita 10 kierrosta peräkkäin.'],['Immovable Objects','Pelaa 100 tasapeliä peräkkäin.'],['A Bold Strategy','Valitse paperisakset ensimmäisen kerran.'],['Nothing Happened','Pelaa yhteensä 1 000 tasapeliä.'],['Perfectly Balanced','Valitkaa molemmat kivi samalla kierroksella.']
  ])]
 ],
 ui: [
  ['Puhelin ensin', 'Pelin pääosassa on kaksi suurta valintapainiketta, Rock ja Paper Scissors. Saman pelin on tarkoitus toimia myös tabletilla ja tietokoneella.'],
  ['Haasteesta paljastukseen', 'Kaverin linkki avaa pelihuoneen. Valitset siirtosi ja odotat vastustajaa. Kun molemmat ovat valmiita, näette siirrot ja kierroksen tuloksen.'],
  ['Jaettava pelikokemus', 'Haastelinkki on ensisijainen tapa kutsua uusia pelaajia. Myöhemmin myös tuloksia, ennätysputkia ja saavutuksia voisi jakaa kavereille.']
 ],
 visuals: [
  ['Huippu-urheilun vakavuudella', 'Peli suhtautuu kahden kiven väliseen tasapeliin kuin maailman tärkeimpään e-urheilufinaaliin. Ilme on minimalistinen ja viimeistelty.'],
  ['Paljastuksen hetki', 'Animaatiot ja äänitehosteet antavat painoa hetkelle, jolloin kaksi täsmälleen samanlaista valintaa paljastuu jälleen. Pelin logo, värit, typografia ja grafiikkatyyli ovat vielä avoinna.']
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
  ['Yksi selainpeli eri laitteille', 'Pelilogiikka, käyttöliittymä ja julkaisualustojen omat toiminnot pidetään erillään. Näin samaa peliä voi tarjota omalla sivulla ja myöhemmin muualla.'],
  ['Näin palvelin ratkaisee kierroksen', 'Kumpikin selain lähettää oman valintansa pelihuoneeseen. Palvelin pitää ensimmäisen siirron salassa, odottaa toista ja lähettää sitten molemmat valinnat sekä tuloksen kummallekin pelaajalle.'],
  ['Alustava tekninen ehdotus', 'Tekniikoita ei ole vielä lukittu. Erillistä pelimoottoria ei alustavasti tarvita.',table(['Osa','Ehdotus'],[
   ['Selain','TypeScript, HTML5 ja CSS'],['Rakennustyökalu','Vite'],['Sivuston julkaisu','Cloudflare Pages tai Workers Static Assets'],['Palvelinlogiikka','Cloudflare Workers'],['Pelihuoneet','Durable Objects'],['Reaaliaikaiset viestit','WebSocket'],['Pysyvät tilastot','Cloudflare D1']
  ])],
  ['Pelaaminen ilman tiliä', 'Yksi vaihtoehto on satunnainen pelaajatunniste ja palvelimen hallitsema istunto. Nimimerkki, tilastot ja saavutukset voitaisiin liittää tunnisteeseen. Profiilin palauttaminen toisella laitteella vaatii vielä suunnittelua.'],
  ['Toimivuus ja reilu peli', 'Testauksessa painottuvat eri selaimet, valintojen salassapito ja tulosten oikeellisuus. Käyttämättömät huoneet suljettaisiin automaattisesti. Käyttörajoituksilla ehkäistäisiin bottien aiheuttamaa kuormaa.']
 ],
 roadmap: [
  ['Ensimmäinen versio · Oma verkkosivusto', 'Tavoitteena on mobiililähtöinen selainpeli, joka avautuu suoraan omassa osoitteessaan. Yksinpeli, kaksinpeli, haastelinkit, tilastot, saavutukset ja tulostaulut kuuluvat tavoiteltuun kokonaisuuteen.'],
  ['Mahdollinen rinnakkaisjulkaisu · itch.io', 'Vaihtoehtoina ovat selainversio, ladattava versio tai erillinen maksullinen erikoisversio. Peruspeli säilyy ilmaisena.'],
  ['Myöhempiä peli-ideoita', 'Keräiltävät kivet ja sakset, pelaajatasot, päivittäiset haasteet, turnaukset ja yhteisön tilastot voisivat tuoda vaihtelua. Myös kaverilistat, satunnainen vastustajahaku ja uudet tietokonevastustajat ovat mahdollisia.'],
  ['Muita alustavaihtoehtoja', 'Kotinäytölle asennettava verkkosovellus (PWA), CrazyGames, Poki, Steam, Google Play ja App Store ovat mahdollisuuksia ensimmäisen version jälkeen.']
 ],
 tasks: [
  ['Suunnitteluvaihe', 'Pelattavaa versiota ei vielä ole. Pelin perussääntö ja ilmainen pelaaminen on sovittu. <a href="#decisions">Lue päätökset →</a>'],
  ['Ensimmäisen version tavoitteet', 'Pelimuodot, haastelinkit, tilastot ja saavutukset on kuvattu luonnoksessa. <a href="#gdd">Lue pelisuunnitelma →</a>'],
  ['Vielä avoinna', 'Vastustajien hahmot, tulostaulujen säännöt, lopullinen ilme ja tekniikat odottavat valintaa. Kosmeettisten tuotteiden julkaisemisesta ei ole päätöstä.']
 ]
};
const $ = id => document.getElementById(id);
const icon = p => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p[2]}"/></svg>`;
const groups = {0:'Peli',1:'Suunnittelu',9:'Seuranta'};
$('nav').innerHTML = pages.map((p,i) => (groups[i] ? `<small>${groups[i]}</small>` : '') +
 `<a href="#${p[0]}">${icon(p)}${p[1]}</a>`).join('');
const card = p => `<a class="card" href="#${p[0]}"><span>${icon(p)}</span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 19L19 5M6 5h13v13"/></svg></i><h3>${p[1]}</h3><p>${p[3]}</p></a>`;
function home(){
 return `<section class="hero"><div><small>Pelin alkusuunnitelma</small><h1>Rock,<br>Paper Scissors</h1><p class="tagline"><em>One missing comma. <span>(In)finite possibilities.</span></em></p><a class="cta" href="#gdd">Lue pelisuunnitelma　→</a></div><img src="duel.svg" alt=""></section>
 <section class="summary">
 <h2>Kivi, paperi, sakset 2.0 – turhat ominaisuudet poistettu.</h2>
 <div><small>Perusidea</small>
 <p>Kivi, paperi, sakset… Ei kun <strong>kivi, paperisakset.</strong> Yksi pilkku pois, ja kivestä tuli voittamaton. Kuinka monta tasapeliä jaksat ennen kuin valitset sakset?</p>
 <a href="#concept">Tutustu pelin ideaan →</a></div>
 <div><small>Ensimmäisen version tavoite</small>
 <p>Kaveri avaa linkin puhelimellaan ja pääsee suoraan samaan pelihuoneeseen. Asennusta tai tiliä ei tarvita. Yksinpelissä vastassa on kolme tietokonevastustajaa.</p>
 <a href="#modes">Tutustu pelimuotoihin →</a></div>
 <ul class="changes" aria-label="Parannukset alkuperäiseen verrattuna">
 <li><strong>50 %</strong> vähemmän pilkkuja</li>
 <li><strong>33 %</strong> vähemmän vaihtoehtoja</li>
 <li><strong>100 %</strong> vähemmän paperia</li>
 </ul>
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
 <div class="entries">${(sections[p[0]] || []).map(([title,body,extra=""]) =>
  `<section><h2>${title}</h2><p>${body}</p>${extra}</section>`).join('')}</div>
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

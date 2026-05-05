// ── Configurare comună Chart.js ───────────────────────────────────────────────
const CHART_DEFAULTS = {
    font: { family: "'Nunito', sans-serif", size: 13 },
    colors: {
        verde:  '#3f6b57',
        galben: '#e6b84e',
        rosu:   '#c45a4a',
        menta:  '#b9d6c8',
        bej:    '#f3efe6',
    }
};

// ── Date sub-pagini ───────────────────────────────────────────────────────────
// Conținut extins pentru fiecare card care devine sub-pagină
const SUBPAGES = {
    // MEDIU
    'defrisari': {
        titlu: 'Defrișări masive pentru materii prime',
        sectiuneParinte: 'mediu',
        numeSectiune: 'Impact mediu',
        imagine: 'amazon.png',
        continut: `
            <div class="subpage-intro">
                Defrișările sunt una dintre cele mai vizibile consecințe ale consumerismului modern. Cererea globală pentru materii prime ieftine — lemn, soia, bumbac, ulei de palmier — conduce la distrugerea sistematică a pădurilor tropicale.
            </div>
            <div class="subpage-stat-grid">
                <div class="subpage-stat"><span class="subpage-stat-nr">10.000 km²</span><span>pădure amazoniană defrișată în 2022</span></div>
                <div class="subpage-stat"><span class="subpage-stat-nr">7.500 L</span><span>apă necesară pentru un singur kg de bumbac</span></div>
                <div class="subpage-stat"><span class="subpage-stat-nr">17%</span><span>din emisiile globale de CO₂ provin din defrișări</span></div>
            </div>
            <h3>Ce se întâmplă cu adevărat</h3>
            <p>Conform <em>Global Forest Watch</em>, în 2022 au fost defrișați peste <strong>10.000 km²</strong> din pădurea amazoniană — echivalentul orașului București înmulțit de sute de ori — pentru culturi de soia și creșterea vitelor destinate în mare parte industriei fast food și modei.</p>
            <p>Industria modei este al doilea mare consumator de apă din lume. Producerea unui singur tricou din bumbac necesită aproximativ <strong>2.700 de litri de apă</strong> — suficient pentru a satisface nevoile de hidratare ale unei persoane timp de 2,5 ani. O pereche de jeans necesită până la <strong>7.500 de litri</strong>.</p>
            <p>Culturile de soia care înlocuiesc pădurile amazoniene sunt folosite în mare parte ca furaj pentru animale. Industria cărnii, alimentată de lanțuri fast food globale, este responsabilă indirect pentru o mare parte a defrișărilor din America de Sud.</p>
            <h3>Consecințe pe termen lung</h3>
            <p>Pădurile tropicale sunt „plămânii Pământului" — absorb CO₂ și reglează clima globală. Fiecare hectar defrișat eliberează carbon stocat timp de sute de ani. Specialiștii avertizează că distrugerea a 20-25% din pădurea amazoniană ar putea declanșa un <strong>punct de no-return</strong> climatic, transformând pădurile rămase în savane.</p>
            <h3>Ce poți face tu</h3>
            <div class="subpage-actiune">
                <p>• Alege produse certificate <strong>FSC</strong> (Forest Stewardship Council) pentru lemn și hârtie</p>
                <p>• Verifică dacă hainele tale conțin bumbac organic certificat <strong>GOTS</strong></p>
                <p>• Reduce consumul de carne roșie — legătura dintre fast food și defrișări este directă</p>
                <p>• Folosește aplicația <strong>Good On You</strong> pentru a verifica impactul brandurilor de modă</p>
            </div>
            <div class="subpage-sursa">Surse: Global Forest Watch, UNEP, WWF Living Planet Report 2024</div>
        `
    },
    'poluare': {
        titlu: 'Poluarea apelor și oceanelor cu microplastice',
        sectiuneParinte: 'mediu',
        numeSectiune: 'Impact mediu',
        imagine: 'pacific.png',
        continut: `
            <div class="subpage-intro">
                Microplasticele sunt particule de plastic sub 5mm generate prin degradarea produselor de plastic sau eliberate direct de textile sintetice. Sunt acum prezente în fiecare ecosistem de pe planetă — inclusiv în corpul uman.
            </div>
            <div class="subpage-stat-grid">
                <div class="subpage-stat"><span class="subpage-stat-nr">1,6 mil. km²</span><span>suprafața Great Pacific Garbage Patch</span></div>
                <div class="subpage-stat"><span class="subpage-stat-nr">500.000 tone</span><span>microplastice eliberate în ocean anual din textile</span></div>
                <div class="subpage-stat"><span class="subpage-stat-nr">229×</span><span>peste limita legală — ftalați găsiți în produse Shein</span></div>
            </div>
            <h3>Great Pacific Garbage Patch</h3>
            <p><em>Great Pacific Garbage Patch</em> — insula de deșeuri din Pacific — acoperă peste <strong>1,6 milioane km²</strong>, de trei ori suprafața Franței. Nu este o insulă solidă, ci o concentrație densă de microplastice care plutesc la suprafața oceanului, imposibil de colectat eficient cu tehnologia actuală.</p>
            <h3>Microplasticele din haine</h3>
            <p>Hainele din poliester, materialul preferat al fast fashion-ului (inclusiv <strong>76% din producția Shein</strong>), eliberează sute de mii de microfibre la fiecare spălare. Aceste fibre trec prin filtrele stațiilor de epurare și ajung în râuri, lacuri și oceane, unde sunt ingerate de pești și alte animale marine.</p>
            <p>Microplasticele au fost detectate în sângele uman, în placentă, în plămâni și în laptele matern. Efectele pe termen lung asupra sănătății sunt încă studiate, dar primele cercetări asociază expunerea cronică cu inflamații și perturbări hormonale.</p>
            <h3>Substanțe toxice în produse</h3>
            <p>O investigație <strong>Greenpeace Germania (2024)</strong> a testat 144 de produse Shein, Temu și AliExpress. O pereche de pantofi Shein conținea ftalați la un nivel de <strong>229 ori peste limita legală</strong> admisă în UE. Substanțele chimice PFAS („forever chemicals") nu se descompun niciodată în mediu.</p>
            <h3>Ce poți face tu</h3>
            <div class="subpage-actiune">
                <p>• Instalează un <strong>filtru Guppyfriend</strong> sau <strong>Cora Ball</strong> la mașina de spălat — captează microfibele</p>
                <p>• Alege haine din materiale naturale: bumbac, lână, in, mătase</p>
                <p>• Spală hainele sintetice mai rar și la temperaturi mai scăzute</p>
                <p>• Evită produsele Shein/Temu — calitate scăzută = degradare rapidă = mai multe microplastice</p>
            </div>
            <div class="subpage-sursa">Surse: Greenpeace International 2024, Ocean Conservancy, The Ocean Cleanup</div>
        `
    },
    'co2': {
        titlu: 'Emisii ridicate de CO₂ din transport și producție',
        sectiuneParinte: 'mediu',
        numeSectiune: 'Impact mediu',
        imagine: 'poluare1.png',
        continut: `
            <div class="subpage-intro">
                Industria modei este unul dintre cei mai mari poluatori din lume. Combinația dintre producție intensivă, transport global și eliminare rapidă a produselor creează o amprentă de carbon uriașă.
            </div>
            <div class="subpage-stat-grid">
                <div class="subpage-stat"><span class="subpage-stat-nr">10%</span><span>din emisiile globale CO₂ provin din industria modei</span></div>
                <div class="subpage-stat"><span class="subpage-stat-nr">26,2 mil. tone</span><span>CO₂ emis de Shein în 2024 (+23% față de 2023)</span></div>
                <div class="subpage-stat"><span class="subpage-stat-nr">50×</span><span>transportul aerian e mai poluant decât cel maritim/kg</span></div>
            </div>
            <h3>Industria modei vs. aviație și transport maritim</h3>
            <p>Industria modei generează aproximativ <strong>10% din emisiile globale de CO₂</strong> — mai mult decât totalul zborurilor internaționale și al transportului maritim la un loc (UNEP). Această cifră este adesea subestimată deoarece include nu doar transportul, ci și producția țesăturilor, vopsirea, asamblarea și eliminarea.</p>
            <h3>Problema transportului aerian Shein & Temu</h3>
            <p>Modelul de business al Shein și Temu se bazează pe expedierea directă din China a fiecărui colet individual, adesea pe cale aeriană. Transportul aerian este de <strong>50 de ori mai poluant per kg</strong> decât transportul maritim. O comandă de 1 kg expediată aerian din China produce aprox. <strong>4,75 kg CO₂</strong>.</p>
            <p>Conform propriului Raport de Sustenabilitate Shein 2024, compania a emis <strong>26,2 milioane de tone CO₂</strong> — o creștere de 23,1% față de 2023, în ciuda promisiunilor publice de reducere a emisiilor.</p>
            <h3>Ce poți face tu</h3>
            <div class="subpage-actiune">
                <p>• Alege livrarea standard în locul celei exprese — reduce emisiile cu până la 40%</p>
                <p>• Grupează mai multe comenzi într-una singură</p>
                <p>• Cumpără local sau din magazine fizice când e posibil</p>
                <p>• Calculează-ți amprenta de carbon cu <strong>Carbon Footprint Calculator</strong> (carbonfootprint.com)</p>
            </div>
            <div class="subpage-sursa">Surse: UNEP, Shein Sustainability Report 2024, Stand.earth</div>
        `
    },
    'deseuri': {
        titlu: 'Deșeuri textile — criza din Ghana și Chile',
        sectiuneParinte: 'mediu',
        numeSectiune: 'Impact mediu',
        imagine: 'atacama.png',
        continut: `
            <div class="subpage-intro">
                Criza deșeurilor textile este consecința directă a fast fashion-ului: producție în exces, calitate scăzută, purtare de câteva ori, eliminare rapidă. Deșeurile noastre ajung în cele mai sărace colțuri ale lumii.
            </div>
            <div class="subpage-stat-grid">
                <div class="subpage-stat"><span class="subpage-stat-nr">97 mil. tone</span><span>deșeuri textile generate global în 2023</span></div>
                <div class="subpage-stat"><span class="subpage-stat-nr">15 mil.</span><span>articole second-hand primite săptămânal în Ghana</span></div>
                <div class="subpage-stat"><span class="subpage-stat-nr">40%</span><span>din hainele donate ajung direct la groapa de gunoi</span></div>
            </div>
            <h3>Ghana — Piața Kantamanto</h3>
            <p>Piața Kantamanto din Accra (Ghana) este una dintre cele mai mari piețe de haine second-hand din lume. Primește săptămânal peste <strong>15 milioane de articole</strong> din Europa, SUA și Australia — o mare parte haine fast fashion purtate de 1–2 ori sau niciodată. Conform unui raport Greenpeace (2024), <strong>40% ajung direct la groapa de gunoi</strong> sau sunt arse, eliberând toxine în aer și sol.</p>
            <p>Comunitatea locală de comercianți, numită <em>kayayei</em>, trăiește din sortarea și revânzarea acestor haine. Dar volumul a depășit de mult capacitatea de absorbție: hainele se îngrămădesc pe plaje și în râuri, creând o criză ecologică importată din lumea bogată.</p>
            <h3>Chile — Deșertul Atacama</h3>
            <p>În deșertul Atacama din Chile, munți de haine importate ieftine au format un peisaj apocaliptic vizibil din satelit. Chile importă anual sute de mii de tone de haine second-hand și nevândute. Cele care nu se vând sunt aruncate în deșert, unde se acumulează de decenii. Materialele sintetice nu se descompun — vor rămâne acolo sute de ani.</p>
            <h3>Ce poți face tu</h3>
            <div class="subpage-actiune">
                <p>• Nu dona haine în stare foarte proastă — nu ajută pe nimeni</p>
                <p>• Cumpără mai puțin și mai bine — o haină de calitate durează de 10 ori mai mult</p>
                <p>• Vinde sau schimbă hainele pe <strong>Vinted, OLX</strong> în loc să le arunci</p>
                <p>• Caută programe de <strong>textile recycling</strong> în orașul tău</p>
            </div>
            <div class="subpage-sursa">Surse: Greenpeace 2024, Earth.org, OR Foundation (Ghana)</div>
        `
    },

    // OAMENI
    'datorii': {
        titlu: 'Datorii și stres financiar cronic',
        sectiuneParinte: 'oameni',
        numeSectiune: 'Impact oameni',
        imagine: 'stress.png',
        continut: `
            <div class="subpage-intro">
                Consumerismul modern a creat o cultură a datoriei. Facilități ca „Cumpără acum, plătește mai târziu" și cardurile de credit fac ca oamenii să cheltuie bani pe care nu îi au, generând stres financiar cronic.
            </div>
            <div class="subpage-stat-grid">
                <div class="subpage-stat"><span class="subpage-stat-nr">15.400 £</span><span>datoria medie pe gospodărie în UK (fără ipotecă)</span></div>
                <div class="subpage-stat"><span class="subpage-stat-nr">72%</span><span>dintre utilizatorii BNPL depășesc bugetul lunar</span></div>
                <div class="subpage-stat"><span class="subpage-stat-nr">#1</span><span>stresul financiar — principala cauză a anxietății la tineri</span></div>
            </div>
            <h3>Buy Now, Pay Later — capcana modernă</h3>
            <p>Serviciile BNPL (Buy Now, Pay Later) — Klarna, Afterpay, rata 0% — sunt integrate direct în platforme ca Shein, Temu și majoritatea retailerilor online. Psihologic, amânarea plății reduce „durerea" achiziției: creierul percepe că primești ceva „gratis" acum.</p>
            <p>Conform unui studiu <em>Credit Karma</em> (2024), <strong>72% dintre utilizatorii BNPL</strong> au depășit bugetul lunar din cauza acestor facilități, iar 38% au ratat cel puțin o plată, generând taxe suplimentare și afectând scorul de credit.</p>
            <h3>Legătura dintre datorii și sănătatea mintală</h3>
            <p>Stresul financiar nu este doar o problemă economică — este o problemă de sănătate. <em>American Psychological Association</em> raportează că banii sunt principala sursă de stres pentru adulții sub 35 de ani. Persoanele cu datorii mari raportează niveluri semnificativ mai ridicate de anxietate, depresie și probleme de somn.</p>
            <p>Paradoxul este că mulți oameni cumpără pentru a se simți mai bine emoțional — „retail therapy" — dar cumpărăturile generează datorii care produc și mai mult stres, creând un ciclu dificil de întrerupt.</p>
            <h3>Ce poți face tu</h3>
            <div class="subpage-actiune">
                <p>• Evită serviciile BNPL — dacă nu îți permiți acum, probabil nu ai nevoie</p>
                <p>• Aplică regula <strong>50/30/20</strong>: 50% necesități, 30% dorințe, 20% economii</p>
                <p>• Folosește aplicații de buget: <strong>YNAB, Wallet, Money Dashboard</strong></p>
                <p>• Înainte de o cumpărătură impulsivă, așteaptă <strong>24 de ore</strong></p>
            </div>
            <div class="subpage-sursa">Surse: Money Charity UK 2024, American Psychological Association, Credit Karma 2024</div>
        `
    },
    'oniomanie': {
        titlu: 'Oniomanie — dependența de cumpărături',
        sectiuneParinte: 'oameni',
        numeSectiune: 'Impact oameni',
        imagine: 'oniomanie.png',
        continut: `
            <div class="subpage-intro">
                Oniomănia nu este un „moft" sau o slăbiciune de caracter — este o tulburare comportamentală recunoscută clinic, cu mecanisme similare altor dependențe. Societatea de consum o alimentează deliberat.
            </div>
            <div class="subpage-stat-grid">
                <div class="subpage-stat"><span class="subpage-stat-nr">5-8%</span><span>din populație prezintă simptome de cumpărături compulsive</span></div>
                <div class="subpage-stat"><span class="subpage-stat-nr">80%</span><span>dintre persoanele afectate sunt femei</span></div>
                <div class="subpage-stat"><span class="subpage-stat-nr">↑ 45%</span><span>creștere a cazurilor după lansarea TikTok Shop</span></div>
            </div>
            <h3>Ce este oniomănia</h3>
            <p>Termenul provine din greacă (<em>onios</em> = de vânzare, <em>mania</em> = nebunie) și descrie o tulburare caracterizată prin impulsuri de cumpărare irezistibile, urmate de satisfacție de scurtă durată și ulterior de rușine, vină sau regret. Persoana afectată continuă să cumpere deși recunoaște că comportamentul îi face rău.</p>
            <p>Neurologic, mecanismul este identic cu cel al altor dependențe: anticiparea cumpărăturii activează sistemul dopaminergic, creând un „rush" temporar. Odată ce dopamina scade, apare nevoia unui nou stimul — o nouă cumpărătură.</p>
            <h3>Factori de risc moderni</h3>
            <p>Platformele de social media și aplicațiile de shopping sunt proiectate să maximizeze aceste impulsuri. <strong>TikTok Shop, Instagram Shopping, live shopping</strong> pe Shein combină conținut de entertainment cu posibilitatea de cumpărare instantanee. Cercetările publicate în <em>Frontiers in Psychology</em> (2022) arată că materialismul și expunerea intensă la conținut de influenceri cresc semnificativ riscul cumpărăturilor compulsive.</p>
            <h3>Semne că ai putea fi afectat</h3>
            <div class="subpage-actiune">
                <p>• Cumperi lucruri pe care nu le folosești și le ascunzi</p>
                <p>• Simți anxietate când nu poți cumpăra ceva ce ți-ai dorit</p>
                <p>• Cumpărăturile sunt o modalitate de a gestiona emoții negative</p>
                <p>• Ai datorii din cauza cumpărăturilor dar continui</p>
            </div>
            <h3>Unde poți cere ajutor</h3>
            <div class="subpage-actiune">
                <p>• Terapie cognitiv-comportamentală (CBT) — cel mai eficient tratament dovedit</p>
                <p>• Spenders Anonymous (spendersanonymous.org) — grup de suport</p>
                <p>• Discuție cu un psiholog sau psihiatru pentru evaluare</p>
            </div>
            <div class="subpage-sursa">Surse: Frontiers in Psychology 2022, Journal of Consumer Psychology, APA</div>
        `
    },
    'comparatie': {
        titlu: 'Comparație socială și anxietate pe rețelele sociale',
        sectiuneParinte: 'oameni',
        numeSectiune: 'Impact oameni',
        imagine: 'fomo.png',
        continut: `
            <div class="subpage-intro">
                Rețelele sociale au transformat comparația socială — un mecanism psihologic vechi — într-un fenomen constant și global. Nu ne mai comparăm cu vecinii, ci cu milioane de influenceri care prezintă versiuni idealizate ale vieții.
            </div>
            <div class="subpage-stat-grid">
                <div class="subpage-stat"><span class="subpage-stat-nr">3h+</span><span>timp mediu zilnic pe social media (Gen Z)</span></div>
                <div class="subpage-stat"><span class="subpage-stat-nr">+45%</span><span>anxietate legată de imagine la utilizatorii Instagram 3h/zi</span></div>
                <div class="subpage-stat"><span class="subpage-stat-nr">81%</span><span>dintre consumatori cumpără pe baza postărilor prietenilor</span></div>
            </div>
            <h3>FOMO — Fear of Missing Out</h3>
            <p>FOMO este anxietatea că alții trăiesc experiențe mai bune decât tine. Platformele de social media sunt proiectate să amplifice FOMO: algoritmii prioritizează conținut aspirațional — vacanțe, haine noi, restaurante scumpe — creând impresia că toți ceilalți trăiesc mai bine.</p>
            <p>Un studiu publicat în <em>PLOS ONE</em> (2025, Bartosiak et al., Ohio State University) pe 863 de adulți între 18–40 de ani confirmă că FOMO mediază negativ impactul consumului de conținut de influenceri asupra sănătății mintale.</p>
            <h3>Influencerii și consumul ostentativ</h3>
            <p>Un studiu publicat în <em>Heliyon</em> (2024) a demonstrat că expunerea la influenceri pe social media crește semnificativ consumul ostentativ prin mecanisme de comparație socială și materialism indus. Influencerii care promovează „haul-uri" Shein și Temu normalizează cumpăratul excesiv și îl prezintă ca entertainment.</p>
            <h3>Ce poți face tu</h3>
            <div class="subpage-actiune">
                <p>• Limitează timpul pe social media la <strong>max. 1 oră/zi</strong> — folosește Screen Time (iOS) sau Digital Wellbeing (Android)</p>
                <p>• Unfollow conturile care îți generează FOMO sau sentimente de inferioritate</p>
                <p>• Înlocuiește scrolling-ul cu activități offline: sport, citit, socializare față în față</p>
                <p>• Încearcă o <strong>„detox digital"</strong> de o săptămână și observă cum te simți</p>
            </div>
            <div class="subpage-sursa">Surse: PLOS ONE 2025, Heliyon 2024, Talent Resources 2025</div>
        `
    },
    'muncitori': {
        titlu: 'Muncitorii invizibili din spatele prețurilor mici',
        sectiuneParinte: 'oameni',
        numeSectiune: 'Impact oameni',
        imagine: 'sheinw.png',
        continut: `
            <div class="subpage-intro">
                Prețurile extrem de mici ale fast fashion-ului nu reflectă eficiență economică reală — reflectă externalizarea costurilor asupra celor mai vulnerabili: muncitorii din fabricile din Asia și Africa.
            </div>
            <div class="subpage-stat-grid">
                <div class="subpage-stat"><span class="subpage-stat-nr">75h</span><span>săptămâna de lucru documentată în fabricile Shein</span></div>
                <div class="subpage-stat"><span class="subpage-stat-nr">3 USD</span><span>salariul pe zi al multor muncitori textile din Bangladesh</span></div>
                <div class="subpage-stat"><span class="subpage-stat-nr">71%</span><span>din furnizorii Shein auditați au primit calificativul C sau mai mic</span></div>
            </div>
            <h3>Cine face hainele tale ieftine</h3>
            <p>O investigație jurnalistică citată de <em>Yale Climate Connections</em> (2024) a dezvăluit că muncitorii din fabricile furnizorilor Shein lucrează în mod regulat <strong>75 de ore pe săptămână</strong> — cu 35 de ore peste limita legală chineză. Salariul per articol produs poate fi de câțiva cenți.</p>
            <p>În Bangladesh, principalul producător de textile după China, salariul minim în industria confecțiilor este de aproximativ <strong>95 USD pe lună</strong> — insuficient pentru un trai decent. Muncitorii, majoritar femei tinere din medii rurale, nu au putere de negociere față de marile corporații.</p>
            <h3>Tragedia de la Rana Plaza — o lecție neînvățată</h3>
            <p>În 2013, clădirea Rana Plaza din Dhaka (Bangladesh) s-a prăbușit, ucigând <strong>1.134 de muncitori</strong> și rănind peste 2.500. Clădirea adăpostea fabrici care produceau pentru branduri occidentale. Zece ani mai târziu, condițiile de muncă din industria textilă s-au îmbunătățit modest — volumele de producție au crescut dramatic.</p>
            <h3>Ce poți face tu</h3>
            <div class="subpage-actiune">
                <p>• Alege branduri certificate <strong>Fair Trade</strong> sau <strong>SA8000</strong> — standarde de muncă verificate</p>
                <p>• Verifică brandul pe <strong>Fashion Revolution Transparency Index</strong></p>
                <p>• Cumpără second-hand — nicio muncă suplimentară nu este generată</p>
                <p>• Cere brandurilor să publice lista fabricilor furnizoare (#WhoMadeMyClothes)</p>
            </div>
            <div class="subpage-sursa">Surse: Yale Climate Connections 2024, Clean Clothes Campaign, ILO, Fashion Revolution</div>
        `
    }
};

// ── Sistem sub-pagini ─────────────────────────────────────────────────────────
let subpageHistory = null; // secțiunea din care s-a deschis sub-pagina

function showSubpage(subpageId) {
    const data = SUBPAGES[subpageId];
    if (!data) return;

    subpageHistory = data.sectiuneParinte;

    // Construiește HTML-ul sub-paginii
    const container = document.getElementById('subpage-container');
    container.innerHTML = `
        <div class="subpage-back-bar">
            <button class="subpage-back-btn" onclick="closeSubpage()">← Înapoi la ${data.numeSectiune}</button>
        </div>
        <h2>${data.titlu}</h2>
        ${data.imagine ? `<img class="card-img subpage-hero-img"
            src="${data.imagine}"
            onerror="this.src='https://placehold.co/800x300/3f6b57/ffffff?text=${encodeURIComponent(data.titlu)}'"
            alt="${data.titlu}">` : ''}
        ${data.continut}
    `;

    // Ascunde toate secțiunile, arată sub-pagina
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    container.classList.add('active');

    // Dezactivează butoanele din nav
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeSubpage() {
    const container = document.getElementById('subpage-container');
    container.classList.remove('active');
    container.innerHTML = '';
    if (subpageHistory) {
        showSection(subpageHistory);
        subpageHistory = null;
    }
}

// ── Carduri expandabile sau navigabile ───────────────────────────────────────
function initExpandableCards() {
    document.querySelectorAll('.expandable-card').forEach(card => {
        const header    = card.querySelector('.card-header');
        const toggleBtn = card.querySelector('.card-toggle');
        const content   = card.querySelector('.card-content');
        const subpageId = card.getAttribute('data-subpage');

        if (!header) return;

        header.style.cursor = 'pointer';

        // Dacă cardul are data-subpage, click duce la sub-pagină
        if (subpageId && SUBPAGES[subpageId]) {
            // Schimbă indicatorul vizual
            if (toggleBtn) toggleBtn.textContent = '→';

            header.addEventListener('click', (e) => {
                if (e.target.classList.contains('card-toggle')) {
                    showSubpage(subpageId);
                    return;
                }
                showSubpage(subpageId);
            });
            if (toggleBtn) toggleBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                showSubpage(subpageId);
            });
        } else if (content) {
            // Comportament normal: expandabil
            const toggleCard = () => {
                content.classList.toggle('show');
                if (toggleBtn) toggleBtn.textContent = content.classList.contains('show') ? '▲' : '▼';
            };
            header.addEventListener('click', (e) => {
                if (e.target.classList.contains('card-toggle')) return;
                toggleCard();
            });
            if (toggleBtn) toggleBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleCard();
            });
        }
    });
}

// ── Date globale chestionar ───────────────────────────────────────────────────
let allResponses = [];

function loadGlobalData() {
    const stored = localStorage.getItem("consumerism_global_responses_v2");
    if (stored) {
        try { allResponses = JSON.parse(stored); } catch (e) { allResponses = []; }
    }
    if (allResponses.length === 0) {
        allResponses = [
            { q1:0, q2:0, q3:0, q4:0, q5:0, q6:0, q7:0, totalScore:0  },
            { q1:1, q2:1, q3:1, q4:1, q5:1, q6:1, q7:1, totalScore:7  },
            { q1:2, q2:2, q3:2, q4:2, q5:2, q6:2, q7:2, totalScore:14 },
            { q1:1, q2:2, q3:1, q4:2, q5:1, q6:2, q7:1, totalScore:10 }
        ];
        saveGlobalData();
    }
    updateGlobalStats();
}

function saveGlobalData() {
    localStorage.setItem("consumerism_global_responses_v2", JSON.stringify(allResponses));
}

function addGlobalResponse(resp) {
    allResponses.push(resp);
    saveGlobalData();
    updateGlobalStats();
}

function resetAllGlobalData() {
    if (confirm("Ștergi definitiv toate răspunsurile?")) {
        allResponses = [];
        saveGlobalData();
        updateGlobalStats();
        alert("Resetat.");
    }
}

// ── Calcul statistici ─────────────────────────────────────────────────────────
function calculeazaProfiluri() {
    let controlat = 0, moderat = 0, ridicat = 0;
    for (const r of allResponses) {
        if      (r.totalScore <= 4) controlat++;
        else if (r.totalScore <= 9) moderat++;
        else                        ridicat++;
    }
    return { controlat, moderat, ridicat };
}

function calculeazaMediaSatisfactie() {
    const byProfil = { controlat: [], moderat: [], ridicat: [] };
    for (const r of allResponses) {
        if      (r.totalScore <= 4) byProfil.controlat.push(r.q7);
        else if (r.totalScore <= 9) byProfil.moderat.push(r.q7);
        else                        byProfil.ridicat.push(r.q7);
    }
    const avg = arr => arr.length ? +(arr.reduce((a,b)=>a+b,0)/arr.length).toFixed(2) : 0;
    return {
        controlat: avg(byProfil.controlat),
        moderat:   avg(byProfil.moderat),
        ridicat:   avg(byProfil.ridicat)
    };
}

// ── Grafice ────────────────────────────────────────────────────────────────────
let chartProfil = null, chartSatisfactie = null;

function construiesteGraficProfil(controlat, moderat, ridicat) {
    if (chartProfil) chartProfil.destroy();
    const ctx = document.getElementById('distributieProfilChart')?.getContext('2d');
    if (!ctx) return;

    chartProfil = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Consum\ncontrolat', 'Consum\nmoderat', 'Consum\nridicat'],
            datasets: [{
                label: 'Participanți',
                data: [controlat, moderat, ridicat],
                backgroundColor: [
                    'rgba(63,107,87,0.85)',
                    'rgba(230,184,78,0.85)',
                    'rgba(196,90,74,0.85)'
                ],
                borderColor: [
                    CHART_DEFAULTS.colors.verde,
                    CHART_DEFAULTS.colors.galben,
                    CHART_DEFAULTS.colors.rosu
                ],
                borderWidth: 2,
                borderRadius: 10,
                borderSkipped: false,
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: ctx => ` ${ctx.raw} participanți`
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { font: CHART_DEFAULTS.font }
                },
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(0,0,0,0.05)' },
                    ticks: {
                        stepSize: 1,
                        font: CHART_DEFAULTS.font
                    }
                }
            }
        }
    });
}

function construiesteGraficSatisfactie(medii) {
    if (chartSatisfactie) chartSatisfactie.destroy();
    const ctx = document.getElementById('corelatieFericireChart')?.getContext('2d');
    if (!ctx) return;

    chartSatisfactie = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Consum controlat', 'Consum moderat', 'Consum ridicat'],
            datasets: [{
                label: 'Nemulțumire medie față de viață',
                data: [medii.controlat, medii.moderat, medii.ridicat],
                borderColor: CHART_DEFAULTS.colors.rosu,
                backgroundColor: 'rgba(196,90,74,0.08)',
                borderWidth: 3,
                pointRadius: 8,
                pointBackgroundColor: [
                    CHART_DEFAULTS.colors.verde,
                    CHART_DEFAULTS.colors.galben,
                    CHART_DEFAULTS.colors.rosu
                ],
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                tension: 0.3,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: { font: CHART_DEFAULTS.font, usePointStyle: true }
                },
                tooltip: {
                    callbacks: {
                        label: ctx => {
                            const v = ctx.raw;
                            const eticheta = v <= 0.5 ? 'Fericit' : v <= 1.4 ? 'Mediu' : 'Nemulțumit';
                            return ` Nemulțumire medie: ${v} (${eticheta})`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { font: CHART_DEFAULTS.font }
                },
                y: {
                    min: 0, max: 2.2,
                    grid: { color: 'rgba(0,0,0,0.05)' },
                    ticks: {
                        font: CHART_DEFAULTS.font,
                        callback: v => v === 0 ? 'Fericit' : v === 1 ? ' Mediu' : v === 2 ? ' Nemulțumit' : ''
                    }
                }
            }
        }
    });
}

// ── Actualizează statistici ───────────────────────────────────────────────────
function updateGlobalStats() {
    const total = allResponses.length;
    document.getElementById("totalParticipanti").innerText = total;

    if (total === 0) {
        document.getElementById("medieScorGlobal").innerText = "-";
        document.getElementById("profilVerde").innerText = "-";
        document.getElementById("profilRosu").innerText = "-";
        if (chartProfil)      { chartProfil.destroy();      chartProfil      = null; }
        if (chartSatisfactie) { chartSatisfactie.destroy(); chartSatisfactie = null; }
        return;
    }

    const sumScores = allResponses.reduce((acc, r) => acc + r.totalScore, 0);
    document.getElementById("medieScorGlobal").innerText = (sumScores / total).toFixed(1);

    const { controlat, moderat, ridicat } = calculeazaProfiluri();
    document.getElementById("profilVerde").innerText = Math.round((controlat / total) * 100) + "%";
    document.getElementById("profilRosu").innerText  = Math.round((ridicat  / total) * 100) + "%";

    construiesteGraficProfil(controlat, moderat, ridicat);

    const medii = calculeazaMediaSatisfactie();
    construiesteGraficSatisfactie(medii);
}

// ── Interpretare individuală ──────────────────────────────────────────────────
const PROFILE_DATA = {
    controlat: {
        titlu:      "Consum controlat ✅",
        culoare:    "verde",
        explicatie: "Ai un comportament echilibrat. Nu depinzi de cumpărături pentru a te simți bine.",
        sfaturi:    ["Continuă să fii un consumator conștient!", "Împărtășește obiceiurile tale bune cu prietenii."]
    },
    moderat: {
        titlu:      "Consum moderat ⚠️",
        culoare:    "galben",
        explicatie: "Ești uneori influențat de mediul din jur. Ai un echilibru relativ, dar există tendințe impulsive.",
        sfaturi:    ["Fă o listă înainte de cumpărături.", "Așteaptă 24 de ore înainte de achiziții impulsive."]
    },
    ridicat: {
        titlu:      "Consum ridicat 🔴",
        culoare:    "rosu",
        explicatie: "Cumpărăturile îți influențează frecvent starea. Există risc de insatisfacție și dependență de consum.",
        sfaturi:    ["Încearcă o lună de minimalism conștient.", "Caută surse de bucurie care nu costă: natură, mișcare, relații."]
    }
};

function getProfilKey(scor) {
    if (scor <= 4) return 'controlat';
    if (scor <= 9) return 'moderat';
    return 'ridicat';
}

function interpretareIndividuala(raspuns) {
    const scor   = raspuns.totalScore;
    const profil = PROFILE_DATA[getProfilKey(scor)];

    const analizaQ3 = raspuns.q3 === 2
        ? "• Satisfacția după cumpărături dispare foarte repede."
        : raspuns.q3 === 1 ? "• Satisfacția durează câteva zile."
        : "• Ești capabil să te bucuri de ceea ce ai pe termen lung.";

    const analizaQ7 = raspuns.q7 === 2
        ? "• Nivel de satisfacție cu viața fără bunuri materiale: scăzut."
        : raspuns.q7 === 1 ? "• Satisfacție medie cu viața."
        : "• Satisfacție ridicată cu viața. Felicitări!";

    return `
        <div class="interpretare-card">
            <div class="interpretare-titlu">${profil.titlu}</div>
            <div class="nivel-bar">
                <div class="nivel-fill ${profil.culoare}" style="width:${(scor/14)*100}%"></div>
            </div>
            <div class="scor-total">Scor total: ${scor} / 14</div>
            <p>${profil.explicatie}</p>
            <div class="interpretare-sfat">
                <strong>Analiza răspunsurilor:</strong><br>
                ${analizaQ3}<br>${analizaQ7}
            </div>
            <div class="interpretare-sfat">
                <strong>Ce poți face mai bine:</strong><br>
                ${profil.sfaturi.map(s => `• ${s}`).join('<br>')}
            </div>
        </div>`;
}

// ── Chestionar UI ─────────────────────────────────────────────────────────────
let currentAnswers = { q1:null, q2:null, q3:null, q4:null, q5:null, q6:null, q7:null };

function initQuestionnaireUI() {
    document.querySelectorAll('.question').forEach(q => {
        const qid = q.getAttribute('data-qid');
        q.querySelectorAll('.option-btn').forEach(opt => {
            opt.addEventListener('click', () => {
                q.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
                opt.classList.add('selected');
                currentAnswers[`q${qid}`] = parseInt(opt.getAttribute('data-value'));
            });
        });
    });
}

function resetFormulary() {
    currentAnswers = { q1:null, q2:null, q3:null, q4:null, q5:null, q6:null, q7:null };
    document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
    document.getElementById("interpretareContainer").style.display = "none";
}

function getCompleteAnswers() {
    for (let i = 1; i <= 7; i++) {
        if (currentAnswers[`q${i}`] === null) return null;
    }
    return {
        ...currentAnswers,
        totalScore: Object.values(currentAnswers).reduce((a,b) => a+b, 0)
    };
}

// ── Navigare secțiuni ─────────────────────────────────────────────────────────
function showSection(sectionId) {
    document.getElementById('subpage-container')?.classList.remove('active');
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById(sectionId)?.classList.add('active');
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-section') === sectionId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── Init ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    loadGlobalData();
    initQuestionnaireUI();
    initExpandableCards();

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            showSection(btn.getAttribute('data-section'));
        });
    });

    document.getElementById('trimiteBtn')?.addEventListener('click', () => {
        const r = getCompleteAnswers();
        if (!r) {
            alert("Completează toate cele 7 întrebări!");
        } else {
            addGlobalResponse(r);
            const c = document.getElementById("interpretareContainer");
            c.innerHTML = interpretareIndividuala(r);
            c.style.display = "block";
            c.scrollIntoView({ behavior: "smooth" });
        }
    });

    document.getElementById('resetFormBtn')?.addEventListener('click', resetFormulary);
    document.getElementById('resetAllDataBtn')?.addEventListener('click', resetAllGlobalData);
});

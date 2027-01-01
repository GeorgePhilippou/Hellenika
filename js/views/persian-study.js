/* Chapter routes and diagrams for the Persian Wars. All coordinates are schematic. */
export const chapters = [
  ['overview','Overview','The Greco-Persian Wars','How did a revolt on the coast of Asia lead to the capture of Athens, and how did the defenders become an imperial power?'],
  ['chronicle','Chronicle','From Cyrus to Callias','Follow the war across three generations. Each question links to the passage behind the answer.'],
  ['campaigns','Campaigns','Across the Aegean','Trace the changing direction of the war. The coastline is modern and the routes show the broad course of each expedition.'],
  ['battles','Battles','Six battles, two fronts','Read the fighting on land alongside the fortunes of the fleets. Each diagram isolates one decision or turning point.'],
  ['people','People','Choices under pressure','The same campaign looked very different from a royal council, a city assembly and the deck of a ship.'],
  ['evidence','Evidence','How do we know?','Compare the claims of a king, the testimony of a monument and the stories told by the victors.'],
];
export const campaigns = [
  ['revolt','498 BC','Sardis','The revolt reaches inland','The rebels sailed to Ephesus and marched inland towards Sardis. A road connected the coastal world to a Persian administrative centre. When the allies withdrew, the same route left them exposed to pursuit.',
    [[1,'Ephesus','Sardis']],['Ephesus','Sardis','Miletus'],'sardis'],
  ['athos','492 BC','Athos','The long northern approach','Mardonius used the coast to keep his army and fleet within reach of one another. The headland of Mount Athos forced ships into exposed water. The loss of ships there helps explain the canal built for the next great expedition.',
    [[0,'Thasos',[24.12,40.31],[24.46,39.99],'Athos'],[0,'Hellespont',[26.25,40.95],[25,41.02],[24.4,40.95],'Therma']],['Thasos','Athos','Therma','Hellespont'],'athos'],
  ['marathon','490 BC','Marathon','An island crossing','Datis and Artaphernes crossed from Samos by way of the islands. Eretria fell first. From Euboea it was a short crossing to the plain of Marathon. A surviving fleet could still round Sounion and threaten Athens.',
    [[0,'Samos',[26.05,37.5],'Naxos','Delos',[24.35,37.9],[24.13,38.17],'Eretria','Marathon',[24.18,37.8],[24.1,37.53],[23.9,37.59],'Athens']],['Samos','Naxos','Delos','Eretria','Marathon','Athens'],'eretria'],
  ['xerxes','480 BC','Xerxes','An army crosses into Europe','The bridge over the Hellespont brought the army into Thrace. Depots supplied the northern march. South of Therma the roads into Thessaly led towards Thermopylae. The allied fleet guarded Artemisium, then withdrew to Salamis. The dashed line connects those stations along one possible route.',
    [[0,'Sardis',[27.2,39.1],'Hellespont',[26.3,40.95],[25.4,41.02],[24.4,40.95],'Therma',[22.35,40.25],[22.4,39.6],'Thermopylae','Athens'],[1,'Artemisium',[23.4,39.16],[23.0,39.1],[22.87,38.88],[23.26,38.62],[23.59,38.46],[24.15,38.1],[24.15,37.52],[23.89,37.48],'Salamis']],['Sardis','Hellespont','Therma','Thermopylae','Artemisium','Salamis','Athens'],'supply'],
  ['mycale','479 BC','Mycale','The initiative changes hands','While the land armies met at Plataea, the allied fleet went east from Delos to Samos. The Persians brought their ships ashore at Mycale. The decisive action on this coast was a land assault by men who had come by sea.',
    [[1,'Delos',[26.3,37.34],'Samos','Mycale']],['Plataea','Delos','Samos','Mycale'],'mycale'],
];
const sites = {
  Sardis:[28.04,38.49,10,-11], Ephesus:[27.34,37.94], Miletus:[27.28,37.53,10,20], Eretria:[23.8,38.39,-12,-12],
  Thasos:[24.7,40.7], Athos:[24.33,40.16,10,22], Therma:[22.94,40.64], Hellespont:[26.4,40.2],
  Samos:[26.9,37.69,-11,22], Naxos:[25.38,37.1], Delos:[25.27,37.4,-12,-12],
  Marathon:[23.96,38.15,12,8], Athens:[23.73,37.98,12,25], Thermopylae:[22.54,38.8,-12,6],
  Artemisium:[23.24,39.05], Salamis:[23.54,37.95,-12,7], Plataea:[23.27,38.22], Mycale:[27.15,37.69],
};
function chart(land, stage) {
  const box={revolt:'300 183 410 308',athos:'105 0 550 246',marathon:'180 238 405 255',mycale:'122 230 515 255'}[stage[0]]||'0 0 720 510';
  const [left,top,,height]=box.split(' ').map(Number);
  const point=([x,y])=>[(x-20.4)*78,(41.55-y)*100];
  const xy=p=>point(typeof p==='string'?sites[p]:p).map(Math.round).join(',');
  const coast=land.filter(r=>r.some(([x,y])=>x>=20&&x<=30&&y>=35&&y<=42)).map(r=>'M'+r.map(xy).join('L')+'Z').join('');
  return `<svg viewBox="${box}" role="img" aria-label="${stage[3]}. ${stage[4]}">
    <rect width="720" height="510" fill="#c6dfe5"/><path d="${coast}" fill-rule="evenodd" fill="#ebe4cf" stroke="#ac9e83"/>
    <text x="365" y="275" fill="#466f7d" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="21">Aegean Sea</text>
    ${stage[5].map(([side,...path],i)=>`<defs><marker id="end${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path fill="${side?'#145879':'#983a20'}" d="M0 0L10 5L0 10Z"/></marker></defs>
      <polyline fill="none" stroke="${side?'#145879':'#983a20'}" stroke-linejoin="round" stroke-width="4" ${side?'stroke-dasharray="9 5"':''} points="${path.map(xy).join(' ')}" marker-end="url(#end${i})"/> `).join('')}
    ${stage[6].map(name=>{
      let [,,dx=10,dy=-11]=sites[name];
      if(stage[0]==='revolt' && name==='Ephesus')dx=-12;
      return `<g transform="translate(${xy(name)})"><circle r="5" stroke="white" stroke-width="2" fill="#292720"/><text x="${dx}" y="${dy}" text-anchor="${dx<0?'end':'start'}" style="font:600 17px Georgia;paint-order:stroke;stroke:#f9f6ec;stroke-width:4;fill:#28241e">${name}</text></g>`;
    }).join('')}
    <g transform="translate(${left},${top+height-510})"><path d="M36 451v-32l-7 12 7-5 7 5-7-12" stroke="#30474c" fill="#30474c"/><text x="29" y="410" fill="#30474c">N</text></g>
  </svg>`;
}
export const battles=[
  ['marathon','The centre gives way','The allied line was thin in the middle. Persian troops pushed through it, separating the struggle in the centre from those on the flanks.','The victorious wings converged on the Persian centre. What looks like a deliberate trap on a diagram may have been a response to events.', 'Allied wings','Persian centre','M55 62L115 62 M305 62L365 62','M210 50V152','M60 153Q62 66 169 105 M360 153Q360 66 251 105'],
  ['thermopylae','A second route','In the narrow pass, the Persians could bring only part of their strength to bear. The defenders also had to guard a path through the hills.','A Persian detachment bypassed the front and appeared behind the defenders. The final stand followed the withdrawal of much of the allied force.', 'Pass guard','Persian column','M15 90H405 M15 133H405','M42 110H174 M82 105Q188 -40 344 105','M288 112H216'],
  ['artemisium','Bows outwards','In one encounter, the allied ships drew their sterns inwards. A ship approaching the formation would meet a ram.','The allies broke out on a signal. Later losses and the fall of the pass made withdrawal a better option than repeating the fight.', 'Allied ships','Opposing fleet','M210 110m-49 0a49 49 0 1 0 98 0a49 49 0 1 0 -98 0','M55 60L113 87 M365 60L307 87','M182 110L120 145 M238 110L300 145 M210 91V39'],
  ['salamis','A crowded channel','In confined water the ships behind the front rank needed room to manoeuvre. A ship trying to back away could meet its own reinforcements.','Aeschylus pictures broken oars and ships striking friendly vessels. The exact starting lines of the fleets remain uncertain.', 'Allied fleet','Royal fleet','M20 24Q212 114 400 24 M20 194Q230 120 400 194','M65 71L177 96 M65 147L175 124 M189 110L115 110','M351 80L238 109 M351 139L238 119'],
  ['plataea','A broken withdrawal','Persian cavalry cut off easy access to water. During a night movement the allied line broke into groups that could no longer support one another easily.','The attackers closed on separated units. The death of Mardonius and the collapse of his guard turned a dangerous withdrawal into an allied victory.', 'Allied groups','Pursuit','M30 90H385','M87 35V117 M315 35V117','M88 128L45 173 M315 171L315 133 M202 130V180'],
  ['mycale','Ships ashore','The Persian fleet sheltered behind a fortified position on shore. This removed the need for the allies to win a contest of ramming and manoeuvre.','The allies landed and stormed the enclosure. The change of sides by local contingents deepened the Persian defeat.', 'Landing force','Camp defenders','M12 146Q201 115 410 146 M130 120V47H290V120Z','M180 64V99 M244 64V99','M85 180L146 102 M329 180L273 102'],
];
const annotations={
  marathon:[['Breakthrough',210,27],['Wings turn in',210,192]],
  thermopylae:[['Mountain path',207,25],['Narrow pass',211,166],['Sea',210,196]],
  artemisium:[['Bows face outwards',210,200]],
  salamis:[['Shore',210,35],['Ships collide',121,176],['Channel',305,177]],
  plataea:[['Cavalry pressure',204,41],['Allies separate',200,203]],
  mycale:[['Fortified camp',211,32],['Landing from the sea',210,202]],
};
function plan(b) {
  return `<svg viewBox="0 0 420 215" role="img" aria-label="${b[1]}. ${b[2]} ${b[3]}">
    <rect width="420" height="215" fill="#f3edde"/><path d="${b[6]}" fill="none" stroke="#bcae8c" stroke-width="4"/>
    ${['#983a20','#145879'].map((c,i)=>`<defs><marker id="arrow${i}" markerWidth="3" markerHeight="3" refX="2.6" refY="1.5" orient="auto"><path d="M0 0L3 1.5L0 3Z" fill="${c}"/></marker></defs>${b[7+i].split(' M').map((d,j)=>`<path d="${j?'M':''}${d}" fill="none" stroke="${c}" stroke-width="7" ${i?'stroke-dasharray="12 4"':''} marker-end="url(#arrow${i})"/>`).join('')}`).join('')}
    ${annotations[b[0]].map(([label,x,y])=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#40372e" style="font:600 14px Georgia;paint-order:stroke;stroke:#f3edde;stroke-width:4">${label}</text>`).join('')}
  </svg>`;
}
export const people=[
  ['darius-i','Darius I','sardis','How could a king discourage cities beyond his frontier from supporting another rebellion? The orders to target two cities give firmer evidence than the anecdote about his servant.'],
  ['miltiades','Miltiades','vote','At Marathon he had to win a vote before he could fight a battle. The risk of waiting was political as well as military.'],
  ['xerxes-i','Xerxes I','xerxes','Read his claim to rule by divine favour beside the court debate imagined by Herodotus. Each gives a different answer to why a king should go to war.'],
  ['themistocles','Themistocles','silver','He asked Athenians to surrender a payment they could have taken home. The fleet they bought gave them a way to fight after abandoning their city.'],
  ['leonidas','Leonidas','thermopylae','Why stay once the path was lost? Herodotus favours a decision by Leonidas to dismiss allies. His own discussion preserves uncertainty about who chose to leave.'],
  ['artemisia-i','Artemisia of Halicarnassus','council','A Greek-speaking ruler served Xerxes and urged him to wait. Her position exposes the limits of dividing everyone into Greeks on one side and Persians on the other.'],
  ['mardonius','Mardonius','winter','His task after Salamis was to win on land or divide the alliance. An agreement with Athens might have achieved both.'],
  ['pausanias-regent','Pausanias','plataea','Acting for the young son of Leonidas, he led the Spartans into Boeotia. At Plataea even getting the contingents to move together proved difficult.'],
  ['cimon','Cimon','eurymedon','The battle at the Eurymedon illustrates how far from Attica the alliance could now fight. His last expedition took him to Cyprus.'],
];
export const debates=[
 ['Did the 300 win at Thermopylae?','No. The pass fell. The epitaph honours obedience and sacrifice. It cannot establish that the stand saved Greece or that only Spartans fought there.','thermopylae'],
 ['Can we count Xerxes’ army?','Only by making assumptions. In book 7 Herodotus multiplies ships by crew sizes. Changing one assumption affects thousands of people in the result. Reporting more digits does nothing to reduce that uncertainty.','crossing'],
 ['Could Xerxes see who was winning?','Herodotus says Artemisia rammed a friendly vessel while pursued. Xerxes reportedly mistook her victim for an enemy. Herodotus himself leaves open whether she struck it deliberately. Even an observer with a view of the water could misread what happened.','salamis'],
 ['Is a play set at Susa a Persian account?','No. The messenger in The Persians speaks to an imagined royal audience on an Athenian stage. Compare his description of crowding at sea with Herodotus, then compare both with the religious language of the king’s own inscription.','xerxes'],
 ['What can a monument settle?','The names on the tripod demonstrate a public claim to shared victory. The choice of names was itself political. The monument gives us no roll of individual sailors or soldiers.','tripod'],
 ['Did Plataea and Mycale happen on the same day?','Herodotus describes news of victory reaching troops across the Aegean before they fought. That is evidence for an ancient tradition linking the victories. It gives us no independent timetable for the two battles.','mycale'],
];
export function study(root, rows, land, chapter, query, {esc, base='', picture='assets/salamis-kaulbach.jpg'}) {
  const page=chapters.find(c=>c[0]===chapter)||chapters[0];
  const [key,,title,lead]=page;
  const row=id=>rows.find(e=>e.id===id);
  const url=(id,tail='')=>'#/persian-wars'+(id==='overview'?'':'/'+id)+tail;
  const link=(id,text)=>`<a href="${url('chronicle','?at='+id)}">${esc(text)} →</a>`;
  const wiki=(id,name)=>`<a class="chip" href="${base}#/e/${id}">${esc(name)} ↗</a>`;
  const unique=list=>[...new Map(list.map(s=>[s.url,s])).values()];
  const refs=list=>`<div class="pw-refs">${unique(list).map(s=>`<a target="_blank" rel="noopener" href="${esc(s.url)}">${esc(s.title)} ↗</a>`).join('')}</div>`;
  const overviewSources=['6.94','6.113','8.53','8.86','9.63','1.99'];
  const article=e=>`<article class="pw-entry" id="pw-${e.id}"><div>
    <p class="eyebrow">${esc(e.period)} · ${esc(e.label)}</p><h2>${esc(e.question)}</h2>
    <p>${esc(e.text)}</p><p>${esc(e.context)}</p>
    ${e.wiki?wiki(e.wiki,'Explore the wiki entry'):''}</div>
    <aside><strong>Read the evidence</strong>${refs(e.sources)}</aside></article>`;
  const next=chapters[chapters.indexOf(page)+1];
  document.title=title+(key==='overview'?'':' · The Greco-Persian Wars')+' — Ἑλληνικά';
  root.innerHTML=`<div class="wrap"><header class="alex-intro ${key==='overview'?'pw-hero':'is-compact'}">
    <div><p class="eyebrow">${key==='overview'?'499–449 BC · The Aegean':'The Greco-Persian Wars'}</p><h1>${title}</h1><p class="lede">${lead}</p>
    ${key==='overview'?`<div class="row-wrap"><a class="btn" href="${url('campaigns')}">Trace the campaigns →</a><a class="btn" href="${base}#/collections/persian-wars">Guided tour</a></div>`:''}</div>
    ${key==='overview'?`<figure><img src="${picture}" alt="Kaulbach’s imagined battle in the straits of Salamis"><figcaption><a href="https://commons.wikimedia.org/wiki/File:Kaulbach_-_The_Battle_of_Salamis_-_with_frame.jpg">Salamis · Wilhelm von Kaulbach, 1868 ↗</a></figcaption></figure>`:''}</header>
    <nav class="myth-jump alex-tabs" aria-label="Chapters">${chapters.map(([id,label])=>`<a href="${url(id)}" ${id===key?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
    <div class="pw-body"></div>
    ${next?`<a class="alex-next panel" href="${url(next[0])}"><span class="eyebrow">Next chapter</span><strong>${next[2]} →</strong><span>${next[3]}</span></a>`:''}
    </div>`;
  const body=root.querySelector('.pw-body');
  if(key==='overview'){
    body.innerHTML=`<div class="pw-intro"><h2>Why did Persia invade twice?</h2>
      <p>Darius wanted to punish Athens and Eretria for helping the Ionian rebels and to extend his rule. In 490 BC his commanders took Eretria but lost at Marathon. Ten years later Xerxes took Athens itself. Its ships and crews were still fighting.</p>
      <p>The allied fleet won at Salamis. Mardonius still had an army, and he occupied Athens again before his defeat at Plataea in 479. The fighting then shifted towards the eastern Aegean. The alliance that followed gave Athens the means to build an empire of its own.</p>
      ${link('sardis','Start with the ships sent to Ionia')}
      ${refs(rows.flatMap(e=>e.sources).filter(s=>overviewSources.some(n=>s.title.includes(' '+n+' ·')||s.title.endsWith(' '+n))))}</div>
      <h2>Turning points</h2><ol class="alex-life">${['ionia','revolt','cyprus','marathon','thermopylae','salamis','plataea','mycale','delos','callias'].map(id=>`<li><span class="num">${row(id).period}</span><div>${link(id,row(id).label)}<p>${row(id).question}</p></div></li>`).join('')}</ol>
      <h2>Explore the war</h2><div class="alex-chapters">${chapters.slice(1).map(([id,,name,desc],i)=>`<a class="panel" href="${url(id)}"><span class="eyebrow">Chapter ${i+2}</span><strong>${name}</strong><span>${desc}</span></a>`).join('')}</div>`;
  }
  if(key==='chronicle'){
    body.innerHTML=`<div class="pw-book"><nav aria-label="Chronology">${rows.map(e=>`<a href="${url(key,'?at='+e.id)}" ${e.id===query.at?'aria-current="location"':''}><b>${esc(e.period)}</b> ${esc(e.label)}</a>`).join('')}</nav><div>${rows.map(article).join('')}</div></div>`;
    if(query.at && row(query.at))requestAnimationFrame(()=>requestAnimationFrame(()=>{
      root.querySelector('#pw-'+query.at)?.scrollIntoView({block:'start'});
      const nav=root.querySelector('.pw-book nav'),a=nav.querySelector('[aria-current]');
      nav.scrollTop=a.offsetTop-50;nav.scrollLeft=a.offsetLeft-30;
    }));
  }
  if(key==='campaigns'||key==='battles'){
    const map=key==='campaigns', items=map?campaigns:battles;
    body.innerHTML=`<div class="pw-select" role="group" aria-label="${page[1]}">${items.map(([id,date,label])=>`<button class="btn btn-sm" data-stage="${id}">${map?date+' · '+label:row(id).label}</button>`).join('')}</div><div class="pw-stage" aria-live="polite"></div>`;
    const draw=id=>{
      const stage=items.find(a=>a[0]===id)||items[0], e=row(map?stage[7]:stage[0]);
      const more=map?{athos:['supply'],xerxes:['crossing','straits','artemisium','athens'],marathon:['return']}[stage[0]]:null;
      const legend=map?[stage[5].some(p=>!p[0])?'Persian expedition':'',stage[5].some(p=>p[0])?(stage[0]==='revolt'?'Ionian allies':'Allied Greeks'):'']:[stage[5],stage[4]];
      for(const b of body.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.stage===stage[0]));
      body.querySelector('.pw-stage').innerHTML=`<figure><div class="pw-canvas" tabindex="0" role="region" aria-label="Diagram">${map?chart(land,stage):plan(stage)}</div>
        <figcaption>${map?'<button class="btn btn-sm pw-zoom" type="button" aria-pressed="false">Enlarge map</button>':''}${legend.map((name,i)=>name?'<b class="pw-side-'+i+'">'+name+'</b>':'').join(' ')}
        <p>${map?'Schematic routes · Modern coastline from Natural Earth, public domain.':'Tactical sketch · Arrows show movement. Positions, distances and numbers are illustrative.'}</p></figcaption></figure>
        <div><p class="eyebrow">${map?stage[1]:e.period+' · '+e.label}</p><h2>${map?stage[3]:stage[1]}</h2><p>${map?stage[4]:stage[2]}</p>
        ${map?'':'<p>'+stage[3]+'</p>'}${link(e.id,e.question)}
        ${refs([e,...(more||[]).map(row)].flatMap(x=>x.sources))}</div>`;
    };
    body.querySelector('.pw-stage').onclick=ev=>{
      const button=ev.target.closest('.pw-zoom');
      if(!button)return;
      const canvas=body.querySelector('.pw-canvas');
      const big=canvas.classList.toggle('is-large');
      button.setAttribute('aria-pressed',String(big));
      button.textContent=big?'Fit map':'Enlarge map';
      canvas.scrollLeft=(canvas.scrollWidth-canvas.clientWidth)/2;
      canvas.scrollTop=(canvas.scrollHeight-canvas.clientHeight)/2;
      canvas.focus({preventScroll:true});
    };
    draw(query.stage||items[0][0]);
    body.querySelector('.pw-select').onclick=ev=>{
      const button=ev.target.closest('button');
      if(!button)return;
      draw(button.dataset.stage);
      history.replaceState(null,'',url(key,'?stage='+button.dataset.stage));
    };
  }
  if(key==='people')body.innerHTML='<div class="alex-debates">'+people.map(([id,name,anchor,text])=>`<article class="panel"><p class="eyebrow">${row(anchor).label}</p><h2><a href="${base}#/e/${id}">${name} ↗</a></h2><p>${text}</p>${link(anchor,row(anchor).question)}</article>`).join('')+'</div>';
  if(key==='evidence'){
    const all=unique(rows.flatMap(e=>e.sources));
    body.innerHTML=`<div class="alex-debates">${debates.map(([q,a,id])=>`<article class="panel"><h3>${q}</h3><p>${a}</p>${link(id,row(id).label)}${refs(row(id).sources.concat(id==='xerxes'?row('salamis').sources.filter(s=>s.title.startsWith('Aeschylus')):[]))}</article>`).join('')}</div>
      <h2>Read the sources · ${all.length}</h2><p>Herodotus wrote decades after the invasions. The first number gives the book, the second the chapter. Macaulay’s translation uses forms such as Dareios for Darius. The play, royal inscription and monument offer different ways to check the narrative.</p>
      ${[...new Set(all.map(s=>s.type))].map(type=>`<h3>${esc(type)}</h3>${refs(all.filter(s=>s.type===type).sort((a,b)=>a.title.localeCompare(b.title,'en',{numeric:true})))}`).join('')}`;
  }
}

// Inverses for less frequent relation labels, as "authored:shown on the other
// page". "A emperor in B" lists A on B's page as "emperor". The common verbs
// live in INVERSE in db.js; " of" and " by" labels invert by rule.
const PAIRS = `below:above|met (tradition):met (tradition)|encountered (myth):encountered by (myth)
opened:opened by|drew upon:drawn on by|reoccupied in:reoccupied|before:after|emerges in:sees the emergence of|made legible:made legible by
emperor in:emperor|capital of province in:provincial capital|provincial capital in:provincial capital|parodied:parodied by|recited at:recitation venue for
genealogy in:gives genealogy of|poetry for:poet for|active under:patron or ruler|followed by reforms credited to:credited with later reforms|tyrant of the island Pythagoras left:tyrant when Pythagoras left
sheltered:sheltered by|names:named in|funeral speech linked to:linked funeral speech|statesman during:statesman of the time|corrected:corrected by|satirises:satirised by
defendant:tried here|portrayed with:portrayed with|attended:attended by|recalled by fleet:fleet that recalled|saved at:saved|speaker at:speaker|debated:debated by
intervened in:intervention by|possibly buried at:possible burial of|tutored:tutored by|dedicated temple at:temple dedicated by|claimed as ancestor:claimed as descendant
executed:executed by|married:spouse|companion:companion|restored statue to:statue restored by|murdered by officers including:among the murderers|founder who honoured:honoured by founder
not to be confused with:not to be confused with|theory embodied:theory embodied in|theory embodied in:embodies theory|credited Rome's rise to:credited with Rome's rise|called in:called in by
lost Syria to:won Syria from|story told to:heard the story|consulted at:consulted by|built palace at:palace of|confirmed:confirmed by|refused:refused by|sent army to:received army from
collaborated with:collaborated with|later served:later served by|governor for:governor|patron:patron of|echoes:echoed by|answered:answered by|argued for severity:severity argued by
alternative version in:gives alternative version|shares outlook with:shares outlook with|negotiated peace after:peace negotiator|argued against:argued against by|commented on:commented on by
lost Acrocorinth to:won Acrocorinth from|killed fighting:killed in fight against|supported Greeks in:supporter of Greeks|praised:praised by|recovered:recovered by|studied with:studied with
leading figure:leading figure in|author's physician was:physician to author|by:work|lived under:ruler in lifetime of|massacre under:massacre ordered|saved manuscripts in:manuscripts saved by
first winner at:first winner|supported rebels in:supporter of rebels|Persian king at:Persian king|founded village at:village founded by|confined at (myth):prison of (myth)
workshop parallel at:parallel workshop|launched from:launch point for|leading city:leading city of|leader of Boeotian League:led by|prophecy given at:place of prophecy|terrorised:terrorised by
opposed Phocis in:opponent of Phocis|controlled:controlled by|site on:has site|taken to:received|fought off:fought off by|resumed temple of Olympian Zeus at:temple work resumed by|coup in:coup by
held in:holds|seated at:seat|made capital after:made capital|endowed chairs at:chairs endowed by|aggressor in:aggressor|practised in:practice|supported Phocis in:supporter of Phocis
occupied after:occupied|leader of Peloponnesian League:led by|commanded for:commander|recruited from:recruiting ground for|counterweight to:counterweighted by|failed to help in:failed to help
liberated from:liberated|treated with:negotiated with|freer in:freer|freed:freed by|fought around:fought over|example in:has example|also raided:also raided by|letters to:letters from
continued at:continued work of|compiled victor list for:victor list compiled by|took serpent column from:serpent column taken by|attacked at:attack on|cult at:cult|planned to preside at:planned president
dedicated throne at:throne dedicated by|dated by inscription at:inscription dates|priest at:priest|painted at:painted here|dedication at:dedication|spoke at:speaker|built fountain at:fountain built by
competed at:competitor|traditionally ended games at:traditionally ended games|theatre at:theatre|contrasted with healing at:healing contrasted with|gave birth on:birthplace of children of
dedicated lions at:lions dedicated by|dedicated building at:building dedicated by|start of road to:road from|faces:faces|capital:capital of|decorated palace at:palace decorated by|old capital:old capital of
buried at:burial place of|son possibly buried at:possible burial of son of|studied in:place of study of|defeated near:defeated nearby|crowned at:crowned|originated at:origin of|Colossi of Memnon at:Colossi of Memnon
passed at:passed by|healed at:healed|retired to:retreat of|writer from:writer|took refuge at:refuge of|absorbed:absorbed by|patrons in:patrons|liberated:liberated by|gymnasium at:gymnasium
influenced via:channel of influence for|fought near:battle nearby|monitored:monitored by|painted Helen for:commissioned Helen from|painted in:painter|seized:seized by|set on:setting of
cave shrine on:cave shrine|procession to:procession from|took place on:site of|temple on:temple|stood in:once held|beside:beside|built after:followed by building of|removed sculpture from:sculpture removed by
attributed:attributed to|took a caryatid from:caryatid taken by|statue in:statue|walls rebuilt during:walls rebuilt|painted for:commissioned painting from|architect shared with:shares architect
house named in:names house of|allied then fought:allied then fought|linked by road to:linked by road to|end of Royal Road from:start of Royal Road to|king near:neighbouring king|recorded at:records
seen at:seen here|damaged:damaged by|early fragments found at:findspot of early fragments|threatened:threatened by|church in:church|empress in:empress|second city after:second only to this|breached:breached by
complemented:complemented by|made a mosque:made a mosque by|plundered:plundered by|proclaimed freedom at:freedom proclaimed by|procession began at:start of procession|grid city similar to:similar grid city
colony founded under:colony founded|rebuilt:rebuilt by|king at:king|conquered in:conquest|subdued:subdued by|alliance strained:alliance strained by|produced during:saw production of|studied:studied by
mother of ally in:ally's mother|scene from:source of scene|launched:launched by|figure in (myth):features (myth)|role in (myth):involves (myth)|repelled:repelled by|documents:documented by
settled in:settled by|credited with:credited to|transmitted alphabet from:source of transmitted alphabet|took part in:participant|founded through:means of founding|founded in:saw founding of|descends from:ancestor of
struck against:struck against by|ruled during:ruled|event:site of event|destroyed after:followed by destruction of|advised against:advised against by|burned in:burned|guided Persians to:Persians guided by
statue linked with:linked statue|credited with aiding at:said to have been aided by|decisive at:decided by|organised:organised by|rebellion against:rebellion by|affected:affected by|revolted from:revolt by
enforced:enforced by|masterpiece:masterpiece of|built in:has building|contributed to:contribution from|financed Sparta in:financier of Sparta|interrupted:interrupted by|lifeline in:lifeline
built during:saw building of|politician in:politician|broke down into:followed breakdown of|survived and described:described by survivor|promoted:promoted by|requested:requested by|cited at:cited by
intervened after:later intervention by|invaded after:later invasion by|reversed after:later reversed|regent after:regent|headed library founded in:head of library|Museum named after:namesake of Museum
initiated:initiated by|enriched library founded in:enriched library|held branch of library founded in:held library branch|preserves scholarship from:scholarship preserved in|performed:performed by
destroyed in same year as:destroyed in same year as|refounded after:followed by refounding of|provoked:provoked by|achieved:achieved by|buried after:followed by burial of|Roman ally in:Roman ally|provoked third war:provoked war by
reversed:reversed by|tactics repeated at:repeated tactics of|widowed at:widowed|funded after:later funded|victory shared at:shared victory|expanded through:means of expansion|dictated:dictated by|led Athens into:Athens led in by
executed after:followed by execution of|defeated Gauls after:later defeat of Gauls by|visited after:later visitor|expressed in:expresses|lived after:lived after|deepened:deepened by|lived through:witness
ended rule established after:rule later ended|massacre in:massacre|altar of Eumenides violated in:violation of Eumenides' altar|contained:contained in|written on:inscribed with|read:read by|describes armour like:armour like that described
source:source for|cup for:cup|decorated with:decorates|found:found by|recorded on:records|named on:names|commemorated on:commemorates|tradition behind:has behind it the tradition|wrote on:written about by
issued:issued by|compare:compare|poems discussed in:discusses poems of|worshipped as:form worshipped|housed:housed in|sculpted:sculpted by|aftermath buried:buried after the event|discussed:discussed by
recorded in:records|owned:owned by|key witness:key witness for|celebrated in:celebrates|myth in:features myth|hymn in:has hymn to|narrated in:narrates|added to:added to by|yielded:found at|portrayed in:portrays
continues:continued by|model for:modelled on|variant in:gives variant|Adonia in:Adonia|lover in:lover|quotes:quoted by|sponsored:sponsored by|traditionally commissioned:traditionally commissioned by|cites:cited by|cited in:cites
built labyrinth for:labyrinth built by|kept:kept by|rescued:rescued by|attempted to kill:target of attempt by|armour made for:armourer|ransomed son from:ransomed son to|campaigned for:campaigner|promised:promised by
mother of in Cypria:child in Cypria|abducted:abducted by|protected:protected by|held:held by|hosted:hosted by|aided:aided by|departs from (myth):departure point (myth)|devised:devised by|named palace for:palace named by
refers to:referred to by|persecuted:persecuted by|shared with:shared with|flower linked with:linked flower of|persuaded:persuaded by|rode:ridden by|obeyed:obeyed by|chief god:chief god of|god's statue compared to:statue compared with
portrayed like:likeness in portrait of|intercedes with:intercession from|challenged:challenged by|patron deity:patron deity of|patron of Athens:patron|offering to:offering from|led by at Delphi:led at Delphi|reconciled with:reconciled with
son of in some accounts:parent in some accounts|sacrificed to:received sacrifice of|invokes:invoked by|displaced:displaced by|healing powers shared with:shares healing powers|dedicated to Athena as:dedicated here as
placed on throne after:later enthroned|emerged after:followed by emergence of|sang before:heard song of|tricked:tricked by|helped Odysseus against:opposed by helper of Odysseus|asks for armour from:asked for armour by|pediment depicts:depicted on pediment of
born from:gave birth to|portrayed:portrayed by|priestess in myth:priestess (myth)|about:subject of work|shrine near Helicon:shrine nearby|bones found at:findspot of bones|left on:left here|fought from:base in battle
challenge after:later challenged by|advised on:advice from|shot down from:shot down here|avenged against:target of vengeance by|offended:offended by|alternative mother of Helen:alternative daughter|cattle on:cattle of|real island behind:possibly based on
derived from:source of|transmission route for:transmitted by|written with:used to write|language descended from:descendant language of|used for:written using|made official the language:language made official by|admiral for:admiral
crossed:crossed by|sought help from:asked for help by|reached:reached by|carried to:received|homeland:homeland of|cult in:cult|copper from:source of copper for|bound together:bound together by
form of rule in:form of rule|underpinned:underpinned by|suspended:suspended by|excluded from:excluded|restored:restored by|early attempt at:attempted early by|alternative to:alternative to|phalanx battle:phalanx battle of
innovator in:innovator|fought with:fought alongside or against|naval successor to:naval predecessor of|base for:based at|author an enslaved man in:author once enslaved here|slave-trading centre in:slave-trading centre|regulates:regulated by
depicts servant in:servant depicted by|created helots:helots created by|defends:defended by|weaving in:weaving scene|example of hero cult in:hero cult example|depicts sacrifice in:sacrifice depicted by|seat of gods in:seat of gods|example of myth in:myth example
celebrated victors at:victors celebrated by|victor in:victor|competitor in:competitor|modelled on:model for|occasion for:occasioned by|cupbearer in:cupbearer|made for:recipient|set at:setting of|workshop quarter for:workshop quarter
end of ancient:ancient end marked by|founder of Neoplatonism in:Neoplatonist founder|algebra in:algebraist|centre of medicine in:medical centre|leader of Achaean League:led by|league in:league|Achaean League victor at:Achaean League victory
fought Achaean League:fought by the League|broke up:broken up by|capital of Arcadian League:capital|general of Achaean League:general|opposed then allied with:opposed then allied with|writers from:writer|handed to Persia:received by Persia
rival in:rival|same society as:same society as|carried west:carried west by|married in:marriage|king in:king
killed on the orders of:ordered the killing of|killed at the urging of:urged the killing of|killed by the faction of:faction killed|forced to suicide by:forced the suicide of
reigned under the regency of:regent for|king during:reigning king|claimant during:claimant to the throne|besieged at Pydna with:besieged at Pydna with|captured after:led to the capture of|raised at:where raised|married at:place of marriage of|imprisoned at:place of imprisonment of
grandson of:grandparent of|granddaughter of:grandparent of|half-brother of:half-sibling of|half-sister of:half-sibling of
fills the story around:story filled out by|summaries survive in:preserves summaries of|interprets:interpreted in|linked to teaching at:teaching reflected in|describes the aftermath of:aftermath described in|discusses a speech by:has a speech discussed in
takes its four elements from:source of the four elements in|argues against the void of:void argued against in|discusses the paradoxes of:paradoxes discussed in|answers the tradition of:tradition answered by|home of Meno:home region of the title character of
home of a speaker:home city of a speaker in|involved the real Meno:involved the title character of|favours:favoured in|ends with:closing event of|describes the reforms of:reforms described in|describes the capture of:capture described in
satirises the courts of:courts satirised in|spoken prologue by:speaks the prologue of|retells part of:partly retold in|defends the policy before:policy before it defended in|contradicts:contradicted by
linked to the court of:court linked to|probably written at:probable place of writing of|follows the model of:model for|builds on the tradition of:tradition continued in|sometimes credited to:sometimes credited with|rediscovered by:rediscovered
recovered from:recovered|first performed at:first staged|shares its theme with:shares its theme with|may feature:may appear in|criticises:criticised in
sailed in:sailing at this time|style close to:style echoed in|probably found at:probable find spot of|found in the sea near:found in the sea nearby|compared with sculpture from:sculpture compared with|carried wine jars from:source of jars aboard
shown on:shows|found in the same wreck as:found in the same wreck as|displayed near:displayed near|shown on its frieze:shown on the frieze of|may show:may be shown by|probably made in:probably where made|used in:made use of
shows an athlete as seen at:setting for athletes like|turning point in:turning point marked by|quoted in:quotes|later influenced:influenced by|mentions:mentioned in|answers:answered in|based on:basis for
talked with:talked with|edited:edited by|came after:came before|came before:came after|may have learned from:may have taught|may have taught:may have learned from|came from:home of|made a statue for:statue made by|made grave goods like those found at:find spot of grave goods like those by
observed the sun at:observation site of|made prize jars for:prize jars made by|shares its subject with:shares its subject with|prepared the way for:way prepared by|cycle shown on:shows the cycle of|made with two others:made by three sculptors including
brought back on stage:brought back on stage by|imitated:imitated by|said to have taught:said to have been taught by|served and deceived:served and deceived by|said to have competed with:said to have competed with|lived in Rome under:ruler in lifetime of
close in time to:close in time to|possibly related to:possibly related to|doctor to:treated by|fought alongside:fought alongside|built a treasury at:treasury built by|removed through an oracle from:oracle used to remove
sent gifts to:received gifts from|set part of a novel at:setting in a novel by|set a novel in:setting of a novel by|set a novel soon after:background to a novel by|seized the games at:games seized by|made an offering at:offering made by|wrote a poem for:subject of a poem by
set a scene at:setting of a scene by|won a battle near:battle won nearby by|dated events from:starting point for the dates of|wrongly credited with:wrongly credited to|commander at:commander|present on the Persian side at:on the Persian side
worked in the library after:later worked there|paid for:paid for by|shares its view of women with:shares its view of women with|earlier version of the story told in:story told earlier by|ring described in:describes the ring of|discussed in:discusses
quotes the book of Genesis known from:quoted by|host in:host|speaks through Socrates in:speaker reported by Socrates|wrote a lament for:subject of a lament by|example in debates about:debated example`;

export const MORE_INVERSES = Object.fromEntries(
  PAIRS.split(/[|\n]/).map((p) => p.split(':')),
);

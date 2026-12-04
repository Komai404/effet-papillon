/* Données et règles partagées entre le site (navigateur) et le serveur */
(function(root){
'use strict';
const norm=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/['’]/g,' ').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const keyOf=s=>norm(s).replace(/^(le|la|les|l|un|une|des|du|de)\s+/,'');
const MODES=[{k:'cause',n:'Trouve la cause',d:"On te donne une conséquence : trouve ce sans quoi elle n'aurait jamais existé."},
 {k:'csq',n:'Conséquences',d:"Un événement disparaît de l'histoire : imagine ce qui aurait changé."},
 {k:'mix',n:'Mélange',d:'Les deux modes au hasard, défi après défi.'}];
const AUD=[
 {n:'Famille',s:'dès 8 ans',g:"PUBLIC : une famille avec des enfants dès 8 ans. Choisis un sujet qu'un enfant connaît ou peut comprendre (animaux, dessins animés, jeux vidéo, objets, nourriture, grandes inventions, corps humain). Vocabulaire simple, phrases courtes, rien de violent ni d'effrayant. Le contexte doit expliquer le sujet comme à un enfant de 10 ans.",
  j:"PUBLIC : une famille avec des enfants. Sois encourageant et bienveillant, explique simplement comme à un enfant de 10 ans, accepte les formulations maladroites ou l'orthographe approximative si l'idée est juste."},
 {n:'Ados',s:'12 ans et +',g:"PUBLIC : des adolescents. Sujets variés et actuels (jeux vidéo, séries, sport, sciences, histoire vue au collège), ton dynamique.",
  j:"PUBLIC : des adolescents. Ton dynamique, explications claires, tolérant sur l'orthographe."},
 {n:'Adultes',s:'culture générale',g:"PUBLIC : des adultes curieux. Sujets de culture générale riches et précis.",
  j:"PUBLIC : des adultes. Explications précises et argumentées."}];
const LV=[
 {n:'Facile',c:'#4d8dff',base:50,t:120,hint:true,d:'Sujets très connus, liens évidents. Toute idée logique est acceptée.',
  g:"sujet très connu de tous, lien de cause à effet évident",j:"Sois indulgent : accepte toute réponse plausible, même directe ou assez générale."},
 {n:'Normal',c:'#6a6bff',base:100,t:90,hint:true,d:'Sujets connus, un peu de culture générale suffit.',
  g:"sujet connu, il faut un peu de culture générale",j:"Accepte toute réponse plausible qui montre un vrai lien de cause à effet."},
 {n:'Moyen',c:'#8f4dff',base:150,t:75,hint:true,d:'Origines ou effets surprenants. Les réponses trop vagues sont refusées.',
  g:"sujet dont l'origine ou les effets sont surprenants, accidentels ou méconnus",j:"Exige un vrai lien causal. Une réponse trop vague (« les humains », « la vie », « ça changerait tout ») vaut 'faux'."},
 {n:'Difficile',c:'#c04dff',base:200,t:60,hint:true,d:'Sujets pointus. Le juge exige une réponse précise et fondée.',
  g:"sujet précis et pointu, lien méconnu",j:"Sois strict : la réponse doit être précise et historiquement fondée. Approximatif = 'presque'."},
 {n:'Hardcore',c:'#ff4da6',base:300,t:40,hint:false,d:'Vrais effets papillon de l\'histoire. La réponse doit être lointaine (3 étapes ou plus).',
  g:"fait peu connu au cœur d'une longue chaîne causale réelle et surprenante (vrai effet papillon historique)",j:"Sois impitoyable : la réponse doit être précise, fondée ET située à au moins 3 étapes ; un lien direct vaut 'presque' au mieux."}];
const THEMES=[
 {k:'histoire',n:'Histoire',s:['Antiquité','Égypte ancienne','Moyen Âge','châteaux et chevaliers','Renaissance','grandes explorations','Révolution française','XIXe siècle','XXe siècle','empires disparus','rois et reines','vie quotidienne d\'autrefois','Vikings','pirates']},
 {k:'sante',n:'Maladies & santé',s:['épidémies','vaccins','médicaments','hygiène et lavage des mains','chirurgie','découvertes médicales','pandémies','anatomie','dents et dentistes','lunettes et vue']},
 {k:'sciences',n:'Sciences',s:['physique','chimie','biologie','mathématiques','géologie','météo','découvertes par erreur','savants célèbres','électricité','lumière et couleurs']},
 {k:'inventions',n:'Inventions',s:['objets du quotidien','inventions par accident','transports','outils','maison','jouets','vêtements','écriture et papier','horloges et calendrier']},
 {k:'jeux',n:'Jeux vidéo',s:['consoles','personnages célèbres','studios','jeux rétro','jeux de plateforme','jeux en ligne','genres de jeux','créateurs de jeux','bornes d\'arcade','jeux mobiles']},
 {k:'series',n:'Séries',s:['séries animées','sitcoms','séries de science-fiction','séries d\'aventure','streaming','naissance d\'une série célèbre','télévision d\'autrefois']},
 {k:'films',n:'Films & dessins animés',s:['dessins animés','studios d\'animation','effets spéciaux','superhéros','science-fiction','débuts du cinéma','musiques de films','films de Noël','monstres de cinéma']},
 {k:'musique',n:'Musique',s:['instruments','styles musicaux','groupes célèbres','enregistrement du son','rap et hip-hop','rock','musique classique','radio','comédies musicales']},
 {k:'sport',n:'Sport',s:['Jeux olympiques','football','basket','règles nées par hasard','équipements sportifs','records','sports inventés','vélo et Tour de France','tennis']},
 {k:'nature',n:'Nature & animaux',s:['espèces invasives','extinctions','domestication','océans','insectes','volcans','climat','écosystèmes','dinosaures','animaux de compagnie']},
 {k:'espace',n:'Espace',s:['conquête spatiale','astronomes','satellites','météorites','planètes','fusées','Lune','télescopes']},
 {k:'food',n:'Nourriture',s:['plats célèbres','aliments venus d\'ailleurs','recettes nées par erreur','boissons','bonbons et desserts','conservation des aliments','épices','chocolat']},
 {k:'tech',n:'Technologie & Internet',s:['réseaux sociaux','smartphones','ordinateurs','robots','emojis','télécommunications','intelligence artificielle','jeux en ligne']},
 {k:'art',n:'Art & livres',s:['peintres','romans célèbres','bandes dessinées','architecture','mythologie','contes','monuments','alphabets et écritures']}];
const STOP=new Set('le la les un une des du de et en au aux sans si ne pas jamais avait aurait ete eu il elle on que qui par pour sur dans avec contre plus son sa ses leur cette ce cet'.split(' '));
const NEUTRE=new Set(['invention','inventer','invente','inventee','decouverte','decouvert','decouvrir','existe','exister','existait','existerait','existence','creation','cree','creee','disparait','disparu','disparition','fait','chose','ca','cela','tout','toute','monde','jamais','aucun','aucune','pa','naurait','nexisterait','nexistait','nexiste','avoir','etre','serait']);
const words=s=>norm(s).split(' ').filter(w=>w.length>1&&!STOP.has(w)).map(w=>w.replace(/(s|x)$/,''));
function isTauto(ans,ch){const K=words(ch.node).filter(w=>!NEUTRE.has(w));if(!K.length)return false;const A=words(ans);
  const hit=K.filter(w=>A.includes(w)).length/K.length,extra=A.filter(w=>!K.includes(w)&&!NEUTRE.has(w)&&!NEUTRE.has(w+'s')).length;return (hit>=.6&&extra<=1)||(hit>=.5&&extra===0)}
const EP={MODES,AUD,LV,THEMES,norm,keyOf,words,isTauto};
if(typeof module!=='undefined'&&module.exports)module.exports=EP;else root.EP=EP;
})(typeof window!=='undefined'?window:globalThis);

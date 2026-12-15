# Contenu des articles du blog. Chaque article : slug, titre, description (meta), date, categorie,
# enbref (réponse directe en 2-3 phrases, utile pour Google et les moteurs IA), corps (HTML), faq [(q, r)].
# {ville} est remplacé par le secteur d'intervention défini dans build.py.

ARTICLES = [
dict(
slug="educatrice-specialisee-liberale-role",
titre="Éducatrice spécialisée libérale : rôle, missions et pour qui",
desc="Ce que fait une éducatrice spécialisée en libéral à domicile, pour quels enfants et adultes, et en quoi elle diffère d'une auxiliaire de vie.",
date="2026-12-01", cat="Comprendre",
enbref="Une éducatrice spécialisée libérale est une professionnelle diplômée d'État qui accompagne, à domicile ou à l'extérieur, des enfants et des adultes en situation de handicap ou en difficulté. Son objectif est l'autonomie de la personne et le soutien de ses proches. Elle intervient sans liste d'attente, avec ou sans notification MDPH.",
corps="""
<h2>Un métier centré sur l'autonomie</h2>
<p>L'éducateur spécialisé est titulaire du diplôme d'État d'éducateur spécialisé (DEES), un diplôme de niveau licence obtenu après trois ans de formation. La plupart exercent en établissement (IME, foyer, SESSAD, ESAT). Certains choisissent le libéral pour intervenir directement là où la vie se passe : au domicile, dans les transports, chez le médecin. C'est le cas de Sophie Houriez, qui a exercé plus de 18 ans en foyer d'hébergement et en SAVS (service d'accompagnement à la vie sociale) avant de s'installer en libéral dans le Gard rhodanien.</p>
<p>Le travail ne consiste pas à « faire à la place », mais à aider la personne à faire par elle-même, à son rythme. On parle d'accompagnement éducatif.</p>
<h2>Les missions au quotidien</h2>
<ul>
<li><strong>Vie quotidienne</strong> : routines du matin et du soir, repas, hygiène, organisation de la journée.</li>
<li><strong>Autonomie à l'extérieur</strong> : prendre le bus, faire ses courses, se rendre à un rendez-vous.</li>
<li><strong>Communication et émotions</strong> : outils visuels, gestion des crises, habiletés sociales.</li>
<li><strong>Démarches administratives</strong> : dossier MDPH, CAF, CPAM, courriers, classement.</li>
<li><strong>Soutien aux familles</strong> : conseils éducatifs, temps de répit pour les aidants, lien avec l'école et les autres professionnels.</li>
</ul>
<h2>Pour qui ?</h2>
<p>Les enfants, adolescents et adultes présentant un handicap mental, moteur, psychique ou sensoriel, un trouble du spectre de l'autisme, un TDAH ou des troubles dys. L'accompagnement s'adresse aussi aux proches aidants. Aucune notification MDPH n'est nécessaire pour faire appel à une éducatrice libérale.</p>
<h2>Éducatrice spécialisée ou auxiliaire de vie : quelle différence ?</h2>
<p>L'auxiliaire de vie aide à réaliser les gestes du quotidien (toilette, repas, ménage). L'éducatrice spécialisée construit un projet éducatif avec des objectifs : elle observe, évalue, met en place des outils et transmet des savoir-faire pour que la personne gagne en autonomie. Les deux métiers sont complémentaires.</p>
""",
faq=[("Faut-il une prescription médicale pour faire appel à une éducatrice spécialisée libérale ?","Non. Il suffit de la contacter directement. Un premier échange permet de vérifier que son accompagnement correspond à vos besoins."),
("Une éducatrice spécialisée libérale intervient-elle le week-end ?","Cela dépend de chaque professionnelle. Les horaires sont fixés ensemble lors du premier rendez-vous.")]),

dict(
slug="tarif-educatrice-specialisee-domicile",
titre="Combien coûte une éducatrice spécialisée à domicile ?",
desc="Tarifs d'une éducatrice spécialisée libérale à domicile en 2026 : prix à l'heure, différence entre libéral et CESU, et aides pour réduire le reste à charge.",
date="2026-12-02", cat="Tarifs et aides",
enbref="En France, une éducatrice spécialisée libérale facture en général entre 40 et 55 € de l'heure. Sophie Houriez pratique 50 € de l'heure en libéral et 40 € de l'heure en chèque emploi service (CESU). Plusieurs aides (PCH, AEEH, crédit d'impôt en CESU) peuvent réduire nettement le reste à charge.",
corps="""
<h2>Les tarifs pratiqués</h2>
<p>Les éducateurs spécialisés libéraux fixent librement leurs prix. En consultant les sites de professionnels installés partout en France, on observe des tarifs le plus souvent compris entre 40 et 55 € de l'heure, frais de déplacement parfois en plus.</p>
<div class="tarifs"><div><b>50 €/h</b>en libéral, sur facture</div><div><b>40 €/h</b>en CESU, vous déclarez les heures</div></div>
<h2>Pourquoi deux tarifs ?</h2>
<p><strong>En libéral</strong>, l'éducatrice est indépendante. Elle vous remet une facture et paie elle-même ses cotisations sociales, son assurance et ses frais. <strong>En CESU</strong>, vous devenez son employeur : vous déclarez les heures sur le site de l'Urssaf, qui calcule et prélève les cotisations. Le tarif horaire est donc plus bas, mais des cotisations s'y ajoutent.</p>
<h2>Ce qui est compris</h2>
<ul><li>La préparation des séances et des supports adaptés.</li><li>Les déplacements dans le secteur habituel.</li><li>Les échanges avec la famille et les autres professionnels.</li><li>Pour les clients de Sophie : l'accès à un espace client avec messagerie, rendez-vous et factures.</li></ul>
<h2>Réduire le reste à charge</h2>
<ul>
<li><strong>Crédit d'impôt de 50 %</strong> : il s'applique aux heures payées en CESU, comme pour tout emploi à domicile.</li>
<li><strong>PCH (prestation de compensation du handicap)</strong> : son volet « aide humaine » peut financer une partie des heures.</li>
<li><strong>AEEH et ses compléments</strong> : pour les enfants de moins de 20 ans, elle compense les dépenses liées au handicap.</li>
<li><strong>Mutuelles et CESU préfinancés</strong> par un employeur ou un comité social et économique.</li>
</ul>
<p>Chaque situation est différente : on fait le point ensemble lors du premier échange, qui est gratuit.</p>
""",
faq=[("La Sécurité sociale rembourse-t-elle une éducatrice spécialisée ?","Non, l'Assurance maladie ne rembourse pas l'accompagnement éducatif. Ce sont les aides de la MDPH (PCH, AEEH), le crédit d'impôt en CESU et parfois les mutuelles qui permettent d'en réduire le coût."),
("Y a-t-il des frais de déplacement ?","Les déplacements sont compris dans le secteur d'intervention habituel. Au-delà, une participation peut être demandée, toujours annoncée à l'avance.")]),

dict(
slug="payer-educatrice-specialisee-cesu",
titre="Payer une éducatrice spécialisée en CESU : mode d'emploi",
desc="Comment rémunérer une éducatrice spécialisée avec le chèque emploi service universel : inscription, déclaration des heures, crédit d'impôt de 50 % et avance immédiate.",
date="2026-12-03", cat="Tarifs et aides",
enbref="Avec le CESU, vous employez directement l'éducatrice : vous déclarez chaque mois ses heures et son salaire sur cesu.urssaf.fr, et l'Urssaf prélève les cotisations. Vous bénéficiez d'un crédit d'impôt de 50 % des dépenses, et même d'une avance immédiate de ce crédit si vous activez le service CESU+.",
corps="""
<h2>Le CESU en quelques mots</h2>
<p>Le chèque emploi service universel est un dispositif de l'Urssaf qui simplifie l'emploi d'une personne à domicile. Il couvre notamment l'« assistance aux personnes âgées ou handicapées », ce qui inclut l'accompagnement éducatif à domicile.</p>
<h2>Les étapes</h2>
<ol>
<li><strong>Créer votre compte employeur</strong> sur cesu.urssaf.fr (gratuit, quelques minutes).</li>
<li><strong>Ajouter votre salariée</strong> avec son numéro de sécurité sociale.</li>
<li><strong>Déclarer chaque mois</strong> les heures effectuées et le salaire net. Sophie vous transmet un relevé d'heures dans votre espace client pour que vous n'ayez qu'à recopier.</li>
<li><strong>L'Urssaf calcule et prélève les cotisations</strong> et envoie l'attestation fiscale en début d'année.</li>
</ol>
<h2>Le crédit d'impôt de 50 %</h2>
<p>Les sommes versées pour un emploi à domicile ouvrent droit à un crédit d'impôt égal à 50 % des dépenses, dans la limite de 12 000 € par an (majorations possibles). Ce plafond monte à 20 000 € si un membre du foyer est titulaire d'une carte d'invalidité ou d'une CMI invalidité (taux d'au moins 80 %), ou si vous percevez un complément d'AEEH. Les aides reçues pour ces heures (PCH par exemple) sont à déduire.</p>
<h2>L'avance immédiate : ne plus avancer l'argent</h2>
<p>En activant le service CESU+ et l'avance immédiate de crédit d'impôt dans votre compte, vous ne payez plus que votre reste à charge, soit environ la moitié du coût, au lieu d'attendre le remboursement l'année suivante. Le service est gratuit et facultatif.</p>
<h2>CESU déclaratif ou CESU préfinancé ?</h2>
<p>Le CESU déclaratif sert à déclarer les heures. Le CESU préfinancé est un titre de paiement, souvent offert par un employeur, une mutuelle ou une collectivité, qui permet de régler tout ou partie des heures.</p>
""",
faq=[("Le CESU est-il obligatoire pour employer une éducatrice à domicile ?","Non. Vous pouvez aussi faire appel à elle en libéral, sur facture. Le CESU est intéressant surtout pour le crédit d'impôt."),
("Que se passe-t-il si j'oublie de déclarer un mois ?","Vous pouvez régulariser la déclaration sur votre compte CESU. Le relevé d'heures disponible dans l'espace client sert justement à ne rien oublier.")]),

dict(
slug="financer-accompagnement-pch-aeeh",
titre="PCH et AEEH : financer l'accompagnement éducatif à domicile",
desc="Comment la PCH et l'AEEH peuvent financer une éducatrice spécialisée à domicile : conditions, montants 2026 et démarches auprès de la MDPH.",
date="2026-12-04", cat="Tarifs et aides",
enbref="La PCH (prestation de compensation du handicap) et l'AEEH (allocation d'éducation de l'enfant handicapé) sont attribuées par la MDPH. La PCH peut prendre en charge une partie des heures d'aide humaine, l'AEEH et ses compléments compensent les dépenses liées au handicap d'un enfant de moins de 20 ans. Les deux se demandent avec le même formulaire MDPH.",
corps="""
<h2>L'AEEH pour les enfants et les jeunes</h2>
<p>L'AEEH est versée aux parents d'un enfant de moins de 20 ans dont le taux d'incapacité est d'au moins 80 %, ou compris entre 50 et 80 % si l'enfant bénéficie d'un accompagnement ou de soins préconisés par la commission (CDAPH). Le montant de base est de 153,01 € par mois depuis avril 2026.</p>
<p>Des <strong>compléments</strong>, classés en six catégories, s'ajoutent quand le handicap entraîne des dépenses importantes ou oblige un parent à réduire son activité. Les frais d'une éducatrice spécialisée font partie des dépenses à mentionner dans le dossier.</p>
<h2>La PCH pour les enfants comme pour les adultes</h2>
<p>La PCH comprend cinq volets : aide humaine, aides techniques, aménagement du logement ou du véhicule, charges spécifiques et aide animalière. Le volet <strong>aide humaine</strong> finance l'intervention d'une tierce personne selon des tarifs horaires fixés nationalement (par exemple autour de 20 € de l'heure en emploi direct fin 2026). Ces tarifs étant inférieurs au coût d'une éducatrice spécialisée, la PCH couvre en général une partie des heures, pas la totalité.</p>
<h2>Comment faire la demande</h2>
<ol>
<li>Remplir le formulaire unique de demande MDPH (Cerfa 15692), en ligne si votre MDPH le propose, ou par courrier.</li>
<li>Joindre le certificat médical de moins d'un an, un justificatif d'identité et de domicile.</li>
<li>Décrire précisément le projet de vie et les besoins d'accompagnement, y compris éducatif.</li>
</ol>
<p>En cas de refus, un recours administratif préalable (RAPO) peut être déposé dans les deux mois suivant la décision.</p>
<h2>Cumuler avec le crédit d'impôt</h2>
<p>Si vous payez l'éducatrice en CESU, le crédit d'impôt de 50 % s'applique sur la part restant réellement à votre charge, une fois les aides déduites.</p>
""",
faq=[("Peut-on toucher l'AEEH et la PCH en même temps ?","Pour un enfant, les parents peuvent, sous conditions, cumuler l'AEEH de base avec la PCH à la place du complément d'AEEH. La MDPH vous aide à choisir l'option la plus favorable."),
("Combien de temps la MDPH met-elle à répondre ?","Le délai légal est de quatre mois, mais il varie beaucoup selon les départements. Mieux vaut anticiper les renouvellements.")]),

dict(
slug="dossier-mdph-se-faire-accompagner",
titre="Dossier MDPH : comment se faire accompagner pour le remplir",
desc="Remplir un dossier MDPH sans erreur : pièces à fournir, projet de vie, pièges à éviter et aide d'une éducatrice spécialisée pour les démarches.",
date="2026-12-05", cat="Démarches",
enbref="Un dossier MDPH comprend le formulaire Cerfa 15692, un certificat médical de moins d'un an et des justificatifs. La partie la plus importante est la description de la vie quotidienne et des besoins : plus elle est précise, plus la réponse sera adaptée. Une éducatrice spécialisée peut vous aider à la rédiger, à rassembler les pièces et à suivre le dossier.",
corps="""
<h2>Les pièces indispensables</h2>
<ul><li>Le formulaire de demande (Cerfa 15692), daté et signé.</li><li>Le certificat médical (Cerfa 15695) de moins d'un an, rempli par le médecin.</li><li>Une pièce d'identité et un justificatif de domicile.</li><li>Si besoin, une copie du jugement de protection (tutelle, curatelle).</li><li>Les bilans utiles : orthophonie, psychologue, ergothérapeute, école.</li></ul>
<h2>Le projet de vie : la partie qui fait la différence</h2>
<p>La rubrique sur la vie quotidienne et les attentes est souvent remplie trop vite. Pourtant, c'est elle qui permet à l'équipe de la MDPH de comprendre la réalité. Décrivez une journée type, ce que la personne fait seule, avec aide ou pas du tout, et ce qui fatigue la famille.</p>
<h2>Les erreurs fréquentes</h2>
<ul><li>Minimiser les difficultés par pudeur.</li><li>Oublier de cocher les prestations demandées.</li><li>Envoyer un certificat médical trop ancien.</li><li>Attendre la fin des droits pour demander le renouvellement.</li></ul>
<h2>Ce qu'apporte une éducatrice spécialisée</h2>
<p>Sophie Houriez accompagne les familles et les adultes dans leurs démarches : elle aide à décrire les besoins avec les bons mots, rassemble les pièces, prépare un écrit éducatif si nécessaire, puis suit le dossier et les éventuels recours. C'est souvent un vrai soulagement pour les familles déjà très sollicitées.</p>
""",
faq=[("Peut-on déposer un dossier MDPH en ligne ?","Oui, si la MDPH de votre département propose le téléservice. Sinon, le dossier s'envoie par courrier ou se dépose à l'accueil."),
("Quand faut-il demander un renouvellement ?","Il est conseillé de déposer la demande six mois avant la fin des droits, pour éviter une interruption des aides.")]),

dict(
slug="autisme-accompagnement-educatif-domicile",
titre="Autisme : ce qu'apporte un accompagnement éducatif à domicile",
desc="Enfant ou adulte autiste : comment une éducatrice spécialisée accompagne à domicile la communication, les routines, l'autonomie et les sorties.",
date="2026-12-06", cat="Accompagnement",
enbref="Pour une personne avec un trouble du spectre de l'autisme (TSA), l'accompagnement à domicile permet de travailler dans son environnement réel, là où les difficultés apparaissent. L'éducatrice met en place des repères visuels, des routines et des outils de communication, et aide la famille à les utiliser au quotidien.",
corps="""
<h2>Pourquoi le domicile ?</h2>
<p>Les personnes autistes généralisent parfois difficilement ce qu'elles apprennent d'un lieu à un autre. Travailler directement à la maison, dans la cuisine, la salle de bain ou sur le trajet de l'école, rend les apprentissages concrets et durables.</p>
<h2>Les axes de travail</h2>
<ul><li><strong>Communication</strong> : pictogrammes, emplois du temps visuels, outils de communication alternative.</li><li><strong>Routines</strong> : séquencer le lever, le repas, le coucher pour réduire l'anxiété.</li><li><strong>Autonomie</strong> : s'habiller, préparer son sac, utiliser les transports.</li><li><strong>Gestion des émotions</strong> : repérer les signes de surcharge, prévoir des temps calmes.</li><li><strong>Vie sociale</strong> : sorties accompagnées, loisirs, habiletés sociales.</li></ul>
<h2>Un relais pendant l'attente</h2>
<p>Beaucoup de familles attendent une place en SESSAD, en IME ou un rendez-vous de diagnostic. L'accompagnement libéral démarre rapidement et peut ensuite se poursuivre en complément des autres prises en charge.</p>
<h2>Travailler avec les autres professionnels</h2>
<p>L'éducatrice échange avec l'orthophoniste, le psychologue, l'enseignant ou l'AESH pour que tout le monde utilise les mêmes repères. Cette cohérence est l'une des clés de la progression.</p>
""",
faq=[("Faut-il un diagnostic d'autisme pour commencer ?","Non. L'accompagnement peut démarrer pendant la démarche de diagnostic, à partir des besoins observés."),
("L'accompagnement concerne-t-il aussi les adultes autistes ?","Oui. Pour les adultes, le travail porte souvent sur l'autonomie dans le logement, les démarches, l'emploi et la vie sociale.")]),

dict(
slug="adulte-handicape-vivre-seul-autonomie",
titre="Adulte en situation de handicap vivant seul : gagner en autonomie",
desc="Vivre seul avec un handicap : budget, courses, courrier, rendez-vous. Comment une éducatrice spécialisée aide un adulte à garder son autonomie à domicile.",
date="2026-12-07", cat="Accompagnement",
enbref="Un adulte en situation de handicap peut vivre seul s'il est épaulé sur les points qui le mettent en difficulté : budget, courrier, courses, rendez-vous ou entretien du logement. L'éducatrice spécialisée intervient quelques heures par semaine pour apprendre, organiser et sécuriser, sans faire à la place.",
corps="""
<h2>Les difficultés les plus courantes</h2>
<ul><li>Courriers non ouverts, factures et relances qui s'accumulent.</li><li>Budget mal maîtrisé en fin de mois.</li><li>Rendez-vous médicaux oubliés ou évités.</li><li>Isolement et perte de lien social.</li><li>Organisation du logement, des repas et des courses.</li></ul>
<h2>Comment se passe l'accompagnement</h2>
<p>On commence par un état des lieux avec la personne, et avec sa famille ou son curateur si elle le souhaite. On fixe ensuite des objectifs simples : un classeur pour les papiers, une liste de courses type, un calendrier des rendez-vous, un budget par enveloppes. Les séances servent à pratiquer, puis à vérifier que les habitudes tiennent dans la durée.</p>
<h2>Une expérience de terrain</h2>
<p>Ce type d'accompagnement est au cœur du travail des SAVS, les services d'accompagnement à la vie sociale. Sophie Houriez y a exercé pendant des années avant de proposer le même soutien en libéral, sans liste d'attente.</p>
<h2>Respecter les choix de la personne</h2>
<p>L'accompagnement se construit avec l'adulte, pas pour lui. C'est lui qui décide de ses priorités. L'éducatrice propose, explique et sécurise.</p>
<h2>En lien avec la mesure de protection</h2>
<p>Lorsqu'une curatelle ou une tutelle est en place, l'éducatrice travaille en coordination avec le mandataire, chacun dans son rôle : le mandataire gère les comptes, l'éducatrice travaille l'autonomie au quotidien.</p>
""",
faq=[("Combien d'heures par semaine faut-il prévoir ?","Souvent deux à quatre heures par semaine au début, puis moins quand les habitudes sont prises."),
("La famille peut-elle faire la demande à la place de l'adulte ?","Oui, mais l'accompagnement ne démarre qu'avec l'accord de la personne concernée.")]),

dict(
slug="aidants-familiaux-repit-handicap",
titre="Aidants familiaux : comment souffler quand on accompagne un proche handicapé",
desc="Fatigue des aidants : signes d'alerte, solutions de répit et place d'une éducatrice spécialisée à domicile pour relayer les parents et les proches.",
date="2026-12-08", cat="Familles",
enbref="Les aidants familiaux s'épuisent souvent sans s'en rendre compte. Prendre du répit n'est pas un luxe : c'est ce qui permet de tenir dans la durée. Une éducatrice spécialisée peut prendre le relais quelques heures, auprès d'un enfant comme d'un adulte, tout en continuant à travailler son autonomie.",
corps="""
<h2>Reconnaître l'épuisement</h2>
<ul><li>Fatigue qui ne passe plus, même après une nuit de sommeil.</li><li>Irritabilité, sentiment de culpabilité.</li><li>Plus aucun temps pour soi, le couple ou les autres enfants.</li><li>Santé qui passe au second plan.</li></ul>
<h2>Les solutions de répit</h2>
<ul><li><strong>Le relais à domicile</strong> par une professionnelle de confiance, quelques heures par semaine.</li><li><strong>L'accueil de jour ou temporaire</strong> dans un établissement.</li><li><strong>Les plateformes de répit</strong> et associations d'aidants de votre département.</li><li><strong>Le congé de proche aidant</strong>, indemnisé, pour les salariés.</li></ul>
<h2>Un répit qui reste éducatif</h2>
<p>Quand Sophie intervient pendant que vous sortez, elle ne fait pas que surveiller : elle poursuit les objectifs de l'accompagnement, partage ce qui a été fait et vous donne des pistes pour le quotidien. Vous partez l'esprit plus léger.</p>
<h2>Les frères et sœurs aussi</h2>
<p>Le temps libéré permet souvent de passer un moment seul avec les autres enfants, qui ont eux aussi besoin d'attention.</p>
""",
faq=[("Le répit à domicile peut-il être financé ?","Oui, en partie, par la PCH aide humaine ou les compléments d'AEEH, et par le crédit d'impôt si vous payez en CESU."),
("Peut-on prévoir un relais ponctuel, pour un événement ?","Oui, selon les disponibilités. Il est préférable que l'éducatrice connaisse déjà la personne avant.")]),

dict(
slug="attente-place-ime-sessad-solutions",
titre="En attente d'une place en IME ou SESSAD : quelles solutions ?",
desc="Liste d'attente en IME, SESSAD ou foyer : comment éviter la rupture de parcours grâce à un accompagnement éducatif libéral à domicile.",
date="2026-12-09", cat="Familles",
enbref="Les délais pour entrer en IME, SESSAD ou foyer se comptent souvent en mois, voire en années. Pendant ce temps, un accompagnement éducatif libéral permet de ne pas rester sans solution : il démarre vite, s'adapte au domicile et prépare la future prise en charge.",
corps="""
<h2>Pourquoi les délais sont si longs</h2>
<p>Le nombre de places en établissements et services médico-sociaux reste insuffisant dans de nombreux départements. Une notification MDPH d'orientation ne garantit pas une place immédiate.</p>
<h2>Ce que vous pouvez faire</h2>
<ol><li><strong>Inscrire l'enfant ou l'adulte</strong> sur les listes de plusieurs structures et relancer régulièrement.</li><li><strong>Signaler la situation</strong> à la MDPH si elle devient critique : un plan d'accompagnement global (PAG) peut être proposé.</li><li><strong>Mettre en place un accompagnement libéral</strong> pour maintenir les acquis et soulager la famille.</li></ol>
<h2>Le rôle de l'éducatrice libérale</h2>
<p>Elle intervient sans liste d'attente, quelques heures par semaine, sur les besoins prioritaires : routines, communication, autonomie, socialisation. Elle peut aussi rédiger des observations utiles au dossier et faciliter la transition le jour où une place se libère.</p>
<h2>Et après ?</h2>
<p>Une fois la place obtenue, l'accompagnement peut s'arrêter, ou se poursuivre en complément sur les temps à la maison et le week-end.</p>
""",
faq=[("L'accompagnement libéral fait-il perdre sa place sur liste d'attente ?","Non. Il n'a aucune incidence sur l'orientation MDPH ni sur les inscriptions en établissement."),
("Peut-on faire financer ces heures ?","En partie, selon la situation : PCH, compléments d'AEEH, crédit d'impôt en CESU.")]),

dict(
slug="premier-rendez-vous-educatrice-specialisee",
titre="Premier rendez-vous avec une éducatrice spécialisée : comment ça se passe",
desc="Déroulé du premier rendez-vous avec une éducatrice spécialisée libérale : questions posées, documents utiles, durée, tarif et suite de l'accompagnement.",
date="2026-12-10", cat="Comprendre",
enbref="Le premier rendez-vous sert à se rencontrer et à comprendre la situation. Il a lieu à domicile, dure environ une heure et aboutit à des objectifs, une fréquence d'intervention et un mode de règlement. Avec Sophie Houriez, le premier échange téléphonique est gratuit et sans engagement.",
corps="""
<h2>Avant le rendez-vous</h2>
<p>Tout commence par le questionnaire de demande du site ou un appel. Il permet à Sophie de connaître déjà l'essentiel : la personne accompagnée, ses besoins, vos disponibilités. Elle vous rappelle sous 48 heures.</p>
<h2>Pendant le rendez-vous</h2>
<ul><li>Présentation de chacun et du cadre de travail.</li><li>Échange sur l'histoire, les difficultés et ce qui fonctionne déjà.</li><li>Observation de la personne dans son environnement.</li><li>Premières pistes d'objectifs.</li></ul>
<h2>Les documents utiles</h2>
<ul><li>Notification MDPH si vous en avez une.</li><li>Derniers bilans (orthophonie, psychologue, école).</li><li>Jugement de protection pour un adulte sous curatelle ou tutelle.</li></ul>
<h2>Après le rendez-vous</h2>
<p>Vous recevez une proposition écrite : objectifs, nombre d'heures, jours et mode de règlement (libéral à 50 €/h ou CESU à 40 €/h). Une fois validée, vos accès à l'espace client sont créés : vous y retrouvez les rendez-vous, les messages et les factures ou relevés d'heures.</p>
""",
faq=[("La personne accompagnée doit-elle être présente ?","De préférence oui, au moins une partie du temps, pour que la rencontre se fasse dans de bonnes conditions."),
("Peut-on arrêter l'accompagnement à tout moment ?","Oui. Il n'y a pas d'engagement de durée.")]),

dict(
slug="educatrice-specialisee-bagnols-sur-ceze-gard-rhodanien",
titre="Éducatrice spécialisée libérale à Bagnols-sur-Cèze et dans le Gard rhodanien",
desc="Sophie Houriez, éducatrice spécialisée libérale, accompagne à domicile les adultes en situation de handicap à Bagnols-sur-Cèze, Pont-Saint-Esprit, Orange et dans le Nord Vaucluse.",
date="2026-12-11", cat="Près de chez vous",
enbref="Sophie Houriez est éducatrice spécialisée diplômée d'État, installée en libéral à Bagnols-sur-Cèze (Gard). Elle intervient à domicile et à l'extérieur à Bagnols-sur-Cèze, Pont-Saint-Esprit, Orange, dans le Nord Vaucluse et le Gard rhodanien, auprès d'adultes en situation de handicap et de leurs familles. Tarifs : 50 € de l'heure en libéral, 40 € en CESU.",
corps="""
<h2>Un accompagnement de proximité</h2>
<p>Dans le Gard rhodanien et le Nord Vaucluse, les familles et les personnes en situation de handicap manquent souvent de solutions souples entre le domicile et l'établissement. Les places en SAVS, SAMSAH ou foyer sont limitées et les délais longs. Une éducatrice libérale intervient rapidement, au domicile ou dans les lieux de vie de la personne.</p>
<h2>Les communes desservies</h2>
<ul><li>Bagnols-sur-Cèze et ses environs.</li><li>Pont-Saint-Esprit.</li><li>Orange et le Nord Vaucluse.</li><li>L'ensemble du Gard rhodanien.</li></ul>
<p>Pour une commune proche qui n'apparaît pas dans la liste, il suffit de demander.</p>
<h2>Le parcours de Sophie Houriez</h2>
<p>Diplômée d'État (DEES), Sophie compte plus de 18 ans d'expérience dans le médico-social, notamment en foyer d'hébergement et en service d'accompagnement à la vie sociale (SAVS). Elle travaille selon l'approche du développement du pouvoir d'agir : faire avec la personne plutôt qu'à sa place. Elle parle français, anglais et espagnol.</p>
<h2>Ses domaines d'intervention</h2>
<ul><li>Autonomie au quotidien : logement, courses, repas.</li><li>Budget et démarches administratives, accompagnement aux rendez-vous.</li><li>Mobilité : repérage, transports, nouveaux trajets.</li><li>Vie sociale, loisirs et lutte contre l'isolement.</li><li>Projet logement et passage à la vie autonome, notamment pour les jeunes majeurs.</li><li>Soutien aux familles et aux aidants.</li></ul>
<p>Elle accompagne en particulier les personnes avec un handicap psychique, une trisomie 21 ou un trouble du spectre de l'autisme.</p>
<h2>Les démarches dans le Gard et le Vaucluse</h2>
<p>Les demandes d'aides liées au handicap (AAH, PCH, AEEH, orientation) se font auprès de la MDPH du département de résidence : la MDPH du Gard pour Bagnols-sur-Cèze et Pont-Saint-Esprit, celle du Vaucluse pour Orange. Sophie peut vous aider à constituer et suivre ces dossiers.</p>
""",
faq=[("Sophie Houriez se déplace-t-elle à Orange ?","Oui, Orange et le Nord Vaucluse font partie de son secteur d'intervention habituel."),
("Comment contacter Sophie Houriez ?","Par le questionnaire de demande de ce site. Elle vous rappelle sous 48 heures pour un premier échange gratuit.")]),
]

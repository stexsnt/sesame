/* SÉSAME — deux dossiers du quotidien, rangés dans la partie « La révolution des clés publiques » :
   les messageries chiffrées de bout en bout et l'hameçonnage.
   Chargé avant dossiers-modernes.js, qui fait l'assemblage. Leurs manipulations sont dans machines-quotidien.js.
   Tous les messages, entreprises et adresses de ces dossiers sont inventés. Les adresses finissent par « .example »,
   terminaison réservée aux exemples : aucune ne mène à un vrai site. */

const DOSSIERS_QUOTIDIEN = {

messagerie: {
  id: "messagerie", an: 2016, date: "de 2013 à aujourd'hui", lieu: "Dans ton téléphone", court: "Les messageries chiffrées", niveau: "Dès la Seconde, SNT",
  titre: "Le secret de tes messages", resume: "Ce que le facteur ne peut pas lire",
  accroche: "Tes messages passent par les serveurs d'une entreprise qui, parfois, est incapable de les lire. Comment peut-elle transporter ce qu'elle ne comprend pas, et que sait-elle quand même ?",
  etapes: [
    { t: "pari", titre: "Qui peut lire ?",
      q: "Tu envoies un message à Bob avec une messagerie chiffrée de bout en bout. Qui d'autre que vous deux peut en lire le texte ?",
      choix: ["L'entreprise qui gère la messagerie", "Ton opérateur téléphonique", "Personne, tant que vos deux téléphones sont sûrs", "Toute personne connectée au même Wi-Fi que toi"] },
    { t: "quiz", titre: "Suivre un message à la trace", widget: "trajet",
      intro: "Alice écrit à Bob. Choisis la façon d'envoyer le message et regarde ce que l'on peut lire à chaque étape du trajet.",
      questions: [
        { q: "Par SMS, qui peut lire le texte en plus d'Alice et de Bob ?", choix: ["L'opérateur téléphonique", "Personne", "Seulement le fabricant du téléphone"], bon: 0, retours: [null, "Choisis « SMS » et regarde ce que voit le réseau.", "Il ne transporte pas le message. Regarde qui se trouve sur le trajet."], expl: "Un SMS voyage comme une carte postale : l'opérateur qui le transporte peut techniquement le lire, même si la loi l'encadre strictement." },
        { q: "Avec une messagerie ordinaire, la connexion est protégée comme par le cadenas du navigateur. Où le texte redevient-il lisible en route ?", choix: ["Sur le Wi-Fi du café", "Sur le serveur de la messagerie", "Nulle part"], bon: 1, retours: ["Sur cette portion du trajet, le message est chiffré.", null, "Regarde le milieu du trajet : le message y change de clé."], expl: "Alice a une clé commune avec le serveur, et le serveur une autre avec Bob. Il ouvre donc le message avant de le refermer." },
        { q: "De bout en bout, que contient le serveur ?", choix: ["Le texte et la clé", "Un message chiffré, sans la clé", "Rien : le message ne passe pas par lui"], bon: 1, retours: ["La clé n'existe que dans les deux téléphones.", null, "Il passe bien par lui : si Bob a éteint son téléphone, il faut que quelqu'un garde le message."], expl: "Le serveur joue le facteur : il transporte une enveloppe scellée." },
        { q: "De bout en bout, à combien d'étapes du trajet le texte est-il lisible, sur les cinq ?", nombre: 2, retours: { "0": "Alice et Bob doivent bien le lire !", "3": "Le serveur ne peut plus le lire.", "5": "C'est le cas du SMS." }, sinon: "Choisis « De bout en bout » et compte les étapes où la phrase d'Alice apparaît.", expl: "Aux deux bouts, et seulement là : d'où le nom." },
      ] },
    { t: "lecon", titre: "Fermer aux deux bouts",
      texte: `<p>Le cadenas du navigateur protège le trajet entre ton appareil et un site. Pour lire une page, c'est parfait : le site est ton interlocuteur. Mais dans une messagerie, ton interlocuteur est Bob, et le serveur n'est qu'un intermédiaire. Pourquoi lui faire confiance ?</p>
<p>Le <strong>chiffrement de bout en bout</strong> retire l'intermédiaire de l'équation. Chaque téléphone fabrique ses propres clés et ne donne au serveur que les clés <em>publiques</em>. Quand Alice écrit à Bob, son téléphone demande la clé publique de Bob, fait un échange à la Diffie et Hellman, et chiffre. Le serveur voit passer des clés publiques et des messages chiffrés : rien qui lui permette de lire.</p>
<p>L'idée n'est pas neuve. En 1991, l'Américain Phil Zimmermann publie PGP, un logiciel qui chiffre ainsi les courriels. (Rien à voir avec l'auteur du télégramme de 1917.) Mais il faut gérer ses clés soi-même, et presque personne ne s'en sert. En 2013, Trevor Perrin et Moxie Marlinspike mettent au point le protocole aujourd'hui appelé <strong>Signal</strong>, où le téléphone s'occupe de tout. En avril 2016, WhatsApp l'active pour son milliard d'utilisateurs, dont la plupart ne se rendent compte de rien.</p>
<p>Toutes les applications ne le font pas, et cela peut changer. Certaines le proposent seulement en option, d'autres y renoncent : Instagram a retiré le sien en mai 2026. Cherche l'information dans les réglages de la conversation avant de t'y fier.</p>
<aside class="contexte"><strong>Un débat de société.</strong> Ce chiffrement protège tout le monde : malades, journalistes, victimes, et aussi des criminels. Des enquêteurs et des élus demandent donc un accès encadré par la loi, faute de quoi des preuves leur échappent. Des spécialistes de la sécurité et des défenseurs des libertés répondent qu'une porte ouverte pour les uns finira par servir à d'autres. En France, l'Assemblée nationale a rejeté en mars 2025 un article qui aurait imposé un tel accès. En novembre 2026, elle a retiré d'un autre texte un article qui l'aurait au contraire interdit. Le débat continue.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> « Chiffré » ne veut pas dire « chiffré de bout en bout ». Presque toutes les applications peuvent écrire que tes messages sont chiffrés : ils le sont au moins pendant le trajet jusqu'au serveur. La vraie question est : qui a la clé ?</aside>` },
    { t: "quiz", titre: "Une clé neuve à chaque message", widget: "cliquet",
      intro: "Alice et Bob échangent huit messages. Ève a enregistré tous les messages chiffrés. Un jour, elle copie les clés présentes dans le téléphone d'Alice, puis le lui rend. Compare trois systèmes et déplace le moment de la copie.",
      questions: [
        { q: "Avec une seule clé pour toute la conversation, copie juste après le message 3. Combien des huit messages Ève peut-elle lire ?", nombre: 8, retours: { "5": "Elle a aussi enregistré les anciens messages, et la clé n'a jamais changé.", "3": "La clé sert aussi pour les messages suivants." }, sinon: "Choisis « Une seule clé », place la copie après le message 3 et compte.", expl: "Tous. Une seule clé volée ouvre le passé et l'avenir." },
        { q: "Avec le cliquet simple, toujours après le message 3, combien de messages Ève peut-elle lire ?", nombre: 5, retours: { "8": "Les anciennes clés ont été effacées, et on ne peut pas les recalculer.", "3": "C'est le nombre de messages qui restent secrets.", "0": "Avec la clé suivante, elle peut fabriquer toutes celles qui viennent après." }, sinon: "Compte les messages marqués lisibles.", expl: "Les messages 4 à 8. Chaque clé fabrique la suivante, puis elle est effacée. Comme un cliquet, cela ne tourne que dans un sens : impossible de revenir aux clés d'avant." },
        { q: "Avec le double cliquet, toujours après le message 3, combien de messages Ève peut-elle lire ?", nombre: 3, retours: { "5": "Un nouvel échange de clé a lieu en cours de route. Regarde les derniers messages.", "0": "Il faut un peu de temps pour que la conversation guérisse.", "8": "Les anciennes clés sont effacées." }, sinon: "Compte les messages marqués lisibles.", expl: "Les messages 4, 5 et 6. Alice et Bob glissent sans cesse de nouveaux échanges de Diffie et Hellman dans leurs réponses. Après un aller-retour, la conversation repart sur un secret qu'Ève n'a pas : elle a guéri." },
        { q: "Pourquoi Ève ne peut-elle pas retrouver la clé du message 2 à partir de celle du message 4 ?", choix: ["Parce que les clés sont tirées au hasard, sans aucun lien", "Parce que chaque clé est l'empreinte de la précédente, et qu'une empreinte ne se remonte pas", "Parce que le serveur les a effacées"], bon: 1, retours: ["Alors Bob ne pourrait pas non plus les fabriquer. Il y a un lien, mais à sens unique.", null, "Le serveur ne les a jamais eues."], expl: "Tu as déjà vu cet outil : une fonction de hachage est facile dans un sens et impossible à remonter." },
      ] },
    { t: "code", titre: "Fabriquer le cliquet", d: 2,
      caches: ["cles('tilleul', 4)", "cles('alice et bob', 6)", "cles('x', 0)"],
      enonce: `<p>Dans un cliquet, chaque message a sa clé. La première est connue des deux téléphones ; chacune des suivantes est l'<strong>empreinte</strong> de la précédente.</p><p>La fonction <code>suivante</code>, qui calcule cette empreinte avec SHA-256 (on n'en garde que huit caractères pour y voir clair), est donnée. Complète <code>cles(depart, n)</code>, qui renvoie la liste des clés des <code>n</code> premiers messages, en commençant par <code>depart</code>.</p>`,
      depart: `from hashlib import sha256

def suivante(cle):
    return sha256(cle.encode()).hexdigest()[:8]

def cles(depart, n):
    liste = []
    cle = depart
    for i in range(n):
        # à compléter : ranger la clé, puis passer à la suivante
        pass
    return liste
`,
      solution: `from hashlib import sha256

def suivante(cle):
    return sha256(cle.encode()).hexdigest()[:8]

def cles(depart, n):
    liste = []
    cle = depart
    for i in range(n):
        liste.append(cle)
        cle = suivante(cle)
    return liste
`,
      tests: [{ appels: [["cles('sesame', 1)", "['sesame']"], ["cles('sesame', 3)", "['sesame', 'd0c04f4b', '95e117de']"], ["len(cles('sesame', 8))", "8"]] }],
      requis: ["suivante"],
      indices: ["Pour n = 1, la liste ne contient que la clé de départ. Laquelle des deux opérations vient donc en premier ?", "Après avoir rangé une clé, que doit devenir la variable cle ?"] },
    { t: "manip", titre: "Est-ce bien Bob ?", widget: "securite",
      intro: `<p>Il reste une faille. Le téléphone d'Alice demande la clé publique de Bob <strong>au serveur</strong>. Et si le serveur, ou quelqu'un qui l'a piraté, donnait la sienne à la place ? Il pourrait tout lire, puis transmettre à Bob.</p><p>Pour le savoir, chaque application affiche un <strong>numéro de sécurité</strong>, une empreinte des deux clés publiques. Alice et Bob se retrouvent et comparent leurs écrans. Pour chacune de ces trois conversations, les deux numéros sont-ils identiques ?</p>`,
      verdict: ["Tu avais parié sur l'entreprise : sans la clé, elle ne peut pas lire. Il faudrait qu'elle triche sur les clés publiques, et le numéro de sécurité le révélerait.", "Tu avais parié sur l'opérateur : il ne voit passer qu'un message chiffré. Pour un SMS, tu aurais eu raison.", "Tu avais parié que personne d'autre ne pouvait lire : c'est juste, à condition que les clés publiques soient les bonnes et les téléphones sûrs.", "Tu avais parié sur le Wi-Fi : le message y passe chiffré."],
      expl: "Un numéro différent signale une clé différente. La cause est presque toujours banale : Bob a changé de téléphone. Mais ce peut être aussi une clé glissée par un intrus. Et il faut comparer jusqu'au bout : un adversaire patient peut fabriquer une clé dont le numéro se ressemble au début et à la fin. En pratique, on scanne le QR code de l'autre, et le téléphone compare tout." },
    { t: "tri", titre: "Ce que le chiffrement ne cache pas",
      q: "Une conversation est chiffrée de bout en bout. Le serveur, ou quelqu'un d'autre, peut-il connaître ces informations ?", categories: ["Reste secret", "Peut être connu"],
      items: [
        { txt: "Le texte de tes messages", cat: 0, expl: "Seuls les deux téléphones ont la clé." },
        { txt: "Les photos que tu envoies", cat: 0, expl: "Elles sont chiffrées comme le texte." },
        { txt: "À qui tu écris, et à quelle heure", cat: 1, expl: "Le facteur lit forcément l'adresse. Ces informations s'appellent des métadonnées. Certaines messageries s'efforcent d'en garder le moins possible." },
        { txt: "Une conversation dont ton correspondant fait une capture d'écran", cat: 1, expl: "Le chiffrement protège le trajet, pas ce que l'autre fait du message." },
        { txt: "Une sauvegarde en ligne dont le chiffrement n'est pas activé", cat: 1, expl: "La conversation est chiffrée, sa copie ne l'est pas. C'est à vérifier dans les réglages." },
        { txt: "Les messages affichés sur un téléphone sans code de verrouillage", cat: 1, expl: "Au bout du trajet, le texte est en clair. Celui qui tient le téléphone le lit." },
      ], expl: "Le chiffrement de bout en bout protège très bien une chose : le contenu, pendant le voyage. Le reste dépend des réglages, du service et des personnes." },
    { t: "qcm", titre: "Une porte pour les enquêteurs ?",
      q: "Dans le débat sur l'accès des enquêteurs aux messageries, quel argument technique les spécialistes du chiffrement avancent-ils ?",
      choix: ["Un accès réservé affaiblit le système pour tous : rien ne garantit que seules les personnes autorisées s'en serviront.", "Le chiffrement est trop lent pour que l'on puisse lire les messages.", "Les enquêteurs n'ont aucun autre moyen d'enquêter."], bon: 0,
      retours: [null, "Ce n'est pas une question de vitesse : ton téléphone déchiffre en un instant.", "Ils en ont : métadonnées, saisie d'un téléphone, témoignages. Ceux qui demandent cet accès répondent que cela ne suffit pas toujours."],
      expl: "C'est un argument technique, proche de celui de Kerckhoffs : une clé cachée finit par être connue. En face, l'argument est que des crimes graves restent sans preuve. Peser les deux est un choix de société, que les mathématiques ne tranchent pas seules." },
    { t: "quiz", titre: "À toi : compter les clés",
      questions: [
        { q: "Six amis discutent deux par deux, et chaque paire d'amis a sa propre clé. Combien de clés faut-il en tout ?", nombre: 15, retours: { "30": "Tu as compté chaque paire deux fois : Alice avec Bob, et Bob avec Alice.", "6": "C'est le nombre d'amis. Compte les paires.", "36": "C'est 6 × 6. Personne ne s'écrit à soi-même.", "12": "Chacun a cinq correspondants, pas deux." }, sinon: "Chacun a 5 correspondants. Attention à ne pas compter chaque paire deux fois.", expl: "6 × 5 ÷ 2 = 15." },
        { q: "Un numéro de sécurité compte 60 chiffres. Ève cherche une clé dont le numéro commence par les 5 mêmes chiffres que celui de Bob. Combien de débuts différents sont possibles avec 5 chiffres ?", nombre: 100000, retours: { "50": "Il y a 10 choix pour chaque chiffre : il faut multiplier, pas additionner.", "99999": "N'oublie pas 00000.", "3125": "C'est 5 puissance 5. Chaque chiffre a 10 valeurs possibles.", "10000": "C'est pour 4 chiffres." }, sinon: "Chaque chiffre peut prendre 10 valeurs.", expl: "10⁵ = 100 000 : pour un ordinateur, ce n'est rien. Pour les 60 chiffres, c'est 10 puissance 60, hors de portée. Voilà pourquoi il faut tout comparer." },
        { q: "Avec un cliquet simple, 40 messages sont envoyés. Les clés sont copiées juste après le message 25. Combien de messages Ève peut-elle lire ?", nombre: 15, retours: { "25": "Ce sont ceux qui restent secrets : leurs clés sont effacées.", "40": "Les anciennes clés sont effacées.", "16": "La copie a lieu après le message 25 : le premier message lisible est le 26." }, sinon: "Elle lit les messages 26 à 40.", expl: "40 − 25 = 15. Avec un double cliquet, la conversation se remettrait d'elle-même après un aller-retour." },
        { q: "Un service ne peut pas lire les messages, mais note l'expéditeur, le destinataire et l'heure de chacun. Avec 20 messages par jour, combien de lignes a-t-il sur toi au bout de 365 jours ?", nombre: 7300, retours: { "21900": "Tu as compté trois informations par message. On demande le nombre de lignes, une par message.", "600": "C'est pour 30 jours." }, sinon: "Une ligne par message, 20 messages par jour.", expl: "20 × 365 = 7 300 lignes. Sans avoir lu un mot, on sait qui sont tes proches, quand tu dors, et avec qui tu as cessé de parler." }] },
    { t: "lecon", synthese: true, titre: "Fiche du dossier",
      texte: `<p><strong>L'idée.</strong> Chaque téléphone fabrique ses clés. Le serveur ne transporte que des clés publiques et des messages chiffrés : il ne peut pas lire.</p>
<p><strong>Le cliquet.</strong> Chaque message a sa clé, empreinte de la précédente, aussitôt effacée. Une clé volée n'ouvre pas le passé. Avec de nouveaux échanges de Diffie et Hellman, l'avenir se protège à nouveau.</p>
<p><strong>La vérification.</strong> Le numéro de sécurité, ou le QR code, prouve que les clés publiques sont bien celles des deux personnes.</p>
<p><strong>Ce qui reste visible.</strong> Qui écrit à qui, quand, les sauvegardes non chiffrées, et tout ce qui s'affiche sur un téléphone.</p>
<p><strong>Le contexte.</strong> PGP, 1991. Protocole Signal, 2013. WhatsApp, 2016.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>distinguer « chiffré » et « chiffré de bout en bout »</li><li>expliquer pourquoi le serveur ne peut pas lire</li><li>dire ce que sont des métadonnées</li><li>expliquer le rôle du numéro de sécurité</li><li>présenter les deux côtés du débat sur l'accès aux messages</li></ul>` },
  ] },

hameconnage: {
  id: "hameconnage", an: 1996, date: "de 1995 à aujourd'hui", lieu: "Dans ta boîte de réception", court: "L'hameçonnage", niveau: "Dès la Seconde, SNT",
  titre: "L'hameçonnage : la faille, c'est nous", resume: "Pourquoi forcer un coffre quand on peut demander la clé ?",
  accroche: "Aucun escroc ne casse le chiffre de ta banque. Il t'envoie un message, et c'est toi qui lui donnes la clé. Apprends à lire ce qu'il espère que tu ne liras pas.",
  etapes: [
    { t: "pari", titre: "La méthode de l'escroc",
      q: "Un escroc veut entrer dans un compte protégé par un excellent chiffrement. Quelle méthode a-t-il le plus de chances d'employer ?",
      choix: ["Casser le chiffrement avec un gros ordinateur", "Essayer tous les mots de passe possibles", "Demander le mot de passe à son propriétaire, en se faisant passer pour un autre", "Se brancher sur le câble entre l'ordinateur et le site"] },
    { t: "manip", titre: "Sept messages, combien de pièges ?", widget: "boite",
      intro: `<p>Voici sept messages reçus dans la semaine. Certains sont honnêtes. Pour chacun, lis l'expéditeur, le texte et l'adresse du lien, puis décide.</p><p class="muet">Tous ces messages, ces entreprises et ces adresses sont inventés pour l'exercice.</p>`,
      verdict: ["Tu avais parié sur un gros ordinateur : contre un bon chiffre, il n'a aucune chance. Tu l'as vu dans les dossiers précédents.", "Tu avais parié sur l'essai de tous les mots de passe : cela marche contre les mots de passe faibles, mais demander va plus vite.", "Tu avais parié que l'escroc demanderait : c'est bien la méthode la plus courante.", "Tu avais parié sur le câble : tout y passe chiffré depuis la généralisation de HTTPS."],
      expl: "Quatre pièges sur sept, et pas une faute d'orthographe. Ce qui les trahit : une urgence, une demande de code ou de paiement, une adresse qui n'est pas celle de l'entreprise. Les messages honnêtes, eux, ne te pressent pas et ne te demandent aucun secret." },
    { t: "lecon", titre: "Quatre ressorts, un seul but",
      texte: `<p>Le mot vient de l'anglais <em>phishing</em>, « pêche » avec une orthographe de pirate. Il apparaît au milieu des années 1990, quand de jeunes pirates se font passer pour des employés d'AOL, alors premier fournisseur d'accès à Internet des États-Unis, et demandent leur mot de passe aux clients. L'hameçon n'a guère changé depuis.</p>
<p>Un message d'hameçonnage ne s'attaque pas à une machine. Il essaie de te faire agir avant de réfléchir, avec quatre ressorts :</p>
<ul><li><strong>l'urgence</strong> : « avant ce soir », « dans deux heures » ;</li><li><strong>la peur</strong> : compte fermé, amende, connexion suspecte ;</li><li><strong>l'appât</strong> : un cadeau, un remboursement, un colis ;</li><li><strong>la confiance</strong> : une banque, une administration, un ami.</li></ul>
<p>D'où une règle qui suffit presque toujours : <strong>ne jamais passer par le lien</strong>. Ouvre l'application, ou tape toi-même l'adresse que tu connais. Si le message disait vrai, tu y trouveras la même information. Et un code reçu par SMS ne se donne à personne, pas même à un ami : c'est une clé.</p>
<aside class="contexte"><strong>Tu as reçu un message douteux, ou tu t'es fait avoir ?</strong> En France, un SMS suspect se transfère au 33700 et un courriel se signale sur signal-spam.fr. Si tu as donné un mot de passe ou un numéro de carte, parles-en tout de suite à un adulte et va sur 17cyber.gouv.fr, le service public d'aide aux victimes. Il a reçu plus de 500 000 demandes en 2025, et l'hameçonnage arrive en tête chez les particuliers. Il n'y a aucune honte à avoir : chaque minute gagnée limite les dégâts.</aside>
<aside class="legende"><strong>Histoire ou légende ?</strong> « On reconnaît une arnaque à ses fautes d'orthographe. » C'était souvent vrai. Aujourd'hui, une intelligence artificielle écrit un message impeccable en une seconde : un texte sans faute ne prouve plus rien. « Seuls les naïfs se font avoir. » Faux aussi : en mars 2025, Troy Hunt, un expert mondialement connu qui aide les gens à savoir si leurs mots de passe ont fuité, est tombé dans le piège un jour de fatigue. Il l'a raconté publiquement, pour que d'autres l'évitent.</aside>` },
    { t: "manip", titre: "Le vrai nom du site", widget: "domaines",
      intro: `<p>Une adresse se lit à l'envers. Repère la première barre oblique après <code>https://</code>, puis recule : le <strong>nom de domaine</strong> est formé des deux derniers morceaux, le nom et sa terminaison. Celui qui possède ce nom décide de tout ce qui est écrit devant, et derrière.</p><p>Dans chaque adresse, touche le morceau qui donne le nom du vrai propriétaire.</p>`,
      expl: "Le début d'une adresse est ce que l'on lit en premier, et c'est la partie que l'escroc choisit librement. Deux précautions de plus : certaines terminaisons ont deux morceaux, comme gouv.fr, réservée à l'État français ; et certaines lettres se ressemblent, comme « rn » et « m », ou un I majuscule et un l minuscule. Dans le doute, tape l'adresse toi-même." },
    { t: "code", titre: "Lire une adresse en Python", d: 2,
      caches: ["domaine('https://a.b.c.d.example/x/y/z')", "domaine('https://securite.example/banque-tilleuls.example/compte')", "domaine('https://mediatheque.example')"],
      enonce: `<p>Écris <code>domaine(adresse)</code>, qui extrait le nom de domaine d'une adresse commençant par <code>https://</code> : les deux derniers morceaux, séparés par des points, avant la première barre oblique.</p><p>La méthode <code>split</code> découpe un texte : <code>"a.b.c".split(".")</code> donne la liste <code>["a", "b", "c"]</code>.</p>`,
      depart: `def domaine(adresse):
    reste = adresse[8:]           # on retire https://
    serveur = reste.split("/")[0]  # ce qui précède la première barre oblique
    morceaux = serveur.split(".")
    return serveur    # à corriger : seulement les deux derniers morceaux
`,
      solution: `def domaine(adresse):
    reste = adresse[8:]
    serveur = reste.split("/")[0]
    morceaux = serveur.split(".")
    return morceaux[-2] + "." + morceaux[-1]
`,
      tests: [{ appels: [["domaine('https://www.colis-rapido.example/suivi')", "'colis-rapido.example'"], ["domaine('https://colis-rapido.suivi-paiement.example/frais')", "'suivi-paiement.example'"], ["domaine('https://banque-tilleuls.example/')", "'banque-tilleuls.example'"]] }],
      indices: ["Dans la liste morceaux, quel indice désigne le dernier élément ? Et l'avant-dernier ?", "Il manque un caractère entre les deux morceaux : lequel ?"] },
    { t: "quiz", titre: "Une clé que l'on ne peut pas donner", widget: "acces",
      intro: "Un ami clique sur un lien et arrive sur une copie parfaite du site de sa banque. Compare trois façons de se connecter, sur le vrai site et sur la copie.",
      questions: [
        { q: "Sur la copie, ton ami tape son mot de passe, puis le code reçu par SMS. Le voleur peut-il entrer ?", choix: ["Non : le code le protège.", "Oui, s'il recopie aussitôt les deux sur le vrai site."], bon: 1, retours: ["Choisis « Mot de passe et code par SMS » sur la copie : que reçoit le voleur ?", null], expl: "Le code protège très bien contre un mot de passe volé dans une fuite de données. Il protège mal contre celui qui te le demande au bon moment." },
        { q: "Avec une clé d'accès, qu'obtient le voleur ?", choix: ["La clé privée", "Le visage de ton ami", "Rien : le téléphone ne propose aucune clé sur cette adresse"], bon: 2, retours: ["Elle ne quitte jamais le téléphone.", "Le visage ne sert qu'à déverrouiller le téléphone, et n'en sort pas.", null], expl: "La clé est liée au nom de domaine du vrai site. Le téléphone lit l'adresse, elle ne correspond pas, il ne propose rien. L'œil se trompe, pas lui." },
        { q: "Quel outil d'un dossier précédent une clé d'accès utilise-t-elle ?", choix: ["Le chiffre de Vigenère", "La signature numérique", "Le masque jetable"], bon: 1, retours: ["Il est cassé depuis 1863. Regarde ce que le téléphone fait du défi envoyé par le site.", null, "Il faudrait transporter une page de clé à chaque connexion !"], expl: "Le site envoie un nombre au hasard, le téléphone le signe avec sa clé privée, le site vérifie avec la clé publique." },
        { q: "Le site se fait voler ses données. Que trouve le voleur, pour un client qui utilise une clé d'accès ?", choix: ["Une clé publique, inutile pour se connecter", "Son mot de passe", "Sa clé privée"], bon: 0, retours: [null, "Il n'y en a pas.", "Le site ne l'a jamais eue."], expl: "Une clé publique permet de vérifier une signature, pas d'en fabriquer une." },
      ] },
    { t: "qcm", titre: "Le premier réflexe",
      q: "Tu viens de comprendre que tu as tapé ton mot de passe sur un faux site. Que fais-tu en premier ?",
      choix: ["Je supprime le message et je n'en parle à personne.", "Je vais sur le vrai site, en tapant l'adresse, et je change ce mot de passe, là et partout où il me servait.", "Je réponds à l'escroc pour lui demander d'effacer mon mot de passe."], bon: 1,
      retours: ["Le message est une preuve à garder, et le silence laisse du temps au voleur.", null, "Il saurait que ton adresse est active, et n'effacerait rien."],
      expl: "Le voleur essaiera ce mot de passe sur d'autres sites dans l'heure. Après l'avoir changé, préviens un adulte, garde le message et va sur 17cyber.gouv.fr. Un gestionnaire de mots de passe aide deux fois : il en retient un différent par site, et il ne remplit rien sur une fausse adresse." },
    { t: "quiz", titre: "À toi : les nombres de la pêche",
      intro: "Pourquoi envoyer des messages auxquels presque personne ne répond ? Fais les comptes. Les nombres sont inventés.",
      questions: [
        { q: "Un escroc envoie 200 000 SMS. Une personne sur 500 touche le lien. Combien de personnes cela fait-il ?", nombre: 400, retours: { "1000": "C'est 0,5 %. Une personne sur 500, c'est 0,2 %.", "4000": "Il y a un zéro de trop." }, sinon: "Divise 200 000 par 500.", expl: "200 000 ÷ 500 = 400." },
        { q: "Parmi ces 400 personnes, 5 % donnent leur numéro de carte. Combien cela fait-il de victimes ?", nombre: 20, retours: { "80": "C'est 400 divisé par 5. On demande 5 %.", "200": "C'est la moitié.", "2": "C'est 0,5 %." }, sinon: "Calcule 5 % de 400.", expl: "0,05 × 400 = 20 victimes pour 200 000 messages. C'est une personne sur 10 000, et cela suffit à l'escroc : l'envoi ne lui coûte presque rien." },
        { q: "Une messagerie reçoit 10 000 messages, dont 200 pièges. Son filtre arrête 95 % des pièges. Combien de pièges arrivent quand même ?", nombre: 10, retours: { "190": "Ce sont ceux que le filtre arrête.", "500": "C'est 5 % de tous les messages. Prends 5 % des pièges." }, sinon: "Le filtre laisse passer 5 % des 200 pièges.", expl: "0,05 × 200 = 10. Le filtre fait l'essentiel, ton œil fait le reste." },
        { q: "Le même filtre bloque par erreur 98 messages honnêtes, en plus des 190 pièges. Parmi les messages bloqués, quel est le pourcentage de messages honnêtes, arrondi à l'unité ?", nombre: 34, unite: "%", tol: 0.5, retours: { "1": "C'est la part des messages honnêtes qui sont bloqués. Ici, on cherche la part des honnêtes parmi les bloqués.", "52": "Tu as divisé 98 par 190. Le total des bloqués est 98 + 190.", "66": "C'est la proportion de pièges." }, sinon: "En tout, 98 + 190 messages sont bloqués.", expl: "98 ÷ 288 ≈ 34 %. Un message sur trois est bloqué à tort : pense à jeter un œil au dossier des indésirables." },
        { q: "Quel est le nom de domaine de https://suivi.colis-rapido.example/aide/banque-tilleuls.example ? Écris-le en entier, avec sa terminaison.", mot: "COLISRAPIDOEXAMPLE", retours: { "BANQUETILLEULSEXAMPLE": "Ce morceau vient après la première barre oblique : c'est le nom d'une page.", "SUIVICOLISRAPIDOEXAMPLE": "Garde seulement les deux derniers morceaux avant la barre oblique.", "COLISRAPIDO": "Ajoute la terminaison.", "SUIVI": "C'est le début de l'adresse. Lis-la à l'envers, depuis la première barre oblique." }, sinon: "Repère la première barre oblique après https://, puis garde les deux morceaux qui la précèdent.", expl: "colis-rapido.example : tu es bien chez le transporteur. Ce qui suit la barre oblique ne change rien au propriétaire du site." }] },
    { t: "lecon", synthese: true, titre: "Fiche du dossier",
      texte: `<p><strong>Le principe.</strong> L'escroc ne casse pas le chiffre : il se fait passer pour quelqu'un d'autre et te demande la clé.</p>
<p><strong>Les ressorts.</strong> L'urgence, la peur, l'appât, la confiance.</p>
<p><strong>L'adresse.</strong> Le nom de domaine est formé des deux derniers morceaux avant la première barre oblique. Le reste est choisi librement par le propriétaire du site.</p>
<p><strong>Les réflexes.</strong> Ne pas passer par le lien, taper l'adresse soi-même, ne jamais donner un code. En cas d'erreur : changer le mot de passe, en parler, 17cyber.gouv.fr. Un SMS suspect se transfère au 33700.</p>
<p><strong>La parade technique.</strong> La clé d'accès : une signature liée au nom de domaine, que l'on ne peut pas donner par erreur.</p>
<p><strong>Je sais…</strong></p><ul class="je-sais"><li>nommer les quatre ressorts de l'hameçonnage</li><li>trouver le nom de domaine d'une adresse</li><li>dire quoi faire quand je me suis trompé</li><li>expliquer pourquoi une clé d'accès résiste à un faux site</li></ul>` },
  ] },
};

if (typeof LEXIQUE !== "undefined") LEXIQUE.push(
  { t: "Chiffrement de bout en bout", c: "messagerie", d: "Chiffrement où seuls les appareils des correspondants ont les clés. Le service qui transporte les messages ne peut pas les lire." },
  { t: "Métadonnées", c: "messagerie", d: "Informations sur un message, et non son contenu : qui écrit à qui, quand, depuis où. Le chiffrement ne les cache pas toujours." },
  { t: "Cliquet", c: "messagerie", d: "Procédé où chaque message a sa propre clé, calculée à partir de la précédente puis effacée. Une clé volée ne permet pas de lire les anciens messages." },
  { t: "Numéro de sécurité", c: "messagerie", d: "Empreinte des clés publiques de deux correspondants. S'il est identique sur les deux téléphones, personne ne s'est glissé entre eux." },
  { t: "Hameçonnage", c: "hameconnage", d: "Escroquerie qui consiste à se faire passer pour un tiers de confiance afin d'obtenir un mot de passe, un code ou un paiement. En anglais : phishing." },
  { t: "Nom de domaine", c: "hameconnage", d: "Partie d'une adresse qui désigne le propriétaire du site : les deux derniers morceaux avant la première barre oblique. Exemple : wikipedia.org." },
  { t: "Double authentification", c: "hameconnage", d: "Connexion qui demande deux preuves, par exemple un mot de passe et un code. Elle protège d'un mot de passe volé, moins bien d'un faux site." },
  { t: "Clé d'accès", c: "hameconnage", d: "Remplaçante du mot de passe : une clé privée gardée par l'appareil, qui signe un défi envoyé par le site. Liée au nom de domaine, elle ne fonctionne pas sur un faux site. En anglais : passkey." },
);

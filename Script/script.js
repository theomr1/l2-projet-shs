const ls_q = [
    {
        question: "Que manges-tu au petit déjeuner ?",
        reponse: [
            {
                nom: "Céréales",
                id: "cereales",
                intitule:"bols de céréales",
                id_api: 32022,
                quantite: 0.04, // en kilogrammes
            },
            {
                nom: "Tartines",
                id: "tartines",
                intitule:"tartines",
                id_api: 7410,
                quantite: 0.03, // en kilogrammes
            },
            {
                nom: "Fruits",
                id: "fruits",
                intitule:"fruit",
                id_api: 13620,
                quantite: 0.1, // en kilogrammes
            },
            {
                nom: "Viennoiseries",
                id: "viennoiseries",
                intitule:"viennoiseries",
                id_api: 7730,
                quantite: 0.06, // en kilogrammes
            },
            {
                nom: "Jambon",
                id: "jambon",
                intitule: "tranches de Jambon",
                id_api: 28801,
                quantite: 0.05, // en kilogrammes
            },
            {
                nom: "Oeufs",
                id: "oeufs",
                intitule: "oeufs",
                id_api: 22000,
                quantite: 0.05, // en kilogrammes
            },
            {
                nom: "Rien",
                id: "rien",
                id_api: -1, // code AGB
                quantite: 0, // en kilogrammes
            }
        ],
        type : "checkbox",
        apport : "nourriture",
    },
    {  
        question: "Que bois-tu au petit dejeuner ?",
        reponse: [
            {
                nom:"Jus de fruits",
                id:"jus",
                id_api:2011,
                quantite: 0.22,
            },
            {
                nom:"Café",
                id:"cafe",
                id_api:18071,
                quantite : 0.003,
            },
            {
                nom:"Thé",
                id:"the",
                id_api:18020,
                quantite: 0.003,
            },
            {
                nom:"Chocolat Chaud",
                id:"chocolat",
                id_api:18101,
                quantite:0.2, //en kg
            },
            {
                nom:"Eau",
                id:"eau",
                id_api:76080,
                quantite: 0.33,
            },
            {
                nom:"Je ne bois pas",
                id:"rien",
                id_api:-1,
                quantite: 0,
            },
        ],
        type : "checkbox",
        apport : "nourriture",
    },
    {
        question: "Comment te rends-tu à l'université ?",
        reponse: [
            {
                nom:"Voiture",
                id:"voiture",
                intitule: "km en Voiture",
                pollution: 0.2,
            },
            {
                nom:"Train",
                id:"train",
                intitule: "km en Train",
                pollution: 0.03,
            },
            {
                nom:"Métro/TramWay",
                id:"metro",
                intitule: "km en Métro/Tramway",
                pollution:  0.003,
            },
            {
                nom:"Bus",
                id:"bus",
                intitule: "km en Bus",
                pollution: 0.1,
            },
            {
                nom:"Velo",
                id:"velo",
                pollution: 0,
            },
            {
                nom:"A pieds",
                id:"pieds",
                pollution: 0,
            },
            {
                nom:"Je ne viens pas à la fac",
                id:"rien",
                pollution: 0,
            }
        ],
        type : "radio",
        apport : "transport",
    },
    {
        question: "Combien de kilomètres fais-tu par jour?",
        id:"reponse",
        type : "number",
        apport : "transport",
    },
    {
        question:"Utilises-tu ton ordinateur à l'université ?",
        type : "radio",
        reponse : [
            {
                nom:"Oui",
                id:"oui",
            },
            {
                nom:"Non",
                id:"rien",
            }
        ],
        apport : "ordinateur",
    },
    {
        question: "Pourquoi utilises-tu ton ordinateur ?",
        reponse: [
            {
                nom:"Envoyer des mails",
                id:"mail",
                intitule: "jours de mailing",
                pollution: 0.02*33,
            },
            {
                nom:"Faire des recherches",
                id:"recherche",
                intitule: "jours de recherches",
                pollution: 0.01*2.6,
            },
            {
                nom:"Utiliser des logiciels de traitement de texte",
                id:"logiciel",
                intitule: "jours d'utilisation de logiciel",
                pollution:0.005*12,
            },
        ],
        type: "checkbox",
        apport : "ordinateur",
    },
    {
        question: "Consommes-tu des articles dans les distributeurs de l'université ?",
        reponse: [
            {
                nom:"Oui",
                id:"oui",
            },
            {
                nom:"Non",
                id:"rien",
            },
        ],
        type: "radio",
    },
    {
        question: "Que consommes-tu ?",
        reponse: [
            {
                nom:"Café",
                id:"cafe",
                id_api:18163,
                quantite: 0.003,
            },
            {
                nom:"Thé",
                id:"the",
                id_api:18020,
                quantite: 0.003,
            },
            {
                nom:"Chocolat chaud",
                id:"chocolat",
                id_api:18104,
                quantite: 0.005,
            },
            {
                nom:"Snacks",
                id:"snacks",
                id_api:31000,
                quantite: 0.05,
            },
            {
                nom:"Bonbons",
                id:"bonbons",
                id_api:31003,
                quantite : 0.05,
            }
        ],
        type: "nombre-checkbox",
        apport: "nourriture",
    },
    {
        question: "Peux-tu nous décrire ton type de repas ?",
        reponse: [
            {
                nom:"Viandes",
                id:"viandes",
                id_api:36003,
                quantite: 0.15,
            },
            {
                nom:"Poisson",
                id:"poisson",
                id_api:26054,
                quantite : 0.1,
            },
            {
                nom:"Féculents",
                id:"feculents",
                id_api:9810,
                quantite : 0.2,
            },
            {
                nom:"Légumes",
                id:"legumes",
                id_api:4021,
                quantite : 0.2,
            }
        ],
        type: "checkbox",
        apport: "nourriture",
    },
    {
        question: "Regardes-tu des films ou des séries sur des plateformes de streaming ?",
        reponse: [
            {
                nom:"Oui",
                id:"oui",
            },
            {
                nom:"Non",
                id:"rien",
            },
        ],
        type: "radio",
        apport: "ordinateur",
    },
    {
        question: "Combien d'heures y passes-tu par jour ?",
        id: "reponse",
        type: "number",
        sous_type: "heuresParJour",
        apport: "ordinateur",
        intitule: "heures de Streaming",
        pollution: 0.36,
    },
    {
        question : "Utilises-tu un smartphone ?",
        reponse : [
            {
                nom:"Oui",
                id:"oui",
            },
            {
                nom:"Non",
                id:"rien"
            }
        ],
        type : "radio",
        apport: "ordinateur"
    },
    {
        question: "Combien d'heures y passes-tu par jour ?",
        id: "telephone",
        type: "number",
        sous_type: "heuresParJour",
        apport: "ordinateur",
        pollution: 0.0007,
    },
];
 
const correspondances = {
    "Nourritures": [
        ls_q[0].reponse[0],
        ls_q[0].reponse[1],
        ls_q[0].reponse[2],
        ls_q[0].reponse[3],
        ls_q[0].reponse[4],
        ls_q[0].reponse[5],
    ],
    "Transports" : [
        ls_q[2].reponse[0],
        ls_q[2].reponse[1],
        ls_q[2].reponse[2],
        ls_q[2].reponse[3],
    ],
    "Numériques": [
        ls_q[5].reponse[0],
        ls_q[5].reponse[1],
        ls_q[5].reponse[2],
    ],
    "Ecologiques":[
        {
            intitule:"m² de forêt brûlée",
            id:"parcelle",
            pollution:0.0301,
        }       
    ],
    "Electroménagers" : [
        {
            intitule:"années d'utilisations d'un lave-linge",
            id:"lave-linge",
            pollution:21.69,
        },
        {
            intitule:"années d'utilisations d'un four",
            id:"four",
            pollution: 6.30,
        },
        {
            intitule: "années d'utilisations d'un climatiseur",
            id:"clim",
            pollution: 18.26,
        }
    ],
    "Habits": [
        {
            intitule:"paires de chaussures",
            id:"chaussures",
            pollution:13,
        },
        {
            intitule:"pulls en laine",
            id:"chaussures",
            pollution:52.94,
        },
        {
            intitule:"T-shirts en coton",
            id:"tshirt",
            pollution:5.14,
        },
        {
            intitule:"jeans",
            id:"jean",
            pollution: 22.68, 
        },
        {
            intitule:"manteaux",
            id:"manto",
            pollution: 85.72,
        } //https://impactco2.fr/
    ]
}

function IntegrerQuestion(dico){
    let res="<h1>"+dico["question"]+"</h1>";
    
    if (dico["type"]==="checkbox"){
        res+="<ul id=checkbox>";
        for (const i in dico["reponse"]){
            res+="<li><input type=checkbox"+" id=" + dico["reponse"][i]["id"] + "><label for="+dico["reponse"][i]["id"]+"><p>"+ dico["reponse"][i]["nom"]+"</p></label></li>";
        }
        res+="</ul>";
    } else if (dico["type"]==="number") {
        res += "<div class=centrer><input type=number id=reponse_number></input></div></br>";
    } else if (dico["type"] === "radio") {
        res+="<ul id=radio>";
        for (const i in dico["reponse"]){
            res+="<li><input type=radio name=rep id=" + dico["reponse"][i]["id"] + "><label for="+dico["reponse"][i]["id"]+"><p>"+dico["reponse"][i]["nom"]+"</p></label></li>";
        }
        res+="</ul>";
    }else if (dico["type"]==="nombre-checkbox"){
        res += "<ul id=nombre-checkbox>";
        for (const i in dico["reponse"]){
            res+="<li><input type=checkbox "+" id=" + dico["reponse"][i]["id"] + "><label for="+dico["reponse"][i]["id"]+"><p>"+dico["reponse"][i]["nom"]+"</p></label><input type=number id=reponse value=1></input></br></li>";
        }
        res += "</ul>";
    }

    const bouton_validation = "<div class=centrer><button id=validation>Valider</button></div>";
    res += bouton_validation;
    return res;
}

function AfficherQuestion(num_question) {
    const question = ls_q[num_question-1];
    const main = document.querySelector("main");
    main.innerHTML = "";
    const html = IntegrerQuestion(question);
    main.innerHTML += html;
    if (question.type === "checkbox") {
        const reponse_utilisateur = document.querySelectorAll("input[type=checkbox]");
        if (checkId(question, "rien") !== -1) {
            reponse_utilisateur[reponse_utilisateur.length - 1].addEventListener("click", function dechocher_les_autres() {
                for (const checkbox of reponse_utilisateur) {
                    if (checkbox != this && this.checked) {
                        checkbox.checked = false;
                    }
                }
            })
            let reste = main.querySelectorAll("input[type=checkbox]:not(#rien)");
            for (const checkbox of reste) {
                checkbox.addEventListener("click", function dechocher_rien() {
                    if (this.checked) {
                        reponse_utilisateur[reponse_utilisateur.length - 1].checked = false;
                    }
                })
            }
        } 
    }
    if (question.type == "nombre-checkbox") {
        const reponse_utilisateur = main.querySelectorAll("li");
        for (const rep of reponse_utilisateur) {
            const checkbox = rep.querySelector("input[type=checkbox]");
            const entree_nombre = rep.querySelector("input[type=number]");
            checkbox.addEventListener("input", () => {
                if (checkbox.checked) {
                    entree_nombre.style.display = "block";
                } else {
                    entree_nombre.style.display = "none";
                }
            })
            entree_nombre.addEventListener("focusout", function () {
                if (entree_nombre.value == "" || entree_nombre.value < 1 || entree_nombre.value > 99) {
                    entree_nombre.value = 1;
                }
            })
        }
    }
    if (question.type == "number") {
        const reponse_utilisateur = main.querySelector("input[type=number]");
        reponse_utilisateur.value = 1;
        reponse_utilisateur.addEventListener("focusout", () => {
            if (question.sous_type === "heuresParJour") {
                if (reponse_utilisateur.value == "" || reponse_utilisateur.value < 1 || reponse_utilisateur.value > 23) {
                    reponse_utilisateur.value = 1;
                }
            }
            else{
                if (reponse_utilisateur.value == "" || reponse_utilisateur.value < 1) {
                    reponse_utilisateur.value = 1;
                }
            }
        })
    }
    const bouton_validation = main.querySelector("#validation");
    bouton_validation.addEventListener("click", function continuer() {
        const rep = TrouverReponseUtilisateur(num_question);
        if (typeof(rep) == "number" && question.sous_type=="heuresParJour" && rep>24){
            alert("Il n'y a que 24h dans une journée !");   
        } else if ((typeof(rep) == "number" && rep > 0) || (Array.isArray(rep) && rep.length > 0) || (typeof(rep) == "string" && rep != "" || (typeof(rep) == "object" && Object.keys(rep).length > 0))) {
            reponses.set(num_question, rep);
            num_question = SkipQuestion(rep, num_question);
            if (num_question < ls_q.length) {
                AfficherQuestion(num_question + 1);
            } else {
                AfficherResultat(reponses);
            }
        } else {
            alert("Veuillez répondre à la question !");
        }
    })
}

async function AfficherResultat(reponses) {
    const score = await CalculerScore(reponses);
    const main = document.querySelector("main");
    const section_score = document.createElement("section");
    main.innerHTML = "";
    main.innerHTML = "<h1>Résultat</h1>";
    let objet_section_resultat = "<section id=res";
    if (score < 70) {
        objet_section_resultat += " class=petite>";
    } else if (score < 140) {
        objet_section_resultat += " class=moy>";
    } else {
        objet_section_resultat += " class=grande>";
    } //sources des limites : ChatGPT avec le prompt "Dis moi ce qu'est une faible, une moyenne et une forte émission de CO2 pour une personne en une semaine."
    let titre_paragraphe_score = "<h2>Score</h2>";
    let paragraphe_score =  "<p id=score><strong>" + Math.round(score) + "</strong></p>";
    paragraphe_score += "<p>kg de CO2/semaine</p>";
    objet_section_resultat += titre_paragraphe_score + paragraphe_score;
    objet_section_resultat += "</section>";
    section_score.innerHTML += objet_section_resultat;
    const Conclusion = (rep, question) => {
        if (rep == "rien") {
            return "Rien";
        }
        let res = "";
        const id_rep = checkId(ls_q[question - 1], rep);
        if (id_rep !== -1) {
            res += ls_q[question - 1].reponse[id_rep].nom;
        } else {
            res += rep;
        }
        return res;
    }
    const section_detail = document.createElement("section");
    section_score.append(section_detail);
    section_detail.id="detail";
    const titre = document.createElement("h2");
    titre.classList.add("clickable");
    titre.textContent="Afficher le détail de mes réponses...";
    section_detail.append(titre);

    Array.from(reponses.keys()).forEach(question => {
        const article_question = document.createElement("article");
        article_question.className = "affichageRep";
        const rep = reponses.get(question);
        article_question.innerHTML += "<p>" + ls_q[parseInt(question)-1].question + "</p>";
        if (typeof(rep) == "string" || typeof(rep) == "number") {
            article_question.innerHTML += "<p>" + Conclusion(rep, question) + "</p>";
        } else if (Array.isArray(rep)){
            const liste = document.createElement("ul");
            liste.className = "affichageRep";
            rep.forEach(rep_u => liste.innerHTML += "<li>" + Conclusion(rep_u, question) + "</li>");
            article_question.append(liste);
        } else {
            const liste = document.createElement("ul");
            liste.className = "affichageRep";
            Object.keys(rep).forEach(rep_u => liste.innerHTML += "<li>" + rep[rep_u] + " " + Conclusion(rep_u, question) + "</li>");
            article_question.append(liste);
        }
        article_question.style.display = "none";
        titre.addEventListener("click", function afficherArticle() {
            titre.textContent="Masquer le détail de mes réponses";
            titre.classList.add("cliquee");
            article_question.style.display = "block";
            titre.addEventListener("click", function enleverArticle() {
                titre.textContent="Afficher le détail de mes réponses...";
                article_question.style.display = "none";
                titre.classList.remove("cliquee");
                titre.addEventListener("click", afficherArticle);
                titre.removeEventListener("click", enleverArticle);
            })
            titre.removeEventListener("click", afficherArticle);
        })
        section_detail.append(article_question);
        }
    )

    let section_equivalents = document.createElement("section");
    section_equivalents.id = "equivalents";
    section_equivalents.innerHTML += "<h1>Equivalents</h1>";
    Object.keys(correspondances).forEach(partie => {
        const section = document.createElement("section");
        const titre_section = document.createElement("h2");
        const article_section = document.createElement("article");
        titre_section.textContent = partie;
        titre_section.classList.add("clickable");
        titre_section.addEventListener("click", function afficherArticle() {
            article_section.style.display = "block";
            titre_section.addEventListener("click", function enleverArticle() {
                article_section.style.display = "none";
                titre_section.addEventListener("click", afficherArticle);
                titre_section.removeEventListener("click", enleverArticle);
            })
            titre_section.removeEventListener("click", afficherArticle);
        })
        section.append(titre_section);
        correspondances[partie].forEach(element => {
            const paragraphe_score = document.createElement("p");
            if (element?.id_api) {
                RecupererImpactNourriture(element.id_api).then(impact => {
                    paragraphe_score.textContent = Math.round(score/(impact*element.quantite)) + " " + element.intitule;
                }).catch(erreur => console.log(erreur));
            } else {
                paragraphe_score.textContent = Math.round(score/element.pollution) + " " + element.intitule;
            }
            article_section.append(paragraphe_score);
        })
        section.append(article_section);
        section_equivalents.append(section);
    })
    main.append(section_score);
    main.append(section_equivalents);
}

function TrouverReponseUtilisateur(num_question) {
    const question = ls_q[num_question-1];
    if (question.type == "checkbox") {
        const reponse_utilisateur = document.querySelectorAll("input[type=checkbox]:checked");
        if (reponse_utilisateur.length === 0) {
            return undefined;
        } else {
            const rep = new Array();
            for (const checkbox of reponse_utilisateur) {
                rep.push(checkbox.id);
            }
            if (rep.length === 1) {
                return rep[0];
            }
            return rep;
        }
    } else if (question.type == "number") {
        const reponse_utilisateur = document.querySelector("input[type=number]").value;
        if (reponse_utilisateur.length <= 0) {
            return undefined;
        } else {
            return parseInt(reponse_utilisateur);
        }
    } else if (question.type == "radio") {
        const reponse_utilisateur = document.querySelectorAll("input[type=radio]")
        let i = 0; let rep="";
        while (i < reponse_utilisateur.length &&rep==="") {
            if (reponse_utilisateur[i].checked) {
                rep = reponse_utilisateur[i].id;
            }
            i += 1;
        }
        return rep
    }else if (question.type == "nombre-checkbox") {
        const ls_li = document.querySelectorAll("li");
        const reponse_utilisateur={};
        for (const uneLi of ls_li){
            if (uneLi.querySelector("input[type=checkbox]:checked")!==null){
                const clef = uneLi.querySelector("input[type=checkbox]:checked").id;
                const val = uneLi.querySelector("input[type=number]").value;
                reponse_utilisateur[clef]=parseInt(val);
            }
        } 
        if (reponse_utilisateur.length === 0) {
            return undefined;
        } else {
            return reponse_utilisateur;
        }
    }
    return;
}

async function CalculerScore(reponses) { 
    console.log(reponses);
    let score = 0;
    if (reponses.has(1)) {
        score += await ScoreNourriture(reponses.get(1), 1) * NB_JOURS_PAR_SEMAINES;
    }
    if (reponses.has(2)) {
        score += await ScoreNourriture(reponses.get(2), 2)* NB_JOURS_PAR_SEMAINES;
    }
    if (reponses.has(4)) {
        const indice = checkId(ls_q[2], reponses.get(2+1));
        const pollution = ls_q[2].reponse[indice].pollution * reponses.get(4) * NB_JOURS_PAR_SEMAINES;
        score += pollution;
    }
    if (reponses.has(6)) {
        if (typeof(reponses.get(6))==="string"){
            const indice = checkId(ls_q[5], reponses.get(6));
            const pollution = ls_q[5].reponse[indice].pollution * NB_JOURS_PAR_SEMAINES;
            score += pollution;
        }else{
            for (const elt of reponses.get(6)) {
                const indice = checkId(ls_q[5], elt);
                const pollution = ls_q[5].reponse[indice].pollution * NB_JOURS_PAR_SEMAINES;
                score += pollution;
            }
        }
    }
    if (reponses.has(8)) {
        score += await ScoreNourriture(reponses.get(8), 8)* NB_JOURS_PAR_SEMAINES;
    }
    if (reponses.has(9)) {
        score += await ScoreNourriture(reponses.get(9), 9)* NB_JOURS_PAR_SEMAINES;
    }
    if (reponses.has(11)) {
        const pollution = ls_q[10].pollution * reponses.get(11) * NB_JOURS_PAR_SEMAINES;
        score += pollution;
    }
    if (reponses.has(13)) {
        const pollution = ls_q[12].pollution * reponses.get(13) * NB_JOURS_PAR_SEMAINES;
        score += pollution;
    }
    return score;
}

async function RecupererImpactNourriture(id_agb) {
    try {
        const response = await fetch("https://data.ademe.fr/data-fair/api/v1/datasets/agribalyse-31-synthese/lines?select=Nom_du_Produit_en_Fran%C3%A7ais%2CChangement_climatique&q=" + id_agb);
        const data = await response.json();
        if (data["results"].length === 0) {
            return "Aucun résultat trouvé";
        } else if (data["results"].length > 1) {
            return 0;
        }
        const impact = data["results"][0].Changement_climatique;
        return impact;
    } catch (error) {
        console.log(error);
        return error;
    }
}

async function ScoreNourriture(reponse_utilisateur, question) {
    let score = 0;
    question = ls_q[question - 1];
    if (typeof(reponse_utilisateur) === "string") {
        const id_agb = findAGB(question, reponse_utilisateur);
        const quantite = findQuantity(question, reponse_utilisateur);
        const impact = await RecupererImpactNourriture(id_agb);
        score += impact * quantite;
    } else if (Array.isArray(reponse_utilisateur)) {
        for (const rep of reponse_utilisateur) {
            const id_agb = findAGB(question, rep);
            const quantite = findQuantity(question, rep);
            const impact = await RecupererImpactNourriture(id_agb);
            score += impact * quantite;
        }
    } else if (typeof(reponse_utilisateur) === "object") {
        for (const rep of Object.keys(reponse_utilisateur)) {
            const id_agb = findAGB(question, rep);
            const quantite = findQuantity(question, rep);
            const impact = await RecupererImpactNourriture(id_agb);
            score += impact * reponse_utilisateur[rep] * quantite;
        }
    }
    return score;
}

function SkipQuestion(rep, num_question) {
    if ([3,5,7,10,12].indexOf(num_question) !== -1 && rep === "rien") {
        return num_question + 1;
    }
    return num_question;
} 

function checkId(question, id) {
    const reponses = question?.reponse;
    let resultat = -1;
    let i = 0;
    while (i < reponses?.length && resultat == -1) {
        if (reponses[i].id == id) {
            resultat = i;
        }
        i += 1;
    }
    return resultat;
}

function findAGB(question, reponse_utilisateur) {
    const indice = checkId(question, reponse_utilisateur);
    return question["reponse"][indice].id_api;
}

function findQuantity(question, reponse_utilisateur) {
    const indice = checkId(question, reponse_utilisateur);
    return question["reponse"][indice].quantite;
}

const NB_JOURS_PAR_SEMAINES = 5;
const reponses = new Map();
document.querySelector("#bouton_demarrer").addEventListener("click", function () {
    AfficherQuestion(1);
});
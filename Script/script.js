const ls_q = [
    {
        question: "Quel est votre petit déjeuner ?",
        reponse: ["Céréales", "Tartines", "Fruits", "Viennoiseries", "Jambon", "Oeufs", "Je ne prends pas de petit déjeuner"],
        id : ["cereales", "tartines", "fruits", "viennoiseries", "jambon", "oeufs", "rien"],
        type : "checkbox",
        apport : "nourriture",
        ids_api : [32022, 7410, 13620, 7730, 28801, 22000, -1] //code AGB
    },
    {  
        question: "Quel est votre boisson du matin?",
        reponse: ["Jus de fruits","Café","Thé","Chocolat Chaud","Eau","Je ne bois pas"],
        id :["jus","cafe","the","chocolat","eau","rien"],
        type : "checkbox",
        apport : "nourriture",
        ids_api : [2011, 18071, 18020, 18101, 76080, -1]
    },
    {
        question: "Quel est ton moyen de transport ?",
        reponse: ["Voiture","Train","Métro/TramWay","Bus","Velo","A pieds","Je ne viens pas à la fac"],
        id :["voiture","train","metro","bus","velo","pieds","rien"],
        type : "radio",
        apport : "transport",
    },
    {
        question: "Quel est ton nombre de kilomètres ?",
        id:"reponse",
        type : "number",
        apport : "transport",
    },
    {
        question:"Utilises-tu ton ordinateur à la fac ?",
        type : "radio",
        reponse : ["Oui","Non"],
        id : ["oui","rien"],
        apport : "ordinateur",
    },
    {
        question: "Quelle est ton utilisation de ton ordi à la fac ?",
        reponse: ["Envoyer des mails", "Faire des recherches", "Utiliser des logiciels de traitement de texte"],
        id: ["mail", "recherche", "logiciel"],
        type: "checkbox",
        apport : "ordinateur",
    },
    {
        question: "Consommes-tu des articles dans les machines à la fac ?",
        reponse: ["Oui", "Non"],
        id: ["oui", "rien"],
        type: "radio",
    },
    {
        question: "Que consommes-tu ?",
        reponse: ["Café", "Thé", "Chocolat chaud", "Snacks", "Bonbons"],
        id: ["cafe", "the", "chocolat", "snacks", "bonbons"],
        type: "nombre-checkbox",
        apport: "nourriture",
        ids_api: [18163, 18020, 18104, 31000, 31003],
    },
    {
        question: "Peux-tu nous décrire ton repas type ?",
        reponse: ["Viandes", "Poisson", "Féculents", "Légumes"],
        id: ["viandes", "poisson", "feculents", "legumes"],
        type: "checkbox",
        apport: "nourriture",
        ids_api: [36003, 26054, 9810, 4021],
    },
    {
        question: "Regardes-tu des films ou des séries sur les plateformes de streaming ?",
        reponse: ["Oui", "Non"],
        id: ["oui", "rien"],
        type: "radio",
        apport: "ordinateur",
    },
    {
        question: "Combien d'heures y passes-tu par semaine ?",
        id: "reponse",
        type: "number",
        apport: "ordinateur",
    },
];

pollution_transports = {

}

pollution_numerique = {
    
}


function IntegrerQuestion(dico){
    let res="<h1>"+dico["question"]+"</h1>";
    
    if (dico["type"]==="checkbox"){
        res+="<ul id=checkbox>"
        for (const i in dico["reponse"]){
            res+="<li><input type=checkbox name=" + dico["id"][i] +" id=" + dico["id"][i] + "><label for="+dico["id"][i]+">"+dico["reponse"][i]+"</label></li>";
        }
        res+="</ul>"
    } else if (dico["type"]==="number") {
        res += "<div class=centrer><input type=number id="+dico["id"]+"></input></div></br>"
    } else if (dico["type"] === "radio") {
        res+="<ul id=radio>"
        for (const i in dico["reponse"]){
            res+="<li><input type=radio name=rep id=" + dico["id"][i] + "><label for="+dico["id"][i]+">"+dico["reponse"][i]+"</label></li>";
        }
        res+="</ul>"
    }else if (dico["type"]==="nombre-checkbox"){
        res += "<ul id=nombre-checkbox>"
        for (const i in dico["reponse"]){
            res+="<li><input type=checkbox name=" + dico["id"][i] +" id=" + dico["id"][i] + "><label for="+dico["id"][i]+">"+dico["reponse"][i]+"</label><div class=centrer><input type=number id=reponse value=1></input></div></br></li>";
        }
        res += "</ul>"
    }

    const bouton_validation = "<div class=centrer><button id=validation>Valider</button></div>";
    res += bouton_validation;
    return res
}



function AfficherQuestion(num_question) {
    const question = ls_q[num_question-1];
    main = document.querySelector("main");
    main.innerHTML = "";
    const html = IntegrerQuestion(question);
    main.innerHTML += html;
    if (question.type === "checkbox") {
        const reponse_utilisateur = document.querySelectorAll("input[type=checkbox]");
        if (question.id.indexOf("rien") !== -1) {
            reponse_utilisateur[reponse_utilisateur.length - 1].addEventListener("click", function dechocher_les_autres() {
                for (const checkbox of reponse_utilisateur) {
                    if (checkbox != this && this.checked) {
                        checkbox.checked = false;
                    }
                }
            })
            let reste = main.querySelectorAll("input[type=checkbox]:not(#rien)");
            for (checkbox of reste) {
                checkbox.addEventListener("click", function dechocher_rien() {
                    if (this.checked) {
                        reponse_utilisateur[reponse_utilisateur.length - 1].checked = false;
                    }
                })
            }
        } 
    }
    if (question.type == "nombre-checkbox") {
        const reponse_utilisateur = main.querySelectorAll("li")
        for (const rep of reponse_utilisateur) {
            const checkbox = rep.querySelector("input[type=checkbox]")
            const entree_nombre = rep.querySelector("input[type=number]")
            checkbox.addEventListener("input", () => {
                if (checkbox.checked) {
                    entree_nombre.style.display = "block";
                } else {
                    entree_nombre.style.display = "none";
                }
            })
            entree_nombre.addEventListener("focusout", function () {
                if (entree_nombre.value == "" || entree_nombre.value < 1) {
                    entree_nombre.value = 1
                }
            })
        }
    }
    const bouton_validation = main.querySelector("#validation");
    bouton_validation.addEventListener("click", function continuer() {
        rep = TrouverReponseUtilisateur(num_question);
        if ((typeof(rep) == "number" && rep > 0) || (Array.isArray(rep) && rep.length > 0) || (typeof(rep) == "string" && rep != "" || (typeof(rep) == "object" && Object.keys(rep).length > 0))) {
            reponses.set(num_question, rep);
            num_question = SkipQuestion(rep, num_question);
            if (num_question < NB_QUESTIONS) {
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
    main = document.querySelector("main");
    main.innerHTML = "";
    objet_titre_resultat = "<h1>Résultat</h1>";
    main.innerHTML += objet_titre_resultat;
    score = await CalculerScore(reponses);
    objet_score = "<p>Score : " + score + "</p>";
    main.innerHTML += objet_score;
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
                rep.push(checkbox.name)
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
                rep = reponse_utilisateur[i].id
            }
            i += 1
        }
        return rep
    }else if (question.type == "nombre-checkbox") {
        const ls_li = document.querySelectorAll("li");
        const reponse_utilisateur={}
        for (uneLi of ls_li){
            if (uneLi.querySelector("input[type=checkbox]:checked")!==null){
                const clef = uneLi.querySelector("input[type=checkbox]:checked").name;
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
    let score = 0;
    if (reponses.has(1)) {
        score += await ScoreNourriture(reponses.get(1), 1)
    }
    if (reponses.has(2)) {
        score += await ScoreNourriture(reponses.get(2), 2)
    }
    if (reponses.has(3) && reponses.has(4)) {
        score += pollution_transports.get(reponses.get(3)) * reponses.get(4);
    }
    if (reponses.has(5)) {
        score += pollution_numerique.get(reponses.get(5));
    }
    if (reponses.has(7)) {
        score += await ScoreNourriture(reponses.get(7), 7)
    }
    if (reponses.has(8)) {
        score += await ScoreNourriture(reponses.get(8), 8)
    }
    if (reponses.has(9) && reponses.has(10)) {
        score += pollution_numerique.get(reponses.get(9)) * reponses.get(10);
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
        impact = data["results"][0].Changement_climatique;
        return impact;
    } catch (error) {
        console.log(error);
        return error;
    }
}

async function ScoreNourriture(reponse_utilisateur, question) {
    let score = 0
    if (typeof(reponse_utilisateur) === "string") {
        const id_agb = ls_q[question-1].ids_api[ls_q[question-1]["id"].indexOf(reponse_utilisateur)];
        let impact = await RecupererImpactNourriture(id_agb);
        score += impact;
    } else if (Array.isArray(reponse_utilisateur)) {
        for (const rep of reponse_utilisateur) {
            const id_agb = ls_q[question-1].ids_api[ls_q[question-1].id.indexOf(rep)];
            let impact = await RecupererImpactNourriture(id_agb);
            score += impact;
        }
    } else if (typeof(reponse_utilisateur) === "object") {
        for (const rep of Object.keys(reponse_utilisateur)) {
            const id_agb = ls_q[question-1].ids_api[ls_q[question-1].id.indexOf(rep)];
            let impact = await RecupererImpactNourriture(id_agb);
            score += impact * reponse_utilisateur[rep];
        }
    }
    return score
}

function SkipQuestion(rep, num_question) {
    if ([3,5,7,10].indexOf(num_question) !== -1 && rep === "rien") {
        return num_question + 1;
    }
    return num_question
} 

const NB_QUESTIONS = ls_q.length;
let score = 0;
const reponses = new Map();
document.querySelector("#bouton_demarrer").addEventListener("click", function () {
    AfficherQuestion(1);
});
const ls_q = [
    {
        question: "Quel est votre petit déjeuner ?",
        reponse: ["Céréales", "Tartines", "Fruits", "Viennoiseries", "Jambon", "Oeufs", "Je ne prends pas de petit déjeuner"],
        id : ["cereales", "tartines", "fruits", "viennoiseries", "jambon", "oeufs", "rien"],
        type : "checkbox",
        apport : "nourriture",
    },
    {  
        question: "Quel est votre boisson du matin?",
        reponse: ["Jus de fruits","Café","Thé","Chocolat Chaud","Eau","Je ne bois pas"],
        id :["jus","cafe","the","chocolat","eau","rien"],
        type : "checkbox",
        apport : "nourriture",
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
        apport : "nourriture",
    },
    {
        question: "Que consommes-tu ?",
        reponse: ["Café", "Thé", "Chocolat chaud", "Snacks", "Bonbons"],
        id: ["cafe", "the", "chocolat", "snacks", "bonbons"],
        type: "nombre-checkbox",
        apport: "nourriture"
    },
    {
        question: "Peux-tu nous décrire ton repas type ?",
        reponse: ["Viandes", "Poisson", "Féculents", "Légumes"],
        id: ["viandes", "poisson", "feculents", "legumes"],
        type: "checkbox",
        apport: "nourriture"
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

function IntegrerQuestion(dico){
    let res="<h1>"+dico["question"]+"</h1>";
    res+="<ul>"
    if (dico["type"]==="checkbox"){
        for (const i in dico["reponse"]){
            res+="<li><input type=checkbox name=" + dico["id"][i] +" id=" + dico["id"][i] + "><label for="+dico["id"][i]+">"+dico["reponse"][i]+"</label></li>";
        }
    } else if (dico["type"]==="number") {
        res += "<div class=centrer><input type=number id="+dico["id"]+"></input></div></br>"
    } else if (dico["type"] === "radio") {
        for (const i in dico["reponse"]){
            res+="<li><input type=radio name=rep id=" + dico["id"][i] + "><label for="+dico["id"][i]+">"+dico["reponse"][i]+"</label></li>";
        }
    }else if (dico["type"]==="nombre-checkbox"){
        for (const i in dico["reponse"]){
            res+="<li><input type=checkbox name=" + dico["id"][i] +" id=" + dico["id"][i] + "><label for="+dico["id"][i]+">"+dico["reponse"][i]+"</label><div class=centrer><input type=number id=reponse></input></div></br></li>";
        }
    }
    res+="</ul>"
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
        const lis = main.querySelectorAll("li");
        for (const li of lis) {
            li.addEventListener("click", function () {
                this.querySelector("input").checked = !this.querySelector("input").checked
            })
        }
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
    const bouton_validation = main.querySelector("#validation");
    bouton_validation.addEventListener("click", function continuer() {
        rep = TrouverReponseUtilisateur(num_question);
        console.log("larep"+rep);//
        console.log("typerep"+typeof(rep))//
        if ((typeof(rep) == "number" && rep > 0) || (Array.isArray(rep) && rep.length > 0) || (typeof(rep) == "string" && rep != "" || Object.keys(rep).length > 0)) {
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

function AfficherResultat(reponses) {
    main = document.querySelector("main");
    main.innerHTML = "";
    objet_titre_resultat = "<h1>Résultat</h1>";
    main.innerHTML += objet_titre_resultat;
    score = CalculerScore(reponses);
    objet_score = "<p>Score : " + score + "</p>";
    main.innerHTML += objet_score;
}

function TrouverReponseUtilisateur(num_question) {
    const question = ls_q[num_question-1];
    if (question.type == "checkbox") {
        const reponse_utilisateur = document.querySelectorAll("input[type=checkbox]:checked");
        console.log("reponse"+reponse_utilisateur)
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
        console.log(Object.keys(reponse_utilisateur).length);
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

function CalculerScore(reponses) {    
    for (const question in reponses) {
        
    }
    return score;
}

function SkipQuestion(rep, num_question) {
    console.log("numq"+num_question)
    if ([3,6,9].indexOf(num_question) !== -1 && rep === "rien") {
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
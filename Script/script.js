const ls_q = [
    {question: "Quel est votre petit déjeuner ?",
    reponse: ["Oeufs","Fromage"],
    id : ["oeufs","fromage"],
    type : "checkbox"},
    {question: "Quel est votre boisson du matin?",
    reponse: ["Jus de fruits","Café","Thé","Chocolat Chaud","Eau","Je ne bois pas"],
    id :["jus","cafe","the","chocolat","eau","rien"],
    type : "checkbox"},
    {question: "Quel est ton moyen de transport ?",
    reponse: ["Voiture","Train","Métro/TramWay","Bus","Velo","A pieds","Je ne viens pas à la fac"],
    id :["voiture","train","metro","bus","velo","pieds","rien"],
    type : "radio"},
    {question: "Quel est ton nombre de kilomètres ?",
    id:"reponse",
    type : "number"},
];

function IntegrerQuestion(dico){
    let res="<h1>"+dico["question"]+"</h1>";
    if (dico["type"]==="checkbox"){
        for (const i in dico["reponse"]){
            res+="<input type=checkbox name=" + dico["id"][i] +" id=" + dico["id"][i] + "><label for="+dico["id"][i]+">"+dico["reponse"][i]+"</label>";
        }
    } else if (dico["type"]==="number") {
        res += "<input type=number id="+dico["id"]+"></input>"
    } else if (dico["type"] === "radio") {
        for (const i in dico["reponse"]){
            res+="<input type=radio name=rep id=" + dico["id"][i] + "><label for="+dico["id"][i]+">"+dico["reponse"][i]+"</label>";
        }
    }
    const bouton_validation = "<button id=validation>Valider</button>";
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
    const bouton_validation = main.querySelector("#validation");
    bouton_validation.addEventListener("click", function continuer() {
        rep = TrouverReponseUtilisateur(num_question);
        console.log(rep);//
        if ((typeof(rep) == "number" && rep > 0) || (Array.isArray(rep) && rep.length > 0) || (typeof(rep) == "string" && rep != "")) {
            reponses.set(num_question, rep);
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
        console.log(reponse_utilisateur)
        if (reponse_utilisateur.length === 0) {
            return undefined;
        } else {
            const rep = new Array();
            for (const checkbox of reponse_utilisateur) {
                rep.push(checkbox.name)
            }
            return rep;
        }
    } else if (question.type == "number") {
        const reponse_utilisateur = document.querySelector("input[type=number]").value;
        if (reponse_utilisateur.length !== 1) {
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
    }
    return;
}

function CalculerScore(reponses) {    
    for (const _ in reponses) {
        score += 1;
    }
    return score;
}

const NB_QUESTIONS = ls_q.length;
let score = 0;
const reponses = new Map();
document.querySelector("#bouton_demarrer").addEventListener("click", function () {
    AfficherQuestion(1);
});
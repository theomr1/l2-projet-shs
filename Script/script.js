//TESS//
const ls_q = [
    {question: "Quel est votre petit déjeuner ?",
    reponse: ["Oeufs","Fromage"],
    id : ["oeufs","fromage"],
    type : "checkbox"},
    {question: "Quel est votre boisson du matin?",
    reponse: ["Jus de fruits","Café","Thé","Chocolat Chaud","Eau","Je ne bois pas"],
    id :["jus","cafe","the","chocolat","eau","pieds","rien"],
    type : "checkbox"},
    {question: "Quel est ton moyen de transport ?",
    reponse: ["Voiture","Train","Métro/TramWay","Bus","Velo","A pieds","Je ne viens pas à la fac"],
    id :["voiture","train","metro","bus","velo","pieds","rien"],
    type : "checkbox"},
    {question: "Quel est ton nombre de kilomètres ?",
    id:"reponse",
    type : "number"},
];

function IntegrerQuestion(dico){
    let res="<h1>"+dico["question"]+"</h1>";
    if (dico["type"]==="checkbox"){
        let i=0;
        for (const elt of dico["reponse"]){
            res+="<input type=checkbox name="+dico["id"][i]+"><label for="+dico["id"][i]+">"+elt+"</label>";
            i+=1;
        }
    } else if (dico["type"]==="number") {
        res+="<input type=number id="+dico["id"]+"></input>"
    }
    const bouton_validation = "<button id=validation>Valider</button>";
    res += bouton_validation;
    return res
}
//

function AfficherQuestion(num_question) {
    const question = ls_q[num_question-1];
    main = document.querySelector("main");
    main.innerHTML = "";
    const html = IntegrerQuestion(question);
    main.innerHTML += html;
    const bouton_validation = main.querySelector("#validation");
    bouton_validation.addEventListener("click", function continuer() {
        rep = TrouverReponseUtilisateur(num_question);
        if (rep !== undefined && ((typeof(rep) === Number && rep > 0) || (typeof(rep) === Array && rep.length > 0))) {
            reponses.set(num_question, rep);
            console.log(typeof(rep));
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
        if (reponse_utilisateur.length === 0) {
            return undefined;
        } else {
            const rep = [];
            for (const checkbox of reponse_utilisateur) {
                rep.push(checkbox.name)
            }
            return rep;
        }
    } else if (num_question === 3) {
        const reponse_utilisateur = document.querySelectorAll("input[type=checkbox]:checked");
        if (reponse_utilisateur.length !== 1) {
            return undefined;
        } else {
            return reponse_utilisateur[0].name;
        }
    } else if (num_question === 4) {
        const reponse_utilisateur = document.querySelector("#reponse").value;
        reponse_utilisateur_int = parseInt(reponse_utilisateur);
        console.log(reponses);
        return reponse_utilisateur_int;
    } else if (num_question === 5) {
        console.log(reponses);
    }
    return NaN;
}

function CalculerScore(reponses) {    
    for (const _ in reponses) {
        score += 1;
    }
    return score;
}

const NB_QUESTIONS = 4;
let score = 0;
const reponses = new Map();
document.querySelector("#bouton_demarrer").addEventListener("click", function () {
    AfficherQuestion(1);
});


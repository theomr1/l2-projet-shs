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
    }else if (dico["type"]==="number"){
        res+="<input type=number id="+dico["id"]+"></input>"

    }
}
//

function AfficherQuestion(num_question) {
    main = document.querySelector("main");
    main.innerHTML = "";
    let objet_question = ""; let objet_reponse = "";
    const objet_validation = "<button id=validation>Valider</button>";
    if (num_question === 1) {
        objet_question = "<h1>Quel est votre petit déjeuner ?</h1>";
        objet_reponse = "<input type=checkbox name=Oeufs><label for=Oeufs>Oeufs</label><input type=checkbox name=Fromage><label for=Fromage>Fromage</label>";
        main.innerHTML += objet_question + objet_reponse + objet_validation;
        liste = main.querySelectorAll("input[type=checkbox]");
        for (const checkbox of liste) {
            checkbox.addEventListener("click", function cocher() {
                checkbox.className = "cochee";
                checkbox.removeEventListener("click", cocher);
                checkbox.addEventListener("click", function decocher() {
                    checkbox.removeAttribute("class");
                    checkbox.removeEventListener("click", decocher);
                    checkbox.addEventListener("click", cocher);
                }
                )
            });
        }
    } else if (num_question === 2) {
        objet_question = "<h1>Quel est votre boisson du matin?</h1>";
        objet_reponse = "<input type=checkbox name=jus><label for=jus>Jus de fruits</label><input type=checkbox name=cafe><label for=cafe>Café</label><input type=checkbox name=the><label for=the>Thé</label><input type=checkbox name=chocolat><label for=chocolat>Chocolat Chaud</label><input type=checkbox name=eau><label for=eau>Eau</label><input type=checkbox name=rien><label for=rien>Je ne bois pas</label>";
        main.innerHTML += objet_question + objet_reponse + objet_validation;
    } else if (num_question === 3) {
        objet_question = "<h1>Quel est ton moyen de transport ?</h1>";
        objet_reponse = "<input type=checkbox name=voiture><label for=voiture>Voiture</label><input type=checkbox name=train><label for=train>Train</label><input type=checkbox name=metro><label for=metro>Métro/TramWay</label><input type=checkbox name=bus><label for=bus>Bus</label><input type=checkbox name=velo><label for=velo>Velo</label><input type=checkbox name=pieds><label for=pieds>A pieds</label><input type=checkbox name=rien><label for=rien>Je ne viens pas à la fac</label>";
        main.innerHTML += objet_question + objet_reponse + objet_validation;
    } else if (num_question === 4) {
        objet_question = "<h1>Quel est ton nombre de kilomètres ?</h1>";
        objet_reponse = "<input type=number id=reponse></input>";
        main.innerHTML += objet_question + objet_reponse + objet_validation;
        document.querySelector("#reponse").addEventListener("input", function verif() {
            if (this.value <= 0) {
                document.querySelector("#validation").disabled = true;
                document.querySelector("#validation").style.backgroundColor = "grey";
            } else {
                document.querySelector("#validation").disabled = false;
                document.querySelector("#validation").style.backgroundColor = "#1DCD18";
            }
        });
    } else if (num_question === 5) {
        
    } else if (num_question === 6) {
    
    } else if (num_question === 7) {
    
    } else if (num_question === 8) {
    
    } else if (num_question === 9) {
    
    }    ;
    const bouton_validation = main.querySelector("#validation");
    bouton_validation.addEventListener("click", function continuer() {
        rep = TrouverReponseUtilisateur(num_question);
        if (rep !== undefined) {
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
    if ([1,2].indexOf(num_question) !== -1) {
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


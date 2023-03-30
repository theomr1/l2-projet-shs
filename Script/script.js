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
        objet_question = "<h1>Quel est ton nombre de kilomètres ?</h1>";
        objet_reponse = "<input type=number id=reponse></input>";
        main.innerHTML += objet_question + objet_reponse + objet_validation;
        document.querySelector("#reponse").addEventListener("input", function verif() {
            if (this.value <= 0) {
                document.querySelector("#validation").disabled = true;
            } else {
                document.querySelector("#validation").disabled = false;
            }
        });
    };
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
    if (num_question === 1) {
        const reponse_utilisateur = document.querySelectorAll("input[type=checkbox]:checked");
        if (reponse_utilisateur.length === 0) {
            return undefined;
        } else {
            return reponse_utilisateur;
        }
    }
    return NaN;
}

function CalculerScore(reponses) {    
    for (const _ in reponses) {
        score += 1;
    }
    return score;
}

const NB_QUESTIONS = 2;
let score = 0;
const reponses = new Map();
document.querySelector("#bouton_demarrer").addEventListener("click", function () {
    AfficherQuestion(1);
});


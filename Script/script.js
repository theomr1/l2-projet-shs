NB_ELEMENTS_PAR_REQUETES = 250;

function Res() {
    const xhr = new XMLHttpRequest();
    let reponse;
    xhr.open("GET", "https://data.ademe.fr/data-fair/api/v1/datasets/agribalyse-31-synthese/lines?select=Nom_du_Produit_en_Fran%C3%A7ais%2CChangement_climatique&size=200");
    xhr.onreadystatechange = function () {
        if (xhr.status === 200 && xhr.readyState === 4) {
            reponse = JSON.parse(xhr.responseText)["total"];
            let page = 1;
            for (let i = 0; i <= reponse ; i += NB_ELEMENTS_PAR_REQUETES) {
                const xhr = new XMLHttpRequest();
                xhr.open("GET", "https://data.ademe.fr/data-fair/api/v1/datasets/agribalyse-31-synthese/lines?select=Nom_du_Produit_en_Fran%C3%A7ais%2CChangement_climatique&size="+ NB_ELEMENTS_PAR_REQUETES + "&page=" + page);
                xhr.onreadystatechange = function () {
                    if (xhr.status === 200 && xhr.readyState === 4) {
                        const reponse = JSON.parse(xhr.responseText)["results"];
                        const main = document.querySelector("main");
                        for (const elt of reponse) {
                            if (elt["Nom_du_Produit_en_Français"] !== undefined) {
                                main.innerHTML += "<p>" + elt["Nom_du_Produit_en_Français"] + " : " +  elt["Changement_climatique"] + "</p>";
                            }
                        }
                    }
                };
                xhr.send();
                page += 1;
            }
        } 
    };
    xhr.send();
}


Res();
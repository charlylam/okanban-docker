import "dotenv/config";

// On factorise l'appel à l'API pour pouvoir le réutiliser
// On passe donc le paramètre (messages) afind de passer le format précis 
// en fonction de la requête souhaitée
export async function callMistral(messages) {
        //URL Mistral
        const url = process.env.MISTRAL_BASE_URL;
        //Construit le body attendu par Mistral
        const requestedBody = {
            model: process.env.MISTRAL_MODEL,
            messages: messages
        };
        //Appel de l'API Mistral
        const httpResponse = await fetch(url, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${process.env.MISTRAL_API_KEY}`,
                "Content-Type": "application/json",
            },
        //Transforme l'objet Javascript en JSON texte  
            body: JSON.stringify(requestedBody),
            });
        //Gérer les cas d'erreur
            if (!httpResponse.ok) {
                return res.status(502).json({ error: "Mistral API request failed"});
            }
        //En cas de succés, transforme la reponse JSON de Mistral en objet JS
            const data = await httpResponse.json();
        //On extrait le texte de la réponse
        //"?" signifie si  la propriété existe, continue, sinon retourne "undefined"
              return data.choices?.[0]?.message?.content || "";
}
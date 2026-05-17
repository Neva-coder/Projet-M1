const express = require('express');

const cors = require('cors');

const db = require('./db'); // Importe la connexion que tu as faite dans db.js



const app = express();



// Configuration pour que le serveur soit prêt à travailler

app.use(cors()); 

app.use(express.json()); // Permet de lire les données envoyées par React



// LA ROUTE LOGIN : C'est ici que React va frapper à la porte

app.post('/login', (req, res) => {

    const { email, password } = req.body; // On récupère ce que l'utilisateur a tapé

    

    // On demande à MySQL si cet utilisateur existe

    const sql = "SELECT * FROM users WHERE email = ? AND password = ?";



    // AJOUTE CES DEUX LIGNES ICI :

    console.log("Email reçu du front :", email);

    console.log("Password reçu du front :", password);

    

    db.query(sql, [email, password], (err, result) => {

        if (err) {

            return res.status(500).json({ message: "Erreur lors de la vérification" });

        }



        if (result.length > 0) {

            // Si on trouve une ligne, le login est réussi !

            res.status(200).json({ 

                success: true, 

                message: "Connexion réussie", 

                user: result[0] 

            });

        } else {

            // Si le tableau est vide, les identifiants sont faux

            res.status(401).json({ 

                success: false, 

                message: "Email ou mot de passe incorrect",

            });

        }

    });

});



// DÉMARRAGE : Le serveur écoute sur le port 5000

const PORT = 5000;

app.listen(PORT, () => {

    console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);

    console.log("Le cerveau de ton projet de métrologie est actif !");

    

});
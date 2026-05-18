const express = require("express");
const cors = require("cors");
const { spawn } = require("child_process");
const path = require("path");
const db = require("./db"); // Importe la connexion MySQL d'origine

const app = express();

// Configuration pour que le serveur soit prêt à travailler
app.use(cors());
app.use(express.json({ limit: "50mb" })); // Augmentation de la limite pour supporter le transfert d'images Base64

const pythonExecutable = path.join(
  __dirname,
  "..",
  "python",
  "env",
  "Scripts",
  "python.exe"
);
const pythonScript = path.join(__dirname, "..", "python", "analyzer.py");

// et que ton arborescence exacte l'exige, ajuste les '..' pour cibler le bon dossier.

const pythonProcess = spawn(pythonExecutable, [pythonScript]);

// Variable pour stocker la fonction de rappel (callback) quand Python répond
let pythonDataCallback = null;

// Écoute des réponses envoyées par la sortie standard (stdout) de analyzer.py
pythonProcess.stdout.on("data", (data) => {
  if (pythonDataCallback) {
    try {
      // On transforme la ligne JSON reçue de Python en objet JavaScript
      const result = JSON.parse(data.toString().trim());
      pythonDataCallback(null, result);
    } catch (err) {
      pythonDataCallback(err, null);
    }
  }
});

// Capture des erreurs Python s'il y en a (dans la console Node.js)
pythonProcess.stderr.on("data", (data) => {
  console.error(`[Python Error] ${data.toString()}`);
});

// --- ROUTE 1 : LOGIN (Ton code d'origine préservé à 100%) ---
app.post("/login", (req, res) => {
  const { email, password } = req.body; // On récupère ce que l'utilisateur a tapé

  // On demande à MySQL si cet utilisateur existe
  const sql = "SELECT * FROM users WHERE email = ? AND password = ?";

  console.log("Email reçu du front :", email);
  console.log("Password reçu du front :", password);

  db.query(sql, [email, password], (err, result) => {
    if (err) {
      return res
        .status(500)
        .json({ message: "Erreur lors de la vérification" });
    }

    if (result.length > 0) {
      // Si on trouve une ligne, le login est réussi !
      res.status(200).json({
        success: true,
        message: "Connexion réussie",
        user: result[0],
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

// --- ROUTE 2 : MÉTROLOGIE (La nouvelle route pour React + analyzer.py) ---
app.post("/api/analyze-frame", (req, res) => {
  const { image, exercice, seuil } = req.body;

  if (!image) {
    return res
      .status(400)
      .json({ success: false, message: "Aucune image reçue" });
  }

  // Définition de ce qu'on fait quand le processus Python répond sur stdout
  pythonDataCallback = (err, result) => {
    if (err || !result || !result.success) {
      return res.status(500).json({
        success: false,
        error: "Erreur de traitement par le moteur d'IA",
      });
    }
    // On renvoie les mesures calculées (angle, status, isCorrect) directement au React (5173)
    return res.status(200).json(result);
  };

  // On prépare l'objet à envoyer à Python
  const payload = JSON.stringify({ image, exercice, seuil });

  // On envoie la ligne dans le sys.stdin de analyzer.py avec un retour à la ligne (\n)
  pythonProcess.stdin.write(payload + "\n");
});

// --- DÉMARRAGE DU SERVEUR ---
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
  console.log(
    "Le cerveau de ton projet de métrologie et le moteur Python sont connectés !"
  );
});

const mysql = require('mysql2');

// On crée la configuration de connexion
const connection = mysql.createConnection({
  host: 'localhost',      // Ton PC
  user: 'root',           // Utilisateur par défaut de XAMPP
  password: 'root',           // Vide par défaut sur XAMPP
  database: 'ProjetM1' // Le nom de la base créée dans HeidiSQL
});

// On lance la connexion
connection.connect((err) => {
  if (err) {
    console.error('Erreur de connexion à MySQL :', err.message);
    return;
  }
  console.log('✅ Connecté à la base de données MySQL via HeidiSQL !');
});

module.exports = connection;
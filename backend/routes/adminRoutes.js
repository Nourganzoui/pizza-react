const express = require("express");
const router = express.Router(); 
const jwt = require("jsonwebtoken");

// Clé secrète pour JWT
const JWT_SECRET = "Admin123";

// 🔹 Route de connexion admin
router.post("/login", async (req, res) => {
  const { email, mot_de_passe } = req.body;

  // Vérifie si les valeurs correspondent à ton admin
  if (email !== "MalekAdmin@PizzaPets.com" || mot_de_passe !== "Malek808022") {
    return res
      .status(401)
      .json({ success: false, message: "Identifiants invalides" });
  }

  // Si ok → générer un token
  const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: "1h" });

  res.json({ success: true, message: "Connexion réussie", token });
});

// Export du routeur
module.exports = router;
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const connectDB = require("./config/db");

// Import des routes
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");

// Import du modèle User
const User = require("./models/User");

const app = express();

// --- Middlewares ---
app.use(cors());
app.use(bodyParser.json());

// --- Connexion à la base de données ---
connectDB();

// --- Routes utilisateurs (authentification) ---
app.use("/api/auth", authRoutes);

// --- Routes administrateur ---
app.use("/api/admin", adminRoutes);

// --- Route PUT pour mettre à jour un utilisateur ---
app.put("/api/auth/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });
    res.json({ message: "Mise à jour réussie", user });
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de la mise à jour", error: err.message });
  }
});

// --- Lancer le serveur ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Serveur démarré sur le port ${PORT}`));
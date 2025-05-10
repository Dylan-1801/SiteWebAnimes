import express from "express";
import usersController from "../controllers/users-controller.js";
import checkAuth from "../check-auth/check-auth.js";

const router = express.Router();

//Middlewares
// Crée un nouvel utilisateur
router.post("/register", usersController.registerUser);

// Connecte un utilisateur
router.post("/login", usersController.login);

// Récupère les animes favoris d'un utilisateur
router.get("/:uid/favorites", checkAuth, usersController.getUserFavorites);

// Met à jour les favoris d'un utilisateur
router.patch("/:uid/favorites", checkAuth, usersController.updateFavoriteAnime);

export default router;

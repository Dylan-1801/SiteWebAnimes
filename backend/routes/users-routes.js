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
router.get("/:uid/favoris", checkAuth, usersController.getUserFavorites);

// Ajouter un anime aux favoris
router.post("/:uid/favoris/:animeId", checkAuth, usersController.addFavori);

// Retirer un anime des favori
router.delete(
  "/:uid/favoris/:animeId",
  checkAuth,
  usersController.removeFavori
);

export default router;

import express from "express";
import { check } from "express-validator";
import animesController from "../controllers/animes-controllers.js";
import checkAuth from "../check-auth/check-auth.js";

const router = express.Router();

// Pour les routes d'animes
// check sert à vérifier les données envoyées par le front-end
// checkAuth sert à vérifier si l'utilisateur est authentifié

// Chercher tous les animes
router.get("/", animesController.getAllAnimes);

// Cherche un anime par son id dynamique
router.get("/:aid", animesController.getAnimesById);

//// Crée un nouvel anime
router.post(
  "/",
  [
    check("title").not().isEmpty(),
    check("synopsis").not().isEmpty(),
    check("studio").not().isEmpty(),
    check("year").not().isEmpty(),
    check("episodes").not().isEmpty(),
    check("imageUrl").not().isEmpty(),
    check("rating").not().isEmpty(),
    checkAuth,
  ],
  animesController.createAnime
);

// Met à jour un anime partiellement
router.patch(
  "/:aid",
  [
    check("title").not().isEmpty(),
    check("synopsis").not().isEmpty(),
    check("studio").not().isEmpty(),
    check("year").not().isEmpty(),
    check("episodes").not().isEmpty(),
    check("imageUrl").not().isEmpty(),
    check("rating").not().isEmpty(),
    checkAuth,
  ],
  animesController.updateAnime
);

// Supprimer un anime
router.delete("/:aid", checkAuth, animesController.deleteAnime);

export default router;

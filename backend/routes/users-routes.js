import express from "express";
import usersController from "../controllers/users-controller.js";

const router = express.Router();

//Middlewares
// Crée un nouvel utilisateur
router.post("/register", usersController.registerUser);

// Connecte un utilisateur
router.post("/login", usersController.login);

export default router;

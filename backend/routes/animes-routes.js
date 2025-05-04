import express from "express";
import { check } from "express-validator";
import animesController from "../controllers/animes-controllers.js";
import checkAuth from "../check-auth/check-auth.js";

const router = express.Router();

router.get("/", animesController.getAllAnimes);

router.get("/:aid", animesController.getAnimesById);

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

router.delete("/:aid", checkAuth, animesController.deleteAnime);

export default router;

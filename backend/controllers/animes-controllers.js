import { validationResult } from "express-validator";
import errorHandler from "../handlers/error-handler.js";
import Anime from "../models/anime.js";
import User from "../models/user.js";

//POST
// Créer un anime
const createAnime = async (req, res, next) => {
  const validationErrors = validationResult(req);
  if (!validationErrors.isEmpty()) {
    return next(
      new errorHandler("données saisies invalides, valider votre payload", 422)
    );
  }

  const { title, synopsis, studio, year, episodes, imageUrl, rating, owner } =
    req.body;

  const userId = req.userData.userId; // Récupérer l'id de l'utilisateur à partir du token
  // Créer obhet mongoose
  const createdAnime = new Anime({
    title,
    synopsis,
    studio,
    year,
    episodes,
    imageUrl,
    rating,
    owner: userId,
  });

  let user;
  try {
    user = await User.findById(userId); // Vérifier si l'utilisateur existe
  } catch (e) {
    const err = new errorHandler("Une erreur BD est survenue.", 500);
    return next(err);
  }
  if (!user) {
    const err = new errorHandler("Utilisateur non trouvé.", 404);
    return next(err);
  }
  try {
    await createdAnime.save(); // Enregistrement du jeu dans la base de données
    user.animes.push(createdAnime); // Ajout du jeu à l'utilisateur
    await user.save(); // Enregistrement de l'utilisateur avec le nouveau jeu
  } catch (e) {
    const err = new errorHandler("Création dans la BD échouée.", 500);
    return next(err);
  }
  res.status(201).json({ anime: createdAnime });
};

// Chercher tous les animes dans la base de données MongoDB
// GET
const getAllAnimes = async (req, res, next) => {
  try {
    const mongoAnimes = await Anime.find();

    if (mongoAnimes.length === 0) {
      return next(new errorHandler("Pas d'animes trouvés", 404));
    }

    res.json({
      animes: mongoAnimes.map((anime) => anime.toObject({ getters: true })),
    });
  } catch (err) {
    return next(
      new errorHandler("Erreur lors de la récupération des animes", 500)
    );
  }
};

// Afficher un jeu par son id
// GET
const getAnimesById = async (req, res, next) => {
  const animeId = req.params.aid;

  let anime;
  try {
    anime = await Anime.findById(animeId);
  } catch (e) {
    const err = new errorHandler("Une erreur BD est survenue", 500);
    return next(err);
  }

  if (!anime) {
    return next(new errorHandler("Anime non trouvé", 404));
  }
  // Mongoose retourne un objet avec _id
  res.json({ anime: anime.toObject({ getters: true }) }); // En utilisant getters: true, cela appelle la méthode virtuelle .id et la convertit en propriété id
};

// Mise a jour d'un jeu
// PATCH
export const updateAnime = async (req, res, next) => {
  const animeId = req.params.aid;
  const animeUpdates = req.body;

  try {
    const updatedAnime = await Anime.findByIdAndUpdate(animeId, animeUpdates, {
      new: true,
    });

    if (!updatedAnime) {
      return res.status(404).json({ message: "Anime non trouvé." });
    }

    res.status(200).json({
      anime: updatedAnime.toObject({ getters: true }),
    });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Erreur lors de la mise à jour de l'anime." });
  }
};

// Suppression d'un jeu
// DELETE
export const deleteAnime = async (req, res, next) => {
  const animeId = req.params.aid;

  try {
    const anime = await Anime.findByIdAndDelete(animeId).populate("owner"); // va chercher un jeu par son id et remplit automatiquement le champ owner avec les données de l'utilisateur qui possède le jeu

    if (!anime) {
      return res.status(404).json({ message: "Anime non trouvé." });
    }
    //Supprimer le dpcument du jeu de la collection games dans MongoDB
    await anime.deleteOne();

    anime.owner.animes.pull(animeId); // Accède à l'utilisateur, va dans son tableau games et retire le jeu supprimé de la liste des jeux de l'utilisateur
    await anime.owner.save(); // Enregistrer les modifications de l'utilisateur qui possède le jeu

    res.status(200).json({ message: "Anime supprimé." });
  } catch (err) {
    console.log(err);
    res
      .status(500)
      .json({ message: "Erreur lors de la suppression de l'anime." });
  }
};

export default {
  createAnime,
  getAnimesById,
  updateAnime,
  deleteAnime,
  getAllAnimes,
};

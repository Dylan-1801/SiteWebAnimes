import jwt from "jsonwebtoken";
import errorHandler from "../handlers/error-handler.js";
import User from "../models/user.js";
import Anime from "../models/anime.js";

const registerUser = async (req, res, next) => {
  const { username, password, animes, favoris } = req.body;
  let existingUser;
  try {
    existingUser = await User.findOne({ username: username });
  } catch (err) {
    console.log(err);
    const error = new errorHandler(
      "Enregistrement échoué, veuillez réessayer plus tard.",
      500
    );
    return next(error);
  }

  console.log("existingUser", existingUser);
  if (existingUser) {
    const error = new errorHandler(
      "Un utilisateur avec ce nom existe déjà.",
      422
    );
    return next(error);
  }

  const createdUser = new User({
    username,
    password,
    animes,
    favoris,
  });

  console.log("createdUser", createdUser);

  try {
    await createdUser.save();
  } catch (err) {
    console.log(err);
    const error = new errorHandler(
      "Enregistrement échoué, veuillez réessayer plus tard.",
      500
    );
    return next(error);
  }

  res.status(201).json({ user: createdUser.toObject({ getters: true }) });
};

const login = async (req, res, next) => {
  const { username, password } = req.body;
  let existingUser;
  try {
    existingUser = await User.findOne({ username });
  } catch (err) {
    console.error(err);
    const error = new errorHandler(
      "Échec de connexion, veuillez réessayer plus tard.",
      500
    );
    return next(error);
  }

  if (!existingUser || existingUser.password !== password) {
    const error = new errorHandler(
      "Identification échouée, vérifiez votre nom d'utilisateur et votre mot de passe.",
      401
    );
    return next(error);
  }
  let token;
  try {
    token = jwt.sign(
      { userId: existingUser.id, username: existingUser.username },
      "cleSuperSecrete!",
      { expiresIn: "1h" }
    );
  } catch (err) {
    const error = new ErrorHandler(
      "Erreur lors de la génération du jeton. Réessayer plus tard.",
      500
    );
    return next(error);
  }

  res.status(200).json({
    userId: existingUser.id,
    username: existingUser.username,
    token,
  });
};

// Afficher les favoris d'un utilisateur
const getUserFavorites = async (req, res, next) => {
  const userId = req.params.uid;

  let userWithFavorites;
  try {
    userWithFavorites = await User.findById(userId).populate("favoris");
  } catch (err) {
    return next(new Error("Erreur lors du chargement des favoris"), 500);
  }

  if (!userWithFavorites) {
    return next(new Error("Utilisateur non trouvé."), 404);
  }

  res.json({
    favorites: userWithFavorites.favoris.map((anime) =>
      anime.toObject({ getters: true })
    ),
  });
};

// Ajouter un anime aux favoris d'un utilisateur
const addFavori = async (req, res, next) => {
  const userId = req.params.uid;
  const animeId = req.params.animeId;

  console.log("AJOUT FAVORI :", userId, animeId);

  try {
    const user = await User.findById(userId);
    if (!user) {
      const error = new errorHandler("Utilisateur non trouvé.", 404);
      return next(error);
    }

    const animeExists = await Anime.exists({ _id: animeId });
    if (!animeExists) {
      const error = new errorHandler("Anime non trouvé.", 404);
      return next(error);
    }

    if (!user.favoris.includes(animeId)) {
      user.favoris.push(animeId);
      await user.save();
    }

    res.status(201).json({ message: "Anime ajouté aux favoris." });
  } catch (err) {
    console.error(err);
    const error = new errorHandler(
      "Enregistrement échoué, veuillez réessayer plus tard.",
      500
    );
    return next(error);
  }
};
// Retirer un anime des favoris d'un utilisateur
const removeFavori = async (req, res, next) => {
  const userId = req.params.uid;
  const animeId = req.params.animeId;

  try {
    const user = await User.findById(userId);
    if (!user) {
      const error = new errorHandler("Utilisateur non trouvé.", 404);
      return next(error);
    }

    user.favoris.pull(animeId);
    await user.save();

    res.status(200).json({ message: "Anime retiré des favoris." });
  } catch (err) {
    console.error(err);
    const error = new errorHandler("Impossible de retirer des favoris.", 500);
    return next(error);
  }
};

export default {
  registerUser,
  login,
  getUserFavorites,
  removeFavori,
  addFavori,
};

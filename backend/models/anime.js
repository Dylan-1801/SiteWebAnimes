import mongoose from "mongoose";

const animeSchema = new mongoose.Schema({
  titre: { type: String, required: true },
  synopsis: { type: String, required: true },
  studio: { type: String, required: true },
  annee: { type: Number, required: true },
  genres: [{ type: String }],
  imageUrl: { type: String, required: true },
  noteMoyenne: { type: Number, default: 0 },
});

export const Game = mongoose.model("Anime", animeSchema);

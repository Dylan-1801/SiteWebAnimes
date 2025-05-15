import mongoose from "mongoose";

// Anime schema dans MongoDB
const animeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  synopsis: { type: String, required: true },
  studio: { type: String, required: true },
  year: { type: Number, required: true },
  episodes: { type: Number, required: true },
  imageUrl: { type: String, required: true },
  rating: { type: Number, default: 0 },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

const Anime = mongoose.model("Anime", animeSchema);
export default Anime;

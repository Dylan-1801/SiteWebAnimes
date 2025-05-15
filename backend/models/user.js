import mongoose from "mongoose";

// User schema dans MongoDB
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true, minlength: 5 },
  animes: [
    {
      type: mongoose.Types.ObjectId,
      required: true,
      ref: "Anime",
    },
  ],
  favoris: [{ type: mongoose.Schema.Types.ObjectId, ref: "Anime" }],
});

const User = mongoose.model("User", userSchema);
export default User;

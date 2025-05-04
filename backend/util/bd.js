import mongoose from "mongoose";

let isConnected = false;

export const connectDB = async () => {
  // Vérifier si la connexion est déjà établie
  if (isConnected) return;
  let uri =
    "mongodb+srv://Dylan1801:Kurokuro200118@cluster420momo.3sdip3y.mongodb.net/projetSynthese?retryWrites=true&w=majority&appName=Cluster420Momo";

  try {
    // Connexion à la base de données MongoDB
    await mongoose.connect(uri);
    isConnected = true;
    console.log("Connexion MongoDB réussie");
  } catch (err) {
    console.error("Erreur de connexion MongoDB :", err.message);
    process.exit(1);
  }
};

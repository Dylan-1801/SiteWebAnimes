import express from "express";
import animesRoutes from "./routes/animes-routes.js";
import usersRoutes from "./routes/users-routes.js";
import errorHandler from "./handlers/error-handler.js";
import { connectDB } from "./util/bd.js";

// Connexion à MongoDB
await connectDB();

const app = express();

// Variables d'environnement
const PORT = process.env.port || 3000;
const NONGODB_URI =
  process.env.NONGODB_URI ||
  "mongodb+srv://Dylan1801:Kurokuro200118@cluster420momo.3sdip3y.mongodb.net/projetSynthese?retryWrites=true&w=majority&appName=Cluster420Momo";

// Middlewares
app.use(express.json());

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:5173"); // header et value quels domaines peuvent acceder a notre serveur
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization"
  ); //quel header sont autorisés ( pourait etre * pour tout)
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PATCH, DELETE, OPTIONS"
  ); // quelles methodes HTTP sont autorisées
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

app.use("/api/animes", animesRoutes);

app.use("/api/users", usersRoutes);

app.use((req, res, next) => {
  const error = new Error("Route introuvable");
  error.code = 404;
  next(error);
});

app.use(errorHandler);

app.listen(5000, () => {
  console.log("serveur écoute au", `http://localhost:5000`);
});

import { Router } from "express";
import movieScervice from "../services/movieScervice.js";

const homeController = Router();

homeController.get('/', (req, res) => {
  const movies = movieScervice.getAll();

  console.log(movies);

  res.render('home', { movies });
});

homeController.get('/about', (req, res) => {
  res.render('about');
});

export default homeController;
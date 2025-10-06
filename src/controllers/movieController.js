import { Router } from 'express';
import movieService from '../service/movieService.js';

const movieController = Router();

movieController.get('/create', (req, res) => {
  
  res.render('create');
});

//TODO Read data from request
movieController.post('/create', (req, res) => {
  const movieData = req.body;

  const movie = movieService.create(movieData);

  console.log(movie.title);


res.redirect('/');
});

export default movieController;
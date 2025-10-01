const movies = [
  {
    id: 1,
    title: 'Inception',
    director: 'Christopher Nolan',
    year: 2010,
    genre: 'Sci-Fi',
    rating: 8.8
  },
  {
    id: 2,
    title: 'Interstellar',
    director: 'Christopher Nolan',
    year: 2014,
    genre: 'Sci-Fi',
    rating: 8.6
  },
  {
    id: 3,
    title: 'The Matrix',
    director: 'Lana Wachowski, Lilly Wachowski',
    year: 1999,
    genre: 'Action',
    rating: 8.7
  },
  {
    id: 4,
    title: 'The Godfather',
    director: 'Francis Ford Coppola',
    year: 1972,
    genre: 'Crime',
    rating: 9.2
  },
  {
    id: 5,
    title: 'Pulp Fiction',
    director: 'Quentin Tarantino',
    year: 1994,
    genre: 'Crime',
    rating: 8.9
  },
  {
    id: 6,
    title: 'The Dark Knight',
    director: 'Christopher Nolan',
    year: 2008,
    genre: 'Action',
    rating: 9.0
  },
  {
    id: 7,
    title: 'Fight Club',
    director: 'David Fincher',
    year: 1999,
    genre: 'Drama',
    rating: 8.8
  },
  {
    id: 8,
    title: 'Forrest Gump',
    director: 'Robert Zemeckis',
    year: 1994,
    genre: 'Drama',
    rating: 8.8
  },
  {
    id: 9,
    title: 'The Lord of the Rings: The Fellowship of the Ring',
    director: 'Peter Jackson',
    year: 2001,
    genre: 'Fantasy',
    rating: 8.8
  },
  {
    id: 10,
    title: 'The Shawshank Redemption',
    director: 'Frank Darabont',
    year: 1994,
    genre: 'Drama',
    rating: 9.3
  }
];

export default class Movie {
  static find() {
    return movies.slice()
  }
}
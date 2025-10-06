const movies = [
  {
    id: 1,
    title: 'The Dark Knight',
    genre: 'Action',
    description: 'Batman battles the Joker, a criminal mastermind who seeks to unleash chaos on Gotham City.',
    imageUrl: 'https://m.media-amazon.com/images/I/51K8ouYrHeL._AC_.jpg'
  },
  {
    id: 2,
    title: 'Fight Club',
    genre: 'Drama',
    description: 'An insomniac office worker forms an underground fight club with a soap salesman.',
    imageUrl: 'https://m.media-amazon.com/images/I/51v5ZpFyaFL._AC_.jpg'
  },
  {
    id: 3,
    title: 'The Matrix',
    genre: 'Action',
    description: 'A hacker discovers the shocking truth about reality.',
    imageUrl: 'https://m.media-amazon.com/images/I/51EG732BV3L.jpg'
  },
  {
    id: 4,
    title: 'The Godfather',
    genre: 'Crime',
    description: 'The aging patriarch of an organized crime dynasty transfers control to his reluctant son.',
    imageUrl: 'https://m.media-amazon.com/images/I/51rOnIjLqzL._AC_.jpg'
  },
  {
    id: 5,
    title: 'Pulp Fiction',
    genre: 'Crime',
    description: 'The lives of two mob hitmen, a boxer, and others intertwine in tales of violence and redemption.',
    imageUrl: 'https://m.media-amazon.com/images/I/71c05lTE03L._AC_SL1188_.jpg'
  },
  {
    id: 6,
    title: 'The Lord of the Rings: The Fellowship of the Ring',
    genre: 'Fantasy',
    description: 'A hobbit embarks on a quest to destroy a powerful ring and save Middle-earth.',
    imageUrl: 'https://m.media-amazon.com/images/I/51Qvs9i5a%2BL._AC_.jpg'
  }];

export default class Movie {
  constructor(data){
    Object.assign(this, data);
  }

  static find() {
    return movies.slice()
  }

  save() {
    movies.push(this);
    
    return this;
  }

}
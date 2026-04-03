export interface Product {
  id: number
  name: string
  image: string
  description: string
  shortDescription: string
  price: number
  genre: string
  year: number
  director: string
  rating: string
  imdbRating: number
  duration: string
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'The Dark Knight',
    image: '/placeholder.png',
    description:
      'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice. A masterpiece of modern cinema that redefined the superhero genre, featuring one of the most iconic villain performances in film history.',
    shortDescription: 'Batman faces his greatest challenge as the Joker unleashes chaos on Gotham City.',
    price: 14,
    genre: 'Action',
    year: 2008,
    director: 'Christopher Nolan',
    rating: 'PG-13',
    imdbRating: 9.0,
    duration: '2h 32m',
  },
  {
    id: 2,
    name: 'Inception',
    image: '/placeholder.png',
    description:
      'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O. Layers of reality unfold in this mind-bending thriller that challenges the very nature of consciousness and dreams.',
    shortDescription: 'A thief enters the dream world to plant an idea deep in a target\'s subconscious.',
    price: 14,
    genre: 'Sci-Fi',
    year: 2010,
    director: 'Christopher Nolan',
    rating: 'PG-13',
    imdbRating: 8.8,
    duration: '2h 28m',
  },
  {
    id: 3,
    name: 'Interstellar',
    image: '/placeholder.png',
    description:
      'When Earth becomes uninhabitable, a team of astronauts travel through a wormhole near Saturn in search of a new home for humanity. An emotionally resonant epic that blends hard science with deeply human storytelling, exploring themes of love, time, and sacrifice across the cosmos.',
    shortDescription: 'Astronauts travel through a wormhole to find humanity\'s new home.',
    price: 14,
    genre: 'Sci-Fi',
    year: 2014,
    director: 'Christopher Nolan',
    rating: 'PG-13',
    imdbRating: 8.7,
    duration: '2h 49m',
  },
  {
    id: 4,
    name: 'Parasite',
    image: '/placeholder.png',
    description:
      'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan. Bong Joon-ho\'s Palme d\'Or and Academy Award-winning masterpiece is a darkly comic thriller about social inequality that keeps you guessing until the very end.',
    shortDescription: 'A poor family schemes their way into the lives of a wealthy household.',
    price: 12,
    genre: 'Thriller',
    year: 2019,
    director: 'Bong Joon-ho',
    rating: 'R',
    imdbRating: 8.5,
    duration: '2h 12m',
  },
  {
    id: 5,
    name: 'The Shawshank Redemption',
    image: '/placeholder.png',
    description:
      'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency. Frank Darabont\'s timeless adaptation of Stephen King\'s novella stands as one of the greatest stories of hope, friendship, and the indomitable human spirit ever committed to film.',
    shortDescription: 'Two men forge an unlikely friendship and find hope inside a brutal prison.',
    price: 10,
    genre: 'Drama',
    year: 1994,
    director: 'Frank Darabont',
    rating: 'R',
    imdbRating: 9.3,
    duration: '2h 22m',
  },
  {
    id: 6,
    name: 'Pulp Fiction',
    image: '/placeholder.png',
    description:
      'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption. Quentin Tarantino\'s landmark film revolutionized independent cinema with its sharp dialogue, nonlinear storytelling, and unforgettable characters.',
    shortDescription: 'Interconnected stories of crime, redemption, and dark comedy in Los Angeles.',
    price: 12,
    genre: 'Crime',
    year: 1994,
    director: 'Quentin Tarantino',
    rating: 'R',
    imdbRating: 8.9,
    duration: '2h 34m',
  },
  {
    id: 7,
    name: 'The Matrix',
    image: '/placeholder.png',
    description:
      'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers. The Wachowskis\' groundbreaking sci-fi action film introduced bullet-time cinematography and philosophical themes about reality, free will, and the nature of existence.',
    shortDescription: 'A hacker discovers reality is a simulation and joins a rebellion against machines.',
    price: 12,
    genre: 'Sci-Fi',
    year: 1999,
    director: 'The Wachowskis',
    rating: 'R',
    imdbRating: 8.7,
    duration: '2h 16m',
  },
  {
    id: 8,
    name: 'Spirited Away',
    image: '/placeholder.png',
    description:
      'During her family\'s move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, where humans are changed into beasts. Hayao Miyazaki\'s Oscar-winning animated masterpiece is a richly imagined journey of self-discovery and courage.',
    shortDescription: 'A young girl must survive a magical spirit world to rescue her parents.',
    price: 12,
    genre: 'Animation',
    year: 2001,
    director: 'Hayao Miyazaki',
    rating: 'PG',
    imdbRating: 8.6,
    duration: '2h 5m',
  },
  {
    id: 9,
    name: 'Get Out',
    image: '/placeholder.png',
    description:
      'A young African-American visits his white girlfriend\'s parents for the weekend, where his simmering uneasiness about their reception of him eventually reaches a boiling point. Jordan Peele\'s directorial debut is a chilling social horror film that earned him the Academy Award for Best Original Screenplay.',
    shortDescription: 'A man uncovers terrifying secrets when visiting his girlfriend\'s family estate.',
    price: 10,
    genre: 'Horror',
    year: 2017,
    director: 'Jordan Peele',
    rating: 'R',
    imdbRating: 7.7,
    duration: '1h 44m',
  },
  {
    id: 10,
    name: 'Avengers: Endgame',
    image: '/placeholder.png',
    description:
      'After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos\'s actions and restore balance to the universe. The ultimate culmination of over a decade of Marvel storytelling.',
    shortDescription: 'Earth\'s mightiest heroes unite for one final stand against the mad titan Thanos.',
    price: 15,
    genre: 'Action',
    year: 2019,
    director: 'Anthony & Joe Russo',
    rating: 'PG-13',
    imdbRating: 8.4,
    duration: '3h 1m',
  },
]

export default products

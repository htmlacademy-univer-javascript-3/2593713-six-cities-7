export type Offer = {
  id: string;
  title: string;
  type: string;
  price: number;
  city: string;
  previewImage: string;
  isPremium: boolean;
  isFavorite: boolean;
  rating: number;
  location: {
    latitude: number;
    longitude: number;
  };
};

export const offers: Offer[] = [
  {
    id: '1',
    title: 'Beautiful & luxurious apartment at great location',
    type: 'Apartment',
    price: 120,
    city: 'Amsterdam',
    previewImage: 'img/apartment-01.jpg',
    isPremium: true,
    isFavorite: true,
    rating: 4,
    location: {
      latitude: 52.3909553943508,
      longitude: 4.85309666406198,
    },
  },
  {
    id: '2',
    title: 'Wood and stone place',
    type: 'Room',
    price: 80,
    city: 'Amsterdam',
    previewImage: 'img/room.jpg',
    isPremium: false,
    isFavorite: true,
    rating: 4,
    location: {
      latitude: 52.3609553943508,
      longitude: 4.85309666406198,
    },
  },
  {
    id: '3',
    title: 'Canal View Prinsengracht',
    type: 'Apartment',
    price: 132,
    city: 'Amsterdam',
    previewImage: 'img/apartment-02.jpg',
    isPremium: false,
    isFavorite: false,
    rating: 4,
    location: {
      latitude: 52.3909553943508,
      longitude: 4.929309666406198,
    },
  },
  {
    id: '4',
    title: 'Nice, cozy, warm big bed apartment',
    type: 'Apartment',
    price: 180,
    city: 'Amsterdam',
    previewImage: 'img/apartment-03.jpg',
    isPremium: true,
    isFavorite: true,
    rating: 5,
    location: {
      latitude: 52.3809553943508,
      longitude: 4.939309666406198,
    },
  },
  {
    id: '5',
    title: 'Penthouse on the banks of the Seine',
    type: 'Apartment',
    price: 210,
    city: 'Paris',
    previewImage: 'img/apartment-01.jpg',
    isPremium: true,
    isFavorite: false,
    rating: 5,
    location: {
      latitude: 48.856613,
      longitude: 2.352222,
    },
  },
  {
    id: '6',
    title: 'Cozy studio near Montmartre',
    type: 'Room',
    price: 95,
    city: 'Paris',
    previewImage: 'img/room.jpg',
    isPremium: false,
    isFavorite: false,
    rating: 4,
    location: {
      latitude: 48.886702,
      longitude: 2.343106,
    },
  },
  {
    id: '7',
    title: 'Luxury apartment with Eiffel Tower view',
    type: 'Apartment',
    price: 320,
    city: 'Paris',
    previewImage: 'img/apartment-02.jpg',
    isPremium: true,
    isFavorite: true,
    rating: 4,
    location: {
      latitude: 48.858371,
      longitude: 2.294481,
    },
  },
];

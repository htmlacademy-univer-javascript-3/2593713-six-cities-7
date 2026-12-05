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
    title: 'Cozy Parisian apartment near the Seine',
    type: 'Apartment',
    price: 95,
    city: 'Paris',
    previewImage: 'img/studio-01.jpg',
    isPremium: false,
    isFavorite: false,
    rating: 4,
    location: {
      latitude: 48.8566,
      longitude: 2.3522,
    },
  },
  {
    id: '6',
    title: 'Charming loft in Montmartre',
    type: 'Apartment',
    price: 110,
    city: 'Paris',
    previewImage: 'img/room.jpg',
    isPremium: true,
    isFavorite: false,
    rating: 5,
    location: {
      latitude: 48.8867,
      longitude: 2.3431,
    },
  },
  {
    id: '7',
    title: 'Studio with Eiffel Tower view',
    type: 'Apartment',
    price: 140,
    city: 'Paris',
    previewImage: 'img/apartment-01.jpg',
    isPremium: false,
    isFavorite: false,
    rating: 4,
    location: {
      latitude: 48.8584,
      longitude: 2.2945,
    },
  },
];

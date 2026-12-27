import { Offer } from '../types/offer';
import { Comment } from '../types/comment';
import { User } from '../types/authorization';

export const makeOffer = (id = '1', isFavorite = false): Offer => ({
  id,
  title: 'Beautiful & luxurious apartment',
  type: 'apartment',
  price: 120,
  city: {
    name: 'Paris',
    location: { latitude: 48.8566, longitude: 2.3522, zoom: 10 },
  },
  location: { latitude: 48.8566, longitude: 2.3522, zoom: 10 },
  isFavorite,
  isPremium: true,
  rating: 4.5,
  previewImage: 'img/apartment-01.jpg',
  images: ['img/apartment-01.jpg', 'img/apartment-02.jpg'],
  description: 'A quiet cozy and picturesque apartment.',
  bedrooms: 3,
  maxAdults: 4,
  host: {
    id: 1,
    name: 'Angelina',
    isPro: true,
    avatarUrl: 'img/avatar-angelina.jpg',
  },
  goods: ['Wi-Fi', 'Heating', 'Kitchen'],
});

export const makeComment = (
  id = '1',
  text = 'A quiet cozy and picturesque place.',
  date = '2019-04-24'
): Comment => ({
  id,
  comment: text,
  date,
  rating: 4,
  user: {
    id: 1,
    name: 'Max',
    avatarUrl: 'img/avatar-max.jpg',
    isPro: false,
  },
});

export const makeUser = (): User => ({
  email: 'user@example.com',
  token: 'secret-token',
  name: 'Oliver',
  avatarUrl: 'img/avatar.svg',
  isPro: false,
});

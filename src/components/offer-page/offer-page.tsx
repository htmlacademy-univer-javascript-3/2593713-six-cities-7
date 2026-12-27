import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Header from '../header/header';
import NotFoundPage from '../not-found-page/not-found-page';
import ReviewForm from '../review-form/review-form';
import ReviewsList from '../reviews-list/reviews-list';
import Map from '../map/map';
import OfferList from '../offer-list/offer-list';
import Spinner from '../spinner/spinner';
import { AppDispatch } from '../../store';
import {
  selectOffer,
  selectIsOfferLoading,
  selectNearbyOffers,
  selectSortedComments,
  selectAuthorizationStatus,
} from '../../store/selectors';
import {
  fetchOfferAction,
  fetchNearbyOffersAction,
  fetchCommentsAction,
  changeFavoriteStatusAction,
} from '../../store/action';
import { AuthorizationStatus } from '../../types/authorization';

function OfferPage(): JSX.Element {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const offer = useSelector(selectOffer);
  const isOfferLoading = useSelector(selectIsOfferLoading);
  const nearbyOffers = useSelector(selectNearbyOffers);
  const comments = useSelector(selectSortedComments);
  const authorizationStatus = useSelector(selectAuthorizationStatus);

  const isAuthorized = authorizationStatus === AuthorizationStatus.Auth;

  useEffect(() => {
    if (id) {
      dispatch(fetchOfferAction(id));
      dispatch(fetchNearbyOffersAction(id));
      dispatch(fetchCommentsAction(id));
    }
  }, [id, dispatch]);

  if (isOfferLoading) {
    return <Spinner />;
  }

  if (!offer) {
    return <NotFoundPage />;
  }

  const handleBookmarkClick = () => {
    if (!isAuthorized) {
      navigate('/login');
      return;
    }
    dispatch(changeFavoriteStatusAction({ offerId: offer.id, status: offer.isFavorite ? 0 : 1 }));
  };

  const typeLabel = offer.type.charAt(0).toUpperCase() + offer.type.slice(1);
  const bedroomsLabel = `${offer.bedrooms} Bedroom${offer.bedrooms > 1 ? 's' : ''}`;
  const adultsLabel = `Max ${offer.maxAdults} adult${offer.maxAdults > 1 ? 's' : ''}`;
  const ratingWidth = `${Math.round(offer.rating) * 20}%`;
  const galleryImages = offer.images.slice(0, 6);

  return (
    <div className="page">
      <Header />
      <main className="page__main page__main--offer">
        <section className="offer">
          <div className="offer__gallery-container container">
            <div className="offer__gallery">
              {galleryImages.map((image) => (
                <div className="offer__image-wrapper" key={image}>
                  <img className="offer__image" src={image} alt="Photo studio" />
                </div>
              ))}
            </div>
          </div>
          <div className="offer__container container">
            <div className="offer__wrapper">
              {offer.isPremium ? (
                <div className="offer__mark">
                  <span>Premium</span>
                </div>
              ) : null}
              <div className="offer__name-wrapper">
                <h1 className="offer__name">
                  {offer.title}
                </h1>
                <button className={`offer__bookmark-button${offer.isFavorite ? ' offer__bookmark-button--active' : ''} button`} type="button" onClick={handleBookmarkClick}>
                  <svg className="offer__bookmark-icon" width="31" height="33">
                    <use xlinkHref="#icon-bookmark"></use>
                  </svg>
                  <span className="visually-hidden">{offer.isFavorite ? 'In bookmarks' : 'To bookmarks'}</span>
                </button>
              </div>
              <div className="offer__rating rating">
                <div className="offer__stars rating__stars">
                  <span style={{ width: ratingWidth }}></span>
                  <span className="visually-hidden">Rating</span>
                </div>
                <span className="offer__rating-value rating__value">{offer.rating}</span>
              </div>
              <ul className="offer__features">
                <li className="offer__feature offer__feature--entire">
                  {typeLabel}
                </li>
                <li className="offer__feature offer__feature--bedrooms">
                  {bedroomsLabel}
                </li>
                <li className="offer__feature offer__feature--adults">
                  {adultsLabel}
                </li>
              </ul>
              <div className="offer__price">
                <b className="offer__price-value">&euro;{offer.price}</b>
                <span className="offer__price-text">&nbsp;night</span>
              </div>
              <div className="offer__inside">
                <h2 className="offer__inside-title">What&apos;s inside</h2>
                <ul className="offer__inside-list">
                  {offer.goods.map((good) => (
                    <li className="offer__inside-item" key={good}>
                      {good}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="offer__host">
                <h2 className="offer__host-title">Meet the host</h2>
                <div className="offer__host-user user">
                  <div className={`offer__avatar-wrapper${offer.host.isPro ? ' offer__avatar-wrapper--pro' : ''} user__avatar-wrapper`}>
                    <img className="offer__avatar user__avatar" src={offer.host.avatarUrl} width="74" height="74" alt="Host avatar" />
                  </div>
                  <span className="offer__user-name">
                    {offer.host.name}
                  </span>
                  {offer.host.isPro ? (
                    <span className="offer__user-status">
                      Pro
                    </span>
                  ) : null}
                </div>
                <div className="offer__description">
                  <p className="offer__text">
                    {offer.description}
                  </p>
                </div>
              </div>
              <section className="offer__reviews reviews">
                <ReviewsList reviews={comments} />
                {isAuthorized ? <ReviewForm offerId={offer.id} /> : null}
              </section>
            </div>
          </div>
          <Map offers={[offer, ...nearbyOffers]} activeOfferId={offer.id} className="offer__map map" />
        </section>
        <div className="container">
          <section className="near-places places">
            <h2 className="near-places__title">Other places in the neighbourhood</h2>
            <div className="near-places__list places__list">
              <OfferList offers={nearbyOffers} />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default OfferPage;

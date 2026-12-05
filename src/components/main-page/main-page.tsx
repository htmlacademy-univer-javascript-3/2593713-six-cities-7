import { MouseEvent, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import OfferList from '../offer-list/offer-list';
import Map from '../map/map';
import CityList from '../city-list/city-list';
import Sorting from '../sorting/sorting';
import Spinner from '../spinner/spinner';
import { CITIES, CityName, SortOption, SortType } from '../../constants';
import { RootState } from '../../store';
import { changeCity, requireAuthorization } from '../../store/action';
import { AuthorizationStatus } from '../../types/authorization';
import { dropToken } from '../../services/token';

function MainPage(): JSX.Element {
  const dispatch = useDispatch();
  const city = useSelector((state: RootState) => state.city);
  const offers = useSelector((state: RootState) => state.offers);
  const isOffersLoading = useSelector((state: RootState) => state.isOffersLoading);
  const authorizationStatus = useSelector((state: RootState) => state.authorizationStatus);
  const user = useSelector((state: RootState) => state.user);
  const [activeOfferId, setActiveOfferId] = useState<string | null>(null);
  const [sortType, setSortType] = useState<SortType>(SortOption.Popular);

  const isAuthorized = authorizationStatus === AuthorizationStatus.Auth;
  const favoriteCount = offers.filter((offer) => offer.isFavorite).length;

  const currentOffers = useMemo(
    () => offers.filter((offer) => offer.city.name === city),
    [offers, city]
  );

  const displayedOffers = useMemo(() => {
    switch (sortType) {
      case SortOption.PriceLowToHigh:
        return [...currentOffers].sort((a, b) => a.price - b.price);
      case SortOption.PriceHighToLow:
        return [...currentOffers].sort((a, b) => b.price - a.price);
      case SortOption.TopRatedFirst:
        return [...currentOffers].sort((a, b) => b.rating - a.rating);
      default:
        return currentOffers;
    }
  }, [currentOffers, sortType]);

  const handleCityClick = (nextCity: CityName) => {
    dispatch(changeCity(nextCity));
  };

  const handleSignOut = (evt: MouseEvent<HTMLAnchorElement>) => {
    evt.preventDefault();
    dropToken();
    dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
  };

  return (
    <div className="page page--gray page--main">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <a className="header__logo-link header__logo-link--active">
                <img className="header__logo" src="img/logo.svg" alt="6 cities logo" width="81" height="41" />
              </a>
            </div>
            <nav className="header__nav">
              {isAuthorized ? (
                <ul className="header__nav-list">
                  <li className="header__nav-item user">
                    <Link className="header__nav-link header__nav-link--profile" to="/favorites">
                      <div className="header__avatar-wrapper user__avatar-wrapper">
                      </div>
                      <span className="header__user-name user__name">{user?.email}</span>
                      <span className="header__favorite-count">{favoriteCount}</span>
                    </Link>
                  </li>
                  <li className="header__nav-item">
                    <a className="header__nav-link" href="#" onClick={handleSignOut}>
                      <span className="header__signout">Sign out</span>
                    </a>
                  </li>
                </ul>
              ) : (
                <ul className="header__nav-list">
                  <li className="header__nav-item user">
                    <Link className="header__nav-link header__nav-link--profile" to="/login">
                      <div className="header__avatar-wrapper user__avatar-wrapper">
                      </div>
                      <span className="header__login">Sign in</span>
                    </Link>
                  </li>
                </ul>
              )}
            </nav>
          </div>
        </div>
      </header>

      <main className="page__main page__main--index">
        <h1 className="visually-hidden">Cities</h1>
        <div className="tabs">
          <section className="locations container">
            <CityList cities={CITIES} selectedCity={city} onCityClick={handleCityClick} />
          </section>
        </div>
        {isOffersLoading ? (
          <Spinner />
        ) : (
          <div className="cities">
            <div className={`cities__places-container container${currentOffers.length === 0 ? ' cities__places-container--empty' : ''}`}>
              {currentOffers.length > 0 ? (
                <section className="cities__places places">
                  <h2 className="visually-hidden">Places</h2>
                  <b className="places__found">{currentOffers.length} places to stay in {city}</b>
                  <Sorting currentSort={sortType} onSortChange={setSortType} />
                  <OfferList offers={displayedOffers} onActiveOfferChange={setActiveOfferId} />
                </section>
              ) : (
                <section className="cities__no-places">
                  <div className="cities__status-wrapper tabs__content">
                    <b className="cities__status">No places to stay available</b>
                    <p className="cities__status-description">We could not find any property available at the moment in {city}</p>
                  </div>
                </section>
              )}
              <div className="cities__right-section">
                {currentOffers.length > 0 ? (
                  <Map offers={displayedOffers} activeOfferId={activeOfferId} />
                ) : null}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default MainPage;

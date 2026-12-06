import { memo } from 'react';
import { CityName } from '../../constants';

type CityListProps = {
  cities: readonly CityName[];
  selectedCity: CityName;
  onCityClick: (city: CityName) => void;
};

function CityList({ cities, selectedCity, onCityClick }: CityListProps): JSX.Element {
  return (
    <ul className="locations__list tabs__list">
      {cities.map((city) => (
        <li className="locations__item" key={city}>
          <a
            className={`locations__item-link tabs__item${city === selectedCity ? ' tabs__item--active' : ''}`}
            href="#"
            onClick={(evt) => {
              evt.preventDefault();
              onCityClick(city);
            }}
          >
            <span>{city}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

const MemoizedCityList = memo(CityList);
export default MemoizedCityList;

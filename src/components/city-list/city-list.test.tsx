import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import CityList from './city-list';
import { CITIES } from '../../constants';

describe('CityList', () => {
  it('should render all the cities', () => {
    render(<CityList cities={CITIES} selectedCity="Paris" onCityClick={() => undefined} />);

    CITIES.forEach((city) => {
      expect(screen.getByText(city)).toBeInTheDocument();
    });
  });

  it('should mark the selected city as active', () => {
    render(<CityList cities={CITIES} selectedCity="Amsterdam" onCityClick={() => undefined} />);

    const activeLink = screen.getByText('Amsterdam').closest('.tabs__item');
    expect(activeLink?.className).toContain('tabs__item--active');
  });

  it('should call onCityClick when a city is clicked', async () => {
    const onCityClick = vi.fn();
    render(<CityList cities={CITIES} selectedCity="Paris" onCityClick={onCityClick} />);

    await userEvent.click(screen.getByText('Cologne'));

    expect(onCityClick).toHaveBeenCalledWith('Cologne');
  });
});

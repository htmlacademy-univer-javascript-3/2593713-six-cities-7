import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import EmptyPlaces from './empty-places';

describe('EmptyPlaces', () => {
  it('should render the message with the city name', () => {
    render(<EmptyPlaces city="Paris" />);

    expect(screen.getByText('No places to stay available')).toBeInTheDocument();
    expect(screen.getByText(/We could not find any property available at the moment in Paris/)).toBeInTheDocument();
  });
});

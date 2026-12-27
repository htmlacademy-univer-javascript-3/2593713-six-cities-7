import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ReviewsList from './reviews-list';
import { makeComment } from '../../mocks/test-data';

describe('ReviewsList', () => {
  it('should render the reviews and their amount', () => {
    const reviews = [makeComment('1', 'First comment.'), makeComment('2', 'Second comment.')];

    render(<ReviewsList reviews={reviews} />);

    expect(screen.getByText('First comment.')).toBeInTheDocument();
    expect(screen.getByText('Second comment.')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
  });
});

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Review from './review';
import { makeComment } from '../../mocks/test-data';

describe('Review', () => {
  it('should render the comment and the author', () => {
    render(<Review review={makeComment('1', 'A quiet cozy and picturesque place.')} />);

    expect(screen.getByText('A quiet cozy and picturesque place.')).toBeInTheDocument();
    expect(screen.getByText('Max')).toBeInTheDocument();
  });
});

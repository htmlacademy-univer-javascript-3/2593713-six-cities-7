import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Spinner from './spinner';

describe('Spinner', () => {
  it('should render the spinner', () => {
    render(<Spinner />);

    expect(screen.getByText('Loading')).toBeInTheDocument();
  });
});

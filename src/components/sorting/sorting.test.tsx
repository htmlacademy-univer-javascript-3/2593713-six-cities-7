import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Sorting from './sorting';
import { SORT_OPTIONS } from '../../constants';

describe('Sorting', () => {
  it('should render all the sorting options', () => {
    render(<Sorting currentSort="Popular" onSortChange={() => undefined} />);

    SORT_OPTIONS.forEach((option) => {
      expect(screen.getAllByText(option).length).toBeGreaterThan(0);
    });
  });
});

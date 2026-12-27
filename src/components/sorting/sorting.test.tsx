import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Sorting from './sorting';
import { SORT_OPTIONS } from '../../constants';

describe('Sorting', () => {
  it('should render all the sorting options', () => {
    render(<Sorting currentSort="Popular" onSortChange={() => undefined} />);

    SORT_OPTIONS.forEach((option) => {
      expect(screen.getAllByText(option).length).toBeGreaterThan(0);
    });
  });

  it('should open the dropdown and select a sorting option', async () => {
    const onSortChange = vi.fn();
    const { container } = render(<Sorting currentSort="Popular" onSortChange={onSortChange} />);

    const type = container.querySelector('.places__sorting-type');
    expect(type).not.toBeNull();

    await userEvent.click(type as HTMLElement);
    expect(container.querySelector('.places__options--opened')).not.toBeNull();

    await userEvent.click(screen.getByText('Price: low to high'));
    expect(onSortChange).toHaveBeenCalledWith('Price: low to high');
  });
});

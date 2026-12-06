import { memo, useState } from 'react';
import { SORT_OPTIONS, SortType } from '../../constants';

type SortingProps = {
  currentSort: SortType;
  onSortChange: (sort: SortType) => void;
};

function Sorting({ currentSort, onSortChange }: SortingProps): JSX.Element {
  const [isOpened, setIsOpened] = useState(false);

  const handleSortClick = (sort: SortType) => {
    onSortChange(sort);
    setIsOpened(false);
  };

  return (
    <form className="places__sorting" action="#" method="get">
      <span className="places__sorting-caption">Sort by</span>
      <span
        className="places__sorting-type"
        tabIndex={0}
        onClick={() => setIsOpened(!isOpened)}
      >
        {currentSort}
        <svg className="places__sorting-arrow" width="7" height="4">
          <use xlinkHref="#icon-arrow-select"></use>
        </svg>
      </span>
      <ul className={`places__options places__options--custom${isOpened ? ' places__options--opened' : ''}`}>
        {SORT_OPTIONS.map((sort) => (
          <li
            key={sort}
            className={`places__option${sort === currentSort ? ' places__option--active' : ''}`}
            tabIndex={0}
            onClick={() => handleSortClick(sort)}
          >
            {sort}
          </li>
        ))}
      </ul>
    </form>
  );
}

const MemoizedSorting = memo(Sorting);
export default MemoizedSorting;

import { memo } from 'react';

function Spinner(): JSX.Element {
  return (
    <div className="spinner" role="status">
      <div className="spinner__ring"></div>
      <span className="visually-hidden">Loading</span>
    </div>
  );
}

const MemoizedSpinner = memo(Spinner);
export default MemoizedSpinner;

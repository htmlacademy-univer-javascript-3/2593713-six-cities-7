function Spinner(): JSX.Element {
  return (
    <div className="spinner" role="status">
      <div className="spinner__ring"></div>
      <span className="visually-hidden">Loading</span>
    </div>
  );
}

export default Spinner;

function LoadingSpinner() {
  return (
    <div className="loading-overlay">
      <div className="loading-spinner">
        <div className="loading-dot" />
        <div className="loading-dot" />
        <div className="loading-dot" />
        <span>Loading...</span>
      </div>
    </div>
  );
}

export default LoadingSpinner;

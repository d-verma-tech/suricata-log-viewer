
function Header({ onFileUpload, fileName, isLoading, errorMessage }) {
  return (
    <header className="dashboard-header">
      <div className="container">
        <div className="header-top">
          <div className="d-flex align-items-center gap-3">
            <div className="brand-icon">S</div>

            <div>
              <h1 className="brand-title mb-1">SURICATA</h1>
              <span className="brand-subtitle">
                LOCAL EVE LOG ANALYZER
              </span>
            </div>
          </div>

          {!fileName ? (
            <span className="local-only-badge">
              <i className="bi bi-lock" aria-hidden="true"></i>
              Runs locally in your browser
            </span>
          ) : (
            <div className="header-upload">
              <span className="loaded-file">
                <i className="bi bi-file-earmark-text" aria-hidden="true"></i>
                {fileName}
              </span>
              <label className="btn btn-primary btn-sm upload-button">
                {isLoading ? "Loading..." : "Upload JSONL"}
                <input
                  type="file"
                  accept=".jsonl"
                  onChange={onFileUpload}
                  disabled={isLoading}
                  hidden
                />
              </label>
              
            </div>
          )}
        </div>
        {errorMessage && (
                <div className="error-message" role="alert">
                  {errorMessage}
                </div>
              )}
      </div>
    </header>
  );
}

export default Header;

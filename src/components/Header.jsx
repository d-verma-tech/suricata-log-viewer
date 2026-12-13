
function Header({ onFileUpload, fileName, isLoading, errorMessage }) {
  return (
    <header className="dashboard-header">
      <div className="container">

        {/* Brand and Upload */}
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">

          <div className="d-flex align-items-center gap-3">
            <div className="brand-icon">S</div>

            <div>
              <h1 className="brand-title mb-1">SURICATA</h1>
              <span className="brand-subtitle">
                LOCAL EVE LOG ANALYZER
              </span>
            </div>
          </div>

          <div className="d-flex align-items-end gap-3">
            

            {fileName && (
              <div className="d-flex flex-column align-items-end">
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

                {fileName && (
                  <div className="loaded-file">
                    {fileName}
                  </div>
                )}
                
                {errorMessage && (
                  <div className="error-message" role="alert">
                    {errorMessage}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Page Title */}
        <div className="header-title mt-4">
          <h2>Network Security Events</h2>
          <p className="mb-0">
            Monitor, filter and investigate network activity
          </p>
        </div>

      </div>
    </header>
  );
}

export default Header;

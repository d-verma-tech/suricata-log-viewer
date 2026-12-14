
function ParseErrors({ errors }) {
  if (!errors || errors.length === 0) {
    return null;
  }

  return (
    <section className="parse-errors">
      <div className="parse-errors-header">
        <i className="bi bi-exclamation-triangle me-2" aria-hidden="true"></i>
        Invalid JSON Lines
        <span className="parse-errors-count">
          {errors.length}
        </span>
      </div>

      {errors.map((error) => (
        <div className="parse-error-item" key={error.lineNumber}>
          <div className="d-flex justify-content-between align-items-center">
            <strong>Line {error.lineNumber}</strong>
            <span className="text-danger">Parsing failed</span>
          </div>

          <div className="mt-1">{error.message}</div>

          <code className="parse-error-raw">
            {error.rawLine}
          </code>
        </div>
      ))}
    </section>
  );
}

export default ParseErrors;

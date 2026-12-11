
function Footer() {
  return (
    <footer className="dashboard-footer">
      <div className="container d-flex justify-content-between align-items-center flex-wrap gap-2">
        <span>
          <strong>Suricata EVE Log Viewer</strong>
          <span className="footer-separator">·</span>
          Network Security Dashboard
        </span>

        <span className="footer-credit">
          Built with React & Bootstrap
        </span>
      </div>
    </footer>
  );
}

export default Footer;

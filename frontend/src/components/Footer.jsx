const STUDENT_NAME = 'Aditi Tiwari';
const ROLL_NUMBER = '2500320100076';

function Footer() {
  return (
    <footer className="site-footer" id="site-footer">
      <div className="footer-inner">
        <div className="footer-student">
          <span>{STUDENT_NAME}</span>
          <span className="footer-divider" aria-hidden="true">
            |
          </span>
          <span className="footer-roll">Roll No: {ROLL_NUMBER}</span>
        </div>
        <div className="footer-meta">
          Campus Lost &amp; Found Portal &middot; Full Stack Development (FSD3) MT2
        </div>
      </div>
    </footer>
  );
}

export default Footer;

import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer>
      <div className="footer-container">
        <div>
          <h1>Sports Club</h1>
          <p style={{ textAlign: 'left', paddingTop: 0, border: 'none' }}>
            A premium club dedicated to your fitness and sports needs.
          </p>
        </div>
        <div>
          <h2>Quick Links</h2>
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h2>Contact Info</h2>
          <a href="#">📞 +1 234 567 8900</a>
          <a href="#">✉️ info@sportsclub.com</a>
          <a href="#">📍 123 Sports Ave, City</a>
        </div>
      </div>
      <p>© 2026 Sports Club. All rights reserved.</p>
    </footer>
  )
}

export default Footer

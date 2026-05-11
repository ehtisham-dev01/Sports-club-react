import { useState } from 'react'

function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Message sent successfully!')
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <main className="page">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', justifyContent: 'center', width: '100%' }}>
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h2>Contact Us</h2>
          <p>Have questions about memberships or facilities? Send us a message!</p>
          <div className="form-container" style={{ margin: 0 }}>
            <form onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" placeholder="John Doe" value={name} onChange={e => setName(e.target.value)} required />
              </div>
              <div>
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" placeholder="john@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
              </div>
              <div>
                <label htmlFor="message">Your Message</label>
                <textarea id="message" placeholder="How can we help you?" value={message} onChange={e => setMessage(e.target.value)} required />
              </div>
              <button type="submit" className="lg-button">Send Message</button>
            </form>
          </div>
        </div>
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h2>Our Location</h2>
          <div className="card" style={{ width: '100%', borderRadius: 'var(--radius-md)' }}>
            <img src="https://via.placeholder.com/600x300?text=Map+Location" alt="Map" />
            <div>
              <h3>Headquarters</h3>
              <p>📍 123 Sports Ave, Fitness City, FC 90210</p>
              <p>📞 +1 234 567 8900</p>
              <p>✉️ info@sportsclub.com</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Contact

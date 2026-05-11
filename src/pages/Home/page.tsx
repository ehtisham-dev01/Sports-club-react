import { Link } from 'react-router-dom'
import Header from '../../components/Header/page'

function Home() {
  return (
    <main className="page">
      <Header
        title="Welcome to Premium Sports Club"
        subtitle="Your journey to fitness and excellence starts here."
        buttonLabel="Explore Services"
        buttonTo="/services"
      />

      <h2>Featured Facilities</h2>
      <div className="card-container">
        <div className="card">
          <img src="/images/image1.png" alt="Tennis Court" />
          <div>
            <h3>Tennis Courts</h3>
            <p>Experience our premium outdoor and indoor tennis courts with professional coaching available.</p>
            <Link to="/services">Learn more &rarr;</Link>
          </div>
        </div>
        <div className="card">
          <img src="/images/image2.png" alt="Indoor Gym" />
          <div>
            <h3>Modern Gym</h3>
            <p>State-of-the-art equipment for all your fitness and strength training needs.</p>
            <Link to="/services">Learn more &rarr;</Link>
          </div>
        </div>
        <div className="card">
          <img src="/images/image3.png" alt="Swimming Pool" />
          <div>
            <h3>Swimming Pool</h3>
            <p>Olympic size swimming pool available for professional training and relaxation.</p>
            <Link to="/services">Learn more &rarr;</Link>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Home

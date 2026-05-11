function Services() {
  const services = [
    {
      img: '/images/image1.png',
      title: 'Tennis Memberships',
      desc: 'Access to indoor and outdoor courts, professional coaching, and tournaments.',
    },
    {
      img: '/images/image2.png',
      title: 'Fitness & Gym',
      desc: '24/7 access to our fully equipped gym, free weights, and fitness classes.',
    },
    {
      img: '/images/image3.png',
      title: 'Swimming Programs',
      desc: 'Heated Olympic size pool with lanes available for all members.',
    },
    {
      img: '/images/image4.png',
      title: 'Spa & Relaxation',
      desc: 'Unwind after a tough workout in our premium spa and sauna facilities.',
    },
  ]

  return (
    <main className="page">
      <h2>Our Services &amp; Facilities</h2>
      <p>Explore the wide range of premium facilities we offer to our members.</p>
      <div className="card-container">
        {services.map((s, i) => (
          <div className="card" key={i}>
            <img src={s.img} alt={s.title} />
            <div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <a href="#">Join Now &rarr;</a>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}

export default Services

import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [galleryImages, setGalleryImages] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [banners, setBanners] = useState([]);

  // --- FILTER STATE (For Gallery) ---
  const [filter, setFilter] = useState('All');

  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);
  const timeoutRef = useRef(null);

  const defaultBanners = [
    "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=2069",
    "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1986"
  ];
  const activeBanners = banners.length > 0 ? banners.map(b => b.imageUrl) : defaultBanners;

  useEffect(() => {
    fetch('http://localhost:5000/api/gallery').then(res => res.json()).then(data => setGalleryImages(data));
    fetch('http://localhost:5000/api/notifications').then(res => res.json()).then(data => setNotifications(data));
    fetch('http://localhost:5000/api/banners').then(res => res.json()).then(data => setBanners(data)).catch(err => console.error(err));
  }, []);

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(() => setCurrentHeroIndex((prevIndex) => (prevIndex === activeBanners.length - 1 ? 0 : prevIndex + 1)), 5000);
    return () => resetTimeout();
  }, [currentHeroIndex, activeBanners]);

  const resetTimeout = () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  const nextSlide = () => setCurrentHeroIndex(currentHeroIndex === activeBanners.length - 1 ? 0 : currentHeroIndex + 1);
  const prevSlide = () => setCurrentHeroIndex(currentHeroIndex === 0 ? activeBanners.length - 1 : currentHeroIndex - 1);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) window.scrollTo({ top: section.offsetTop - 80, behavior: 'smooth' });
  };

  // --- FILTER LOGIC (Click on Icon -> Filter Gallery) ---
  const handleCategoryClick = (category) => {
    setFilter(category);
    scrollToSection('gallery-section');
  };

  const filteredImages = filter === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === filter);

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#f4f7fa' }}>

      <style>{`
        @keyframes marquee { 0% { transform: translateX(100%); } 100% { transform: translateX(-100%); } }
        .marquee-container { overflow: hidden; white-space: nowrap; position: relative; }
        .marquee-content { display: inline-block; animation: marquee 20s linear infinite; }
        .marquee-container:hover .marquee-content { animation-play-state: paused; }
        
        @keyframes slideUp { 0% { transform: translateY(0); } 100% { transform: translateY(-100%); } }
        .notification-scroller:hover { animation-play-state: paused; }
        
        .category-icon { transition: transform 0.3s, color 0.3s; }
        .category-icon:hover { transform: scale(1.1); color: #e67e22 !important; }
      `}</style>

      {/* Header */}
      <div style={{ backgroundColor: '#fff', padding: '10px 50px', display: 'flex', justifyContent: 'space-between', fontSize: '14px', borderBottom: '1px solid #ddd', color: '#555' }}>
        <span><i className="fas fa-landmark"></i> Government of Gujarat</span>
        <span><i className="fas fa-phone-alt"></i> Helpline: 1800-233-5500</span>
      </div>

      {/* Navbar */}
      <nav style={{ backgroundColor: '#2c3e50', padding: '15px 50px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'white', flexWrap: 'wrap', position: 'sticky', top: 0, zIndex: 1000, boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <i className="fas fa-university" style={{ fontSize: '30px', color: '#e67e22' }}></i>
          <div>
            <h2 style={{ margin: 0, fontSize: '22px', fontWeight: '600' }}>Dr. Bhimrao Ambedkar Boys Hostel</h2>
            <span style={{ fontSize: '12px', color: '#bdc3c7' }}>GOVERNMENT OF GUJARAT</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <Link to="/" onClick={scrollToTop} style={navLinkStyle}>Home</Link>
          <span onClick={() => scrollToSection('info-section')} style={{ ...navLinkStyle, cursor: 'pointer' }}>Updates</span>
          <span onClick={() => scrollToSection('gallery-section')} style={{ ...navLinkStyle, cursor: 'pointer' }}>Gallery</span>
          <Link to="/login"><button style={loginBtnStyle}>Login</button></Link>
        </div>
      </nav>

      {/* Hero Slider */}
      <div style={{ height: '500px', position: 'relative', overflow: 'hidden' }}>
        {activeBanners.map((img, index) => (
          <div key={index} style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            backgroundImage: `url("${img}")`, backgroundSize: 'cover', backgroundPosition: 'center',
            opacity: index === currentHeroIndex ? 1 : 0, transition: 'opacity 1s ease-in-out',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)' }}></div>
          </div>
        ))}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', color: 'white', zIndex: 2, width: '80%' }}>
          <h1 style={{ fontSize: '48px', marginBottom: '10px', fontWeight: 'bold', textShadow: '2px 2px 8px black' }}>Welcome to Our Hostel</h1>
          <p style={{ fontSize: '22px', fontWeight: '500' }}>A Secure and Disciplined Environment</p>
        </div>
        <button onClick={prevSlide} style={{ ...arrowStyle, left: '20px' }}><i className="fas fa-chevron-left"></i></button>
        <button onClick={nextSlide} style={{ ...arrowStyle, right: '20px' }}><i className="fas fa-chevron-right"></i></button>
      </div>

      {/* --- SLIDING NOTIFICATION BAR --- */}
      <div style={{ backgroundColor: '#2c3e50', color: 'white', display: 'flex', alignItems: 'left', borderBottom: '3px solid #e67e22' }}>
        <div style={{ backgroundColor: '#e67e22', padding: '10px 20px', fontWeight: 'bold', whiteSpace: 'nowrap', zIndex: 2, boxShadow: '2px 0 5px rgba(0,0,0,0.2)' }}>
          <i className="fas fa-bullhorn"></i> Notifications
        </div>
        <div className="marquee-container" style={{ flex: 1, padding: '10px', backgroundColor: '#34495e' }}>
          <div className="marquee-content">
            {notifications.length > 0 ? notifications.map((note, index) => (
              <span key={index} style={{ marginRight: '50px', fontSize: '15px' }}>
                <i className="fas fa-star" style={{ color: '#f1c40f', marginRight: '5px', fontSize: '10px' }}></i>
                {note.text} {note.isNew && <span style={{ backgroundColor: 'red', fontSize: '10px', padding: '2px 5px', borderRadius: '3px', marginLeft: '5px', fontWeight: 'bold' }}>NEW</span>}
              </span>
            )) : <span>Welcome to Dr. Bhimrao Ambedkar Boys Hostel Official Website.</span>}
          </div>
        </div>
      </div>

      {/* --- MAIN CONTENT (3 COLUMNS) --- */}
      <div id="info-section" style={{ maxWidth: '1400px', margin: '40px auto', width: '100%', padding: '0 20px', display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'flex-start' }}>

        {/* LEFT: Updates List */}
        <div style={{ flex: '1', minWidth: '300px' }}>
          <div style={{ ...cardStyle, borderTop: '5px solid #e67e22', padding: '0', height: '500px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '15px 20px', borderBottom: '1px solid #eee', backgroundColor: '#fff', zIndex: 2 }}>
              <h3 style={{ margin: 0, fontSize: '18px', color: '#2c3e50' }}><i className="fas fa-list"></i> Update List</h3>
            </div>
            <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
              {notifications.length > 0 ? (
                <ul className="notification-scroller" style={{ listStyle: 'none', padding: 0, margin: 0, animation: `slideUp ${notifications.length * 6}s linear infinite`, position: 'absolute', width: '100%' }}>
                  {[...notifications, ...notifications].map((note, index) => (
                    <li key={index} style={{ padding: '15px 20px', borderBottom: '1px solid #f0f0f0', background: 'white' }}>
                      <span style={{ fontSize: '12px', color: '#888' }}>{note.date}</span>
                      <p style={{ margin: '5px 0 0', fontWeight: '500', fontSize: '14px' }}>{note.text}</p>
                      {note.link && <a href={note.link} target="_blank" style={{ fontSize: '12px', color: 'blue' }}>View</a>}
                    </li>
                  ))}
                </ul>
              ) : <div style={{ padding: '20px', textAlign: 'center', color: '#999' }}>No updates.</div>}
            </div>
          </div>
        </div>

        {/* CENTER: About Hostel (Clickable Icons) */}
        <div style={{ flex: '2', minWidth: '300px' }}>
          <div style={cardStyle}>
            <h3 style={cardTitleStyle}><i className="fas fa-building" style={{ color: '#3498db' }}></i> About Dr. Bhimrao Ambedkar Boys Hostel</h3>
            <p style={{ lineHeight: '1.8', color: '#444', fontSize: '16px', textAlign: 'justify' }}>
              The Dr. Bhimrao Ambedkar Boys Hostel is a premier residential facility provided by the <strong>Government of Gujarat</strong>. Our mission is to support students from marginalized communities by offering a safe, disciplined, and comfortable living environment.
            </p>
            <p style={{ lineHeight: '1.8', color: '#444', fontSize: '16px', textAlign: 'justify', marginTop: '15px' }}>
              We provide nutritious meals, 24x7 water supply, reading rooms, and sports facilities to ensure the holistic development of our students.
            </p>

            {/* CLICKABLE CATEGORY ICONS */}
            <div style={{ display: 'flex', gap: '20px', marginTop: '30px', paddingTop: '20px', borderTop: '1px solid #eee' }}>
              <div className="category-icon" onClick={() => handleCategoryClick('Rooms')} style={{ textAlign: 'center', flex: 1, cursor: 'pointer' }}>
                <i className="fas fa-bed" style={{ fontSize: '24px', color: '#95a5a6', marginBottom: '5px' }}></i>
                <p style={{ fontSize: '14px', fontWeight: 'bold' }}>Comfortable Rooms</p>
              </div>
              <div className="category-icon" onClick={() => handleCategoryClick('Library')} style={{ textAlign: 'center', flex: 1, cursor: 'pointer' }}>
                <i className="fas fa-book-reader" style={{ fontSize: '24px', color: '#95a5a6', marginBottom: '5px' }}></i>
                <p style={{ fontSize: '14px', fontWeight: 'bold' }}>Reading Library</p>
              </div>
              <div className="category-icon" onClick={() => handleCategoryClick('Mess')} style={{ textAlign: 'center', flex: 1, cursor: 'pointer' }}>
                <i className="fas fa-utensils" style={{ fontSize: '24px', color: '#95a5a6', marginBottom: '5px' }}></i>
                <p style={{ fontSize: '14px', fontWeight: 'bold' }}>Hygienic Mess</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Admission */}
        <div style={{ flex: '1', minWidth: '300px' }}>
          <div style={cardStyle}>
            <h3 style={cardTitleStyle}><i className="fas fa-user-graduate" style={{ color: '#27ae60' }}></i> Admission</h3>
            <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#555', marginBottom: '20px' }}>
              Hostel admissions are conducted purely on merit basis through the centralized <strong>e-Samaj Kalyan Portal</strong>.
            </p>
            <a href="https://esamajkalyan.gujarat.gov.in/" target="_blank" rel="noopener noreferrer">
              <button style={admissionBtnStyle}>e-Samaj Kalyan Portal</button>
            </a>
            <div style={{ marginTop: '20px', backgroundColor: '#fff3cd', padding: '15px', borderRadius: '5px', border: '1px solid #ffeeba' }}>
              <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#856404' }}><i className="fas fa-exclamation-triangle"></i> Documents</h4>
              <ul style={{ paddingLeft: '20px', margin: 0, fontSize: '13px', color: '#856404', lineHeight: '1.6' }}>
                <li>Caste Certificate</li>
                <li>Income Certificate</li>
                <li>Latest Marksheet</li>
                <li>Aadhar Card</li>
                <li>Ration Card</li>
                <li>Hostel Form</li>
                <li>Bank Passbook</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery */}
      <div id="gallery-section" style={{ padding: '60px 50px', backgroundColor: '#f4f7fa' }}>
        <h2 style={{ textAlign: 'center', color: '#2c3e50' }}>Hostel Gallery</h2>
        <div style={{ width: '60px', height: '4px', background: '#e67e22', margin: '10px auto 20px' }}></div>

        {/* Filter Buttons */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '30px', flexWrap: 'wrap' }}>
          {['All', 'Rooms', 'Library', 'Mess', 'Events'].map(cat => (
            <button key={cat} onClick={() => setFilter(cat)} style={{ padding: '8px 20px', border: 'none', borderRadius: '20px', cursor: 'pointer', backgroundColor: filter === cat ? '#e67e22' : '#ddd', color: filter === cat ? 'white' : '#333', fontWeight: 'bold' }}>{cat}</button>
          ))}
        </div>

        {filteredImages.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
            {filteredImages.map((img) => (
              <div key={img.id} onClick={() => setSelectedImage(img)} style={{ borderRadius: '10px', overflow: 'hidden', cursor: 'pointer', height: '180px' }}>
                <img src={img.imageUrl} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        ) : (
          <p style={{ textAlign: 'center', color: '#888', padding: '50px' }}>No photos found in "{filter}".</p>
        )}
      </div>

      {/* Modal & Footer */}
      {selectedImage && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.9)', zIndex: 1100, display: 'flex', justifyContent: 'center', alignItems: 'center' }} onClick={() => setSelectedImage(null)}>
          <button style={{ position: 'absolute', top: '20px', right: '30px', background: 'transparent', color: 'white', border: 'none', fontSize: '40px', cursor: 'pointer' }}>&times;</button>
          <img src={selectedImage.imageUrl} style={{ maxWidth: '90%', maxHeight: '80vh' }} onClick={(e) => e.stopPropagation()} />
        </div>
      )}

      <footer style={{ backgroundColor: '#2c3e50', color: 'white', padding: '20px', textAlign: 'center', marginTop: 'auto' }}>
        <p>© 2026 Government of Gujarat.</p>
      </footer>
    </div>
  );
};

const navLinkStyle = { color: 'white', textDecoration: 'none', fontSize: '15px', fontWeight: '500' };
const loginBtnStyle = { backgroundColor: '#e67e22', color: 'white', border: 'none', padding: '8px 20px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' };
const cardStyle = { backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', padding: '25px', border: '1px solid #eaeaea', height: '100%' };
const cardTitleStyle = { margin: '0 0 15px 0', fontSize: '18px', color: '#2c3e50', borderBottom: '2px solid #f1f2f6', paddingBottom: '10px' };
const admissionBtnStyle = { backgroundColor: '#27ae60', color: 'white', border: 'none', padding: '12px 20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px', marginTop: '10px', width: '100%' };
const arrowStyle = { position: 'absolute', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', width: '40px', height: '40px', borderRadius: '50%', cursor: 'pointer', zIndex: 2, fontSize: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' };

export default Home;
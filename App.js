import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Particles from '@tsparticles/react';
import { loadFireworksPreset } from '@tsparticles/preset-fireworks';
import { FaPalette, FaShoppingCart, FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaintBrush, FaImage, FaHeart } from 'react-icons/fa';
import Sunset from './assets/images/sunset.jpg';
import abstract from './assets/images/abstract aty.jpg';
import portrait from './assets/images/van gogh port.jpg';
import sns1 from './assets/images/goldenHour.jpg';
import sns2 from './assets/images/mountaisnSunset.jpg';
import sns3 from './assets/images/oceanSunset.jpg';
import absr1 from './assets/images/colorExplosion.jpg';
import absr2 from './assets/images/geomatbsr.jpg';
import absr3 from './assets/images/fluidForms.jpg';
import ptrt1 from './assets/images/eldrlyPortrai.jpg';
import ptrt2 from './assets/images/childptr.jpg';
import ptrt3 from './assets/images/selfptr.jpg';
import BuyPopup from './components/BuyPopup';
import Checkout from './components/Checkout';
import './App.css';


const particlesInit = async (engine) => {
  await loadFireworksPreset(engine);
};

function App() {
  const [expandedPainting, setExpandedPainting] = useState(null);
  const [sellForm, setSellForm] = useState({ name: '', description: '', contact: '', category: '', price: '', image: '' });
  const [selectedPainting, setSelectedPainting] = useState(null);
  const [showBuyPopup, setShowBuyPopup] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  const [paintings, setPaintings] = useState([
    {
      id: 1,
      name: 'Sunset Landscape',
      description: 'A beautiful depiction of a sunset over rolling hills.',
      price: '₹1500',
      rating: 5,
      image: Sunset,
      related: [
        { id: 11, name: 'Golden Hour', description: 'Warm sunset colors.', price: '₹1300', rating: 4, image: sns1, bestSeller: true },
        { id: 12, name: 'Mountain Sunset', description: 'Sunset behind mountains.', price: '₹1600', rating: 5, image: sns2, bestSeller: false },
        { id: 13, name: 'Ocean Sunset', description: 'Sunset over the sea.', price: '₹1400', rating: 4, image: sns3, bestSeller: false }
      ]
    },
    {
      id: 2,
      name: 'Abstract Art',
      description: 'Modern abstract painting with vibrant colors.',
      price: '₹2000',
      rating: 4,
      image: abstract,
      related: [
        { id: 21, name: 'Color Explosion', description: 'Bold color patterns.', price: '₹1800', rating: 5, image: absr1, bestSeller: false },
        { id: 22, name: 'Geometric Shapes', description: 'Abstract geometry.', price: '₹1900', rating: 4, image: absr2, bestSeller: false },
        { id: 23, name: 'Fluid Forms', description: 'Flowing abstract design.', price: '₹2100', rating: 5, image: absr3, bestSeller: true }
      ]
    },
    {
      id: 3,
      name: 'Portrait Study',
      description: 'Detailed portrait of a young woman.',
      price: '₹6200',
      rating: 5,
      image: portrait,
      related: [
        { id: 31, name: 'Elderly Portrait', description: 'Portrait of an elder.', price: '₹1100', rating: 4, image: ptrt1, bestSeller: true },
        { id: 32, name: 'Child Portrait', description: 'Portrait of a child.', price: '₹1000', rating: 5, image: ptrt2, bestSeller: false },
        { id: 33, name: 'Self Portrait', description: 'Artist self-portrait.', price: '₹1300', rating: 4, image: ptrt3, bestSeller: false }
      ]
    }
  ]);

  const handleCardClick = (painting) => {
    setExpandedPainting(expandedPainting === painting.id ? null : painting.id);
  };

  const handleSellSubmit = (e) => {
    e.preventDefault();
    const newPainting = {
      id: Date.now(),
      name: sellForm.name,
      description: sellForm.description,
      price: `₹${sellForm.price}`,
      rating: null, // No rating for new paintings
      image: sellForm.image || 'https://via.placeholder.com/300x200?text=No+Image', // Placeholder if no image
      bestSeller: false
    };

    setPaintings(prevPaintings => {
      return prevPaintings.map(painting => {
        if (
          (sellForm.category === 'Sunsets' && painting.id === 1) ||
          (sellForm.category === 'Abstract Art' && painting.id === 2) ||
          (sellForm.category === 'Portraits' && painting.id === 3)
        ) {
          return {
            ...painting,
            related: [...painting.related, newPainting]
          };
        }
        return painting;
      });
    });

    alert(`Thank you for submitting your painting: ${sellForm.name}. It has been added to the ${sellForm.category} category.`);
    setSellForm({ name: '', description: '', contact: '', category: '', price: '', image: '' });
  };

  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  const handleCloseBuyPopup = () => {
    setShowBuyPopup(false);
    setSelectedPainting(null);
  };

  const handleProceedToCheckout = () => {
    setShowBuyPopup(false);
    setShowCheckout(true);
  };

  const handleCloseCheckout = () => {
    setShowCheckout(false);
    setSelectedPainting(null);
  };

  const handleConfirmPurchase = (formData) => {
    alert(`Purchase confirmed for ${selectedPainting.name}! Details: ${JSON.stringify(formData)}`);
    setShowCheckout(false);
    setSelectedPainting(null);
  };

  return (
    <div className="App">
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          preset: "fireworks",
        }}
      />
      <motion.header
        className="App-header"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Welcome to Painthsala
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          Your one-stop shop for all painting needs!
        </motion.p>
      </motion.header>
      <main>
        <motion.section
          id="about"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2><FaPalette /> About Us</h2>
          <p>We provide high-quality paints and painting services. Discover unique artworks from talented artists around the world.</p>
          <div className="features">
            <motion.div className="feature" whileHover={{ scale: 1.05 }}>
              <FaPaintBrush />
              <span>Premium Quality</span>
            </motion.div>
            <motion.div className="feature" whileHover={{ scale: 1.05 }}>
              <FaImage />
              <span>Unique Artworks</span>
            </motion.div>
            <motion.div className="feature" whileHover={{ scale: 1.05 }}>
              <FaHeart />
              <span>Artist Support</span>
            </motion.div>
          </div>
        </motion.section>
        <motion.section
          id="products"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Our Paintings</h2>
          <div className="product-list">
            {paintings.map((painting, index) => (
              <motion.div
                key={painting.id}
                className={`product-card ${painting.id === 3 ? 'portrait-card' : ''}`}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, boxShadow: "0 10px 20px rgba(0,0,0,0.2)" }}
                onClick={() => handleCardClick(painting)}
              >
                <img src={painting.image} alt={painting.name} />
                <h3>
                  {painting.bestSeller && <span className="best-seller"></span>}
                  {painting.name}
                </h3>
                <p>{painting.description}</p>
                <p className="price">Starting from {painting.price}</p>
                {expandedPainting === painting.id && (
                  <motion.div
                    className={`related-paintings ${painting.id === 3 ? 'portrait-related' : ''}`}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {painting.related.map((related, relIndex) => (
                      <motion.div
                        key={related.id}
                        className="related-card"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: relIndex * 0.1, duration: 0.3 }}
                      >
                        <img src={related.image} alt={related.name} />
                        <h4>
                          {related.bestSeller && <span className="best-seller">Best Seller</span>}
                          {related.name}
                        </h4>
                        <p>{related.description}</p>
                        <p className="price">{related.price}</p>
                        <div className="rating">
                          {related.rating ? renderStars(related.rating) : 'No reviews yet'}
                        </div>
                        <motion.button
                          onClick={(e) => { e.stopPropagation(); setSelectedPainting(related); setShowBuyPopup(true); }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <FaShoppingCart /> Buy Now
                        </motion.button>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.section>
        <motion.section
          id="sell"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Sell Your Paintings</h2>
          <motion.form
            onSubmit={handleSellSubmit}
            className="sell-form"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <motion.input
              type="text"
              placeholder="Painting Name"
              value={sellForm.name}
              onChange={(e) => setSellForm({ ...sellForm, name: e.target.value })}
              required
              whileFocus={{ scale: 1.02 }}
            />
            <motion.textarea
              placeholder="Description"
              value={sellForm.description}
              onChange={(e) => setSellForm({ ...sellForm, description: e.target.value })}
              required
              whileFocus={{ scale: 1.02 }}
            />
            <motion.select
              value={sellForm.category}
              onChange={(e) => setSellForm({ ...sellForm, category: e.target.value })}
              required
              whileFocus={{ scale: 1.02 }}
            >
              <option value="">Select Category</option>
              <option value="Sunsets">Sunsets</option>
              <option value="Abstract Art">Abstract Art</option>
              <option value="Portraits">Portraits</option>
            </motion.select>
            <motion.input
              type="number"
              placeholder="Price (₹)"
              value={sellForm.price}
              onChange={(e) => setSellForm({ ...sellForm, price: e.target.value })}
              required
              whileFocus={{ scale: 1.02 }}
            />
            <motion.input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (e) => {
                    setSellForm({ ...sellForm, image: e.target.result });
                  };
                  reader.readAsDataURL(file);
                }
              }}
              whileFocus={{ scale: 1.02 }}
            />
            <motion.input
              type="text"
              placeholder="Contact Info"
              value={sellForm.contact}
              onChange={(e) => setSellForm({ ...sellForm, contact: e.target.value })}
              required
              whileFocus={{ scale: 1.02 }}
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Submit
            </motion.button>
          </motion.form>
        </motion.section>
        <motion.section
          id="contact"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2><FaEnvelope /> Contact Us</h2>
          <p>Get in touch for more information.</p>
          <div className="contact-info">
            <motion.div className="contact-item" whileHover={{ scale: 1.05 }}>
              <FaEnvelope />
              <span>info@painthsaala.com</span>
            </motion.div>
            <motion.div className="contact-item" whileHover={{ scale: 1.05 }}>
              <FaPhone />
              <span>+91 8053123817</span>
            </motion.div>
            <motion.div className="contact-item" whileHover={{ scale: 1.05 }}>
              <FaMapMarkerAlt />
              <span>Mohali, Punjab (INDIA)</span>

            </motion.div>
          </div>
        </motion.section>
      </main>
      {showBuyPopup && (
        <BuyPopup
          painting={selectedPainting}
          onClose={handleCloseBuyPopup}
          onProceedToCheckout={handleProceedToCheckout}
        />
      )}
      {showCheckout && (
        <Checkout
          painting={selectedPainting}
          onClose={handleCloseCheckout}
          onConfirmPurchase={handleConfirmPurchase}
        />
      )}
    </div>
  );
}

export default App;

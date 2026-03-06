import React from 'react';
import { motion } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';
import './BuyPopup.css';

const BuyPopup = ({ painting, onClose, onProceedToCheckout }) => {
  if (!painting) return null;

  return (
    <motion.div
      className="buy-popup-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="buy-popup"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose}>
          <FaTimes />
        </button>
        <h2>Confirm Purchase</h2>
        <img src={painting.image} alt={painting.name} />
        <h3>{painting.name}</h3>
        <p>{painting.description}</p>
        <p className="price">{painting.price}</p>
        <div className="buttons">
          <motion.button
            className="cancel-btn"
            onClick={onClose}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Cancel
          </motion.button>
          <motion.button
            className="proceed-btn"
            onClick={onProceedToCheckout}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Proceed to Checkout
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default BuyPopup;

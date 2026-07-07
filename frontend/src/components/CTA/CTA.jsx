import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Laptop, Phone } from 'lucide-react';
import './CTA.css';

export default function CTA() {
  const navigate = useNavigate();

  // Contact Us page par redirect karne ke liye handler function
  const handleNavigation = () => {
    navigate('./contact-us'); 
    // Note: React Router setups ke according route path check kar lein (e.g., '/contact' ya '/contact-us')
  };

  return (
    <div className="cta-wrapper">
      <div className="cta-inner-container">
        
        {/* Main Banner Block */}
        <div className="blue-gradient-panel">
          <div className="radial-glow-layer" />
          
          <div className="panel-content-lock">
            <h2 className="panel-headline">
              Manage your business <br /> effortlessly in one place
            </h2>
            <p className="panel-body-text">
              Bring your clients, team operations, and data together securely. 
              Automate your daily repetitive tasks and save manual setup time every single week.
            </p>
            
            {/* Call to Action Buttons */}
            <div className="panel-action-dock">
              <motion.button 
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleNavigation}
                className="btn-cta-primary"
              >
                <Laptop className="w-4 h-4" /> Book a Free Demo
              </motion.button>

              <motion.button 
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleNavigation}
                className="btn-cta-secondary"
              >
                <Phone className="w-4 h-4" /> Talk to an Expert
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
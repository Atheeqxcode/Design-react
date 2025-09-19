import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiHome } from 'react-icons/fi';
import Button from '../components/Button';
import styles from './LandingPage.module.css';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleCreateAccount = () => {
    navigate('/signup');
  };

  const handleLogin = () => {
    navigate('/login');
  };

  return (
    <div className={styles.container}>
      <div className={styles.iconContainer}>
        <div className={styles.homeIcon}>
          <FiHome size={24} color="white" />
        </div>
      </div>
      
      <div className={styles.content}>
        <h1 className={styles.title}>Welcome to PopX</h1>
        <p className={styles.subtitle}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
        
        <div className={styles.buttonContainer}>
          <Button onClick={handleCreateAccount} variant="primary">
            Create Account
          </Button>
          <Button onClick={handleLogin} variant="secondary">
            Already Registered? Login
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
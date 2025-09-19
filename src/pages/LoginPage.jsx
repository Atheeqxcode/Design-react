import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../components/InputField';
import Button from '../components/Button';
import styles from './LoginPage.module.css';

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleInputChange = (field) => (e) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
  };

  const handleLogin = () => {
    // For this demo, just navigate to profile
    navigate('/profile');
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Signin to your PopX account</h1>
        <p className={styles.subtitle}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
        
        <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
          <InputField
            label="Email Address"
            type="email"
            placeholder="Enter email address"
            value={formData.email}
            onChange={handleInputChange('email')}
          />
          
          <InputField
            label="Password"
            type="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleInputChange('password')}
          />
          
          <div className={styles.buttonContainer}>
            <Button onClick={handleLogin} variant="primary">
              Login
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
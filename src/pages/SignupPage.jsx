import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../components/InputField';
import Button from '../components/Button';
import styles from './SignupPage.module.css';

const SignupPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: ''
  });

  const handleInputChange = (field) => (e) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
  };

  const handleAgencyChange = (value) => {
    setFormData(prev => ({
      ...prev,
      isAgency: value
    }));
  };

  const handleCreateAccount = () => {
    // For this demo, just navigate to profile
    navigate('/profile');
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Create your PopX account</h1>
        
        <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
          <InputField
            label="Full Name"
            placeholder="Marry Doe"
            value={formData.fullName}
            onChange={handleInputChange('fullName')}
            required
          />
          
          <InputField
            label="Phone number"
            placeholder="Marry Doe"
            type="tel"
            value={formData.phoneNumber}
            onChange={handleInputChange('phoneNumber')}
            required
          />
          
          <InputField
            label="Email address"
            placeholder="Marry Doe"
            type="email"
            value={formData.email}
            onChange={handleInputChange('email')}
            required
          />
          
          <InputField
            label="Password"
            placeholder="Marry Doe"
            type="password"
            value={formData.password}
            onChange={handleInputChange('password')}
            required
          />
          
          <InputField
            label="Company name"
            placeholder="Marry Doe"
            value={formData.companyName}
            onChange={handleInputChange('companyName')}
          />
          
          <div className={styles.radioGroup}>
            <label className={styles.radioLabel}>Are you an Agency? *</label>
            <div className={styles.radioOptions}>
              <label className={styles.radioOption}>
                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={formData.isAgency === 'yes'}
                  onChange={() => handleAgencyChange('yes')}
                  className={styles.radioInput}
                />
                <span className={styles.radioText}>Yes</span>
              </label>
              <label className={styles.radioOption}>
                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={formData.isAgency === 'no'}
                  onChange={() => handleAgencyChange('no')}
                  className={styles.radioInput}
                />
                <span className={styles.radioText}>No</span>
              </label>
            </div>
          </div>
          
          <div className={styles.buttonContainer}>
            <Button onClick={handleCreateAccount} variant="primary">
              Create Account
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignupPage;
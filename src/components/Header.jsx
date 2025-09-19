import React from 'react';
import { FiArrowLeft } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import styles from './Header.module.css';

const Header = ({ title }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <header className={styles.header}>
      <button className={styles.backButton} onClick={handleBack}>
        <FiArrowLeft size={24} />
      </button>
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.spacer}></div>
    </header>
  );
};

export default Header;
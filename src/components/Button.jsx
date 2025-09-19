import React from 'react';
import styles from './Button.module.css';

const Button = ({ children, onClick, variant = 'primary', type = 'button', ...props }) => {
  const buttonClass = variant === 'primary' ? styles.primary : styles.secondary;
  
  return (
    <button
      type={type}
      className={`${styles.button} ${buttonClass}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
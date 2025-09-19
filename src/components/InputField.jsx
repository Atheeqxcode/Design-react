import React from 'react';
import styles from './InputField.module.css';

const InputField = ({ 
  label, 
  placeholder, 
  type = 'text', 
  value, 
  onChange, 
  required = false,
  ...props 
}) => {
  return (
    <div className={styles.inputContainer}>
      {label && (
        <label className={styles.label}>
          {label}{required && ' *'}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={styles.input}
        {...props}
      />
    </div>
  );
};

export default InputField;
import React from 'react';
import Header from '../components/Header';
import styles from './ProfilePage.module.css';

const ProfilePage = () => {
  return (
    <div className={styles.container}>
      <Header title="Account Settings" />
      
      <div className={styles.content}>
        <div className={styles.profileCard}>
          <div className={styles.avatarContainer}>
            <img
              src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
              alt="Profile"
              className={styles.avatar}
            />
          </div>
          
          <div className={styles.userInfo}>
            <h2 className={styles.userName}>Marry Doe</h2>
            <p className={styles.userEmail}>Marry@Gmail.com</p>
          </div>
        </div>
        
        <div className={styles.descriptionSection}>
          <div className={styles.descriptionText}>
            Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam Voluptua. At Vero Eos Et Accusam Et Justo Duo Dolores Et Ea Rebum. Stet Clita Kasd Gubergren, No Sea Takimata Sanctus Est Lorem Ipsum Dolor Sit Amet. Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit, Sed Do Eiusmod Tempor Incididunt Ut Labore Et Dolore Magna Aliqua.
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
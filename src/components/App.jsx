import React from 'react';
import Header from './Header';
import Content from './Content';
import Footer from './Footer';
import Dashboard from './Dashboard';
import UserDetail from './UserDetail';
import styles from '../styles/App.module.css';

function App() {
  return (
    <div className={styles.app}>
      <Header title="User Directory" />
      <Content>
        <Dashboard />
        <UserDetail />
      </Content>
      <Footer />
    </div>
  );
}

export default App;

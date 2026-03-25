import React, { useState } from 'react';
import styles from '../styles/UserDetail.module.css';

function UserDetail() {
  const [name, setName] = useState('');

  return (
    <section className={styles.userDetail}>
      <h2>User Details</h2>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={e => setName(e.target.value)}
        className={styles.input}
      />
      {name && <p>Hello, {name}!</p>}
    </section>
  );
}

export default UserDetail;

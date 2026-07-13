import React, {useState} from 'react';
import {login} from '../api';

export default function LoginForm() {
  const [status, setStatus] = useState('Dummy fixture: not submitted');

  async function handleSubmit(event) {
    event.preventDefault();
    const result = await login({username: 'placeholder-user', password: 'placeholder-password-not-a-secret'});
    setStatus(result.fixture);
  }

  return (
    <form onSubmit={handleSubmit}>
      <p>Dummy fixture login form; do not enter real credentials.</p>
      <button type="submit">Use placeholder login</button>
      <output>{status}</output>
    </form>
  );
}

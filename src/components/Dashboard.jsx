import React, {useEffect, useState} from 'react';
import {getUser} from '../api';

export default function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    getUser('placeholder-user-id').then(setUser);
  }, []);

  return <section aria-label="Dummy dashboard">{user ? user.displayName : 'Loading placeholder user…'}</section>;
}

import React, {useEffect, useState} from 'react';
import {getNotifications} from '../api';

export default function SettingsPanel() {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    getNotifications().then(setSettings);
  }, []);

  return <section aria-label="Dummy settings">{settings ? settings.note : 'Loading placeholder settings…'}</section>;
}

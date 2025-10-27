import React, { useState } from 'react';
import EntityList from './components/EntityList';

export default function App() {
  const [tab, setTab] = useState('Apps');

  return (
    <div className="app-root" dir="rtl">
      <header>
        <h1>Khamsat Dashboard</h1>
        <div className="tabs">
          <button className={tab === 'Apps' ? 'active' : ''} onClick={() => setTab('Apps')}>التطبيقات</button>
          <button className={tab === 'Websites' ? 'active' : ''} onClick={() => setTab('Websites')}>المواقع</button>
        </div>
      </header>

      <main>
        <EntityList collectionName={tab} />
      </main>

      <footer>
        <small>Connected to Firebase project: shrohat-1f2a1</small>
      </footer>
    </div>
  );
}

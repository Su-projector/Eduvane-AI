import React, { useState, useEffect } from 'react';
import { Layout } from './Layout';
import { HistoryItem } from '../types';
import { getHistory } from '../services/persistenceService';
import { Workspace } from './Workspace';

interface MainAppProps {
  isGuest: boolean;
  onSignOut: () => void;
}

export const MainApp: React.FC<MainAppProps> = ({ isGuest, onSignOut }) => {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    if (!isGuest) {
      setHistory(getHistory());
    } else {
      setHistory([]);
    }
  }, [isGuest]); 

  return (
    <Layout 
      headerAction={
        <div className="flex items-center gap-4">
           <button onClick={onSignOut} className="text-brand-muted hover:text-white transition-colors">
             {isGuest ? 'Exit Guest Mode' : 'Sign Out'}
           </button>
        </div>
      }
    >
      <Workspace 
        isGuest={isGuest} 
        onSignOut={onSignOut} 
        history={history}
      />
    </Layout>
  );
};
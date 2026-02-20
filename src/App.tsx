
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import Live from '@/pages/Live';
import Leagues from '@/pages/Leagues';
import News from '@/pages/News';
import Videos from '@/pages/Videos';
import MatchDetail from '@/pages/MatchDetail';
import Advertise from '@/pages/Advertise';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ao-vivo" element={<Live />} />
          <Route path="/ligas" element={<Leagues />} />
          <Route path="/noticias" element={<News />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/partida/:id" element={<MatchDetail />} />
          <Route path="/anuncie" element={<Advertise />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;

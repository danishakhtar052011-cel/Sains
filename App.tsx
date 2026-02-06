
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Categories from './pages/Categories';
import AILab from './pages/AILab';
import Quiz from './pages/Quiz';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/ai-lab" element={<AILab />} />
          <Route path="/quiz" element={<Quiz />} />
          {/* Add a generic category detail route logic if needed, but for now we link to the general exploration */}
          <Route path="/categories/:id" element={<AILab />} /> 
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;

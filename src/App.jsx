import { BrowserRouter as Router } from 'react-router-dom';
import { useContext } from 'react';
import './App.css';
import Header from './layout/1header/Header';
import Aside from './layout/2aside/Aside';
import Navigator from './layout/3navigator/Navigator';
import Footer from './layout/4footer/Footer';
import { AuthContext } from './components/context/AuthContext'; // ✅ добавлено

function App() {
  const { isAuthenticated } = useContext(AuthContext); // ✅ добавлено

  return (
    <Router>
      <div className="grid">
        <div className="grid1">
          <Header />
        </div>
        <div className="grid2">
          <Aside />
        </div>
        <div className="grid3">
          {/* ключ заставляет Navigator перерисоваться при смене авторизации */}
          <Navigator key={isAuthenticated ? "auth" : "guest"} />
        </div>
        <div className="grid4">
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;



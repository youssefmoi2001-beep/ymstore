import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import OrderForm from './pages/OrderForm';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

// Thème Noir & Or & Gris
const theme = {
  colors: {
    black: '#090909',
    darkGrey: '#2d2d2d',
    mediumGrey: '#404040',
    lightGrey: '#808080',
    gold: '#c5a47e',
    goldLight: '#d4b594',
    goldDark: '#a88967',
    white: '#ffffff',
    text: '#FFD700'
  },
  shadows: {
    small: '0 2px 10px rgba(0,0,0,0.3)',
    medium: '0 4px 20px rgba(0,0,0,0.4)',
    gold: '0 2px 10px rgba(197, 164, 126, 0.3)'
  },
  transitions: {
    default: 'all 0.3s ease'
  }
};

// Styles globaux
const globalStyles = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background-color: ${theme.colors.black};
    color: ${theme.colors.text};
    line-height: 1.6;
  }
  
  button {
    font-family: inherit;
  }
`;

// Injecter les styles globaux
const style = document.createElement('style');
style.textContent = globalStyles;
document.head.appendChild(style);

function App() {
  return (
    <Router>
      <div>
        {/* Header avec style Noir & Or */}
        <header style={{
          backgroundColor: theme.colors.darkGrey,
          color: theme.colors.white,
          padding: '20px 40px',
          boxShadow: theme.shadows.medium,
          borderBottom: `3px solid ${theme.colors.gold}`,
          position: 'sticky',
          top: 0,
          zIndex: 1000
        }}>
          <div style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <Link to="/" style={{
              color: theme.colors.gold,
              textDecoration: 'none',
              fontSize: '28px',
              fontWeight: 'bold',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              transition: theme.transitions.default
            }}
              onMouseEnter={e => e.target.style.color = theme.colors.goldLight}
              onMouseLeave={e => e.target.style.color = theme.colors.gold}
            >
              YMstore
            </Link>

            <nav style={{
              display: 'flex',
              gap: '30px'
            }}>
              <Link to="/" style={{
                color: theme.colors.white,
                textDecoration: 'none',
                padding: '8px 16px',
                borderRadius: '4px',
                transition: theme.transitions.default,
                border: `1px solid transparent`
              }}
                onMouseEnter={e => {
                  e.target.style.color = theme.colors.gold;
                  e.target.style.border = `1px solid ${theme.colors.gold}`;
                }}
                onMouseLeave={e => {
                  e.target.style.color = theme.colors.white;
                  e.target.style.border = '1px solid transparent';
                }}
              >
                Accueil
              </Link>
              <Link to="/admin" style={{
                color: theme.colors.white,
                textDecoration: 'none',
                padding: '8px 16px',
                borderRadius: '4px',
                transition: theme.transitions.default,
                border: `1px solid transparent`
              }}
                onMouseEnter={e => {
                  e.target.style.color = theme.colors.gold;
                  e.target.style.border = `1px solid ${theme.colors.gold}`;
                }}
                onMouseLeave={e => {
                  e.target.style.color = theme.colors.white;
                  e.target.style.border = '1px solid transparent';
                }}
              >
                Admin
              </Link>
            </nav>
          </div>
        </header>

        {/* Contenu principal */}
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '40px 20px',
          minHeight: 'calc(100vh - 160px)'
        }}>
          <Routes>
            <Route path="/" element={<Home theme={theme} />} />
            <Route path="/product/:id" element={<ProductDetail theme={theme} />} />
            <Route path="/order/:productId" element={<OrderForm theme={theme} />} />
            <Route path="/admin" element={<AdminLogin theme={theme} />} />
            <Route path="/admin/dashboard" element={<AdminDashboard theme={theme} />} />
          </Routes>
        </div>

        {/* Footer */}
        <footer style={{
          backgroundColor: theme.colors.darkGrey,
          color: theme.colors.lightGrey,
          textAlign: 'center',
          padding: '20px',
          borderTop: `1px solid ${theme.colors.gold}`,
          fontSize: '14px',
          height: '200px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <ul>
            <li><Link to="/" style={{ color: theme.colors.lightGrey, textDecoration: 'none' }}>Accueil</Link></li>
            <li><Link to="/admin" style={{ color: theme.colors.lightGrey, textDecoration: 'none' }}>Admin</Link></li>
            <li><a href="https://www.facebook.com/share/1G81vAKF9R/" target="_blank" rel="noopener noreferrer" style={{ color: theme.colors.lightGrey, textDecoration: 'none' }}>Facebook</a></li>
            <li><a href="https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=1xsasqf" target="_blank" rel="noopener noreferrer" style={{ color: theme.colors.lightGrey, textDecoration: 'none' }}>Instagram</a></li>
          </ul>
          <p>© 2026 YMstore - Tous droits réservés</p>
          <p style={{ marginTop: '10px', color: theme.colors.gold }}>Élégance et qualité</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
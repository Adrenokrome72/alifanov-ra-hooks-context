import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import DataComponent from './components/DataComponent';
import ErrorComponent from './components/ErrorComponent';
import LoadingComponent from './components/LoadingComponent';
import UserPage from './components/UserPage';

export default function App() {
  return (
    <BrowserRouter>
      <nav style={navStyles}>
        <Link to="/" style={linkStyles}>Главная</Link>
        <Link to="/use-json-fetch" style={linkStyles}>Хук useJsonFetch</Link>
        <Link to="/user-details" style={linkStyles}>Детали пользователя</Link>
      </nav>

      <Routes>
        <Route path="/use-json-fetch" element={
          <div style={containerStyles}>
            <h1>Кастомный хук: useJsonFetch</h1>
            <div className="hook-components">
              <DataComponent />
              <ErrorComponent />
              <LoadingComponent />
            </div>
          </div>
        } />
        <Route path="/user-details" element={
          <div className="user-details-container" style={containerStyles}>
            <h1>Детали пользователя с useEffect</h1>
            <UserPage />
          </div>
        } />
        <Route path="/" element={
          <div style={homeStyles}>
            <h1>Задание по React Hooks</h1>
            <p>Выберите задание для просмотра:</p>
            <div style={buttonContainer}>
              <Link to="/use-json-fetch" style={buttonStyle}>Хук useJsonFetch</Link>
              <Link to="/user-details" style={buttonStyle}>Детали пользователя</Link>
            </div>
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
}

// Стили
const navStyles = {
  backgroundColor: '#2c3e50',
  padding: '15px',
  marginBottom: '20px',
  display: 'flex',
  justifyContent: 'center',
  gap: '20px'
};

const linkStyles = {
  textDecoration: 'none',
  color: '#ecf0f1',
  fontWeight: 'bold',
  padding: '10px 20px',
  borderRadius: '4px',
  transition: 'background-color 0.3s'
};

const containerStyles = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '20px'
};

const homeStyles = {
  textAlign: 'center',
  padding: '40px 20px',
  maxWidth: '800px',
  margin: '0 auto'
};

const buttonContainer = {
  display: 'flex',
  justifyContent: 'center',
  gap: '20px',
  marginTop: '30px',
  flexWrap: 'wrap'
};

const buttonStyle = {
  textDecoration: 'none',
  backgroundColor: '#3498db',
  color: 'white',
  padding: '15px 30px',
  borderRadius: '4px',
  fontWeight: 'bold',
  fontSize: '16px',
  transition: 'background-color 0.3s',
  boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
};
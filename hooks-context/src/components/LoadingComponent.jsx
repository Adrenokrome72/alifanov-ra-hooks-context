import useJsonFetch from '../hooks/useJsonFetch';
import { useState, useEffect } from 'react';

export default function LoadingComponent() {
  const url = 'http://localhost:7171/loading';
  const [data, loading, error] = useJsonFetch(url);
  const [timer, setTimer] = useState(5);
  
  useEffect(() => {
    if (loading) {
      const interval = setInterval(() => {
        setTimer(prev => prev > 0 ? prev - 1 : 0);
      }, 1000);
      
      return () => clearInterval(interval);
    } else {
      setTimer(5);
    }
  }, [loading]);
  
  return (
    <div className="hook-card">
      <div className="card-header">Запрос с задержкой</div>
      <div className="card-url">Endpoint: {url}</div>
      <div className={`card-body ${loading ? 'loading-state' : 'data-state'}`}>
        {loading ? (
          <>
            <div className="status-indicator">
              <div className="spinner"></div>
              <div className="status-label">Отложенный ответ (5с)</div>
            </div>
            <div className="timer-container">
              <div className="timer pulse">{timer}</div>
              <div>секунд осталось</div>
            </div>
          </>
        ) : (
          <>
            <div className="status-indicator">
              <div className="status-label">Ответ получен!</div>
            </div>
            {error ? (
              <div className="status-value">Ошибка: {error}</div>
            ) : (
              <div className="status-value">Данные успешно загружены</div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
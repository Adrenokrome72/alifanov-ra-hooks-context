import useJsonFetch from '../hooks/useJsonFetch';

export default function ErrorComponent() {
  const url = 'http://localhost:7171/error';
  const [data, loading, error] = useJsonFetch(url);
  
  return (
    <div className="hook-card">
      <div className="card-header">Запрос с ошибкой</div>
      <div className="card-url">Endpoint: {url}</div>
      <div className={`card-body ${loading ? 'loading-state' : 'error-state'}`}>
        {loading ? (
          <div className="status-indicator">
            <div className="spinner"></div>
            <div className="status-label">Загрузка...</div>
          </div>
        ) : (
          <>
            <div className="status-indicator">
              <div className="status-label">Ожидаемая ошибка получена:</div>
            </div>
            <div className="status-value">{error}</div>
          </>
        )}
      </div>
    </div>
  );
}
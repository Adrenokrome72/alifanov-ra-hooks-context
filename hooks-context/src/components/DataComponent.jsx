import useJsonFetch from '../hooks/useJsonFetch';

export default function DataComponent() {
  const url = 'http://localhost:7171/data';
  const [data, loading, error] = useJsonFetch(url);
  
  return (
    <div className="hook-card">
      <div className="card-header">Запрос данных</div>
      <div className="card-url">Endpoint: {url}</div>
      <div className={`card-body ${loading ? 'loading-state' : error ? 'error-state' : 'data-state'}`}>
        {loading ? (
          <div className="status-indicator">
            <div className="spinner"></div>
            <div className="status-label">Загрузка данных...</div>
          </div>
        ) : error ? (
          <>
            <div className="status-indicator">
              <div className="status-label">Произошла ошибка:</div>
            </div>
            <div className="status-value">{error}</div>
          </>
        ) : (
          <>
            <div className="status-indicator">
              <div className="status-label">Данные успешно получены!</div>
            </div>
            {data && (
              <div>
                <div className="status-label">Ответ:</div>
                <pre>{JSON.stringify(data, null, 2)}</pre>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
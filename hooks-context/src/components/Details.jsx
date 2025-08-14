import { useEffect, useState } from 'react';

export default function Details({ info }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (info) {
      setLoading(true);
      fetch(`https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/${info.id}.json`)
        .then(response => response.json())
        .then(data => {
          setDetails(data);
          setLoading(false);
        });
    }
  }, [info?.id]);

  if (!info) {
    return (
      <div className="user-details">
        <div className="no-selection">← Выберите пользователя</div>
      </div>
    );
  }

  return (
    <div className="user-details">
      {loading ? (
        <div className="loading-details">Загрузка деталей пользователя...</div>
      ) : details && (
        <>
          <img 
            src={details.avatar} 
            alt={details.name} 
            className="user-avatar" 
          />
          <div className="user-info">
            <p>
              <span className="info-label">Имя:</span>
              <span className="info-value">{details.name}</span>
            </p>
            <p>
              <span className="info-label">Город:</span>
              <span className="info-value">{details.details.city}</span>
            </p>
            <p>
              <span className="info-label">Компания:</span>
              <span className="info-value">{details.details.company}</span>
            </p>
            <p>
              <span className="info-label">Должность:</span>
              <span className="info-value">{details.details.position}</span>
            </p>
          </div>
        </>
      )}
    </div>
  );
}
import { useEffect, useState } from 'react';

export default function ServerStatus() {
  const [status, setStatus] = useState('Проверка подключения...');

  useEffect(() => {
    fetch('/api/status/ping')
      .then(res => {
        if (res.ok) {
          setStatus('✅ Сервер подключён');
        } else {
          setStatus('⚠️ Сервер не отвечает');
        }
      })
      .catch(() => setStatus('❌ Сервер недоступен'));
  }, []);

  return (
    <div style={{ padding: '1rem', fontWeight: 'bold', color: '#444' }}>
      {status}
    </div>
  );
}

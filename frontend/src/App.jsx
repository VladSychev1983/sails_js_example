import { useEffect, useState } from 'react';
import './App.css';

export default function App() {
  const [text, setText] = useState('');
  const [words, setWords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function loadWords() {
    const res = await fetch('/api/words');
    if (!res.ok) {
      throw new Error('Не удалось загрузить список слов');
    }
    const data = await res.json();
    setWords(data);
  }

useEffect(() => {
    let ignore = false;

    async function fetchInitialWords() {
      try {
        const res = await fetch('/api/words');
        if (!res.ok) {
          throw new Error('Не удалось загрузить список слов');
        }
        const data = await res.json();
        if (!ignore) {
          setWords(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      }
    }

    fetchInitialWords();

    return () => {
      ignore = true;
    };
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/words', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: trimmed }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || 'Ошибка при сохранении');
      }
      setText('');
      await loadWords();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    setError('');
    try {
      const res = await fetch(`/api/words/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        throw new Error('Ошибка при удалении');
      }
      await loadWords();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="container">
      <h1>Словарь</h1>

      <form className="word-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Введите слово..."
          maxLength={100}
        />
        <button type="submit" disabled={loading || !text.trim()}>
          {loading ? 'Сохранение...' : 'Добавить'}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      <ul className="word-list">
        {words.map((item) => (
          <li key={item.id} className="word-item">
            <span>{item.text}</span>
            <button
              type="button"
              className="delete-btn"
              onClick={() => handleDelete(item.id)}
            >
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}

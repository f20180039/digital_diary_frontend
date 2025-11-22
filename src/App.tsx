// client/src/App.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    // We point to our backend URL
    axios.get('http://localhost:5000/')
      .then(response => setMessage(response.data))
      .catch(error => console.error("Error connecting to server", error));
  }, []);

  return (
    <div>
      <h1>My Digital Diary</h1>
      <p>Backend Status: {message}</p>
    </div>
  );
}

export default App;
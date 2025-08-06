import React, { useState } from 'react';
import axios from 'axios';

export default function SmsSender() {
  const [number, setNumber] = useState('');
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState('');

  const sendSms = async () => {
    setLoading(true);
    setFeedback('');
    try {
      const response = await axios.post('http://localhost:9001/api/sms', {
        number,
        text,
      });
      console.log('SMS Response:', response.data);
      setFeedback(response.data);
    } catch (error) {
      console.error('Error sending SMS:', error.response?.data || error.message);
      setFeedback('❌ Failed to send SMS');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '2rem auto', padding: '1rem', border: '1px solid #ccc', borderRadius: 8 }}>
      <h3>Send SMS</h3>
      <input
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        placeholder="Enter phone number (e.g. +2126XXXXXXX)"
        style={{ width: '100%', padding: '8px', marginBottom: '1rem' }}
      />
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter your message"
        style={{ width: '100%', padding: '8px', marginBottom: '1rem', height: 100 }}
      />
      <button onClick={sendSms} disabled={loading || !number || !text} style={{ width: '100%', padding: '10px' }}>
        {loading ? 'Sending...' : 'Send SMS'}
      </button>
      {feedback && <p style={{ marginTop: '1rem' }}>{feedback}</p>}
    </div>
  );
}

import React, { useState } from 'react';
import './ClickEvent.css'; // Import CSS file for styling

function ClickEvent() {
  const [message, setMessage] = useState('');

  const handleClick = () => {
    setMessage('Button clicked!');
    // Alternatively, use alert:
    // alert('Button clicked!');
  };

  return (
    <div className="container">
      <button className="click-button" onClick={handleClick}>
        Click Me
      </button>
      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default ClickEvent;
import React, { useState } from 'react';
import './App.css';

function App() {
  const [color, setColor] = useState('#000000ff'); // Default color: BLACK

  const handleColorChange = (event) => {
    setColor(event.target.value);
  };

  return (
    <div className="App">
      <h1>REACT COLOR PICKER</h1>
      
      {/* Color Picker Input */}
      <input type="color" value={color} onChange={handleColorChange} />

       {/* Display current hex value */}
        <p>SELECT COLOR: <strong>{color}</strong></p>
        
      {/* Display current hex value */}
      {/* Box with dynamic background */}
      <div
        className="color-box"
        style={{ backgroundColor: color }}
      ></div>

   
    </div>
  );
}

export default App;


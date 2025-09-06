import React from 'react';

const PrimeFilter = () => {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between', // Move Filters to right
      padding: '10px',
      borderBottom: '1px solid #ddd',
      fontFamily: 'Arial, sans-serif'
    }}>
      {/* Left: Prime & Toggle */}
      <div style={{ display: 'flex', alignItems: 'center' }}>
        {/* Prime Label */}
        <div style={{
          color: '#007185',
          fontSize: '14px',
          display: 'flex',
          alignItems: 'center'
        }}>
          <span style={{ color: '#f90', fontSize: '18px', marginRight: '3px' }}>✔</span>
          <span style={{ color: '#007185', fontWeight: 500 }}>prime</span>
        </div>

        {/* Toggle Button */}
        <div style={{
          marginLeft: '8px',
          width: '34px',
          height: '20px',
          backgroundColor: '#fff',
          border: '1px solid #007185',
          borderRadius: '15px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          padding: '2px',
          boxSizing: 'border-box',
          cursor: 'pointer'
        }}>
          <div style={{
            width: '14px',
            height: '14px',
            backgroundColor: '#007185',
            borderRadius: '50%'
          }}></div>
        </div>
      </div>

      {/* Right: Filters Dropdown */}
      <div style={{
        color: '#007185',
        fontSize: '14px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center'
      }}>
        Filters
        <span style={{
          marginLeft: '3px',
          transform: 'scaleY(0.6)'
        }}>▼</span>
      </div>
    </div>
  );
};

export default PrimeFilter;

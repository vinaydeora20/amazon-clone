import React from "react";

const Footer = () => {
  return (
    <div style={{
      backgroundColor: 'rgb(40,49,62)',
      padding: '16px 0',
      textAlign: 'center',
      fontFamily: '"Amazon Ember", Arial, sans-serif',
      fontSize: '11px',
      color: '#000',
      borderTop: '1px solid #ddd',
      lineHeight: '1.5',
      width: '100%',
      marginTop: '20px'
    }}>
      <div style={{ marginBottom: '8px' }}>
        <span style={{ 
          marginRight: '18px', 
          cursor: 'pointer',
       color: '#fff'
        }}>English</span>
        <span style={{ 
          marginRight: '18px', 
          cursor: 'pointer',
      color: '#fff'
        }}>Switch Accounts</span>
        <span style={{ 
          cursor: 'pointer',
          color: '#fff'
        }}>Sign Out</span>
      </div>
      
      <div style={{ marginBottom: '8px' }}>
        <span style={{ 
          marginRight: '18px', 
          cursor: 'pointer',
         color: '#fff'
        }}>Conditions of Use</span>
        <span style={{ 
          marginRight: '18px', 
          cursor: 'pointer',
      color: '#fff'
        }}>Privacy Notice</span>
        <span style={{ 
          cursor: 'pointer',
         color: '#fff'
        }}>Interest-Based Ads</span>
      </div>
      
      <div style={{ color: '#767676' }}>
        © 1996-2025, Amazon.com, Inc. and its affiliates
      </div>
    </div>
  );
};

export default Footer;
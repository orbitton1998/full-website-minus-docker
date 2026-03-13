import React from 'react';
import Navbar from './Navbar';
import './Layout.css';

const Layout = ({ children, showNavbar = true }) => {
  return (
    <div className="layout">
      {showNavbar && <Navbar />}
      <main className="layout-content">
        {children}
      </main>
    </div>
  );
};

export default Layout;
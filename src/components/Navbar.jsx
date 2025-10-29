// src/components/Navbar.jsx
import React from 'react';

const Navbar = () => {
  return (
    <nav className="flex justify-between p-4 bg-gray-900 text-white fixed w-full z-10">
      <h1 className="text-xl font-bold">Rahul.dev</h1>
      <ul className="flex gap-6">
        <li><a href="#about">About</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;

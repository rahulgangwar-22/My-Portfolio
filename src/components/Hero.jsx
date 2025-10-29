// src/components/Hero.jsx
import React from 'react';

const Hero = () => {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <h1 className="text-5xl font-bold mb-3">Hi, I'm Rahul 👋</h1>
      <h2 className="text-2xl mb-5">Frontend Developer | React Enthusiast</h2>
      <a href="#projects" className="bg-blue-500 px-6 py-3 rounded-lg hover:bg-blue-600">
        View My Work
      </a>
    </section>
  );
};

export default Hero;

import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center p-4 md:p-6">
      <h1 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-blue-500">
        Calculadora de Tintas
      </h1>
      <p className="text-slate-400 mt-2 text-md">
        Introduce los colores y porcentajes. Luego, pesa un color para calcular el resto.
      </p>
    </header>
  );
};

export default Header;

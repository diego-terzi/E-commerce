import React from 'react';

function HeroSection() {
  return (
    <div className="hero bg-gray-200 p-10 flex justify-between items-center">
      <h1 className="text-3xl font-bold">Benvenuti nel nostro Store!</h1> {/* Spostiamo la scritta a sinistra */}
      <div className="flex gap-4">
        <button className="btn bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Sfoglia Catalogo
        </button>
        <button className="btn bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
          Vedi Offerte
        </button>
        <button className="btn bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
          Registrati
        </button>
      </div>
    </div>
  );
}

export default HeroSection;

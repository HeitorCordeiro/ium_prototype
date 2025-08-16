"use client";
import React from "react";
import { useAppContext } from "../context/AppContext";

const trails = [
  {
    id: "design",
    title: "Design de Interação",
    description: "Aprenda os fundamentos do Design de Interação...",
    progress: 30,
    level: "Iniciante",
  },
  {
    id: "python",
    title: "Python para Ciência de Dados",
    description: "Domine Pandas, NumPy e Matplotlib...",
    progress: 60,
    level: "Intermediário",
  },
  {
    id: "marketing",
    title: "Marketing Digital Essencial",
    description: "Aprenda SEO, Mídias Sociais e Email Marketing...",
    progress: 10,
    level: "Iniciante",
  },
];

const TrailHubView = () => {
  const { setView } = useAppContext();

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-white">Minhas Trilhas de Aprendizagem</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {trails.map((trail) => (
          <div key={trail.id} className="bg-gray-800 p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-bold text-white mb-2">{trail.title}</h3>
            <p className="text-gray-400 mb-4">{trail.description}</p>
            <div className="mb-4">
              <div className="h-2 bg-gray-700 rounded-full">
                <div
                  className="h-2 bg-red-600 rounded-full"
                  style={{ width: `${trail.progress}%` }}
                />
              </div>
              <p className="text-sm text-gray-400 mt-1">Nível: {trail.level}</p>
            </div>
            <button
              onClick={() => setView("trail")}
              className="w-full py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Continuar Trilha
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrailHubView;

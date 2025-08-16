"use client";
import React from "react";
import { useAppContext } from "../context/AppContext";

const modules = [
  {
    title: "Módulo 1: Fundamentos de UX",
    lessons: [
      { title: "O que é Design de Interação?", completed: true },
      { title: "Conceitos Fundamentais de Usabilidade", completed: false },
    ],
  },
  {
    title: "Módulo 2: Pesquisa com Usuário",
    lessons: [
      { title: "Como criar Personas e Jornadas", completed: false },
      { title: "Testes de Usabilidade: Guia Prático", completed: false },
    ],
  },
];

const TrailView = () => {
  const { setView } = useAppContext();

  return (
    <div>
      <button
        onClick={() => setView("home")}
        className="mb-4 px-4 py-2 bg-gray-700 text-white rounded-md"
      >
        &larr; Voltar
      </button>

      <h2 className="text-3xl font-bold mb-6 text-white">Trilha: Design de Interação</h2>

      {modules.map((mod, idx) => (
        <div key={idx} className="mb-6">
          <h3 className="text-xl font-semibold text-red-500 mb-3">{mod.title}</h3>
          <div className="space-y-3">
            {mod.lessons.map((lesson, i) => (
              <div
                key={i}
                className={`p-4 rounded-lg flex justify-between items-center ${
                  lesson.completed ? "bg-gray-700" : "bg-gray-800"
                }`}
              >
                <span className="text-white">{lesson.title}</span>
                {lesson.completed && <span className="text-green-400">✔</span>}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TrailView;

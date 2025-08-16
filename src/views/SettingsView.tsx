"use client";
import React, { useState } from "react";

const SettingsView = () => {
  const [username, setUsername] = useState("heitor_user");

  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">Configurações</h2>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <label className="block mb-2 font-medium">Nome de Usuário</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border p-2 w-full rounded-md mb-4"
        />
        <button className="px-4 py-2 bg-blue-500 text-white rounded-md">
          Salvar Alterações
        </button>
      </div>
    </div>
  );
};

export default SettingsView;

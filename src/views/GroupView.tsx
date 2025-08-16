"use client";
import React from "react";

const GroupView = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">Meus Grupos</h2>
      <p className="text-gray-600">
        Aqui você poderá visualizar e gerenciar os grupos de estudo ou projeto que participa.
      </p>
      <div className="mt-4 p-4 bg-white shadow rounded-lg">
        <h3 className="font-semibold text-lg">Grupo de UI/UX</h3>
        <p className="text-gray-500">5 membros • Última atividade há 2 dias</p>
      </div>
    </div>
  );
};

export default GroupView;

"use client";
import React from "react";
import EntertainmentLimit from "../features/EntertainmentLimit";

const EntertainmentView = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">Entretenimento</h2>
      <p className="text-gray-600 mb-6">
        Tire um tempo para relaxar! Mas lembre-se: há um limite diário de uso.
      </p>
      <EntertainmentLimit maxTime={10} />
    </div>
  );
};

export default EntertainmentView;

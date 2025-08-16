import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const ModeSwitch = () => {
  const { mode, setMode } = useAppContext();
  const [showModal, setShowModal] = useState(false);
  const [input, setInput] = useState("");

  const handleSwitch = () => {
    if (mode === 'foco') {
      setShowModal(true);
    } else {
      setMode('foco');
    }
  };

  const confirmSwitch = () => {
    if (input.trim().toLowerCase() === 'relaxar') {
      setMode('entretenimento');
      setShowModal(false);
      setInput('');
    }
  };

  const isFoco = mode === 'foco';

  return (
    <>
      <button
        onClick={handleSwitch}
        className={`px-4 py-2 rounded-full font-semibold text-white transition-all duration-300 shadow-md ${
          isFoco ? 'bg-green-500 hover:bg-green-600' : 'bg-purple-500 hover:bg-purple-600'
        }`}
      >
        Mudar para {isFoco ? 'Entretenimento' : 'Foco'}
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-sm text-center">
            <h3 className="text-xl font-bold mb-2">Confirmação Necessária</h3>
            <p className="text-gray-600 mb-4">Para entrar no modo de entretenimento, digite "relaxar" no campo abaixo.</p>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full p-2 border-2 border-gray-300 rounded-md mb-4 text-center focus:border-purple-500 focus:ring-purple-500"
              placeholder='relaxar'
            />
            <div className="flex gap-4">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2 bg-gray-200 rounded-md hover:bg-gray-300">
                Cancelar
              </button>
              <button
                disabled={input.trim().toLowerCase() !== 'relaxar'}
                onClick={confirmSwitch}
                className="flex-1 py-2 bg-purple-500 text-white rounded-md disabled:bg-purple-200 disabled:cursor-not-allowed hover:bg-purple-600"
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ModeSwitch;

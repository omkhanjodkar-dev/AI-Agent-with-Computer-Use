import { useState } from 'react';
import { invoke } from '@tauri-apps/api/core';
import './App.css';

function App() {
  const [response, setResponse] = useState('');

  const handleAction = async (action: string, params: any) => {
    try {
      const res: string = await invoke(action, params);
      setResponse(res);
    } catch (error) {
      setResponse(String(error));
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-4">
      <h1 className="text-4xl font-bold mb-4">Desktop AI Agent</h1>
      
      <div className="w-full max-w-4xl bg-gray-800 rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-4">Controls</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            onClick={() => handleAction('move_mouse', { x: 100, y: 100 })}
          >
            Move Mouse to (100, 100)
          </button>
          <button
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
            onClick={() => handleAction('press_key', { key: "a" })}
          >
            Press 'a' Key
          </button>
          <button
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded col-span-1 md:col-span-2"
            onClick={() => handleAction('run_demo_notepad', {})}
          >
            Run Notepad Demo
          </button>
        </div>
        
        <div className="mt-6">
          <h3 className="text-xl font-semibold">Agent Response:</h3>
          <pre className="bg-gray-700 p-4 rounded mt-2 overflow-auto">
            <code>{response || 'No action taken yet.'}</code>
          </pre>
        </div>
      </div>

      <div className="w-full max-w-4xl bg-gray-800 rounded-lg p-6 mt-6">
        <h2 className="text-2xl font-semibold mb-4">Activity Log</h2>
        <div className="h-64 bg-gray-700 rounded p-2 overflow-y-auto">
          {/* Log entries will go here */}
          <p className="text-gray-400">No activity to show.</p>
        </div>
      </div>
    </div>
  );
}

export default App;
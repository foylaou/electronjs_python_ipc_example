import { useState } from 'react';

export default function SimpleIpcExample() {
  const [chatResponse, setChatResponse] = useState<string>('No chat response yet.');
  const [infoResponse, setInfoResponse] = useState<string>('No info response yet.');
  const [chatInput, setChatInput] = useState<string>('Hello Python!');

  const handleChat = async () => {
    try {
      const response = await window.agent.chat(chatInput);
      if (response.success) {
        setChatResponse(`Chat Success: ${response.message}`);
      } else {
        setChatResponse(`Chat Error: ${response.error}`);
      }
    } catch (error: any) {
      setChatResponse(`Chat IPC Error: ${error.message}`);
    }
  };

  const handleGetInfo = async () => {
    try {
      const response = await window.agent.agentInfo();
      if (response.success) {
        setInfoResponse(`Info Success: ${JSON.stringify(response.info, null, 2)}`);
      } else {
        setInfoResponse(`Info Error: ${response.error}`);
      }
    } catch (error: any) {
      setInfoResponse(`Info IPC Error: ${error.message}`);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-800 text-white p-4">
      <h1 className="text-3xl font-bold mb-6">Electron-Python IPC Example</h1>

      <div className="bg-gray-700 p-6 rounded-lg shadow-lg w-full max-w-md mb-6">
        <h2 className="text-xl font-semibold mb-4">Chat with Python Backend</h2>
        <input
          type="text"
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          className="w-full p-2 mb-4 rounded bg-gray-900 text-white border border-gray-600 focus:outline-none focus:border-blue-500"
          placeholder="Type your message"
        />
        <button
          onClick={handleChat}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition duration-200"
        >
          Send Message to Python
        </button>
        <pre className="mt-4 p-3 bg-gray-900 rounded text-sm overflow-auto max-h-40">{chatResponse}</pre>
      </div>

      <div className="bg-gray-700 p-6 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Get Agent Information</h2>
        <button
          onClick={handleGetInfo}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded transition duration-200"
        >
          Get Agent Info
        </button>
        <pre className="mt-4 p-3 bg-gray-900 rounded text-sm overflow-auto max-h-40">{infoResponse}</pre>
      </div>
    </div>
  );
}

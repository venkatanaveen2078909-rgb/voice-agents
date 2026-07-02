import { useState } from "react";
import VoiceAssistant from "./VoiceAssistant.jsx";
import LiveAudioCall from "./LiveAudioCall.jsx";
import { ErrorBoundary } from "../ErrorBoundary.jsx";
import { Phone } from "lucide-react";

function ChatWindow() {
  const [isLiveCallOpen, setIsLiveCallOpen] = useState(false);

  return (
    <main className="flex-1 min-h-screen bg-slate-950 text-white p-6 relative">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">FinAssist AI Chat</h1>
        <button 
          onClick={() => setIsLiveCallOpen(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition shadow-lg shadow-blue-900/20"
        >
          <Phone className="w-4 h-4" />
          Start Live Call
        </button>
      </div>

      <VoiceAssistant />

      {isLiveCallOpen && (
        <ErrorBoundary>
          <LiveAudioCall onClose={() => setIsLiveCallOpen(false)} />
        </ErrorBoundary>
      )}
    </main>
  );
}

export default ChatWindow;
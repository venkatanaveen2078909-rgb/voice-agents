import { useEffect, useRef, useState } from "react";
import Vapi from "@vapi-ai/web";
import { Mic, MicOff, PhoneOff, Volume2, Loader2 } from "lucide-react";

// Your Vapi Public API Key
const VAPI_PUBLIC_KEY = "0110c376-065e-4fbb-ae05-c20892377d4a";
const VAPI_ASSISTANT_ID = "8f92bdb9-d62a-4608-af5d-cd85cb58363c";

function LiveAudioCall({ onClose }) {
  const vapiRef = useRef(null);
  const [callStatus, setCallStatus] = useState("idle"); // idle | connecting | active | ending
  const [isMuted, setIsMuted] = useState(false);
  const [agentSpeaking, setAgentSpeaking] = useState(false);
  const [userSpeaking, setUserSpeaking] = useState(false);
  const [statusMsg, setStatusMsg] = useState("Ready to call");
  const [error, setError] = useState(null);
  const [assistantId] = useState(VAPI_ASSISTANT_ID);

  useEffect(() => {
    // Handle both default export and named export formats from the SDK
    const VapiClient = Vapi.default || Vapi;
    const vapi = new VapiClient(VAPI_PUBLIC_KEY);
    vapiRef.current = vapi;

    vapi.on("call-start", () => {
      setCallStatus("active");
      setStatusMsg("Connected — speak now");
    });

    vapi.on("call-end", () => {
      setCallStatus("idle");
      setStatusMsg("Call ended");
      setTimeout(() => onClose(), 1200);
    });

    vapi.on("speech-start", () => setAgentSpeaking(true));
    vapi.on("speech-end", () => setAgentSpeaking(false));

    vapi.on("volume-level", (vol) => {
      setUserSpeaking(vol > 0.02);
    });

    vapi.on("error", (err) => {
      setError(err?.message || "An error occurred.");
      setCallStatus("idle");
      setStatusMsg("Error — try again");
    });

    return () => {
      vapi.stop();
    };
  }, [onClose]);

  const startCall = async () => {
    setError(null);
    setCallStatus("connecting");
    setStatusMsg("Connecting...");
    try {
      await vapiRef.current.start(assistantId.trim());
    } catch (err) {
      setError(err?.message || "Failed to start call. Check your Assistant ID.");
      setCallStatus("idle");
      setStatusMsg("Ready to call");
    }
  };

  const endCall = () => {
    setCallStatus("ending");
    setStatusMsg("Ending call...");
    vapiRef.current?.stop();
  };

  const toggleMute = () => {
    if (vapiRef.current) {
      vapiRef.current.setMuted(!isMuted);
      setIsMuted((prev) => !prev);
    }
  };

  const isCallActive = callStatus === "active" || callStatus === "connecting" || callStatus === "ending";

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 backdrop-blur-2xl">

      {/* Ambient background glow */}
      <div
        className="absolute rounded-full blur-[140px] opacity-25 transition-all duration-1000 pointer-events-none"
        style={{
          width: "28rem",
          height: "28rem",
          background: agentSpeaking
            ? "radial-gradient(circle, #3b82f6, #6366f1)"
            : userSpeaking
            ? "radial-gradient(circle, #22c55e, #10b981)"
            : "radial-gradient(circle, #4338ca, #1e1b4b)",
          transform: agentSpeaking ? "scale(1.3)" : userSpeaking ? "scale(1.15)" : "scale(1)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center w-full max-w-sm px-6">

        {/* Avatar Orb */}
        <div className="relative mb-10 flex items-center justify-center">
          {agentSpeaking && (
            <>
              <div className="absolute w-44 h-44 rounded-full bg-blue-500/15 animate-ping" />
              <div className="absolute w-60 h-60 rounded-full bg-blue-400/10 animate-ping" style={{ animationDelay: "0.3s" }} />
            </>
          )}
          {userSpeaking && !agentSpeaking && (
            <div className="absolute w-44 h-44 rounded-full bg-green-500/15 animate-ping" />
          )}

          <div
            className="w-36 h-36 rounded-full flex items-center justify-center shadow-2xl border-2 transition-all duration-500"
            style={{
              background: agentSpeaking
                ? "linear-gradient(135deg, #2563eb, #4f46e5)"
                : userSpeaking
                ? "linear-gradient(135deg, #16a34a, #059669)"
                : "linear-gradient(135deg, #334155, #1e293b)",
              borderColor: agentSpeaking
                ? "rgba(96,165,250,0.5)"
                : userSpeaking
                ? "rgba(74,222,128,0.5)"
                : "rgba(71,85,105,0.5)",
              boxShadow: agentSpeaking
                ? "0 0 40px rgba(59,130,246,0.3)"
                : userSpeaking
                ? "0 0 40px rgba(34,197,94,0.3)"
                : "none",
            }}
          >
            {callStatus === "connecting" || callStatus === "ending" ? (
              <Loader2 className="w-14 h-14 text-white animate-spin" />
            ) : agentSpeaking ? (
              <Volume2 className="w-14 h-14 text-white" />
            ) : (
              <Mic className="w-14 h-14 text-white opacity-80" />
            )}
          </div>
        </div>

        {/* Title & Status */}
        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">FinAssist AI</h2>
        <p
          className="text-base font-medium mb-6 transition-colors duration-300"
          style={{
            color: agentSpeaking && callStatus === "active"
              ? "#60a5fa"
              : userSpeaking && callStatus === "active"
              ? "#4ade80"
              : "#94a3b8",
          }}
        >
          {callStatus === "active" && agentSpeaking
            ? "Agent speaking..."
            : callStatus === "active" && userSpeaking
            ? "Listening to you..."
            : statusMsg}
        </p>

        {/* Error */}
        {error && (
          <div className="bg-red-500/20 border border-red-500/40 text-red-300 text-sm rounded-xl px-4 py-3 mb-5 text-center w-full">
            ⚠️ {error}
          </div>
        )}




        {/* Controls */}
        <div className="flex items-center gap-6 mt-2">
          {!isCallActive && (
            <button
              onClick={startCall}
              className="flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-lg text-white transition-all active:scale-95"
              style={{
                background: "linear-gradient(135deg, #2563eb, #4f46e5)",
                boxShadow: "0 8px 32px rgba(59,130,246,0.35)",
              }}
            >
              <Mic className="w-5 h-5" />
              Start Call
            </button>
          )}

          {isCallActive && (
            <>
              {/* Mute toggle */}
              <button
                onClick={toggleMute}
                className="w-16 h-16 rounded-full flex items-center justify-center transition-all border-2 active:scale-95"
                style={{
                  background: isMuted ? "rgba(202,138,4,0.15)" : "#1e293b",
                  borderColor: isMuted ? "rgba(234,179,8,0.5)" : "#475569",
                  color: isMuted ? "#fde047" : "#94a3b8",
                }}
              >
                {isMuted ? <MicOff className="w-7 h-7" /> : <Mic className="w-7 h-7" />}
              </button>

              {/* End Call */}
              <button
                onClick={endCall}
                disabled={callStatus === "ending"}
                className="w-20 h-20 bg-red-600 hover:bg-red-500 rounded-full flex items-center justify-center transition-all active:scale-95 disabled:opacity-50"
                style={{ boxShadow: "0 8px 24px rgba(220,38,38,0.4)" }}
              >
                <PhoneOff className="w-9 h-9 text-white" />
              </button>
            </>
          )}
        </div>

        {/* Dismiss link */}
        <button
          onClick={() => { vapiRef.current?.stop(); onClose(); }}
          className="mt-10 text-slate-600 hover:text-slate-400 text-sm transition"
        >
          ✕ Dismiss
        </button>
      </div>
    </div>
  );
}

export default LiveAudioCall;

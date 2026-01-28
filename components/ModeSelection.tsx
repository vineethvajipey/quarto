"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { generateRoomCode, isValidRoomCode, normalizeRoomCode } from "@/lib/room-code";

export default function ModeSelection() {
  const router = useRouter();
  const [showOnlineOptions, setShowOnlineOptions] = useState(false);
  const [joinCode, setJoinCode] = useState("");
  const [error, setError] = useState("");

  const handleLocalPlay = () => {
    router.push("/local");
  };

  const handleCreateRoom = () => {
    const code = generateRoomCode();
    router.push(`/room/${code}`);
  };

  const handleJoinRoom = () => {
    const normalized = normalizeRoomCode(joinCode);
    if (!isValidRoomCode(normalized)) {
      setError("Invalid room code. Must be 4 characters.");
      return;
    }
    router.push(`/room/${normalized}`);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="max-w-md w-full mx-4">
        <h1 className="text-5xl font-bold text-white text-center mb-12">
          Quarto
        </h1>

        <div className="space-y-4">
          <button
            onClick={handleLocalPlay}
            className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-700 text-white text-xl font-semibold rounded-lg transition-colors"
          >
            Local Play
          </button>

          {!showOnlineOptions ? (
            <button
              onClick={() => setShowOnlineOptions(true)}
              className="w-full py-4 px-6 bg-green-600 hover:bg-green-700 text-white text-xl font-semibold rounded-lg transition-colors"
            >
              Online Play
            </button>
          ) : (
            <div className="bg-gray-800 p-6 rounded-lg space-y-4">
              <h2 className="text-white text-lg font-semibold text-center">
                Online Multiplayer
              </h2>

              <button
                onClick={handleCreateRoom}
                className="w-full py-3 px-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors"
              >
                Create Room
              </button>

              <div className="flex items-center gap-2">
                <div className="flex-1 h-px bg-gray-600" />
                <span className="text-gray-400 text-sm">or</span>
                <div className="flex-1 h-px bg-gray-600" />
              </div>

              <div>
                <input
                  type="text"
                  value={joinCode}
                  onChange={(e) => {
                    setJoinCode(e.target.value.toUpperCase());
                    setError("");
                  }}
                  placeholder="Enter room code"
                  maxLength={4}
                  className="w-full py-3 px-4 bg-gray-700 text-white text-center text-xl font-mono rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 uppercase"
                />
                {error && (
                  <p className="text-red-400 text-sm mt-1 text-center">{error}</p>
                )}
              </div>

              <button
                onClick={handleJoinRoom}
                disabled={!joinCode}
                className="w-full py-3 px-4 bg-gray-600 hover:bg-gray-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold rounded-lg transition-colors"
              >
                Join Room
              </button>

              <button
                onClick={() => setShowOnlineOptions(false)}
                className="w-full py-2 text-gray-400 hover:text-gray-300 text-sm transition-colors"
              >
                Back
              </button>
            </div>
          )}
        </div>

        <p className="text-gray-500 text-center mt-8 text-sm">
          A two-player abstract strategy game
        </p>
      </div>
    </div>
  );
}

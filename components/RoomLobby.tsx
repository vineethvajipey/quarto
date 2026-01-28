"use client";

import { useState } from "react";
import type { PlayerNumber } from "@/types/multiplayer";

interface RoomLobbyProps {
  roomCode: string;
  playerNumber: PlayerNumber | null;
  player1Connected: boolean;
  player2Connected: boolean;
}

export default function RoomLobby({
  roomCode,
  playerNumber,
  player1Connected,
  player2Connected,
}: RoomLobbyProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl = typeof window !== "undefined"
    ? `${window.location.origin}/room/${roomCode}`
    : "";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const input = document.createElement("input");
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="max-w-md w-full mx-4 text-center">
        <h1 className="text-4xl font-bold text-white mb-8">Quarto</h1>

        <div className="bg-gray-800 p-8 rounded-lg">
          <h2 className="text-gray-400 text-sm uppercase tracking-wide mb-2">
            Room Code
          </h2>
          <div className="text-5xl font-mono font-bold text-white tracking-widest mb-6">
            {roomCode}
          </div>

          <button
            onClick={handleCopy}
            className="w-full py-3 px-4 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors mb-8"
          >
            {copied ? "Copied!" : "Copy Invite Link"}
          </button>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
              <span className="text-white font-medium">Player 1</span>
              <div className="flex items-center gap-2">
                {playerNumber === 1 && (
                  <span className="text-xs bg-blue-600 px-2 py-0.5 rounded text-white">
                    You
                  </span>
                )}
                <div
                  className={`w-3 h-3 rounded-full ${
                    player1Connected ? "bg-green-500" : "bg-gray-500"
                  }`}
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
              <span className="text-white font-medium">Player 2</span>
              <div className="flex items-center gap-2">
                {playerNumber === 2 && (
                  <span className="text-xs bg-blue-600 px-2 py-0.5 rounded text-white">
                    You
                  </span>
                )}
                <div
                  className={`w-3 h-3 rounded-full ${
                    player2Connected ? "bg-green-500" : "bg-gray-500"
                  }`}
                />
              </div>
            </div>
          </div>

          {!player1Connected || !player2Connected ? (
            <div className="mt-6 flex items-center justify-center gap-2 text-gray-400">
              <div className="animate-pulse">Waiting for opponent</div>
              <div className="flex gap-1">
                <span className="animate-bounce" style={{ animationDelay: "0ms" }}>.</span>
                <span className="animate-bounce" style={{ animationDelay: "150ms" }}>.</span>
                <span className="animate-bounce" style={{ animationDelay: "300ms" }}>.</span>
              </div>
            </div>
          ) : (
            <div className="mt-6 text-green-400 font-medium">
              Both players connected! Starting game...
            </div>
          )}
        </div>

        <a
          href="/"
          className="inline-block mt-6 text-gray-400 hover:text-gray-300 transition-colors"
        >
          Leave Room
        </a>
      </div>
    </div>
  );
}

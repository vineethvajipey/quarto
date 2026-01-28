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

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/room/${roomCode}`
      : "";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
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
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        background:
          "linear-gradient(135deg, #2c1810 0%, #1a0f0a 50%, #2c1810 100%)",
      }}
    >
      <div className="max-w-md w-full mx-4 text-center">
        <h1
          className="text-5xl font-bold mb-10 tracking-wider"
          style={{
            color: "#d4a574",
            fontFamily: "var(--font-cinzel), serif",
            textShadow: "3px 3px 6px rgba(0,0,0,0.6)",
          }}
        >
          Quarto
        </h1>

        <div
          className="p-8 rounded-lg"
          style={{
            background:
              "linear-gradient(145deg, #5c3d2e 0%, #4a2c17 50%, #3d2418 100%)",
            boxShadow: `
              8px 8px 20px rgba(0,0,0,0.5),
              inset 0 0 30px rgba(0,0,0,0.2)
            `,
            border: "3px solid #6b3d22",
          }}
        >
          <h2
            className="text-sm uppercase tracking-widest mb-3"
            style={{ color: "#a67c52", fontFamily: "var(--font-cinzel), serif" }}
          >
            Room Code
          </h2>
          <div
            className="text-5xl font-mono font-bold tracking-widest mb-6"
            style={{ color: "#f5e6d3" }}
          >
            {roomCode}
          </div>

          <button
            onClick={handleCopy}
            className="w-full py-3 px-4 rounded-lg transition-all duration-200 hover:brightness-110 active:scale-[0.98] mb-8"
            style={{
              background: "linear-gradient(145deg, #6b3d22 0%, #4a2c17 100%)",
              color: "#d4a574",
              border: "2px solid #8b5a2b",
              fontFamily: "var(--font-cinzel), serif",
              boxShadow: "3px 3px 8px rgba(0,0,0,0.3)",
            }}
          >
            {copied ? "Copied!" : "Copy Invite Link"}
          </button>

          <div className="space-y-3">
            <div
              className="flex items-center justify-between p-4 rounded-lg"
              style={{
                background: "linear-gradient(145deg, #3d2418 0%, #2c1810 100%)",
                border: "1px solid #4a2c17",
              }}
            >
              <span
                className="font-medium"
                style={{ color: "#d4a574", fontFamily: "var(--font-cinzel), serif" }}
              >
                Player 1
              </span>
              <div className="flex items-center gap-2">
                {playerNumber === 1 && (
                  <span
                    className="text-xs px-2 py-0.5 rounded"
                    style={{
                      background: "#2d6a4f",
                      color: "#f5e6d3",
                      fontFamily: "var(--font-cinzel), serif",
                    }}
                  >
                    You
                  </span>
                )}
                <div
                  className="w-3 h-3 rounded-full"
                  style={{
                    backgroundColor: player1Connected ? "#2d6a4f" : "#4a2c17",
                    boxShadow: player1Connected
                      ? "0 0 8px rgba(45,106,79,0.6)"
                      : "none",
                  }}
                />
              </div>
            </div>

            <div
              className="flex items-center justify-between p-4 rounded-lg"
              style={{
                background: "linear-gradient(145deg, #3d2418 0%, #2c1810 100%)",
                border: "1px solid #4a2c17",
              }}
            >
              <span
                className="font-medium"
                style={{ color: "#d4a574", fontFamily: "var(--font-cinzel), serif" }}
              >
                Player 2
              </span>
              <div className="flex items-center gap-2">
                {playerNumber === 2 && (
                  <span
                    className="text-xs px-2 py-0.5 rounded"
                    style={{
                      background: "#2d6a4f",
                      color: "#f5e6d3",
                      fontFamily: "var(--font-cinzel), serif",
                    }}
                  >
                    You
                  </span>
                )}
                <div
                  className="w-3 h-3 rounded-full"
                  style={{
                    backgroundColor: player2Connected ? "#2d6a4f" : "#4a2c17",
                    boxShadow: player2Connected
                      ? "0 0 8px rgba(45,106,79,0.6)"
                      : "none",
                  }}
                />
              </div>
            </div>
          </div>

          {!player1Connected || !player2Connected ? (
            <div
              className="mt-6 flex items-center justify-center gap-2"
              style={{ color: "#a67c52" }}
            >
              <div className="animate-pulse">Waiting for opponent</div>
              <div className="flex gap-1">
                <span
                  className="animate-bounce"
                  style={{ animationDelay: "0ms" }}
                >
                  .
                </span>
                <span
                  className="animate-bounce"
                  style={{ animationDelay: "150ms" }}
                >
                  .
                </span>
                <span
                  className="animate-bounce"
                  style={{ animationDelay: "300ms" }}
                >
                  .
                </span>
              </div>
            </div>
          ) : (
            <div
              className="mt-6 font-medium"
              style={{ color: "#2d6a4f", fontFamily: "var(--font-cinzel), serif" }}
            >
              Both players connected! Starting game...
            </div>
          )}
        </div>

        <a
          href="/"
          className="inline-block mt-6 transition-colors hover:brightness-125"
          style={{ color: "#6b3d22" }}
        >
          Leave Room
        </a>
      </div>
    </div>
  );
}

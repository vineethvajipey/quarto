"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  generateRoomCode,
  isValidRoomCode,
  normalizeRoomCode,
} from "@/lib/room-code";

const buttonStyle = {
  background: "linear-gradient(145deg, #8b5a2b 0%, #6b3d22 100%)",
  color: "#f5e6d3",
  border: "2px solid #a67c52",
  fontFamily: "var(--font-cinzel), serif",
  boxShadow: "4px 4px 12px rgba(0,0,0,0.4)",
};

const buttonHoverClass =
  "transition-all duration-200 hover:brightness-110 active:scale-[0.98]";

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
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        background:
          "linear-gradient(135deg, #2c1810 0%, #1a0f0a 50%, #2c1810 100%)",
      }}
    >
      <div className="max-w-md w-full mx-4">
        <h1
          className="text-6xl font-bold text-center mb-14 tracking-wider"
          style={{
            color: "#d4a574",
            fontFamily: "var(--font-cinzel), serif",
            textShadow: "3px 3px 6px rgba(0,0,0,0.6)",
          }}
        >
          Quarto
        </h1>

        <div className="space-y-5">
          <button
            onClick={handleLocalPlay}
            className={`w-full py-4 px-6 text-xl font-semibold rounded-lg ${buttonHoverClass}`}
            style={buttonStyle}
          >
            Local Play
          </button>

          {!showOnlineOptions ? (
            <button
              onClick={() => setShowOnlineOptions(true)}
              className={`w-full py-4 px-6 text-xl font-semibold rounded-lg ${buttonHoverClass}`}
              style={{
                ...buttonStyle,
                background: "linear-gradient(145deg, #2d6a4f 0%, #1a4d2e 100%)",
                border: "2px solid #3d8b68",
              }}
            >
              Online Play
            </button>
          ) : (
            <div
              className="p-6 rounded-lg space-y-5"
              style={{
                background:
                  "linear-gradient(145deg, #5c3d2e 0%, #4a2c17 50%, #3d2418 100%)",
                boxShadow: `
                  6px 6px 16px rgba(0,0,0,0.4),
                  inset 0 0 20px rgba(0,0,0,0.15)
                `,
                border: "2px solid #6b3d22",
              }}
            >
              <h2
                className="text-lg font-semibold text-center tracking-wide"
                style={{ color: "#d4a574", fontFamily: "var(--font-cinzel), serif" }}
              >
                Online Multiplayer
              </h2>

              <button
                onClick={handleCreateRoom}
                className={`w-full py-3 px-4 font-semibold rounded-lg ${buttonHoverClass}`}
                style={{
                  ...buttonStyle,
                  background:
                    "linear-gradient(145deg, #2d6a4f 0%, #1a4d2e 100%)",
                  border: "2px solid #3d8b68",
                }}
              >
                Create Room
              </button>

              <div className="flex items-center gap-3">
                <div
                  className="flex-1 h-px"
                  style={{ background: "#6b3d22" }}
                />
                <span style={{ color: "#a67c52" }} className="text-sm">
                  or
                </span>
                <div
                  className="flex-1 h-px"
                  style={{ background: "#6b3d22" }}
                />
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
                  className="w-full py-3 px-4 text-center text-xl font-mono rounded-lg focus:outline-none uppercase"
                  style={{
                    background:
                      "linear-gradient(145deg, #3d2418 0%, #2c1810 100%)",
                    color: "#f5e6d3",
                    border: "2px solid #6b3d22",
                    boxShadow: "inset 2px 2px 6px rgba(0,0,0,0.3)",
                  }}
                />
                {error && (
                  <p
                    className="text-sm mt-2 text-center"
                    style={{ color: "#e57373" }}
                  >
                    {error}
                  </p>
                )}
              </div>

              <button
                onClick={handleJoinRoom}
                disabled={!joinCode}
                className={`w-full py-3 px-4 font-semibold rounded-lg ${buttonHoverClass} disabled:opacity-50 disabled:cursor-not-allowed`}
                style={buttonStyle}
              >
                Join Room
              </button>

              <button
                onClick={() => setShowOnlineOptions(false)}
                className="w-full py-2 text-sm transition-colors hover:brightness-125"
                style={{ color: "#a67c52" }}
              >
                Back
              </button>
            </div>
          )}
        </div>

        <p
          className="text-center mt-10 text-sm tracking-wide"
          style={{ color: "#6b3d22" }}
        >
          A two-player abstract strategy game
        </p>
      </div>
    </div>
  );
}

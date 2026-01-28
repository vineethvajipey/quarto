interface ConnectionStatusProps {
  isConnected: boolean;
  opponentConnected: boolean;
}

export default function ConnectionStatus({
  isConnected,
  opponentConnected,
}: ConnectionStatusProps) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <div className="flex items-center gap-1.5">
        <div
          className="w-2.5 h-2.5 rounded-full"
          style={{
            backgroundColor: isConnected ? "#2d6a4f" : "#8b3a3a",
            boxShadow: isConnected
              ? "0 0 6px rgba(45,106,79,0.6)"
              : "0 0 6px rgba(139,58,58,0.6)",
          }}
        />
        <span style={{ color: "#a67c52" }}>
          {isConnected ? "Connected" : "Disconnected"}
        </span>
      </div>
      <div className="w-px h-4" style={{ background: "#4a2c17" }} />
      <div className="flex items-center gap-1.5">
        <div
          className="w-2.5 h-2.5 rounded-full"
          style={{
            backgroundColor: opponentConnected ? "#2d6a4f" : "#b8860b",
            boxShadow: opponentConnected
              ? "0 0 6px rgba(45,106,79,0.6)"
              : "0 0 6px rgba(184,134,11,0.6)",
          }}
        />
        <span style={{ color: "#a67c52" }}>
          {opponentConnected ? "Opponent online" : "Waiting for opponent"}
        </span>
      </div>
    </div>
  );
}

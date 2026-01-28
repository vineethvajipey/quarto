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
          className={`w-2.5 h-2.5 rounded-full ${
            isConnected ? "bg-green-500" : "bg-red-500"
          }`}
        />
        <span className="text-gray-400">
          {isConnected ? "Connected" : "Disconnected"}
        </span>
      </div>
      <div className="w-px h-4 bg-gray-600" />
      <div className="flex items-center gap-1.5">
        <div
          className={`w-2.5 h-2.5 rounded-full ${
            opponentConnected ? "bg-green-500" : "bg-yellow-500"
          }`}
        />
        <span className="text-gray-400">
          {opponentConnected ? "Opponent online" : "Waiting for opponent"}
        </span>
      </div>
    </div>
  );
}

import OnlineGame from "@/components/OnlineGame";

interface RoomPageProps {
  params: Promise<{ code: string }>;
}

export default async function RoomPage({ params }: RoomPageProps) {
  const { code } = await params;
  return <OnlineGame roomCode={code} />;
}

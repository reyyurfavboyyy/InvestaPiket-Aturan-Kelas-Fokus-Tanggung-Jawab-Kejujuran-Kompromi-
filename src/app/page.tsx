import { GameBoard } from "@/components/GameBoard";
import { GameProvider } from "@/context/GameContext";

export default function HomePage() {
  return (
    <GameProvider>
      <GameBoard />
    </GameProvider>
  );
}

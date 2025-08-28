import { GameProvider } from '@/game/GameContext';
import { Table } from '@/components/Table';

export default function App() {
  return (
    <GameProvider>
      <div className="min-h-screen table-felt text-white">
        <Table />
      </div>
    </GameProvider>
  );
}

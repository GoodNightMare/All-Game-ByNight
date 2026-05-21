import { Link } from "react-router-dom";

export default function Home({ gameRoutes }) {
  return (
    <div className="p-8 text-center">
      <h1 className="text-3xl font-bold mb-4">🎮 Welcome to Game Hub</h1>
      <p className="mb-8 text-gray-600">เลือกเกมที่คุณต้องการเล่น:</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {gameRoutes.map((game) => (
          <Link
            key={game.path}
            to={game.path}
            className="bg-white shadow-md hover:shadow-xl transition rounded-xl p-6 border border-gray-200 hover:border-blue-500"
          >
            <div className="text-5xl mb-3">{game.emoji}</div>
            <div className="text-xl font-semibold">{game.name}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

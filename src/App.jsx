import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import TicTacToe from './pages/TicTacToe';
import SlidingPuzzle from './pages/SlidingPuzzle';
import ConnectFour from './pages/ConnectFour';
import Kanoodle from './pages/Kanoodle';
import Home from './pages/Home';
import Nonogram from './pages/Nonogram';

function App() {

  const gameRoutes = [
    { name: "Tic Tac Toe", path: "/game-tictactoe", emoji: "⭕", component: TicTacToe},
    { name: "Sliding Puzzle", path: "/game-sliding-puzzle", emoji: "🧩", component: SlidingPuzzle},
    { name: "Connect Four", path: "/game-connect-four", emoji: "🔴", component: ConnectFour},
    { name: "Kanoodle", path: "/game-kanoodle", emoji: "🧱", component: Kanoodle},
    { name: "Nonogram", path: "/gmae-nonogram", emoji: "", component: Nonogram}
  ];

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home gameRoutes={gameRoutes} />} />
          {gameRoutes.map((game) => {
            return (
              <Route
                key={game.name}
                path={game.path}
                element={<game.component />}
              />
            )
          })}
        </Route>
      </Routes>
    </Router>
  );
}


export default App;

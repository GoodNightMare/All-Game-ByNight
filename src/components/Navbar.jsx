import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <ul className="flex gap-4 justify-around">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/game-tictactoe">TicTacToe</Link></li>
        <li><Link to="/game-sliding-puzzle">Sliding Puzzle</Link></li>
        {/* <li><Link to="/game-memory-card">Memory Card</Link></li> */}
        <li><Link to="/game-connect-four">Connect Four</Link></li>
        <li><Link to="/game-kanoodle">Kanoodle</Link></li>
        <li><Link to="/game-nonogram">Nonogram</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;

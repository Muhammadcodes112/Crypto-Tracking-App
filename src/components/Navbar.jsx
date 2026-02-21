import { Link } from 'react-router-dom';
import { Activity } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="glass-panel" style={{ padding: '1rem 2rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Activity color="var(--accent-cyan)" size={32} />
        <h1 className="text-gradient" style={{ margin: 0, fontSize: '1.5rem' }}>CryptoTracker</h1>
      </Link>
      <div>
         {/* Add more links if needed later */}
      </div>
    </nav>
  );
}

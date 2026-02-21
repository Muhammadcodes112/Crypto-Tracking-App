import Navbar from './Navbar';

export default function Layout({ children }) {
  return (
    <div className="container" style={{ padding: '2rem 1rem' }}>
      <Navbar />
      <main>
        {children}
      </main>
    </div>
  );
}

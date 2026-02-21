import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { getTopCoins } from '../services/api';

export default function Home() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCoins = async () => {
      const data = await getTopCoins();
      setCoins(data);
      setLoading(false);
    };
    fetchCoins();
  }, []);

  return (
    <Layout>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Today's Cryptocurrency Prices</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Live tracking of top 100 cryptocurrencies</p>
      </div>
      
      {loading ? (
        <div className="flex-center" style={{ height: '50vh' }}>Loading...</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {coins.map(coin => (
             <Link to={`/coin/${coin.id}`} key={coin.id} style={{ textDecoration: 'none', color: 'inherit' }}>
             <div className="glass-panel fade-in" style={{ padding: '1.5rem', transition: 'transform 0.2s', cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <img src={coin.image} alt={coin.name} style={{ width: 40, height: 40 }} />
                  <div>
                    <h3 style={{ margin: 0 }}>{coin.name}</h3>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{coin.symbol.toUpperCase()}</span>
                  </div>
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                  ${coin.current_price.toLocaleString()}
                </div>
                <div style={{ 
                  color: coin.price_change_percentage_24h >= 0 ? '#4ade80' : '#f87171',
                  fontWeight: '500'
                }}>
                  {coin.price_change_percentage_24h?.toFixed(2)}%
                </div>
             </div>
             </Link>
          ))}
        </div>
      )}
    </Layout>
  );
}

import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import PriceChart from '../components/PriceChart';
import { getCoinDetails, getCoinHistory } from '../services/api';

export default function CoinDetail() {
  const { id } = useParams();
  const [coin, setCoin] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [coinData, historyData] = await Promise.all([
        getCoinDetails(id),
        getCoinHistory(id)
      ]);
      setCoin(coinData);
      setHistory(historyData);
      setLoading(false);
    };
    fetchData();
  }, [id]);

  if (loading) return <Layout><div className="flex-center" style={{height:'50vh'}}>Loading...</div></Layout>;
  if (!coin) return <Layout><div>Coin not found</div></Layout>;

  return (
    <Layout>
      <div className="glass-panel fade-in" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <Link to="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none', display: 'inline-block', marginBottom: '1rem' }}>&larr; Back to Dashboard</Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
          <img src={coin.image.large} alt={coin.name} style={{ width: 64, height: 64 }} />
          <div>
            <h1 className="text-gradient" style={{ margin: 0, fontSize: '2.5rem' }}>{coin.name}</h1>
            <span style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>{coin.symbol.toUpperCase()}</span>
          </div>
          <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>
              ${coin.market_data.current_price.usd.toLocaleString()}
            </div>
            <div style={{ 
              color: coin.market_data.price_change_percentage_24h >= 0 ? '#4ade80' : '#f87171',
              fontWeight: '500',
              fontSize: '1.2rem'
            }}>
              {coin.market_data.price_change_percentage_24h.toFixed(2)}% (24h)
            </div>
          </div>
        </div>

        <PriceChart data={history} />
        
        <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
          <div>
            <h3 style={{ color: 'var(--text-secondary)' }}>Market Cap</h3>
            <p style={{ fontSize: '1.2rem' }}>${coin.market_data.market_cap.usd.toLocaleString()}</p>
          </div>
          <div>
            <h3 style={{ color: 'var(--text-secondary)' }}>24h Low / High</h3>
            <p style={{ fontSize: '1.2rem' }}>
              ${coin.market_data.low_24h.usd.toLocaleString()} / ${coin.market_data.high_24h.usd.toLocaleString()}
            </p>
          </div>
           <div>
            <h3 style={{ color: 'var(--text-secondary)' }}>Circulating Supply</h3>
            <p style={{ fontSize: '1.2rem' }}>{coin.market_data.circulating_supply.toLocaleString()} {coin.symbol.toUpperCase()}</p>
          </div>
        </div>
        
        <div style={{ marginTop: '2rem' }}>
            <h3 style={{ color: 'var(--text-secondary)' }}>Description</h3>
            <p dangerouslySetInnerHTML={{ __html: coin.description.en.split('. ')[0] + '.' }} style={{ lineHeight: '1.6', color: '#ddd' }}></p>
        </div>
      </div>
    </Layout>
  );
}

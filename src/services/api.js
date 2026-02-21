const BASE_URL = 'https://api.coingecko.com/api/v3';

export const getTopCoins = async (page = 1, currency = 'usd') => {
    try {
        const response = await fetch(
            `${BASE_URL}/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=100&page=${page}&sparkline=true&price_change_percentage=1h,24h,7d`
        );
        if (!response.ok) throw new Error('Failed to fetch coins');
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        return [];
    }
};

export const getCoinHistory = async (id, days = 7) => {
    try {
        const response = await fetch(
            `${BASE_URL}/coins/${id}/market_chart?vs_currency=usd&days=${days}`
        );
        if (!response.ok) throw new Error('Failed to fetch history');
        const data = await response.json();
        return data.prices.map(([timestamp, price]) => ({
            date: timestamp,
            price: price
        }));
    } catch (error) {
        console.error('History API Error:', error);
        return [];
    }
};

export const getCoinDetails = async (id) => {
    try {
        const response = await fetch(`${BASE_URL}/coins/${id}?sparkline=true`);
        if (!response.ok) throw new Error('Failed to fetch details');
        return await response.json();
    } catch (error) {
        console.error('Details API Error:', error);
        return null;
    }
};

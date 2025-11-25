import React, { useEffect, useState } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';

export default function ProductList() {
    const [products, setProducts] = useState([]);
    const [err, setErr] = useState('');

    const fetch = async () => {
        try {
            const res = await api.get('/products');
            setProducts(res.data);
        } catch (err) {
            setErr('Failed to load products');
        }
    };

    useEffect(() => { fetch(); }, []);

    return (
        <div>
            <h2>Products</h2>
            {err && <div style={{ color: 'red' }}>{err}</div>}
            <div className='productlist' style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 12 }}>
                {products.map(p => (
                    <div key={p._id} style={{ border: '1px solid #ddd', padding: 10 }}>
                        {p.image && <img src={`http://localhost:5000${p.image}`} alt={p.name} style={{ width: '100%', height: 140, objectFit: 'cover' }} />}
                        <h3>{p.name}</h3>
                        <div>₹{p.price}</div>
                        <div>{p.inStock ? 'In Stock' : 'Out of Stock'}</div>
                        <div>{p.category}</div>

                        <Link to={`/product/${p._id}`}>View</Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
// display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 12
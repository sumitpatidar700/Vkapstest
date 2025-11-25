import React, { useEffect, useState } from 'react';
import api from '../api';
import { useParams, Link, useNavigate } from 'react-router-dom';

export default function ProductDetails() {
    const { id } = useParams();
    const nav = useNavigate();
    const [p, setP] = useState(null);
    const [err, setErr] = useState('');

    const fetch = async () => {
        try {
            const res = await api.get(`/products/${id}`);
            setP(res.data);
        } catch (err) {
            setErr('Failed to load product');
        }
    };

    useEffect(() => { fetch(); }, [id]);

    const handleDelete = async () => {
        if (!window.confirm('Delete this product?')) return;
        try {
            await api.delete(`/products/${id}`);
            nav('/');
        } catch (err) {
            alert(err.response?.data?.message || 'Delete failed');
        }
    };

    if (err) return <div>{err}</div>;
    if (!p) return <div>Loading...</div>;

    return (
        <div>
            <h2>{p.name}</h2>
            {p.image && <img src={`http://localhost:5000${p.image}`} alt={p.name} style={{ width: 300 }} />}
            <div>Price: ₹{p.price}</div>
            <div>Category: {p.category}</div>
            <div>Stock: {p.inStock ? 'In Stock' : 'Out of Stock'}</div>

            <div style={{ marginTop: 12 }}>
                <Link to={`/edit/${p._id}`}><button>Edit</button></Link>
                <button onClick={handleDelete} style={{ marginLeft: 8 }}>Delete</button>
            </div>
        </div>
    );
}
import React, { useState, useEffect } from 'react';
import api from '../api';
import { useNavigate, useParams } from 'react-router-dom';

export default function ProductForm() {
    const { id } = useParams();
    const nav = useNavigate();
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');

    const [category, setCategory] = useState('');
    const [inStock, setInStock] = useState(true);
    const [imageFile, setImageFile] = useState(null);
    const [err, setErr] = useState('');

    useEffect(() => {
        if (id) {
            api.get(`/products/${id}`).then(res => {
                const p = res.data;
                setName(p.name); setPrice(p.price); setCategory(p.category); setInStock(p.inStock);
            }).catch(() => setErr('Failed to load product'));
        }
    }, [id]);

    const submit = async (e) => {
        e.preventDefault();
        setErr('');
        if (!name || !price || !category) {
            setErr('Name, price category are required');
            return;
        }
        if (Number(price) < 0 || isNaN(Number(price))) {
            setErr('Price must be a positive number');
            return;
        }

        const form = new FormData();
        form.append('name', name);
        form.append('price', price);
        form.append('category', category);
        form.append('inStock', inStock);
        if (imageFile) form.append('image', imageFile);

        try {
            if (id) {
                const res = await api.put(`/products/${id}`, form, { headers: { 'Content-Type': 'multipart/form-data' } });
                nav(`/product/${res.data._id}`);
            } else {
                const res = await api.post(`/products`, form, { headers: { 'Content-Type': 'multipart/form-data' } });
                nav(`/product/${res.data._id}`);
            }
        } catch (err) {
            setErr(err.response?.data?.message || 'Operation failed');
        }
    };

    return (
        <div style={{ maxWidth: 600 }}>
            <h2>{id ? 'Edit' : 'Create'} Product</h2>
            {err && <div style={{ color: 'red' }}>{err}</div>}
            <form className="formstyle" onSubmit={submit}>
                <div>
                    <label>Name</label><br />
                    <input value={name} onChange={e => setName(e.target.value)} required />
                </div>
                <div>
                    <label>Price</label><br />
                    <input type="number" value={price} onChange={e => setPrice(e.target.value)} required />
                </div>

                <div>
                    <label>In Stock</label>
                    <input type="checkbox" checked={inStock} onChange={e => setInStock(e.target.checked)} />
                </div>
                <div>
                    <label>Category</label><br />
                    <input value={category} onChange={e => setCategory(e.target.value)} required />
                </div>
                <div >
                    <label className='m'>Image (optional)</label><br />
                    <input type="file" className='m' accept="image/*" onChange={e => setImageFile(e.target.files[0])} />
                </div>
                <button type="submit">{id ? 'Update' : 'Create'}</button>
            </form>
        </div>
    );
}
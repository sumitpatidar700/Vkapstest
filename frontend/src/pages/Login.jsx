import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [err, setErr] = useState('');
    const nav = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        setErr('');
        try {
            const res = await api.post('/auth/login', { email, password });
            localStorage.setItem('token', res.data.token);
            nav('/');
        } 
        catch (err) {
            setErr(err.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div className='logindiv' style={{ maxWidth: 400 }}>
            <h2>Admin Login</h2>
            {err && <div style={{ color: 'red' }}>{err}</div>}
            <form className='lgform' onSubmit={submit}>
                <div style={{ margin: '15px' }}>
                    <label>Email</label><br />
                    <input value={email} onChange={e => setEmail(e.target.value)} required />
                </div>
                <div style={{ margin: '15px' }}>
                    <label>Password</label><br />
                    <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
                </div>
                <button className='loginbtn' style={{ margin: '5px' }} type="submit">Login</button>
            </form>
        </div>
    );
}
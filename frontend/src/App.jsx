
import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import ProductList from './pages/ProductList';
import ProductForm from './pages/ProductForm';
import ProductDetails from './pages/ProductDetails';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
    const logout = () => {
        localStorage.removeItem('token');
        window.location.href = '/login';
    };
    const isAuth = !!localStorage.getItem('token');

    return (
        <div className='maindiv' style={{ padding: 0 }}>
            <header className='myheader ' style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
                <Link className='btnstyle' to="/">Products</Link>
                {isAuth ? <Link className='btnstyle' to="/create">Create</Link> : null}
                {!isAuth ? <Link className='btnstyle' to="/login">Login</Link> : <button className='btnstyle' onClick={logout}>Logout</button>}
            </header>

            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<ProductList />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/create" element={<ProtectedRoute><ProductForm /></ProtectedRoute>} />
                <Route path="/edit/:id" element={<ProtectedRoute><ProductForm /></ProtectedRoute>} />
            </Routes>
        </div>
    );
}

export default App;
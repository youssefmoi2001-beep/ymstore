import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Home.css'; // Assurez-vous d'avoir ce fichier CSS pour les styles spécifiques à la page d'accueil

const CATEGORIES = ['T-shirts', 'Pantalons', 'Chaussures', 'Parfums'];

function Home() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get('http://localhost:5000/api/products')
            .then(res => {
                setProducts(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Erreur:', err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div>Chargement...</div>;

    const productsByCategory = {};
    CATEGORIES.forEach(cat => {
        productsByCategory[cat] = products.filter(p => p.category === cat).slice(0, 5);
    });

    return (
        <div className='home-container' style={{ padding: '40px' }}>
            {CATEGORIES.map(category => (
                <section key={category} style={{ marginBottom: '40px' }}>
                    <h2 style={{ borderBottom: '2px solid #FFD700', paddingBottom: '10px' }}>{category}</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '20px', marginTop: '20px' }}>
                        {productsByCategory[category]?.map(product => (
                            <div className="product-card" key={product.id} style={{ border: '1px solid #FFD700', padding: '15px', borderRadius: '8px' }}>
                                {/* VERSION CORRIGÉE - L'IMAGE S'AFFICHE MAINTENANT */}
                                <img
                                    src={product.images || 'https://via.placeholder.com/150x150?text=Produit'}
                                    alt={product.name}
                                    style={{
                                        width: '100%',
                                        height: '230px',
                                        objectFit: 'cover',
                                        marginBottom: '10px',
                                        borderRadius: '4px'
                                    }}
                                    onError={(e) => {
                                        e.target.src = 'https://via.placeholder.com/150x150?text=Image+non+disponible';
                                    }}
                                />
                                <h3>{product.name}</h3>
                                <p style={{ fontSize: '18px', color: '#2ecc71' }}>{product.price} €</p>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <button
                                        onClick={() => navigate(`/product/${product.id}`)}
                                        style={{
                                            padding: '8px 15px',
                                            background: '#FFD700',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '4px',
                                            cursor: 'pointer',
                                            flex: 1
                                        }}
                                    >
                                        Voir
                                    </button>
                                    <button
                                        onClick={() => navigate(`/order/${product.id}`)}
                                        style={{
                                            padding: '8px 15px',
                                            background: '#2ecc71',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '4px',
                                            cursor: 'pointer',
                                            flex: 1
                                        }}
                                    >
                                        Acheter
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
}

export default Home;
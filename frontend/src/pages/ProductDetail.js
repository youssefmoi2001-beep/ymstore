import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/products/${id}`)
      .then(res => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Erreur:', err);
        setLoading(false);
        navigate('/');
      });
  }, [id, navigate]);

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Chargement...</div>;
  if (!product) return <div style={{ textAlign: 'center', padding: '50px' }}>Produit non trouvé</div>;

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
      <button 
        onClick={() => navigate(-1)} 
        style={{ 
          padding: '10px 20px', 
          marginBottom: '20px', 
          background: '#3498db', 
          color: 'white', 
          border: 'none', 
          borderRadius: '4px', 
          cursor: 'pointer',
          fontSize: '16px'
        }}
      >
        ← Retour
      </button>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
        {/* Image du produit - CORRIGÉE */}
        <div style={{ width: '100%' }}>
          <img 
            src={product.images || 'https://via.placeholder.com/400x400?text=Image+non+disponible'} 
            alt={product.name}
            style={{ 
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: '8px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x400?text=Image+non+disponible';
            }}
          />
        </div>
        
        {/* Informations du produit */}
        <div style={{ padding: '20px' }}>
          <h1 style={{ fontSize: '32px', marginBottom: '20px' }}>{product.name}</h1>
          <p style={{ fontSize: '28px', color: '#2ecc71', marginBottom: '20px', fontWeight: 'bold' }}>
            {product.price} €
          </p>
          <p style={{ fontSize: '16px', lineHeight: '1.6', marginBottom: '30px', color: '#666' }}>
            {product.description || 'Description non disponible'}
          </p>
          <button 
            onClick={() => navigate(`/order/${product.id}`)} 
            style={{ 
              padding: '15px 40px', 
              background: '#2ecc71', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px', 
              fontSize: '18px', 
              cursor: 'pointer',
              fontWeight: 'bold',
              transition: 'background 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.background = '#27ae60'}
            onMouseLeave={(e) => e.target.style.background = '#2ecc71'}
          >
            Acheter maintenant
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
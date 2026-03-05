import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function OrderForm() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ first_name: '', last_name: '', address: '', email: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:5000/api/orders', { ...form, product_id: productId })
      .then(() => {
        alert('Commande confirmée !');
        navigate('/');
      })
      .catch(err => alert('Erreur: ' + err.message));
  };

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto' }}>
      <h2>Finaliser la commande</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Prénom" value={form.first_name} onChange={e => setForm({...form, first_name: e.target.value})} required style={{ width: '100%', padding: '10px', margin: '10px 0' }} />
        <input type="text" placeholder="Nom" value={form.last_name} onChange={e => setForm({...form, last_name: e.target.value})} required style={{ width: '100%', padding: '10px', margin: '10px 0' }} />
        <textarea placeholder="Adresse" value={form.address} onChange={e => setForm({...form, address: e.target.value})} required style={{ width: '100%', padding: '10px', margin: '10px 0', minHeight: '100px' }} />
        <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required style={{ width: '100%', padding: '10px', margin: '10px 0' }} />
        <button type="submit" style={{ padding: '15px', background: '#2ecc71', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Confirmer</button>
      </form>
    </div>
  );
}

export default OrderForm;
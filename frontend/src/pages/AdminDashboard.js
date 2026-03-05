import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AdminDashboard({ theme }) {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('products');
  const [editingProduct, setEditingProduct] = useState(null);
  const [editForm, setEditForm] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
    stock_quantity: '',
    images: ''
  });
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'T-shirts',
    price: '',
    description: '',
    stock_quantity: '',
    images: ''
  });

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin');
      return;
    }
    
    fetchProducts();
    fetchOrders();
  }, [navigate]);

  const fetchProducts = () => {
    axios.get('http://localhost:5000/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error('Erreur produits:', err));
  };

  const fetchOrders = () => {
    const token = localStorage.getItem('adminToken');
    axios.get('http://localhost:5000/api/admin/orders', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setOrders(res.data))
      .catch(err => console.error('Erreur commandes:', err));
  };

  const logout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin');
  };

  // ===== FONCTIONS DE MODIFICATION (CORRIGÉES) =====
  const handleEditClick = (product) => {
    setEditingProduct(product.id);
    
    // Extraire l'URL de l'image correctement
    let imageUrl = '';
    if (product.images) {
      if (typeof product.images === 'string') {
        if (product.images.startsWith('[')) {
          try {
            const parsed = JSON.parse(product.images);
            imageUrl = Array.isArray(parsed) ? parsed[0] : product.images;
          } catch {
            imageUrl = product.images.replace(/[\[\]"]/g, '');
          }
        } else {
          imageUrl = product.images;
        }
      } else if (Array.isArray(product.images)) {
        imageUrl = product.images[0] || '';
      }
    }

    setEditForm({
      name: product.name || '',
      category: product.category || '',
      price: product.price || '',
      description: product.description || '',
      stock_quantity: product.stock_quantity || 0,
      images: imageUrl
    });
  };

  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

  const handleEditSubmit = async (id) => {
    try {
      const token = localStorage.getItem('adminToken');
      
      const productData = {
        name: editForm.name,
        category: editForm.category,
        price: parseFloat(editForm.price),
        description: editForm.description,
        stock_quantity: parseInt(editForm.stock_quantity) || 0,
        images: `["${editForm.images}"]`
      };

      await axios.put(`http://localhost:5000/api/admin/products/${id}`, productData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setEditingProduct(null);
      fetchProducts();
      alert('✅ Produit modifié avec succès');
    } catch (error) {
      console.error('Erreur modification:', error);
      alert('❌ Erreur lors de la modification');
    }
  };

  // ===== FONCTION DE SUPPRESSION =====
  const handleDelete = async (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      return;
    }
    
    try {
      const token = localStorage.getItem('adminToken');
      await axios.delete(`http://localhost:5000/api/admin/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      fetchProducts();
      alert('✅ Produit supprimé avec succès');
    } catch (error) {
      console.error('Erreur suppression:', error);
      alert('❌ Erreur lors de la suppression');
    }
  };

  // ===== FONCTION D'AJOUT =====
  const handleAddChange = (e) => {
    setNewProduct({
      ...newProduct,
      [e.target.name]: e.target.value
    });
  };

  const handleAddSubmit = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      
      const productData = {
        name: newProduct.name,
        category: newProduct.category,
        price: parseFloat(newProduct.price),
        description: newProduct.description,
        stock_quantity: parseInt(newProduct.stock_quantity) || 0,
        images: `["${newProduct.images}"]`
      };

      await axios.post('http://localhost:5000/api/admin/products', productData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setShowAddForm(false);
      setNewProduct({
        name: '',
        category: 'T-shirts',
        price: '',
        description: '',
        stock_quantity: '',
        images: ''
      });
      fetchProducts();
      alert('✅ Produit ajouté avec succès');
    } catch (error) {
      console.error('Erreur ajout:', error);
      alert('❌ Erreur lors de l\'ajout');
    }
  };

  // ===== FONCTION POUR AFFICHER L'IMAGE =====
  const getImageUrl = (images) => {
    if (!images) return 'https://via.placeholder.com/50';
    try {
      if (typeof images === 'string') {
        if (images.startsWith('[')) {
          const parsed = JSON.parse(images);
          return Array.isArray(parsed) ? parsed[0] : images;
        }
        return images;
      } else if (Array.isArray(images)) {
        return images[0];
      }
      return 'https://via.placeholder.com/50';
    } catch {
      return 'https://via.placeholder.com/50';
    }
  };

  // Styles
  const styles = {
    container: {
      padding: '20px',
      backgroundColor: theme?.colors?.black || '#1a1a1a',
      minHeight: '100vh',
      color: theme?.colors?.text || '#e0e0e0'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '30px',
      padding: '20px',
      backgroundColor: theme?.colors?.darkGrey || '#2d2d2d',
      borderRadius: '8px',
      border: `1px solid ${theme?.colors?.gold || '#c5a47e'}`
    },
    title: {
      color: theme?.colors?.gold || '#c5a47e',
      fontSize: '24px',
      margin: 0
    },
    logoutButton: {
      padding: '10px 20px',
      backgroundColor: 'transparent',
      color: theme?.colors?.gold || '#c5a47e',
      border: `1px solid ${theme?.colors?.gold || '#c5a47e'}`,
      borderRadius: '4px',
      cursor: 'pointer',
      transition: theme?.transitions?.default || 'all 0.3s ease'
    },
    addButton: {
      padding: '10px 20px',
      backgroundColor: theme?.colors?.gold || '#c5a47e',
      color: theme?.colors?.black || '#1a1a1a',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      marginBottom: '20px',
      fontWeight: 'bold'
    },
    tabs: {
      display: 'flex',
      gap: '10px',
      marginBottom: '20px'
    },
    tab: {
      padding: '10px 20px',
      backgroundColor: theme?.colors?.darkGrey || '#2d2d2d',
      color: theme?.colors?.text || '#e0e0e0',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      transition: theme?.transitions?.default || 'all 0.3s ease'
    },
    activeTab: {
      backgroundColor: theme?.colors?.gold || '#c5a47e',
      color: theme?.colors?.black || '#1a1a1a',
      fontWeight: 'bold'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      backgroundColor: theme?.colors?.darkGrey || '#2d2d2d',
      borderRadius: '8px',
      overflow: 'hidden',
      boxShadow: theme?.shadows?.medium || '0 4px 20px rgba(0,0,0,0.4)'
    },
    th: {
      backgroundColor: theme?.colors?.gold || '#c5a47e',
      color: theme?.colors?.black || '#1a1a1a',
      padding: '12px',
      textAlign: 'left',
      fontWeight: 'bold'
    },
    td: {
      padding: '12px',
      borderBottom: `1px solid ${theme?.colors?.mediumGrey || '#404040'}`,
      color: theme?.colors?.text || '#e0e0e0'
    },
    editInput: {
      width: '100%',
      padding: '8px',
      backgroundColor: theme?.colors?.mediumGrey || '#404040',
      border: `1px solid ${theme?.colors?.gold || '#c5a47e'}`,
      borderRadius: '4px',
      color: theme?.colors?.text || '#e0e0e0'
    },
    editSelect: {
      width: '100%',
      padding: '8px',
      backgroundColor: theme?.colors?.mediumGrey || '#404040',
      border: `1px solid ${theme?.colors?.gold || '#c5a47e'}`,
      borderRadius: '4px',
      color: theme?.colors?.text || '#e0e0e0'
    },
    actionButton: {
      padding: '5px 10px',
      margin: '0 5px',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      transition: theme?.transitions?.default || 'all 0.3s ease'
    },
    saveButton: {
      backgroundColor: '#27ae60',
      color: 'white'
    },
    cancelButton: {
      backgroundColor: '#7f8c8d',
      color: 'white'
    },
    badge: {
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '12px',
      fontWeight: 'bold',
      display: 'inline-block'
    },
    pendingBadge: {
      backgroundColor: '#f39c12',
      color: '#1a1a1a'
    },
    completedBadge: {
      backgroundColor: '#27ae60',
      color: 'white'
    },
    cancelledBadge: {
      backgroundColor: '#e74c3c',
      color: 'white'
    },
    formContainer: {
      backgroundColor: theme?.colors?.darkGrey || '#2d2d2d',
      padding: '20px',
      borderRadius: '8px',
      marginBottom: '20px',
      border: `1px solid ${theme?.colors?.gold || '#c5a47e'}`
    },
    formInput: {
      width: '100%',
      padding: '10px',
      marginBottom: '10px',
      backgroundColor: theme?.colors?.mediumGrey || '#404040',
      border: `1px solid ${theme?.colors?.lightGrey || '#808080'}`,
      borderRadius: '4px',
      color: theme?.colors?.text || '#e0e0e0'
    },
    formSelect: {
      width: '100%',
      padding: '10px',
      marginBottom: '10px',
      backgroundColor: theme?.colors?.mediumGrey || '#404040',
      border: `1px solid ${theme?.colors?.lightGrey || '#808080'}`,
      borderRadius: '4px',
      color: theme?.colors?.text || '#e0e0e0'
    },
    previewImage: {
      width: '50px',
      height: '50px',
      objectFit: 'cover',
      marginTop: '5px',
      borderRadius: '4px',
      border: `1px solid ${theme?.colors?.gold || '#c5a47e'}`
    }
  };

  return (
    <div style={styles.container}>
      {/* En-tête */}
      <div style={styles.header}>
        <h1 style={styles.title}>Tableau de bord administrateur</h1>
        <button 
          style={styles.logoutButton}
          onClick={logout}
          onMouseEnter={e => {
            e.target.style.backgroundColor = theme?.colors?.gold || '#c5a47e';
            e.target.style.color = theme?.colors?.black || '#1a1a1a';
          }}
          onMouseLeave={e => {
            e.target.style.backgroundColor = 'transparent';
            e.target.style.color = theme?.colors?.gold || '#c5a47e';
          }}
        >
          Déconnexion
        </button>
      </div>

      {/* Onglets */}
      <div style={styles.tabs}>
        <button 
          style={{
            ...styles.tab,
            ...(activeTab === 'products' ? styles.activeTab : {})
          }}
          onClick={() => setActiveTab('products')}
        >
          Produits ({products.length})
        </button>
        <button 
          style={{
            ...styles.tab,
            ...(activeTab === 'orders' ? styles.activeTab : {})
          }}
          onClick={() => setActiveTab('orders')}
        >
          Commandes ({orders.length})
        </button>
      </div>

      {/* Tableau des produits */}
      {activeTab === 'products' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ color: theme?.colors?.gold }}>Gestion des produits</h2>
            <button 
              style={styles.addButton}
              onClick={() => setShowAddForm(!showAddForm)}
            >
              {showAddForm ? '❌ Annuler' : '➕ Ajouter un produit'}
            </button>
          </div>

          {/* Formulaire d'ajout */}
          {showAddForm && (
            <div style={styles.formContainer}>
              <h3 style={{ color: theme?.colors?.gold, marginBottom: '15px' }}>Nouveau produit</h3>
              <input
                type="text"
                name="name"
                placeholder="Nom du produit"
                value={newProduct.name}
                onChange={handleAddChange}
                style={styles.formInput}
              />
              <select
                name="category"
                value={newProduct.category}
                onChange={handleAddChange}
                style={styles.formSelect}
              >
                <option value="T-shirts">T-shirts</option>
                <option value="Pantalons">Pantalons</option>
                <option value="Chaussures">Chaussures</option>
                <option value="Parfums">Parfums</option>
              </select>
              <input
                type="number"
                name="price"
                placeholder="Prix (€)"
                value={newProduct.price}
                onChange={handleAddChange}
                style={styles.formInput}
              />
              <textarea
                name="description"
                placeholder="Description"
                value={newProduct.description}
                onChange={handleAddChange}
                style={styles.formInput}
                rows="3"
              />
              <input
                type="number"
                name="stock_quantity"
                placeholder="Stock"
                value={newProduct.stock_quantity}
                onChange={handleAddChange}
                style={styles.formInput}
              />
              <input
                type="text"
                name="images"
                placeholder="URL de l'image (ex: http://localhost:5000/uploads/image.png)"
                value={newProduct.images}
                onChange={handleAddChange}
                style={styles.formInput}
              />
              {newProduct.images && (
                <img 
                  src={newProduct.images} 
                  alt="aperçu"
                  style={styles.previewImage}
                  onError={(e) => e.target.src = 'https://via.placeholder.com/50'}
                />
              )}
              <button
                onClick={handleAddSubmit}
                style={{
                  ...styles.addButton,
                  width: '100%',
                  marginTop: '10px'
                }}
              >
                ✅ Enregistrer le produit
              </button>
            </div>
          )}

          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>Image</th>
                <th style={styles.th}>Nom</th>
                <th style={styles.th}>Catégorie</th>
                <th style={styles.th}>Prix</th>
                <th style={styles.th}>Stock</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id}>
                  {editingProduct === product.id ? (
                    // Mode édition
                    <>
                      <td style={styles.td}>{product.id}</td>
                      <td style={styles.td}>
                        <input
                          type="text"
                          name="images"
                          value={editForm.images}
                          onChange={handleEditChange}
                          style={styles.editInput}
                          placeholder="URL image"
                        />
                        {editForm.images && (
                          <img 
                            src={editForm.images} 
                            alt="aperçu"
                            style={styles.previewImage}
                            onError={(e) => e.target.src = 'https://via.placeholder.com/50'}
                          />
                        )}
                      </td>
                      <td style={styles.td}>
                        <input
                          type="text"
                          name="name"
                          value={editForm.name}
                          onChange={handleEditChange}
                          style={styles.editInput}
                        />
                      </td>
                      <td style={styles.td}>
                        <select
                          name="category"
                          value={editForm.category}
                          onChange={handleEditChange}
                          style={styles.editSelect}
                        >
                          <option value="T-shirts">T-shirts</option>
                          <option value="Pantalons">Pantalons</option>
                          <option value="Chaussures">Chaussures</option>
                          <option value="Parfums">Parfums</option>
                        </select>
                      </td>
                      <td style={styles.td}>
                        <input
                          type="number"
                          name="price"
                          value={editForm.price}
                          onChange={handleEditChange}
                          style={styles.editInput}
                        />
                      </td>
                      <td style={styles.td}>
                        <input
                          type="number"
                          name="stock_quantity"
                          value={editForm.stock_quantity}
                          onChange={handleEditChange}
                          style={styles.editInput}
                        />
                      </td>
                      <td style={styles.td}>
                        <button 
                          style={{...styles.actionButton, ...styles.saveButton}}
                          onClick={() => handleEditSubmit(product.id)}
                        >
                          💾
                        </button>
                        <button 
                          style={{...styles.actionButton, ...styles.cancelButton}}
                          onClick={() => setEditingProduct(null)}
                        >
                          ❌
                        </button>
                      </td>
                    </>
                  ) : (
                    // Mode affichage normal
                    <>
                      <td style={styles.td}>{product.id}</td>
                      <td style={styles.td}>
                        <img 
                          src={getImageUrl(product.images)} 
                          alt={product.name}
                          style={styles.previewImage}
                          onError={(e) => e.target.src = 'https://via.placeholder.com/50'}
                        />
                      </td>
                      <td style={styles.td}>{product.name}</td>
                      <td style={styles.td}>{product.category}</td>
                      <td style={styles.td}>{product.price} €</td>
                      <td style={styles.td}>{product.stock_quantity || 0}</td>
                      <td style={styles.td}>
                        <button 
                          style={{
                            padding: '5px 10px',
                            margin: '0 5px',
                            backgroundColor: 'transparent',
                            color: theme?.colors?.gold,
                            border: `1px solid ${theme?.colors?.gold}`,
                            borderRadius: '4px',
                            cursor: 'pointer'
                          }}
                          onClick={() => handleEditClick(product)}
                        >
                          ✏️
                        </button>
                        <button 
                          style={{
                            padding: '5px 10px',
                            margin: '0 5px',
                            backgroundColor: 'transparent',
                            color: '#e74c3c',
                            border: '1px solid #e74c3c',
                            borderRadius: '4px',
                            cursor: 'pointer'
                          }}
                          onClick={() => handleDelete(product.id)}
                        >
                          🗑️
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tableau des commandes */}
      {activeTab === 'orders' && (
        <div>
          <h2 style={{ color: theme?.colors?.gold, marginBottom: '20px' }}>Gestion des commandes</h2>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>Client</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Produit</th>
                <th style={styles.th}>Date</th>
                <th style={styles.th}>Statut</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id}>
                  <td style={styles.td}>{order.id}</td>
                  <td style={styles.td}>{order.first_name} {order.last_name}</td>
                  <td style={styles.td}>{order.email}</td>
                  <td style={styles.td}>{order.product_name || `ID: ${order.product_id}`}</td>
                  <td style={styles.td}>{new Date(order.order_date).toLocaleDateString()}</td>
                  <td style={styles.td}>
                    <span style={{
                      ...styles.badge,
                      ...(order.status === 'En attente' ? styles.pendingBadge : 
                          order.status === 'Complétée' ? styles.completedBadge : 
                          styles.cancelledBadge)
                    }}>
                      {order.status || 'En attente'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
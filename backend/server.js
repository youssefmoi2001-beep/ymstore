const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const jwt = require('jsonwebtoken');
const path = require('path'); // ← AJOUTÉ pour les images
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Servir les images uploadées (DOSSIER PUBLIC)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connexion à PostgreSQL
const pool = new Pool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME
});

// Test de connexion
pool.connect((err) => {
    if (err) {
        console.error('❌ Erreur de connexion à PostgreSQL:', err);
    } else {
        console.log('✅ Connecté à PostgreSQL');
    }
});

// ==================== ROUTES PUBLIQUES ====================

// Accueil
app.get('/', (req, res) => {
    res.json({ message: 'Bienvenue sur YMstore API' });
});

// Récupérer tous les produits
app.get('/api/products', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM products ORDER BY category, id');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Récupérer les produits par catégorie
app.get('/api/products/category/:category', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM products WHERE category = $1',
            [req.params.category]
        );
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Récupérer un produit par son ID
app.get('/api/products/:id', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM products WHERE id = $1',
            [req.params.id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Produit non trouvé' });
        }
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Créer une commande
app.post('/api/orders', async (req, res) => {
    try {
        const { product_id, first_name, last_name, address, email } = req.body;
        const result = await pool.query(
            'INSERT INTO orders (product_id, first_name, last_name, address, email) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [product_id, first_name, last_name, address, email]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ==================== ROUTES ADMIN ====================

// Login admin
app.post('/api/admin/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Vérifier si l'admin existe
        const result = await pool.query(
            'SELECT * FROM admins WHERE email = $1 AND password = $2',
            [email, password]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
        }

        const admin = result.rows[0];

        // Créer le token JWT
        const token = jwt.sign(
            { id: admin.id, email: admin.email },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            token,
            admin: { id: admin.id, email: admin.email }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Middleware de vérification du token
const verifyToken = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Token manquant' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.admin = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ error: 'Token invalide' });
    }
};

// Récupérer toutes les commandes (admin seulement)
app.get('/api/admin/orders', verifyToken, async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT o.*, p.name as product_name FROM orders o LEFT JOIN products p ON o.product_id = p.id ORDER BY o.order_date DESC'
        );
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Mettre à jour un produit (admin seulement)
app.put('/api/admin/products/:id', verifyToken, async (req, res) => {
    try {
        const { name, price, description, stock_quantity } = req.body;
        const result = await pool.query(
            'UPDATE products SET name = $1, price = $2, description = $3, stock_quantity = $4 WHERE id = $5 RETURNING *',
            [name, price, description, stock_quantity, req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Produit non trouvé' });
        }

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Supprimer un produit (admin seulement)
app.delete('/api/admin/products/:id', verifyToken, async (req, res) => {
    try {
        const result = await pool.query(
            'DELETE FROM products WHERE id = $1 RETURNING *',
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Produit non trouvé' });
        }

        res.json({ message: 'Produit supprimé avec succès' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Démarrer le serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});
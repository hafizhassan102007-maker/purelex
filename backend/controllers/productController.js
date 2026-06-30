import { getProducts, addProduct, deleteProduct } from '../models/Product.js';

export const getAllProducts = async (req, res) => {
  try {
    const products = await getProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving products', error: error.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { title, description, price, imageUrl, ingredients, benefits, weight } = req.body;
    
    if (!title || !description || !price || !imageUrl) {
      return res.status(400).json({ message: 'Title, description, price, and imageUrl are required.' });
    }

    const newProduct = await addProduct({
      title,
      description,
      price: parseFloat(price),
      imageUrl,
      ingredients: Array.isArray(ingredients) ? ingredients : (ingredients ? ingredients.split(',').map(i => i.trim()) : []),
      benefits: Array.isArray(benefits) ? benefits : (benefits ? benefits.split(',').map(b => b.trim()) : []),
      weight: weight || '120g'
    });

    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: 'Error creating product', error: error.message });
  }
};

export const deleteProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await deleteProduct(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully', product: deleted });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting product', error: error.message });
  }
};

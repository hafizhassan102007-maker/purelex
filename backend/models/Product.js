import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  imageUrl: { type: String, required: true },
  ingredients: [String],
  benefits: [String],
  weight: String,
  createdAt: { type: Date, default: Date.now }
});

const ProductModel = mongoose.model('Product', productSchema);

// JSON Fallback path
const jsonPath = path.resolve('data/products.json');

// Ensure data folder and file exists
const ensureJsonFile = () => {
  const dir = path.dirname(jsonPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(jsonPath)) {
    // Write default soaps
    const defaultProducts = [
      {
        id: "1",
        title: "Lavender Gold Blossom",
        description: "A calming soap made from French lavender buds, infused with pure honey, colloidal oatmeal, and enriched with shea butter. Provides an elegant, creamy lather for deep relaxation and skin nourishment.",
        price: 15,
        imageUrl: "https://images.unsplash.com/photo-1607006342411-92f1fbf04652?auto=format&fit=crop&q=80&w=600",
        ingredients: ["Saponified Olive Oil", "Coconut Oil", "Shea Butter", "Colloidal Oatmeal", "Lavender Essential Oil", "Raw Honey"],
        benefits: ["Moisturizes dry skin", "Calms skin irritation", "Promotes relaxation", "Gentle exfoliation"],
        weight: "120g",
        createdAt: new Date().toISOString()
      },
      {
        id: "2",
        title: "Sandalwood Silk",
        description: "An exotic formulation containing premium Mysore sandalwood oil, goats milk, and sweet almond oil. This soap leaves your skin with a velvety, silk-like finish and an alluring woodsy aroma.",
        price: 18,
        imageUrl: "https://images.unsplash.com/photo-1546554137-f86b9593a222?auto=format&fit=crop&q=80&w=600",
        ingredients: ["Saponified Olive Oil", "Goats Milk", "Sweet Almond Oil", "Sandalwood Oil", "Gold Dust Accent"],
        benefits: ["Anti-inflammatory properties", "Soothes skin texture", "Rich conditioning", "Subtle warm fragrance"],
        weight: "125g",
        createdAt: new Date().toISOString()
      },
      {
        id: "3",
        title: "Citrus Verbena Mist",
        description: "A refreshing, energizing artisan soap crafted with organic verbena leaves, lime peel zest, and avocado oil. Perfect for an uplifting morning ritual that wakes up the senses and revitalizes dull skin.",
        price: 14,
        imageUrl: "https://images.unsplash.com/photo-1605264964528-06403738d6df?auto=format&fit=crop&q=80&w=600",
        ingredients: ["Saponified Olive Oil", "Avocado Oil", "Verb Verbena Leaves", "Lime Peel", "Lemongrass Essential Oil"],
        benefits: ["Energizes and tones", "Clarifies skin blemishes", "Rich in antioxidants", "Zesty morning aromatherapy"],
        weight: "115g",
        createdAt: new Date().toISOString()
      }
    ];
    fs.writeFileSync(jsonPath, JSON.stringify(defaultProducts, null, 2));
  }
};

export const getProducts = async () => {
  if (mongoose.connection.readyState === 1) {
    return await ProductModel.find().sort({ createdAt: -1 });
  } else {
    ensureJsonFile();
    const data = fs.readFileSync(jsonPath, 'utf8');
    return JSON.parse(data);
  }
};

export const addProduct = async (productData) => {
  if (mongoose.connection.readyState === 1) {
    const newProduct = new ProductModel(productData);
    return await newProduct.save();
  } else {
    ensureJsonFile();
    const data = fs.readFileSync(jsonPath, 'utf8');
    const products = JSON.parse(data);
    const newProduct = {
      id: Date.now().toString(),
      ...productData,
      createdAt: new Date().toISOString()
    };
    products.unshift(newProduct);
    fs.writeFileSync(jsonPath, JSON.stringify(products, null, 2));
    return newProduct;
  }
};

export const deleteProduct = async (id) => {
  if (mongoose.connection.readyState === 1) {
    return await ProductModel.findByIdAndDelete(id);
  } else {
    ensureJsonFile();
    const data = fs.readFileSync(jsonPath, 'utf8');
    let products = JSON.parse(data);
    const productToDelete = products.find(p => p.id === id || p._id === id);
    products = products.filter(p => p.id !== id && p._id !== id);
    fs.writeFileSync(jsonPath, JSON.stringify(products, null, 2));
    return productToDelete;
  }
};

export default ProductModel;

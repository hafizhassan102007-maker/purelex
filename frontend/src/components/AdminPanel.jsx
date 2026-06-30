import React, { useState, useEffect } from 'react';
import { apiFetch } from '../api';
import { Shield, Plus, Trash2, Mail, ShoppingBag, Eye, Calendar, LogOut, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AdminPanel({ onClose, products, onDeleteProduct, onAddProduct }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('products'); // products | orders | feedback
  
  // Data lists
  const [orders, setOrders] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [adminToken, setAdminToken] = useState('');

  // Form states for new product
  const [newProduct, setNewProduct] = useState({
    title: '',
    description: '',
    price: '',
    imageUrl: '',
    ingredients: '',
    benefits: '',
    weight: '120g'
  });
  const [formSuccess, setFormSuccess] = useState('');
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  // Load orders and feedback once authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchAdminData();
    }
  }, [isAuthenticated]);

  const fetchAdminData = async () => {
    try {
      const headers = { 'x-admin-password': adminToken };
      
      const ordersRes = await apiFetch('/api/orders', { headers });
      const ordersData = await ordersRes.json();
      if (ordersRes.ok) setOrders(ordersData);

      const feedbackRes = await apiFetch('/api/feedback', { headers });
      const feedbackData = await feedbackRes.json();
      if (feedbackRes.ok) setFeedback(feedbackData);
    } catch (err) {
      console.error('Error fetching admin details:', err);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const response = await apiFetch('/api/admin/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setIsAuthenticated(true);
        setAdminToken(password);
      } else {
        setLoginError('Invalid administrator credentials.');
      }
    } catch (err) {
      setLoginError('Unable to verify. Backend connection offline.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPassword('');
    setAdminToken('');
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');

    if (!newProduct.title || !newProduct.description || !newProduct.price || !newProduct.imageUrl) {
      setFormError('Please fill in all mandatory fields.');
      return;
    }

    setLoading(true);

    try {
      const response = await apiFetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': adminToken
        },
        body: JSON.stringify(newProduct)
      });

      const data = await response.json();
      if (response.ok) {
        onAddProduct(data); // update parent catalog state
        setFormSuccess('New artisan soap added to catalog!');
        setNewProduct({
          title: '',
          description: '',
          price: '',
          imageUrl: '',
          ingredients: '',
          benefits: '',
          weight: '120g'
        });
      } else {
        setFormError(data.message || 'Failed to create product.');
      }
    } catch (err) {
      setFormError('Failed to connect to the backend server.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProductClick = async (id) => {
    if (window.confirm('Are you sure you want to delete this soap from the catalog?')) {
      try {
        const response = await apiFetch(`/api/products/${id}`, {
          method: 'DELETE',
          headers: { 'x-admin-password': adminToken }
        });
        if (response.ok) {
          onDeleteProduct(id); // update parent catalog state
        } else {
          alert('Failed to delete the product.');
        }
      } catch (err) {
        alert('Server connection error.');
      }
    }
  };

  const handleDeleteInquiryClick = async (id) => {
    if (window.confirm('Are you sure you want to delete this inquiry?')) {
      try {
        const response = await apiFetch(`/api/feedback/${id}`, {
          method: 'DELETE',
          headers: { 'x-admin-password': adminToken }
        });
        if (response.ok) {
          setFeedback((prev) => prev.filter((item) => (item._id || item.id) !== id));
        } else {
          const data = await response.json().catch(() => ({}));
          alert(data.message || 'Failed to delete the inquiry.');
        }
      } catch (err) {
        alert('Server connection error.');
      }
    }
  };

  const handleSendTestEmail = async () => {
    const email = window.prompt('Enter an email address to receive a test confirmation email:');
    if (!email) return;

    try {
      const response = await apiFetch('/api/orders/test-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': adminToken
        },
        body: JSON.stringify({
          customerEmail: email,
          customerName: 'Test Customer',
          orderId: 'TEST-ORDER',
          totalAmount: 0,
          items: []
        })
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        alert(`Test email sent to ${email}`);
      } else {
        alert(data.message || 'Failed to send test email.');
      }
    } catch (err) {
      alert('Server connection error.');
    }
  };

  if (!isAuthenticated) {
    /* Login Prompt Card */
    return (
      <div className="min-h-screen bg-luxury-ivory flex items-center justify-center px-6 py-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white max-w-md w-full p-8 border border-luxury-champagne/10 shadow-xl text-center rounded-sm"
        >
          <div className="mx-auto mb-6 p-4 bg-luxury-alabaster rounded-full text-luxury-gold w-fit">
            <Shield size={32} className="stroke-[1.5]" />
          </div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-semibold mb-2 block font-sans">
            Security Checkpoint
          </span>
          <h2 className="font-serif text-2xl font-bold text-luxury-charcoal mb-4">Admin Dashboard</h2>
          <p className="font-sans text-xs text-luxury-stone font-light max-w-xs mx-auto mb-6 leading-relaxed">
            Please enter your admin credentials to access product schemas, user feedback, and order records.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin Password (default: admin123)"
              required
              className="w-full px-4 py-3 border border-luxury-champagne/30 bg-luxury-ivory text-sm font-sans text-luxury-charcoal focus:outline-none focus:border-luxury-gold text-center rounded-sm"
            />
            {loginError && <p className="text-red-500 text-xs font-sans font-light">{loginError}</p>}
            
            <div className="flex space-x-3 pt-2">
              <button 
                type="button"
                onClick={onClose}
                className="w-1/2 py-3 border border-luxury-charcoal text-luxury-charcoal text-xs uppercase tracking-widest font-semibold hover:bg-luxury-charcoal hover:text-white transition-all rounded-sm flex items-center justify-center space-x-1.5"
              >
                <ArrowLeft size={12} />
                <span>Exit Panel</span>
              </button>
              <button 
                type="submit"
                className="w-1/2 py-3 bg-luxury-gold text-white text-xs uppercase tracking-widest font-semibold hover:bg-luxury-charcoal transition-all rounded-sm"
              >
                Authenticate
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    );
  }

  /* Logged In Dashboard View */
  return (
    <div className="min-h-screen bg-luxury-ivory pb-24">
      {/* Admin Subheader */}
      <header className="bg-white border-b border-luxury-champagne/10 shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Shield size={20} className="text-luxury-gold" />
            <h1 className="font-serif text-xl font-bold text-luxury-charcoal">PureLex Administration</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={onClose}
              className="text-xs font-sans font-semibold text-luxury-stone hover:text-luxury-charcoal flex items-center space-x-1 border border-luxury-champagne/45 px-3.5 py-1.5 rounded-full"
            >
              <ArrowLeft size={12} />
              <span>To Client Shop</span>
            </button>
            <button 
              onClick={handleLogout}
              className="p-2 text-luxury-stone hover:text-red-500 transition-colors"
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Tabs Controller */}
      <div className="max-w-7xl mx-auto px-6 mt-8">
        <div className="flex border-b border-luxury-champagne/10 space-x-8 text-sm font-sans uppercase tracking-wider font-semibold text-luxury-stone">
          <button 
            onClick={() => setActiveTab('products')}
            className={`pb-4 flex items-center space-x-2 border-b-2 transition-all ${activeTab === 'products' ? 'border-luxury-gold text-luxury-gold' : 'border-transparent hover:text-luxury-charcoal'}`}
          >
            <ShoppingBag size={15} />
            <span>Product Catalog</span>
          </button>
          <button 
            onClick={() => setActiveTab('orders')}
            className={`pb-4 flex items-center space-x-2 border-b-2 transition-all ${activeTab === 'orders' ? 'border-luxury-gold text-luxury-gold' : 'border-transparent hover:text-luxury-charcoal'}`}
          >
            <Shield size={15} />
            <span>Orders Queue ({orders.length})</span>
          </button>
          <button 
            onClick={() => setActiveTab('feedback')}
            className={`pb-4 flex items-center space-x-2 border-b-2 transition-all ${activeTab === 'feedback' ? 'border-luxury-gold text-luxury-gold' : 'border-transparent hover:text-luxury-charcoal'}`}
          >
            <Mail size={15} />
            <span>User Inquiries ({feedback.length})</span>
          </button>
        </div>

        {/* Tab Contents: PRODUCTS CATALOG */}
        {activeTab === 'products' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-10">
            {/* Column 1: Add New Soap Form */}
            <div className="lg:col-span-1 bg-white p-8 border border-luxury-champagne/10 shadow-sm rounded-sm self-start">
              <h3 className="font-serif text-lg font-bold text-luxury-charcoal mb-6 flex items-center space-x-2">
                <Plus size={18} className="text-luxury-gold" />
                <span>Create New Soap Bar</span>
              </h3>

              <form onSubmit={handleProductSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-luxury-charcoal font-semibold mb-1">
                    Soap Title *
                  </label>
                  <input 
                    type="text" 
                    value={newProduct.title}
                    onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
                    required
                    placeholder="E.g., Eucalyptus Peppermint"
                    className="w-full px-3 py-2 border border-luxury-champagne/30 bg-luxury-ivory text-sm font-sans text-luxury-charcoal focus:outline-none focus:border-luxury-gold rounded-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-sans uppercase tracking-widest text-luxury-charcoal font-semibold mb-1">
                      Price (Rs) *
                    </label>
                    <input 
                      type="number" 
                      step="0.01"
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                      required
                      placeholder="15.00"
                      className="w-full px-3 py-2 border border-luxury-champagne/30 bg-luxury-ivory text-sm font-sans text-luxury-charcoal focus:outline-none focus:border-luxury-gold rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-sans uppercase tracking-widest text-luxury-charcoal font-semibold mb-1">
                      Weight (g)
                    </label>
                    <input 
                      type="text" 
                      value={newProduct.weight}
                      onChange={(e) => setNewProduct({ ...newProduct, weight: e.target.value })}
                      placeholder="120g"
                      className="w-full px-3 py-2 border border-luxury-champagne/30 bg-luxury-ivory text-sm font-sans text-luxury-charcoal focus:outline-none focus:border-luxury-gold rounded-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-luxury-charcoal font-semibold mb-1">
                    Description *
                  </label>
                  <textarea 
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                    required
                    rows="3"
                    placeholder="Provide a luxurious sensory description of the ingredients and lather..."
                    className="w-full px-3 py-2 border border-luxury-champagne/30 bg-luxury-ivory text-sm font-sans text-luxury-charcoal focus:outline-none focus:border-luxury-gold rounded-sm resize-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-luxury-charcoal font-semibold mb-1">
                    Image URL *
                  </label>
                  <input 
                    type="url" 
                    value={newProduct.imageUrl}
                    onChange={(e) => setNewProduct({ ...newProduct, imageUrl: e.target.value })}
                    required
                    placeholder="https://images.unsplash.com/photo-..."
                    className="w-full px-3 py-2 border border-luxury-champagne/30 bg-luxury-ivory text-sm font-sans text-luxury-charcoal focus:outline-none focus:border-luxury-gold rounded-sm"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-luxury-charcoal font-semibold mb-1">
                    Ingredients (comma separated)
                  </label>
                  <input 
                    type="text" 
                    value={newProduct.ingredients}
                    onChange={(e) => setNewProduct({ ...newProduct, ingredients: e.target.value })}
                    placeholder="Saponified Coconut Oil, Shea Butter"
                    className="w-full px-3 py-2 border border-luxury-champagne/30 bg-luxury-ivory text-sm font-sans text-luxury-charcoal focus:outline-none focus:border-luxury-gold rounded-sm"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-sans uppercase tracking-widest text-luxury-charcoal font-semibold mb-1">
                    Benefits (comma separated)
                  </label>
                  <input 
                    type="text" 
                    value={newProduct.benefits}
                    onChange={(e) => setNewProduct({ ...newProduct, benefits: e.target.value })}
                    placeholder="Deep hydration, gentle exfoliation"
                    className="w-full px-3 py-2 border border-luxury-champagne/30 bg-luxury-ivory text-sm font-sans text-luxury-charcoal focus:outline-none focus:border-luxury-gold rounded-sm"
                  />
                </div>

                {formError && <p className="text-red-500 text-xs font-sans font-light">{formError}</p>}
                {formSuccess && <p className="text-green-500 text-xs font-sans font-medium">{formSuccess}</p>}

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-3 bg-luxury-charcoal hover:bg-luxury-gold text-white text-xs uppercase tracking-widest font-semibold transition-all rounded-sm"
                >
                  {loading ? 'Adding Soap...' : 'Add Soap to Catalog'}
                </button>
              </form>
            </div>

            {/* Column 2 & 3: Catalog Listing */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-serif text-lg font-bold text-luxury-charcoal mb-6">Current Soap Catalog ({products.length})</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {products.map((prod) => (
                  <div key={prod._id || prod.id} className="bg-white border border-luxury-champagne/10 p-4 rounded-sm flex items-center space-x-4 shadow-xs">
                    <img src={prod.imageUrl} alt={prod.title} className="w-16 h-16 object-cover bg-luxury-alabaster flex-shrink-0" />
                    <div className="flex-grow min-w-0">
                      <h4 className="font-serif text-sm font-bold text-luxury-charcoal truncate">{prod.title}</h4>
                      <span className="text-xs text-luxury-gold font-semibold">Rs{prod.price}</span>
                      <span className="text-[10px] text-luxury-stone font-light block uppercase tracking-wider">{prod.weight || '120g'}</span>
                    </div>
                    <button 
                      onClick={() => handleDeleteProductClick(prod._id || prod.id)}
                      className="p-2 text-luxury-stone hover:text-red-500 transition-colors"
                      title="Delete Product"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab Contents: ORDERS LIST */}
        {activeTab === 'orders' && (
          <div className="mt-10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif text-lg font-bold text-luxury-charcoal">Customer Orders Queue</h3>
              <button
                onClick={handleSendTestEmail}
                className="px-3 py-2 text-xs uppercase tracking-widest font-semibold text-luxury-charcoal border border-luxury-champagne/30 hover:border-luxury-gold hover:text-luxury-gold transition-all rounded-sm"
              >
                Send Test Email
              </button>
            </div>
            
            {orders.length === 0 ? (
              <div className="bg-white p-12 text-center border border-luxury-champagne/10 rounded-sm">
                <ShoppingBag className="mx-auto text-luxury-champagne stroke-[1.2] mb-4" size={40} />
                <p className="font-serif text-base text-luxury-charcoal font-semibold">No orders recorded yet</p>
                <p className="text-xs font-sans text-luxury-stone font-light mt-1">Orders placed via direct checkouts appear here.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {orders.map((order) => (
                  <div key={order._id || order.id} className="bg-white border border-luxury-champagne/10 p-6 rounded-sm shadow-xs flex flex-col md:flex-row md:items-start justify-between gap-6">
                    {/* Customer Info */}
                    <div className="space-y-1 md:max-w-xs">
                      <div className="flex items-center space-x-2 text-[10px] text-luxury-gold uppercase tracking-wider font-semibold">
                        <Calendar size={12} />
                        <span>{new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString()}</span>
                      </div>
                      <h4 className="font-serif text-base font-bold text-luxury-charcoal">{order.customerName}</h4>
                      <p className="text-xs font-sans text-luxury-stone">{order.customerEmail}</p>
                      <p className="text-xs font-sans text-luxury-stone font-medium">{order.customerPhone}</p>
                      {order.address && (
                        <p className="text-xs font-sans text-luxury-stone font-light bg-luxury-ivory p-2 border border-luxury-champagne/15 mt-2 rounded-sm italic">
                          {order.address}
                        </p>
                      )}
                    </div>

                    {/* Items Purchased */}
                    <div className="flex-grow space-y-2 max-w-md">
                      <span className="text-[10px] uppercase tracking-widest text-luxury-charcoal font-bold block mb-1">Items Summary</span>
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center text-xs font-sans text-luxury-stone">
                          <span>{item.title} (x{item.quantity})</span>
                          <span className="font-semibold text-luxury-charcoal">Rs{(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    {/* Total Amount */}
                    <div className="text-left md:text-right border-t md:border-t-0 border-luxury-champagne/10 pt-4 md:pt-0 self-stretch flex flex-row md:flex-col justify-between items-center md:justify-start md:items-end">
                      <span className="text-xs text-luxury-stone font-sans uppercase tracking-wider">Total amount</span>
                      <span className="text-xl font-sans font-bold text-luxury-gold md:mt-1">Rs{order.totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab Contents: USER INQUIRIES */}
        {activeTab === 'feedback' && (
          <div className="mt-10">
            <h3 className="font-serif text-lg font-bold text-luxury-charcoal mb-6">User Messages & Feedback</h3>

            {feedback.length === 0 ? (
              <div className="bg-white p-12 text-center border border-luxury-champagne/10 rounded-sm">
                <Mail className="mx-auto text-luxury-champagne stroke-[1.2] mb-4" size={40} />
                <p className="font-serif text-base text-luxury-charcoal font-semibold">No inquiries recorded yet</p>
                <p className="text-xs font-sans text-luxury-stone font-light mt-1">Inquiries submitted via the contact form appear here.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {feedback.map((fb) => (
                  <div key={fb._id || fb.id} className="bg-white border border-luxury-champagne/10 p-6 rounded-sm shadow-xs space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-serif text-base font-bold text-luxury-charcoal">{fb.name}</h4>
                        <a href={`mailto:${fb.email}`} className="text-xs text-luxury-gold hover:underline font-sans">{fb.email}</a>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="text-[10px] text-luxury-stone font-sans bg-luxury-ivory px-2 py-1 rounded-full border border-luxury-champagne/20">
                          {new Date(fb.createdAt).toLocaleDateString()}
                        </div>
                        <button
                          onClick={() => handleDeleteInquiryClick(fb._id || fb.id)}
                          className="p-2 text-luxury-stone hover:text-red-500 transition-colors"
                          title="Delete Inquiry"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs font-sans text-luxury-stone font-light leading-relaxed bg-luxury-ivory p-4 border border-luxury-champagne/10 rounded-sm">
                      "{fb.message}"
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}

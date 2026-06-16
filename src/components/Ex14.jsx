import React, { createContext, useContext, useState } from 'react';

// --- 1. THEME CONTEXT ---
const ThemeContext = createContext();
const themes = {
  light: { foreground: "#000000", background: "#eeeeee" },
  dark: { foreground: "#ffffff", background: "#334155" }
};

// --- 2. CART CONTEXT ---
const CartContext = createContext();
const initialDishes = [
  { id: 1, name: "Zucchipakoda", price: 1.99, description: "Deep fried Zucchini coated with mildly spiced Chickpea flour batter." },
  { id: 2, name: "Vadonut", price: 1.99, description: "A quintessential ConFusion experience, is it a vada or is it a donut?" },
  { id: 3, name: "ElaiCheese Cake", price: 2.99, description: "Your favorite cheesecake with an exotic Indian twist!" }
];

export default function Ex14_useContext() {
  // State quản lý Theme
  const [currentTheme, setCurrentTheme] = useState('light');
  const toggleTheme = () => setCurrentTheme(prev => prev === 'light' ? 'dark' : 'light');

  // State quản lý Giỏ hàng
  const [cart, setCart] = useState([]);
  const addToCart = (dish) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === dish.id);
      if (existing) {
        return prevCart.map(item => item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prevCart, { ...dish, quantity: 1 }];
    });
  };

  return (
    <ThemeContext.Provider value={{ theme: themes[currentTheme], toggleTheme, currentTheme }}>
      <CartContext.Provider value={{ cart, addToCart, initialDishes }}>
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
          <h2 style={{ color: '#7c3aed' }}>Exercise 14: useContext Hooks</h2>
          
          {/* Component Theme */}
          <ThemeComponent />
          
          {/* Component Giỏ hàng */}
          <RestaurantComponent />
        </div>
      </CartContext.Provider>
    </ThemeContext.Provider>
  );
}

// Sub-component xử lý thay đổi theme giao diện
function ThemeComponent() {
  const { theme, toggleTheme, currentTheme } = useContext(ThemeContext);
  return (
    <div style={{ background: theme.background, color: theme.foreground, padding: '20px', borderRadius: '8px', marginBottom: '20px', transition: 'all 0.3s' }}>
      <h4>1. Dynamic Theme Box</h4>
      <p>Chế độ hiện tại: <strong>{currentTheme.toUpperCase()}</strong></p>
      <button onClick={toggleTheme} className="btn btn-sm btn-dark">Đổi Theme Giao Diện</button>
    </div>
  );
}

// Sub-component hiển thị thực đơn và giỏ hàng kết nối với Context
function RestaurantComponent() {
  const { initialDishes, cart, addToCart } = useContext(CartContext);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', backgroundColor: '#fff', color: '#000' }}>
      <h4>2. Simple Restaurant Cart Application</h4>
      <div className="row mt-3">
        {/* Menu bên trái */}
        <div className="col-md-7">
          <h5>Menu Nhà Hàng</h5>
          {initialDishes.map(dish => (
            <div key={dish.id} style={{ borderBottom: '1px solid #eee', paddingBottom: '10px', marginBottom: '10px' }}>
              <div className="d-flex justify-content-between align-items-center">
                <strong>{dish.name} - ${dish.price}</strong>
                <button onClick={() => addToCart(dish)} className="btn btn-xs btn-primary" style={{ padding: '2px 8px', fontSize: '13px' }}>Thêm vào giỏ</button>
              </div>
              <small style={{ color: '#666' }}>{dish.description}</small>
            </div>
          ))}
        </div>
        
        {/* Giỏ hàng bên phải */}
        <div className="col-md-5" style={{ borderLeft: '1px solid #eee' }}>
          <h5>🛒 Giỏ Hàng ({totalItems})</h5>
          {cart.length === 0 ? <p style={{ fontStyle: 'italic', color: '#999' }}>Chưa có món nào.</p> : (
            <div>
              {cart.map(item => (
                <div key={item.id} className="d-flex justify-content-between" style={{ fontSize: '14px' }}>
                  <span>{item.name} x {item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <hr />
              <div className="d-flex justify-content-between" style={{ fontWeight: 'bold' }}>
                <span>Tổng cộng:</span>
                <span>${totalPrice}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
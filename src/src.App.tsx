import { useState } from 'react';
import { useCart } from './hooks/useCart';
import { useStoreData } from './hooks/useStoreData';
import { AdminPage } from './pages/AdminPage';
import { HomePage } from './pages/HomePage';

export function App() {
  const [view, setView] = useState<'home' | 'admin'>('home');
  const {
    products,
    categories,
    settings,
    upsertProduct,
    deleteProduct,
    setProductActive,
    addCategory,
    deleteCategory,
    updateSettings,
  } = useStoreData();

  const cart = useCart();

  if (view === 'admin') {
    return (
      <AdminPage
        products={products}
        categories={categories}
        settings={settings}
        onSaveProduct={upsertProduct}
        onDeleteProduct={deleteProduct}
        onToggleActive={setProductActive}
        onAddCategory={addCategory}
        onDeleteCategory={deleteCategory}
        onSaveSettings={updateSettings}
        onBackToSite={() => setView('home')}
      />
    );
  }

  return (
    <HomePage
      products={products}
      categories={categories}
      settings={settings}
      cartItems={cart.items}
      cartCount={cart.totalItems}
      cartSubtotal={cart.subtotal}
      isCartOpen={cart.isOpen}
      onOpenCart={() => cart.setIsOpen(true)}
      onCloseCart={() => cart.setIsOpen(false)}
      onAddToCart={cart.addItem}
      onUpdateQty={cart.updateQuantity}
      onRemoveFromCart={cart.removeItem}
      onClearCart={cart.clearCart}
      onGoAdmin={() => setView('admin')}
    />
  );
}

export default App;
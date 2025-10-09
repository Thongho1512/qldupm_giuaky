import React, { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { store } from './store/store';
import AppRoutes from './routes';
import { syncCart } from './features/cart/cartSlice';

function App() {
  useEffect(() => {
    store.dispatch(syncCart());
  }, []);

  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            // Giới hạn số toast hiển thị cùng lúc
            style: {
              background: '#fff',
              color: '#363636',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            },
            success: {
              iconTheme: {
                primary: '#10b981',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
              duration: 2000, // Giảm thời gian hiển thị lỗi
            },
          }}
          containerStyle={{
            top: 80,
          }}
          // Giới hạn chỉ hiển thị tối đa 3 toast
          gutter={8}
        />
      </BrowserRouter>
    </Provider>
  );
}

export default App;
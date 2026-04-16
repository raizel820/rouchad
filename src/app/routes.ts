import { createBrowserRouter } from 'react-router';
import { Root } from './Root';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { ProductDetail } from './pages/ProductDetail';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { AdminDashboard } from './pages/AdminDashboard';
import { OrderConfirmation } from './pages/OrderConfirmation';
import { OrderTracking } from './pages/OrderTracking';
import { ReturnsRefunds } from './pages/ReturnsRefunds';
import { HelpCenter } from './pages/HelpCenter';
import { Contact } from './pages/Contact';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'products', Component: Products },
      { path: 'product/:id', Component: ProductDetail },
      { path: 'cart', Component: Cart },
      { path: 'checkout', Component: Checkout },
      { path: 'profile', Component: Profile },
      { path: 'settings', Component: Settings },
      { path: 'order-confirmation', Component: OrderConfirmation },
      { path: 'order-tracking', Component: OrderTracking },
      { path: 'returns-refunds', Component: ReturnsRefunds },
      { path: 'help-center', Component: HelpCenter },
      { path: 'contact', Component: Contact },
    ],
  },
  {
    path: '/login',
    Component: Login,
  },
  {
    path: '/signup',
    Component: Signup,
  },
  {
    path: '/admin',
    Component: AdminDashboard,
  },
]);
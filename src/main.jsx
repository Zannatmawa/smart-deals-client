import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from 'react-router';
import RootLayouts from './layouts/RootLayouts.jsx';
import Home from './components/Home/Home.jsx';
import AllProducts from './components/AllProducts/AllProducts.jsx';
import AuthProvider from './components/Context/AuthProvider.jsx';
import Register from './components/Register/Register.jsx';
import MyBids from './components/MyBids/MyBids.jsx';
import MyProducts from './components/MyProducts/MyProducts.jsx';
import ProductDetails from './components/ProductDetails/ProductDetails.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayouts />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: 'allProducts',
        element: <AllProducts />
      },
      {
        path: 'register',
        element: <Register />
      },
      {
        path: 'myProducts',
        element: <MyProducts />
        // element: <PrivateRoute><MyProducts></MyProducts></PrivateRoute>
      },
      {
        path: 'myBids',
        // Component: MyBids
        // element: <PrivateRoute><MyBids></MyBids></PrivateRoute>
      },
      {
        path: '/productDetails/:id',
        element: <ProductDetails />,
        loader: ({ params }) =>
          fetch(`http://localhost:3000/products/${params.id}`),
      }

    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
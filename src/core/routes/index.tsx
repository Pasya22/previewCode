import Layout from '@/pages/layout/main';
import Loader from '@/shared/loader';
import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';

const Login = lazy(() => import('@/pages/login/main'));
const Brand = lazy(() => import('@/pages/brand/main'));
const Category = lazy(() => import('@/pages/category/main'));
const Product = lazy(() => import('@/pages/Product/main'));
const CreateProduct = lazy(() => import('@/pages/Product/create-v2'));

const Router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <Navigate to="/product" />,
      },
      {
        path: '/product',
        element: <Product />,
      },
      {
        path: '/product-create/:id?',
        element: <CreateProduct />,
      },
      {
        path: '/master-data/brand',
        element: <Brand />,
      },
      {
        path: '/master-data/category',
        element: <Category />,
      },
    ],
  },
  {
    path: '/login',
    element: (
      <Suspense fallback={<Loader />}>
        <Login />
      </Suspense>
    ),
  },
  {
    path: '*',
    element: <Navigate to="/login" />,
  },
]);

export default Router;

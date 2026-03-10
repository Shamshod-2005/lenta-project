import Layout from "@/components/layout/Layout";
import Home from "@/pages/Home";
import Orders from "@/pages/Orders";
import ProdectDetails from "@/pages/ProductDetails";
import Profile from "@/pages/Profile";
import Reviews from "@/pages/Reviews";
import ShoppingCart from "@/pages/ShoppingCart";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Navigate,
  Route,
  RouterProvider,
} from "react-router-dom";

const Router = () => {
  const routes = createBrowserRouter(
    createRoutesFromElements(
      <>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/cart" element={<ShoppingCart />} />
          <Route path="/product/:id" element={<ProdectDetails />} />

          <Route path="/orders" element={<Orders />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/profile" element={<Profile />} />

          <Route path="*" element={<div>404 Not Found</div>} />
        </Route>
      </>,
    ),
  );

  return <RouterProvider router={routes} />;
};

export default Router;

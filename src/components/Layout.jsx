import NavBar from './NavBar';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';

export const Layout = () => (
  <div className="d-flex flex-column min-vh-100">
    <NavBar />
    <main className="container my-4 flex-grow-1">
      <Outlet />
    </main>
    <Footer />
  </div>
);
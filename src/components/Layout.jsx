import { Outlet } from 'react-router-dom';
import Navbar from './Navbar'; // ปรับ path ตามจริง
import Footer from './Footer'; // ปรับ path ตามจริง

function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      
      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Layout;

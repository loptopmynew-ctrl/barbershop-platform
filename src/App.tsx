
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Barbers from "./components/Barbers";
import Gallery from "./components/Gallery";
import About from "./components/About";
import Contacts from "./components/Contacts";
import Booking from "./components/Booking";
import Footer from "./components/Footer";

function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Barbers />
        <Gallery />
        <About />
        <Booking />
        <Contacts />
      </main>
      <Footer />
    </>
  );
}

function AdminPage() {
  return (
    <main className="admin-placeholder">
      <h1>Панель управления</h1>
      <p>Здесь будет защищённая панель владельца барбершопа.</p>
      <a href="/">Вернуться на сайт</a>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

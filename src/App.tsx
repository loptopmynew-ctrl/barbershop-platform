
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

function HomePage() {
  return (
    <main>
      <h1>BARBERSHOP PLATFORM</h1>
      <p>Premium grooming experience.</p>
    </main>
  );
}

function AdminPage() {
  return (
    <main>
      <h1>Admin Dashboard</h1>
      <p>Management panel will be implemented here.</p>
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

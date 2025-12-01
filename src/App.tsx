// src/App.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Login } from "@pages/auth/Login";
import { Dashboard } from "@pages/dashboard/Dashboard";
import { Products } from "./pages/products/Products";
import { Customers } from "./pages/customers/Customers";
import { Billing } from "./pages/billing/Billing";
import { Settings } from "./pages/settings/Settings";
import { Layout } from "./layouts/Layout";
import { UserProvider } from "@/contexts/UserProvider";
import { ThemeProvider } from "@/contexts/ThemeProvider";

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <div className="min-h-screen bg-bg text-[var(--color-text-primary)] transition-colors duration-300">
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Login />} />
              <Route element={<Layout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/products" element={<Products />} />
                <Route path="/customers" element={<Customers />} />
                <Route path="/billing" element={<Billing />} />
                <Route path="/settings" element={<Settings />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </div>
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;

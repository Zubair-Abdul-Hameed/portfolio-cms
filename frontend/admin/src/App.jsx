// portfolio-cms\frontend\admin\src\App.jsx

import { Login } from "./app/pages/Login.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./app/AuthContext.jsx";
import { ProtectedRoute } from "./app/ProtectedRoute.jsx";
import { Dashboard } from "./app/pages/Dashboard.jsx";
import { About } from "./app/pages/About.jsx";
import { Messages } from "./app/pages/Messages.jsx";
import { Projects } from "./app/pages/Projects.jsx";
import { Skills } from "./app/pages/Skills.jsx";
import { NotFound } from "./app/pages/NotFound.jsx";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />

          {/* Private Routes */}
          <Route element={<ProtectedRoute />}>
            <Route index element={<Dashboard />} />
            <Route path="/about" element={<About />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/skills" element={<Skills />} />
          </Route>

          {/* Not found Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

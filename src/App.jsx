import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import UsersList from "./pages/UsersList.jsx";
import UserDetail from "./pages/Detail.jsx";
import "./App.css";

export default function App() {
  return (
    <div className="app-container">
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<UsersList />} />
          <Route path="/users/:id" element={<UserDetail />} />
        </Routes>
      </Layout>
    </div>
  );
}

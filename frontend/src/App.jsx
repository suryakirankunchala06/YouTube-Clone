import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

import Home from "./pages/Home";
import Watch from "./pages/Watch";
import Channel from "./pages/Channel";
import Auth from "./pages/Auth";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [search, setSearch] = useState("");

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="app">
      <Header
        search={search}
        setSearch={setSearch}
        toggleSidebar={toggleSidebar}
      />

      <div className="mainLayout">
        {/* ✅ fixed props */}
        <Sidebar isOpen={sidebarOpen} closeSidebar={closeSidebar} />

        <div className="pageContent">
          <Routes>
            <Route path="/" element={<Home search={search} />} />
            <Route path="/watch/:id" element={<Watch />} />
            <Route path="/channel" element={<Channel />} />
            <Route path="/auth" element={<Auth />} />

            {/* optional extra pages for sidebar items */}
            <Route path="/trending" element={<Home search={search} />} />
            <Route path="/subscriptions" element={<Home search={search} />} />
            <Route path="/library" element={<Home search={search} />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;

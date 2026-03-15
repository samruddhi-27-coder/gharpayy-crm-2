import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Conversations from "./pages/Conversations";
import Notifications from "./pages/Notifications";
import Reminders from "./pages/Reminders";
import Zones from "./pages/Zones";
import OwnerPortal from "./pages/OwnerPortal";
import Availability from "./pages/Availability";

function App() {

  return (

    <BrowserRouter>

      <div style={{ padding: "20px", background: "#eee" }}>

        <h1>Gharpayy CRM</h1>

        <nav style={{ display: "flex", gap: "20px" }}>

          <Link to="/">Home</Link>

          <Link to="/conversations">Conversations</Link>

          <Link to="/notifications">Notifications</Link>

          <Link to="/reminders">Reminders</Link>

          <Link to="/zones">Zones</Link>

          <Link to="/owner-portal">Owner Portal</Link>

          <Link to="/availability">Availability</Link>

        </nav>

      </div>

      <Routes>

        <Route
          path="/"
          element={
            <div style={{ padding: "40px" }}>
              <h2>Welcome to Gharpayy CRM Dashboard</h2>
            </div>
          }
        />

        <Route path="/conversations" element={<Conversations />} />

        <Route path="/notifications" element={<Notifications />} />

        <Route path="/reminders" element={<Reminders />} />

        <Route path="/zones" element={<Zones />} />

        <Route path="/owner-portal" element={<OwnerPortal />} />

        <Route path="/availability" element={<Availability />} />

      </Routes>

    </BrowserRouter>

  );

}

export default App;
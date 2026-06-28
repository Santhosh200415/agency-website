import { useEffect, useState } from "react";

import AppRoutes from "./routes/AppRoutes";
import Loader from "./components/Loader/Loader";
import ScrollTop from "./components/ScrollTop/ScrollTop";

import "./App.css";
import "./styles/globals.css";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <AppRoutes />
      <ScrollTop />
    </>
  );
}

export default App;
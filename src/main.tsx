import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import App2 from "./App2.tsx";

// Проверяем URL hash для выбора варианта сайта
function getVariant() {
  return window.location.hash === '#v2' ? 'v2' : 'v1';
}

function Root() {
  const [variant, setVariant] = React.useState(getVariant());

  React.useEffect(() => {
    const handleHashChange = () => {
      setVariant(getVariant());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return variant === 'v2' ? <App2 /> : <App />;
}

ReactDOM.createRoot(document.getElementById("root")!).render(<Root />);

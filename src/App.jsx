
import { Routes, Route, Navigate,  } from "react-router-dom";

import { useEffect } from "react";
import { useSelector } from "react-redux";
import CustomCursor from "./components/animations/CustomCursor";
import Home from "./pages/Home";
import CVPage from "./pages/CVPage";
import ProjectDetails from "./pages/ProjectDetails";
import NotFound from "./pages/NotFound";
import PageLoader from "./components/animations/PageLoader";

function App() {
  const theme = useSelector((state) => state.theme.mode);
  const language = useSelector((state) => state.language.current);

  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );

    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language]);



function ScrollToTopOnRefresh() {
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, []);

  return null;
}
  return (
    <>
      <ScrollToTopOnRefresh />
     <PageLoader />
     <CustomCursor/>
      <Routes>

      <Route path="/" element={<Home />} />

      {/* <Route path="/cv" element={<CVPage />} /> */}

      {/* <Route
        path="/projects/:projectId"
        element={<ProjectDetails />}
      /> */}

      <Route path="*" element={<Navigate to="/NotFound404" replace />} />
      <Route path="/NotFound404" element={<NotFound />} />
    </Routes>
    </>
  
  );
}

export default App;

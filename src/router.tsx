import { BrowserRouter, Routes, Route } from "react-router-dom";
import IndexPage from "./pages/IndexPage";
import FavoritePage from "./pages/FavoritesPage";
import Layouts from "./layouts/Layouts";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layouts />}>
          <Route path="/" element={<IndexPage />} index />
          <Route path="/favoritos" element={<FavoritePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

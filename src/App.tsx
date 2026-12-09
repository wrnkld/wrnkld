import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ScrollToTop } from "./components/ScrollToTop";
import { Analytics } from "@vercel/analytics/react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Experience from "./pages/about/Experience";

import MonteCarlo from "./pages/work/MonteCarlo";
import Tanium from "./pages/work/Tanium";
import Books from "./pages/about/Books";
import Records from "./pages/about/Records";
import Nyrb from "./pages/words/Nyrb";
import Essay, { OldEssayRedirect } from "./pages/words/Essay";

const App = () => (
  <>
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/preview" element={<Navigate to="/" replace />} />
        <Route path="/about/experience" element={<Experience />} />

        <Route path="/work/montecarlo" element={<MonteCarlo />} />
        <Route path="/work/tanium" element={<Tanium />} />
        <Route path="/about/books" element={<Books />} />
        <Route path="/about/records" element={<Records />} />
        <Route path="/words/nyrb" element={<Nyrb />} />
        <Route path="/words/:slug" element={<Essay />} />
        <Route path="/designai/:slug" element={<OldEssayRedirect />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
    <Analytics />
  </>
);

export default App;

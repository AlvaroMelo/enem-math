// App routing shell
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import TopicSelectPage from "./pages/TopicSelectPage";
import PracticePage from "./pages/PracticePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/topics" element={<TopicSelectPage />} />
          <Route path="/practice" element={<PracticePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import PostList from "./components/PostList";
import PostDetail from "./components/PostDetail";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<PostList />} />          {/* list */}
          <Route path="/posts/:slug" element={<PostDetail />} /> {/* :slug = URL param */}
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App

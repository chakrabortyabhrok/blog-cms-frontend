
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PostList from "./components/PostList";
import PostDetail from "./components/PostDetail";

function App() {
  return (
    <BrowserRouter>
      <h1>Blog</h1>
      <Routes>
        <Route path="/" element={<PostList />} />          {/* list */}
        <Route path="/posts/:slug" element={<PostDetail />} /> {/* :slug = URL param */}
      </Routes>
    </BrowserRouter>
  );
}

export default App
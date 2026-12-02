import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_BASE_URL;

export default function PostList() {
  const [posts, setPosts] = useState([]);       // posts from the API
  const [loading, setLoading] = useState(true); // true until the fetch finishes
  const [error, setError] = useState(null);      // error message, if any

  useEffect(() => {
    async function getPosts() {
      try {
        const res = await fetch(`${API_URL}/api/posts/`);

        // fetch only fails on network errors, so check the status code ourselves
        if (!res.ok) {
          throw new Error(`Server responded with ${res.status}`);
        }

        const data = await res.json();
        setPosts(data.results); // DRF puts paginated posts in "results"
      } catch (err) {
        console.error(err); // full error for debugging
        setError("Could not load posts. Is the backend running?"); // simple message for users
      } finally {
        setLoading(false); // stop loading whether it worked or not
      }
    }
    getPosts();
  }, []); // run once when the component loads

  // show loading, then error, then empty state, then the posts
  if (loading) return <p>Loading…</p>;
  if (error) return <p role="alert">{error}</p>;
  if (posts.length === 0) return <p>No posts yet</p>;

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id ?? post.slug}>
          <h3>{post.title}</h3>
          <h3>
            <Link to={`/posts/${post.slug}`}>{post.title}</Link>
          </h3>
          <p>{post.excerpt}</p>
          <span>{post.category?.name ?? post.category}</span> {/* category can be an object or a plain string */}
        </li>
      ))}
    </ul>
  );
}

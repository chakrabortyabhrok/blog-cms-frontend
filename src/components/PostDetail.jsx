import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_BASE_URL;

export default function PostDetail() {
  const { slug } = useParams();      // reads the :slug from the URL
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function getPost() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${API_URL}/api/posts/${slug}/`);

        if (res.status === 404) {
          const err = new Error("Post not found");
          err.status = 404;
          throw err;
        }
        if (!res.ok) {
          throw new Error(`Server responded with ${res.status}`);
        }
        const data = await res.json();
        setPost(data);
      } catch (err) {
        setError(err.status === 404 ? err.message : "Could not load this post.");
      } finally {
        setLoading(false);
      }
    }
    getPost();
  }, [slug]);

  if (loading) return <p>Loading…</p>;
  if (error) return <p role="alert">{error}</p>;

  return (
    <article>
      <Link to="/">← All posts</Link>
      <h1>{post.title}</h1>
      <p>{post.category?.name ?? post.category} · {post.published_at}</p>
      <div>{post.content}</div>
    </article>
  );
}
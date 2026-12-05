import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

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

  if (loading) return <p className="text-gray-500">Loading…</p>;
  if (error) return <p role="alert" className="text-red-600">{error}</p>;

  return (
    <article>
      <h1 className="text-3xl font-bold text-gray-900">{post.title}</h1>
      <p className="mt-2 text-sm text-gray-500">
        {/* slice keeps just "2025-09-28" from "2025-09-28T05:44:50Z" */}
        {post.category?.name ?? post.category} · {post.published_date?.slice(0, 10)}
      </p>
      {/* whitespace-pre-line keeps the line breaks from the post text */}
      <div className="mt-6 leading-relaxed whitespace-pre-line">{post.content}</div>
    </article>
  );
}
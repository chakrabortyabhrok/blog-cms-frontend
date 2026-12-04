import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_BASE_URL;

export default function PostList() {
  const [posts, setPosts] = useState([]);       // posts from the API
  const [loading, setLoading] = useState(true); // true until the fetch finishes
  const [error, setError] = useState(null);      // error message, if any

  const [categories, setCategories] = useState([]);              // list of categories for the buttons
  const [selectedCategory, setSelectedCategory] = useState("all"); // slug of the clicked category

  // get the categories once, when the page loads
  useEffect(() => {
    async function getCategories() {
      try {
        const res = await fetch(`${API_URL}/api/categories/`);
        const data = await res.json();
        setCategories(data); // categories are a plain list, no "results"
      } catch (err) {
        console.error(err); // if this fails, we still show the "All" button
      }
    }
    getCategories();
  }, []);

  // get the posts, and get them again every time the category changes
  useEffect(() => {
    async function getPosts() {
      setLoading(true); // show "Loading…" again when switching category
      setError(null);   // clear any old error

      // "all" means no filter, otherwise add ?category=<slug>
      let url = `${API_URL}/api/posts/`;
      if (selectedCategory !== "all") {
        url = `${API_URL}/api/posts/?category=${selectedCategory}`;
      }

      try {
        const res = await fetch(url);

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
  }, [selectedCategory]); // run again whenever selectedCategory changes

  // decide what to show under the buttons
  let content;
  if (loading) {
    content = <p className="text-gray-500">Loading…</p>;
  } else if (error) {
    content = <p role="alert" className="text-red-600">{error}</p>;
  } else if (posts.length === 0) {
    content = <p className="text-gray-500">No posts in this category</p>;
  } else { 
    content = (
      <ul className="space-y-4">
        {posts.map((post) => (
          <li key={post.id ?? post.slug} className="rounded-lg border bg-white p-4">
            <h3 className="text-xl font-semibold text-gray-900 hover:underline">
              <Link to={`/posts/${post.slug}`}>{post.title}</Link>
            </h3>
            <p className="mt-1 text-gray-600">{post.excerpt}</p>
            <span className="mt-2 inline-block text-sm text-gray-500">
              {post.category?.name ?? post.category} {/* category can be an object or a plain string */}
            </span>
          </li>
        ))}
      </ul>
    );
  }

  // the clicked button is dark, the others are white
  function buttonClass(slug) {
    if (slug === selectedCategory) {
      return "rounded-full border px-3 py-1 text-sm bg-gray-900 text-white";
    }
    return "rounded-full border px-3 py-1 text-sm bg-white hover:bg-gray-100";
  }

  return (
    <div>
      {/* category buttons, always visible; flex-wrap moves them to a new line on small screens */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button className={buttonClass("all")} onClick={() => setSelectedCategory("all")}>
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            className={buttonClass(cat.slug)}
            onClick={() => setSelectedCategory(cat.slug)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {content}
    </div>
  );
}

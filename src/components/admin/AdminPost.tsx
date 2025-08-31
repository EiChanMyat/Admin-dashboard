import { useMemo, useState } from "react";
import { Search } from "lucide-react";

/* =====================
   Types
===================== */
type Post = {
  id: number;
  content: string;
  image: string;
  author: string;
  date: string;
  likes: number;
  comments: number;
};

type Repost = {
  id: number;
  originalPost: string;
  user: string;
  repostDate: string;
};

/* =====================
   Seed Data
===================== */
const postSeed: Post[] = [
  { id: 1, content: "Java programming tips", image: "https://via.placeholder.com/40", author: "Alice",   date: "2024-04-01", likes: 23, comments: 5 },
  { id: 2, content: "Assignment 5 submission", image: "https://via.placeholder.com/40", author: "Bob",   date: "2024-03-30", likes: 15, comments: 3 },
  { id: 3, content: "Exam preparation guide",  image: "https://via.placeholder.com/40", author: "Charlie",date: "2024-03-29", likes: 30, comments: 8 },
  { id: 4, content: "Class schedule update",   image: "https://via.placeholder.com/40", author: "Alice", date: "2024-03-28", likes: 8,  comments: 1 },
];

const repostSeed: Repost[] = [
  { id: 24, originalPost: "Cloud Computing Trends", user: "Alice Johnson", repostDate: "May 24, 2024" },
  { id: 23, originalPost: "Java for Beginners",     user: "Bob Smith",     repostDate: "May 21, 2024" },
  { id: 22, originalPost: "HTML5 and CSS3 Updates", user: "Carol Williams", repostDate: "May 18, 2024" },
  { id: 21, originalPost: "The Basics of Python",   user: "David Jones",    repostDate: "May 15, 2024" },
];

/* =====================
   Component
===================== */
export default function AdminPost() {
  const [postQuery, setPostQuery] = useState("");
  const [posts, setPosts] = useState<Post[]>(postSeed);

  const filteredPosts = useMemo(() => {
    const q = postQuery.toLowerCase().trim();
    if (!q) return posts;
    return posts.filter((p) =>
      [p.id, p.content, p.author, p.date].join(" ").toLowerCase().includes(q)
    );
  }, [postQuery, posts]);

  const deletePost = (id: number) =>
    setPosts((prev) => prev.filter((p) => p.id !== id));

  const [repostQuery, setRepostQuery] = useState("");
  const [reposts, setReposts] = useState<Repost[]>(repostSeed);

  const filteredReposts = useMemo(() => {
    const q = repostQuery.toLowerCase().trim();
    if (!q) return reposts;
    return reposts.filter((r) =>
      [r.id, r.originalPost, r.user, r.repostDate].join(" ").toLowerCase().includes(q)
    );
  }, [repostQuery, reposts]);

  const deleteRepost = (id: number) =>
    setReposts((prev) => prev.filter((r) => r.id !== id));

  return (
    <div className="p-6 space-y-10">
      {/* ---------- Posts Management ---------- */}
      <section>
        <h1 className="text-2xl font-bold mb-4">Posts Management</h1>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-2.5 text-black/50" size={18} />
          <input
            value={postQuery}
            onChange={(e) => setPostQuery(e.target.value)}
            placeholder="Search posts..."
            className="w-full rounded-md border border-gray-400 bg-white px-10 py-2 text-sm focus:outline-none"
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border border-black text-sm">
            <thead className="bg-black text-white">
              <tr>
                <th className="px-3 py-2">No</th>
                <th className="px-3 py-2">Post ID</th>
                <th className="px-3 py-2">Content</th>
                <th className="px-3 py-2">Image</th>
                <th className="px-3 py-2">Author</th>
                <th className="px-3 py-2">Posted At</th>
                <th className="px-3 py-2">Likes</th>
                <th className="px-3 py-2">Comments</th>
                <th className="px-3 py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredPosts.map((p, i) => (
                <tr key={p.id} className="border-b">
                  <td className="px-3 py-2">{i + 1}</td>
                  <td className="px-3 py-2">{p.id}</td>
                  <td className="px-3 py-2">{p.content}</td>
                  <td className="px-3 py-2">
                    <img src={p.image} alt={p.content} className="h-8 w-8 rounded object-cover" />
                  </td>
                  <td className="px-3 py-2">{p.author}</td>
                  <td className="px-3 py-2">{p.date}</td>
                  <td className="px-3 py-2">{p.likes}</td>
                  <td className="px-3 py-2">{p.comments}</td>
                  <td className="px-3 py-2">
                    <button
                      onClick={() => deletePost(p.id)}
                      className="rounded border border-black px-3 py-1 text-xs hover:bg-black hover:text-white"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {filteredPosts.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-3 py-4 text-center text-gray-500">
                    No posts found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <div className="text-sm mt-2">
            Showing {filteredPosts.length} of {posts.length}
          </div>
        </div>
      </section>

      {/* ---------- Reposts Management ---------- */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Reposts Management</h2>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-2.5 text-black/50" size={18} />
          <input
            value={repostQuery}
            onChange={(e) => setRepostQuery(e.target.value)}
            placeholder="Search reposts..."
            className="w-full rounded-md border border-gray-400 bg-white px-10 py-2 text-sm focus:outline-none"
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border border-black text-sm">
            <thead className="bg-black text-white">
              <tr>
                <th className="px-3 py-2">No</th>
                <th className="px-3 py-2">Repost ID</th>
                <th className="px-3 py-2">Original Post</th>
                <th className="px-3 py-2">User</th>
                <th className="px-3 py-2">Repost Date</th>
                <th className="px-3 py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredReposts.map((r, i) => (
                <tr key={r.id} className="border-b">
                  <td className="px-3 py-2">{i + 1}</td>
                  <td className="px-3 py-2">{r.id}</td>
                  <td className="px-3 py-2">{r.originalPost}</td>
                  <td className="px-3 py-2">{r.user}</td>
                  <td className="px-3 py-2">{r.repostDate}</td>
                  <td className="px-3 py-2">
                    <button
                      onClick={() => deleteRepost(r.id)}
                      className="rounded border border-black px-3 py-1 text-xs hover:bg-black hover:text-white"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {filteredReposts.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-3 py-4 text-center text-gray-500">
                    No reposts found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <div className="text-sm mt-2">
            Showing {filteredReposts.length} of {reposts.length}
          </div>
        </div>
      </section>
    </div>
  );
}

import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Community() {
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [newPost, setNewPost] = useState("");

  const fetchData = async () => {
    const res = await api.get("/community");
    setPosts(res.data.posts);
    setComments(res.data.comments);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handlePost = async () => {
    if (!newPost.trim()) return;

    await api.post("/community", { content: newPost });
    setNewPost("");
    fetchData();
  };

  const handleComment = async (postId, content) => {
    if (!content.trim()) return;

    await api.post(`/community/${postId}/comment`, {
      content,
    });

    fetchData();
  };

  return (
    <section className="bg-[#FAF7F2] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-6">

        <h1 className="text-3xl font-extrabold text-[#0A1F44] mb-10">
          Community Discussion
        </h1>

        {/* CREATE POST */}
        <div className="bg-white p-6 rounded-2xl shadow mb-10">
          <textarea
            placeholder="Share your thoughts..."
            className="w-full border rounded-xl p-4 mb-4"
            rows="3"
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
          />
          <button
            onClick={handlePost}
            className="bg-[#B11226] text-white px-6 py-2 rounded-xl font-semibold"
          >
            Post
          </button>
        </div>

        {/* POSTS */}
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            comments={comments.filter(
              (c) => c.post_id === post.id
            )}
            onReply={handleComment}
          />
        ))}

      </div>
    </section>
  );
}

/* POST CARD COMPONENT */
function PostCard({ post, comments, onReply }) {
  const [reply, setReply] = useState("");

  return (
    <div className="bg-white p-6 rounded-2xl shadow mb-8">

      <p className="font-semibold text-[#0A1F44]">
        {post.full_name}
      </p>

      <p className="text-gray-700 mt-2 mb-4">
        {post.content}
      </p>

      {/* COMMENTS */}
      <div className="space-y-3 ml-6 border-l pl-4">
        {comments.map((comment) => (
          <div key={comment.id}>
            <p className="text-sm font-semibold text-[#0A1F44]">
              {comment.full_name}
            </p>
            <p className="text-sm text-gray-600">
              {comment.content}
            </p>
          </div>
        ))}
      </div>

      {/* REPLY BOX */}
      <div className="mt-4 flex gap-3">
        <input
          type="text"
          placeholder="Reply..."
          className="flex-1 border rounded-xl px-4 py-2"
          value={reply}
          onChange={(e) => setReply(e.target.value)}
        />
        <button
          onClick={() => {
            onReply(post.id, reply);
            setReply("");
          }}
          className="bg-[#0A1F44] text-white px-4 rounded-xl"
        >
          Reply
        </button>
      </div>

    </div>
  );
}

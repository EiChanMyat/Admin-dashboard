import CreatePost from "@/components/social/CreatePost";
import { useState } from "react";
import PostCard from "@/components/social/PostCard";
import SocialHeader from "../components/SocialHeader";

// Define the Post type
interface Post {
  author: string;
  category: string;
  content: string;
  timestamp: string;
  likes: number;
  comments: { id: string; author: string; content: string; timestamp: string }[];
  image?: string;
}

const Social = () => {
  const initialPosts: Post[] = [

  ];

  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const handleAddPost = (newPost: Post) => {
    setPosts([newPost, ...posts]);
  };

  // Filter posts by active category
  const filteredPosts =
    activeCategory === "All"
      ? posts
      : posts.filter((post) => post.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <SocialHeader
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <div className="container mx-auto px-4 py-8 md:w-2/3 w-full">
        <main className="flex-1 max-w-full">
          <CreatePost onAddPost={handleAddPost} />
          <div className="space-y-6">
            {filteredPosts.map((post, index) => (
              <PostCard
                key={index}
                author={post.author}
                category={post.category}
                content={post.content}
                image={post.image}
                timestamp={post.timestamp}
                likes={post.likes}
                comments={post.comments}
                onDelete={() =>
                  setPosts(posts.filter((_, i) => i !== index))
                }
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Social;

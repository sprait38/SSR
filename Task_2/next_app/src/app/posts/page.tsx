import PostsList from "@/components/PostsList/PostsList";

export const metadata = {
  title: "Posts | Skillbox M9",
  description: "Список постов",
};

export default function PostsPage() {
  return (
    <div className="page-wrapper">
      <h1>Posts</h1>
      <PostsList />
    </div>
  );
}
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Heart } from "lucide-react";
import { useState } from "react";
import CommentDialog from "./CommentDialog";
import ShareDialog from "./ShareDialog";
import PostMenu from "./PostMenu";

interface Comment {
  id: string;
  author: string;
  content: string;
  timestamp: string;
}

interface PostCardProps {
  author: string;
  category: string;
  content: string;
  image?: string;
  timestamp: string;
  likes: number;
  comments: Comment[];
  onDelete: () => void; // new prop for delete
}

const PostCard = ({
  author,
  category,
  content,
  image,
  timestamp,
  likes,
  comments,
  onDelete,
}: PostCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);
  const [postComments, setPostComments] = useState<Comment[]>(comments);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };

  const handleAddComment = (commentContent: string) => {
    const newComment: Comment = {
      id: Date.now().toString(),
      author: "You", // In real app, this would be current user
      content: commentContent,
      timestamp: "now",
    };
    setPostComments([...postComments, newComment]);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Academic":
        return "bg-social-accent/10 text-social-accent";
      case "Events":
        return "bg-social-warning/10 text-social-warning";
      case "Sports":
        return "bg-social-success/10 text-social-success";
      case "Club Activities":
        return "bg-purple-500/10 text-purple-600";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card className="mb-6 bg-social-card hover:bg-social-card-hover transition-all duration-200 shadow-lg hover:shadow-xl animate-fade-in">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Avatar>
              <AvatarFallback className="bg-social-primary text-social-card">
                {author.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-sm">{author}</p>
              <p className="text-xs text-muted-foreground">{timestamp}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge className={getCategoryColor(category)} variant="secondary">
              {category}
            </Badge>
            <PostMenu
              postAuthor={author}
              postContent={content}
              onDelete={onDelete}
            />
          </div>
        </div>
      </CardHeader>

      <CardContent className="pb-3">
        <p className="text-sm leading-relaxed mb-3">{content}</p>
        {image && (
          <div className="rounded-lg overflow-hidden">
            <img
              src={image}
              alt="Post content"
              className="w-full h-auto object-cover max-h-96"
            />
          </div>
        )}
      </CardContent>

      <CardFooter className="pt-3 border-t">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLike}
              className={`${
                isLiked ? "text-red-500" : ""
              } hover:text-red-500 transition-all duration-200 ${
                isLiked ? "animate-bounce-in" : ""
              }`}
            >
              <Heart
                className={`h-4 w-4 mr-1 ${isLiked ? "fill-current" : ""}`}
              />
              {likeCount}
            </Button>

            <CommentDialog
              postAuthor={author}
              comments={postComments}
              onAddComment={handleAddComment}
            />

            <ShareDialog postAuthor={author} postContent={content} />
          </div>
        </div>
      </CardFooter>
    </Card>
  );
};

export default PostCard;

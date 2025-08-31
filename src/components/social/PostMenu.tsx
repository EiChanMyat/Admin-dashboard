import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  MoreHorizontal,
  Flag,
  BookmarkPlus,
  UserX,
  Copy,
  Ban,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PostMenuProps {
  postAuthor: string;
  postContent: string;
  onDelete: () => void;  // new prop for delete callback
}

const PostMenu = ({ postAuthor, postContent, onDelete }: PostMenuProps) => {
  const { toast } = useToast();

  const handleSavePost = () => {
    toast({
      title: "Post saved!",
      description: "This post has been saved to your bookmarks.",
    });
  };

  const handleReportPost = () => {
    toast({
      title: "Post reported",
      description: "Thank you for reporting. We'll review this content.",
    });
  };

  const handleCopyLink = async () => {
    try {
      const postUrl = `${window.location.origin}/post/123`;
      await navigator.clipboard.writeText(postUrl);
      toast({
        title: "Link copied!",
        description: "Post link has been copied to your clipboard.",
      });
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleFollowUser = () => {
    toast({
      title: `Following ${postAuthor}`,
      description: "You'll now see more posts from this user.",
    });
  };

  const handleDelete = () => {
    if (
      confirm("Are you sure you want to delete this post? This action cannot be undone.")
    ) {
      onDelete();
      toast({
        title: `Post Deleted`,
        description: "This post has been removed from your feed.",
      });
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-muted">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem onClick={handleSavePost} className="cursor-pointer">
          <BookmarkPlus className="h-4 w-4 mr-2" />
          Save Post
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleCopyLink} className="cursor-pointer">
          <Copy className="h-4 w-4 mr-2" />
          Copy Link
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleFollowUser} className="cursor-pointer">
          <UserX className="h-4 w-4 mr-2" />
          Follow {postAuthor}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={handleReportPost}
          className="cursor-pointer text-destructive"
        >
          <Flag className="h-4 w-4 mr-2" />
          Report Post
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={handleDelete}
          className="cursor-pointer text-destructive"
        >
          <Ban className="h-4 w-4 mr-2" />
          Delete Post
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default PostMenu;

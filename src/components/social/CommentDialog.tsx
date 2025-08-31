import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface Comment {
  id: string;
  author: string;
  content: string;
  timestamp: string;
}

interface CommentDialogProps {
  postAuthor: string;
  comments: Comment[];
  onAddComment: (content: string) => void;
}

const CommentDialog = ({
  postAuthor,
  comments,
  onAddComment,
}: CommentDialogProps) => {
  const [newComment, setNewComment] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handleSubmitComment = () => {
    if (!newComment.trim()) {
      toast({
        title: "Please write a comment",
        description: "Your comment cannot be empty.",
        variant: "destructive",
      });
      return;
    }

    onAddComment(newComment.trim());
    setNewComment("");
    toast({
      title: "Comment posted!",
      description: "Your comment has been added successfully.",
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmitComment();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="hover:text-social-accent transition-colors"
        >
          <MessageCircle className="h-4 w-4 mr-1" />
          {comments.length}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl w-full h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Comments on {postAuthor}'s post</DialogTitle>
        </DialogHeader>

        {/* Container for comments + input */}
        <div className="flex flex-col flex-1 bg-background rounded-lg shadow-inner overflow-hidden">
          {/* Comments List with scrollable area */}
          <ScrollArea className="flex-1 h-full">
            <div className="space-y-4 p-4">
              {comments.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  No comments yet. Be the first to comment!
                </p>
              ) : (
                comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="flex space-x-3 animate-fade-in"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-social-primary text-social-card text-xs">
                        {comment.author.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 bg-background rounded-lg p-3">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-semibold text-sm">
                          {comment.author}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {comment.timestamp}
                        </span>
                      </div>
                      <p className="text-sm">{comment.content}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>

          {/* Add Comment */}
          <div className="border-t border-muted-foreground p-4">
            <div className="flex space-x-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-social-primary text-social-card text-xs">
                  Y
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-2">
                <Textarea
                  placeholder="Write a comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="min-h-[40px] max-h-[80px] resize-y"
                />
                <div className="flex justify-end">
                  <Button
                    onClick={handleSubmitComment}
                    size="sm"
                    className="bg-social-primary hover:bg-social-primary-hover text-social-card"
                  >
                    <Send className="h-4 w-4 mr-1" />
                    Comment
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CommentDialog;
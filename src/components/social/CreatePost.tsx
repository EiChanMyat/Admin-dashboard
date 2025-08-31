import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ImagePlus, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface CreatePostProps {
  onAddPost: (post: any) => void;
}

const CreatePost = ({ onAddPost }: CreatePostProps) => {
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const { toast } = useToast();

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePost = () => {
    if (!content.trim()) {
      toast({
        title: "Please write something",
        description: "Your post cannot be empty.",
        variant: "destructive",
      });
      return;
    }

    if (!category) {
      toast({
        title: "Select a category",
        description: "Please choose a category for your post.",
        variant: "destructive",
      });
      return;
    }

    // Create new post object
    const newPost = {
      author: "You", // In real app, this would be the current user
      category,
      content,
      image,
      timestamp: "now",
      likes: 0,
      comments: []
    };

    // Add post to the feed
    onAddPost(newPost);

    toast({
      title: "Post created!",
      description: "Your post has been shared successfully.",
    });

    // Reset form
    setContent("");
    setCategory("");
    setImage(null);
  };

  return (
    <Card className="mb-6 bg-social-card shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-center space-x-3">
          <Avatar>
            <AvatarFallback className="bg-social-primary text-social-card">
              Y
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="font-semibold text-sm">Share something with your school community...</p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <Textarea
          placeholder="What's happening at school today?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="min-h-[100px] resize-none border-0 bg-background/50 focus-visible:ring-1"
        />
        
        {image && (
          <div className="relative rounded-lg overflow-hidden">
            <img src={image} alt="Upload preview" className="w-full h-auto max-h-64 object-cover" />
            <Button
              variant="destructive"
              size="sm"
              className="absolute top-2 right-2"
              onClick={() => setImage(null)}
            >
              Remove
            </Button>
          </div>
        )}
        
        <div className="flex items-center space-x-4">
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All</SelectItem>
              <SelectItem value="Lost">Lost & Found</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
      
      <CardFooter className="pt-4 border-t">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center space-x-2">
            <input
              type="file"
              id="image-upload"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => document.getElementById('image-upload')?.click()}
              className="hover:text-social-accent"
            >
              <ImagePlus className="h-4 w-4 mr-1" />
              Add Photo
            </Button>
          </div>
          
          <Button 
            onClick={handlePost}
            className="bg-social-primary hover:bg-social-primary-hover text-social-card"
          >
            <Send className="h-4 w-4 mr-1" />
            Post
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default CreatePost;
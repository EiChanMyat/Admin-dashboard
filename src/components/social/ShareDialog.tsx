import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Share2, Copy, MessageSquare, Mail, ExternalLink } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface ShareDialogProps {
  postAuthor: string;
  postContent: string;
}

const ShareDialog = ({ postAuthor, postContent }: ShareDialogProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();
  
  const postUrl = `${window.location.origin}/post/123`; // Mock URL
  const shareText = `Check out this post by ${postAuthor}: "${postContent.substring(0, 100)}${postContent.length > 100 ? '...' : ''}"`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(postUrl);
      toast({
        title: "Link copied!",
        description: "Post link has been copied to your clipboard.",
      });
      setIsOpen(false);
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleShareEmail = () => {
    const emailUrl = `mailto:?subject=Check out this post&body=${encodeURIComponent(shareText + '\n\n' + postUrl)}`;
    window.open(emailUrl);
    setIsOpen(false);
    toast({
      title: "Email client opened",
      description: "Share via your email application.",
    });
  };

  const handleShareSMS = () => {
    const smsUrl = `sms:?body=${encodeURIComponent(shareText + ' ' + postUrl)}`;
    window.open(smsUrl);
    setIsOpen(false);
    toast({
      title: "SMS app opened",
      description: "Share via text message.",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="hover:text-social-success transition-colors">
          <Share2 className="h-4 w-4 mr-1" />
          Share
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Share this post</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Copy Link */}
          <div className="flex items-center space-x-3 p-3 rounded-lg bg-background hover:bg-muted transition-colors">
            <div className="flex items-center space-x-3 flex-1">
              <Input 
                value={postUrl} 
                readOnly 
                className="text-sm bg-transparent border-none p-0 focus-visible:ring-0"
              />
            </div>
            <Button 
              onClick={handleCopyLink}
              variant="outline"
              size="sm"
              className="shrink-0"
            >
              <Copy className="h-4 w-4 mr-1" />
              Copy
            </Button>
          </div>

          {/* Share Options */}
          <div className="grid grid-cols-1 gap-2">
            <Button
              variant="ghost"
              className="justify-start h-12 hover:bg-muted"
              onClick={handleShareEmail}
            >
              <Mail className="h-5 w-5 mr-3 text-social-accent" />
              Share via Email
            </Button>
            
            <Button
              variant="ghost"
              className="justify-start h-12 hover:bg-muted"
              onClick={handleShareSMS}
            >
              <MessageSquare className="h-5 w-5 mr-3 text-social-success" />
              Share via SMS
            </Button>
            
            <Button
              variant="ghost"
              className="justify-start h-12 hover:bg-muted"
              onClick={() => {
                window.open(postUrl, '_blank');
                setIsOpen(false);
              }}
            >
              <ExternalLink className="h-5 w-5 mr-3 text-social-warning" />
              Open in new tab
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ShareDialog;
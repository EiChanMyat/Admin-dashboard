import { Moon, Sun, Menu, X, Bell } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { Button } from "./ui/button";
import { useState } from "react";
import { Link } from "react-router-dom";

interface SocialHeaderProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const SocialHeader = ({
  activeCategory,
  onCategoryChange,
}: SocialHeaderProps) => {
  const { theme, setTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: "All", value: "All" },
    { name: "News & Events", value: "Events" },
    { name: "Job Portal", value: "Job" },
    { name: "Lost & Found", value: "Lost" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link to="/" className="flex items-center group">
            <div className="flex flex-col">
              <span className="font-extrabold text-3xl tracking-tight text-foreground hover:text-primary transition-colors duration-300">
                Orbi UIT
              </span>
              <span className="text-xs text-muted-foreground -mt-1">Innovation Hub</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => (
              <Button
                key={item.name}
                variant={activeCategory === item.value ? "default" : "ghost"}
                onClick={() => onCategoryChange(item.value)}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
              >
                {item.name}
              </Button>
            ))}
          </nav>

          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="h-10 w-10 rounded-lg"
            >
              <Sun className="h-5 w-5 rotate-0 dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 dark:rotate-0 dark:scale-100" />
            </Button>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden h-10 w-10 rounded-lg"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur-xl">
          <nav className="container mx-auto px-4 py-6 space-y-1">
            {navigation.map((item) => (
              <Button
                key={item.name}
                variant={activeCategory === item.value ? "default" : "ghost"}
                onClick={() => {
                  onCategoryChange(item.value);
                  setIsMenuOpen(false);
                }}
                className="w-full justify-start px-4 py-3 rounded-lg text-sm font-medium"
              >
                {item.name}
              </Button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default SocialHeader;

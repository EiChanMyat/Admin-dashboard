import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="border-t bg-background">
      <div className="container py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo + Description */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">O</span>
              </div>
              <span className="font-bold text-xl">Orbi UIT</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Empowering UIT students with AI-powered recommendations and comprehensive campus solutions.
            </p>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <h4 className="font-semibold">Features</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="major" className="hover:text-foreground transition-colors">
                  Major Recommendations
                </Link>
              </li>
              <li>
                <Link to="ai" className="hover:text-foreground transition-colors">
                  Career Roadmap
                </Link>
              </li>
              <li>
                <Link to="job-portal" className="hover:text-foreground transition-colors">
                  Job Portal
                </Link>
              </li>
              <li>
                <Link to="lost-found" className="hover:text-foreground transition-colors">
                  Lost & Found
                </Link>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div className="space-y-4">
            <h4 className="font-semibold">Community</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/news-events" className="hover:text-foreground transition-colors">
                  News & Events
                </Link>
              </li>
              <li>
                <Link to="/social" className="hover:text-foreground transition-colors">
                  Social Media
                </Link>
              </li>
              <li>
                <Link to="/student-connect" className="hover:text-foreground transition-colors">
                  Student Connect
                </Link>
              </li>
              <li>
                <Link to="/help-center" className="hover:text-foreground transition-colors">
                  Help Center
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="font-semibold">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/about" className="hover:text-foreground transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-foreground transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="hover:text-foreground transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Orbi UIT. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

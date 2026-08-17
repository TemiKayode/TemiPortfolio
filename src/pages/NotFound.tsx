import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center px-6 font-mono">
        <p className="text-sm text-muted-foreground mb-4">$ cd {location.pathname}</p>
        <h1 className="text-6xl text-destructive mb-4">404</h1>
        <p className="text-muted-foreground mb-6">bash: no such route in this filesystem</p>
        <a href="/" className="text-primary hover:underline">
          $ cd ~
        </a>
      </div>
    </div>
  );
};

export default NotFound;

interface SplinePlaceholderProps {
  embedCode?: string;
}
// Place the spline scene link here
// Example: <SplinePlaceholder embedCode="<iframe src='https://my.spline.design/...' />" />

const SplinePlaceholder = ({ embedCode }: SplinePlaceholderProps) => {
  if (embedCode) {
    // When embed code is provided, render it
    return (
      <div
        className="absolute inset-0 w-full h-full"
        dangerouslySetInnerHTML={{ __html: embedCode }}
      />
    );
  }

  // Placeholder visual while waiting for Spline embed
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      {/* Abstract animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-foreground via-foreground/95 to-foreground/90" />
      
      {/* Animated circles */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/20 blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl animate-pulse" style={{ animationDelay: "0.5s" }} />
      <div className="absolute top-1/2 left-1/2 w-48 h-48 rounded-full bg-primary/15 blur-2xl animate-pulse" style={{ animationDelay: "1s" }} />
      
      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "50px 50px"
        }}
      />
      
      {/* Floating microphone icon */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <div className="absolute inset-0 w-32 h-32 rounded-full bg-primary/30 blur-xl animate-pulse" />
          <div className="relative w-32 h-32 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-16 h-16 text-primary"
            >
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              <line x1="12" x2="12" y1="19" y2="22" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SplinePlaceholder;

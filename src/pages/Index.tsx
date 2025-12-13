
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Mic, Zap, Target, TrendingUp, ChevronDown } from "lucide-react";
import Navbar from "@/components/Navbar";
import SplinePlaceholder from "@/components/SplinePlaceholder";
import AuthModal from "@/components/AuthModal";
import TextType from "@/components/TextType";




const Index = () => {
  const navigate = useNavigate();
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        navigate("/practice");
      }
    });
  }, [navigate]);

  const openAuth = () => setIsAuthOpen(true);
  const closeAuth = () => setIsAuthOpen(false);

  return (
    <div className="min-h-screen">
      <Navbar onGetStarted={openAuth} />

      {/* Auth Modal */}
      <AuthModal isOpen={isAuthOpen} onClose={closeAuth} />

      {/* Hero Section with Spline Background */}
      <section id="home" className="relative min-h-screen overflow-hidden">


        {/* Spline 3D Background - Replace embedCode prop with your Spline embed later */}
        <SplinePlaceholder />
        
        {/* Content Overlay */}
        
        <div className="relative z-10 min-h-screen flex flex-col">
          <div className="flex-1 container mx-auto px-4 pt-32 pb-20 flex flex-col justify-center">
            <div className="max-w-3xl space-y-8">
             <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                Master Your
                <br />
                <span className="text-primary">Voice</span> with AI
              </h1>

              <p className="text-xl text-white/80 max-w-xl">
              <TextType 
              text={[
                    "Get personalized feedback on your pronunciation, and speaking style.",
                    "Practice daily and track your progress with intelligent AI coaching."
              ]}
              typingSpeed={75}
              pauseDuration={1500}
              showCursor={true}
              cursorCharacter="|"
              />                
              </p>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <ChevronDown className="w-8 h-8 text-white/60" />
          </div>
        </div>
      </section>

      {/* About Section
      */}
      <section id="about" className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">

           

            <h2 className="text-4xl md:text-5xl font-bold">
              What is <span className="text-primary">Accentra</span>
            </h2>
              


            <p className="text-xl text-muted-foreground leading-relaxed">
              Accentra is an AI-powered speech analysis platform designed to help you improve your 
              speaking skills. Whether you're preparing for a presentation, learning a new language, 
              or simply want to communicate more clearly, our AI provides detailed feedback on your 
              pronunciation, tone, pace, and overall delivery.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 pt-8">
              <div className="p-6 rounded-2xl bg-card border border-border">
                <div className="text-4xl font-bold text-primary mb-2">95%</div>
                <p className="text-muted-foreground">Pronunciation accuracy detection</p>
              </div>
              <div className="p-6 rounded-2xl bg-card border border-border">
                <div className="text-4xl font-bold text-primary mb-2">50+</div>
                <p className="text-muted-foreground">Practice paragraphs available</p>
              </div>
              <div className="p-6 rounded-2xl bg-card border border-border">
                <div className="text-4xl font-bold text-primary mb-2">Real-time</div>
                <p className="text-muted-foreground">AI feedback & analysis</p>
              </div>
            </div>
      
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">How Accentra Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Simple, effective, and personalized speech coaching powered by AI
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="relative group">
              <div className="absolute -inset-1 bg-primary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative p-8 rounded-2xl bg-card border border-border text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Mic className="w-8 h-8 text-primary" />
                </div>
                <div className="text-sm font-medium text-primary">Step 1</div>
                <h3 className="text-xl font-semibold">Read & Record</h3>
                <p className="text-muted-foreground">
                  Practice with carefully selected paragraphs designed to challenge and improve your speaking skills
                </p>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-1 bg-primary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative p-8 rounded-2xl bg-card border border-border text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <div className="text-sm font-medium text-primary">Step 2</div>
                <h3 className="text-xl font-semibold">AI Analysis</h3>
                <p className="text-muted-foreground">
                  Advanced AI evaluates your pronunciation, tone, pace, and clarity in real-time
                </p>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-1 bg-primary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative p-8 rounded-2xl bg-card border border-border text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
                <div className="text-sm font-medium text-primary">Step 3</div>
                <h3 className="text-xl font-semibold">Get Better</h3>
                <p className="text-muted-foreground">
                  Receive actionable feedback and track your improvement over time with detailed insights
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-foreground text-background">
        <div className="container mx-auto px-4 text-center space-y-8">
          <Target className="w-16 h-16 mx-auto text-primary" />
          <h2 className="text-4xl md:text-5xl font-bold">
            Ready to Improve Your Speaking?
          </h2>
          <p className="text-xl max-w-2xl mx-auto opacity-80">
            Join Accentra today and start your journey to confident, clear communication
          </p>
          <Button
            id="cta-button"
            size="lg"
            onClick={openAuth}
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg h-14 px-8"
          >
            Get Started
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-foreground border-t border-border/10">
        <div className="container mx-auto px-4 text-center">
          <p className="text-background/60 text-sm">
            © 2025 Accentra. All rights reserved. <br /> Shikhar Srivastav
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

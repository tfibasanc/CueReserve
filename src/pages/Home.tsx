import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Navbar from '@/components/Navbar';
import { Calendar, Clock, Shield, Zap } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Calendar,
      title: 'Easy Booking',
      description: 'Reserve your favorite table in just a few clicks',
    },
    {
      icon: Clock,
      title: 'Real-time Availability',
      description: 'See available time slots instantly',
    },
    {
      icon: Shield,
      title: 'Secure Payment',
      description: 'Multiple payment options with secure transactions',
    },
    {
      icon: Zap,
      title: 'Instant Confirmation',
      description: 'Get booking confirmation immediately',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border px-4 py-20 md:py-32">
        {/* Background Image */}
        <div className="absolute inset-0 overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: 'url(/images/billiards-hall-bg.jpg)' }}
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px]" />
          {/* Animated gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background/60" />
        </div>
        
        <div className="container mx-auto relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-block">
              <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20 backdrop-blur-sm">
                Premium Billiards Experience
              </span>
            </div>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Book Your Perfect
              <span className="block bg-gradient-primary bg-clip-text text-transparent mt-2">
                Billiards Table
              </span>
            </h1>
            <p className="mb-8 text-lg text-muted-foreground sm:text-xl max-w-2xl mx-auto">
              Experience seamless table reservations with CueReserve. Choose from our premium selection of billiards tables and enjoy your game.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" variant="premium" onClick={() => navigate('/tables')} className="w-full sm:w-auto">
                Browse Tables
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate('/register')} className="w-full sm:w-auto">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground">Why Choose CueReserve?</h2>
            <p className="text-lg text-muted-foreground">
              Everything you need for a smooth billiards booking experience
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-border bg-gradient-card transition-all duration-300 hover:shadow-elevated hover:scale-105 hover:border-primary/20 group">
                  <CardContent className="p-6">
                    <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3 group-hover:bg-primary/20 transition-colors shadow-soft group-hover:shadow-glow">
                      <Icon className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative border-t border-border bg-gradient-hero px-4 py-16 overflow-hidden">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-primary/5 blur-3xl" />
        
        <div className="container mx-auto relative z-10">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground">Ready to Play?</h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Join thousands of players who trust CueReserve for their billiards bookings
            </p>
            <Button size="lg" variant="premium" onClick={() => navigate('/register')}>
              Create Your Account
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-4 py-8">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p>&copy; 2024 CueReserve. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;

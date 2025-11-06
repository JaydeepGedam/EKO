import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Upload, Brain, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import aiHeadHero from '@/assets/ai-head-hero.jpg';

export default function Landing() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/auth');
  };

  const scrollToHowItWorks = () => {
    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="container mx-auto px-6 md:px-8 lg:px-12 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Create Your Own{' '}
              <span className="gradient-text">AI Twin</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Train a digital version of yourself that mirrors your tone, thinking, and communication style. 
              Chat with your AI twin and evolve it over time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                onClick={handleGetStarted}
                className="bg-primary hover:bg-primary/90 text-primary-foreground glow text-lg"
              >
                Create Your Twin <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={scrollToHowItWorks}
                className="text-lg"
              >
                Learn More
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-secondary/30 blur-3xl -z-10 animate-pulse" />
            <motion.img 
              src={aiHeadHero} 
              alt="AI Twin Digital Head"
              className="w-full h-auto rounded-2xl shadow-2xl"
              animate={{ 
                y: [0, -20, 0],
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="container mx-auto px-6 md:px-8 lg:px-12 py-20 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-muted-foreground">Three simple steps to create your AI twin</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Upload,
              title: 'Upload Your Data',
              description: 'Share your writing samples, documents, or any text that represents your voice and style.',
              delay: 0.1,
            },
            {
              icon: Brain,
              title: 'Train Your AI Twin',
              description: 'Our advanced AI analyzes your content to understand your unique tone, thinking patterns, and communication style.',
              delay: 0.2,
            },
            {
              icon: MessageSquare,
              title: 'Chat and Evolve',
              description: 'Interact with your AI twin in real-time. Continue training it to make it even more accurate over time.',
              delay: 0.3,
            },
          ].map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: step.delay }}
              className="glass p-8 rounded-2xl hover:shadow-lg hover:shadow-primary/10 transition-all"
            >
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-6 mx-auto glow">
                <step.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-center">{step.title}</h3>
              <p className="text-muted-foreground text-center leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 md:px-8 lg:px-12 py-20 md:py-32">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass p-12 md:p-16 rounded-3xl text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 -z-10" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Meet Your AI Twin?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of users who have created their digital counterparts. Start your journey today.
          </p>
          <Button 
            size="lg" 
            onClick={handleGetStarted}
            className="bg-primary hover:bg-primary/90 text-primary-foreground glow text-lg"
          >
            Get Started Now <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-6 md:px-8 lg:px-12 text-center text-muted-foreground">
          <p>&copy; 2025 EKO. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

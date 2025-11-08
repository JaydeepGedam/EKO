import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Brain, MessageSquare, LogOut, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuthStore } from '@/stores/authStore';
import { useToast } from '@/hooks/use-toast';
import { useTrainingStore } from '@/stores/trainingStore';
import TrainTab from '@/components/TrainTab';
import PreviewTab from '@/components/PreviewTab';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('train');
  const [loggingOut, setLoggingOut] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, setUser, clearAuth } = useAuthStore();
  const { setUserId } = useTrainingStore();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        clearAuth();
        setUserId(null);
        navigate('/auth', { replace: true });
      } else {
        setUser(session.user);
        setUserId(session.user.id);
      }
    };
    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT' || !session) {
        clearAuth();
        setUserId(null);
        navigate('/auth', { replace: true });
      } else if (session) {
        setUser(session.user);
        setUserId(session.user.id);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate, setUser, setUserId, clearAuth]);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      // Attempt to sign out from Supabase
      const { error } = await supabase.auth.signOut();
      
      // Ignore "Auth session missing" error - it means we're already logged out
      if (error && !error.message?.includes('Auth session missing')) {
        throw error;
      }
      
      // Clear all state (whether signout succeeded or session was already missing)
      clearAuth();
      setUserId(null);
      
      // Clear chat session storage
      sessionStorage.removeItem('chat_messages');
      
      // Show success message
      toast({
        title: 'Logged out',
        description: 'You have been successfully logged out',
      });
      
      // Navigate to home after a brief delay to ensure state is cleared
      setTimeout(() => {
        navigate('/', { replace: true });
      }, 100);
      
    } catch (error) {
      console.error('Logout error:', error);
      
      // Even if logout fails, clear local state and redirect
      clearAuth();
      setUserId(null);
      sessionStorage.removeItem('chat_messages');
      
      toast({
        title: 'Error',
        description: 'Logout completed with errors',
        variant: 'destructive',
      });
      
      setTimeout(() => {
        navigate('/', { replace: true });
      }, 100);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-6 md:px-8 lg:px-12 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center glow">
              <Brain className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">EKO</h1>
              <p className="text-xs text-muted-foreground">AI Twin Builder</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden sm:inline">
              Welcome, <span className="text-foreground font-medium">{user.user_metadata?.display_name || user.email}</span>
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              disabled={loggingOut}
              className="gap-2"
            >
              {loggingOut ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="hidden sm:inline">Logging out...</span>
                </>
              ) : (
                <>
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Logout</span>
                </>
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 md:px-8 lg:px-12 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 glass">
              <TabsTrigger value="train" className="gap-2">
                <Brain className="h-4 w-4" />
                Train
              </TabsTrigger>
              <TabsTrigger value="preview" className="gap-2">
                <MessageSquare className="h-4 w-4" />
                Preview
              </TabsTrigger>
            </TabsList>

            <TabsContent value="train" className="space-y-6">
              <TrainTab />
            </TabsContent>

            <TabsContent value="preview" className="space-y-6">
              <PreviewTab />
            </TabsContent>
          </Tabs>
        </motion.div>
      </main>
    </div>
  );
}

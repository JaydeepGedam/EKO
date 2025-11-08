import { create } from 'zustand';
import { supabase } from '@/integrations/supabase/client';

export interface TrainingData {
  id: string;
  content: string;
  timestamp: Date;
  summary: string;
  traits?: {
    tone?: string;
    style?: string;
    topics?: string[];
  };
}

interface TrainingState {
  trainingData: TrainingData[];
  userId: string | null;
  addTrainingData: (data: TrainingData) => void;
  clearTrainingData: () => void;
  setUserId: (userId: string | null) => void;
  loadTrainingData: () => void;
}

export const useTrainingStore = create<TrainingState>()((set, get) => ({
      trainingData: [],
      userId: null,
      
      setUserId: (userId) => {
        set({ userId });
        get().loadTrainingData();
      },
      
      loadTrainingData: async () => {
        const { userId } = get();
        if (!userId) {
          set({ trainingData: [] });
          return;
        }
        
        try {
          const { data, error } = await supabase
            .from('training_data')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });
          
          if (error) {
            console.error('Failed to load training data:', error);
            return;
          }
          
          if (data) {
            const formattedData: TrainingData[] = data.map((item: any) => ({
              id: item.id,
              content: item.content,
              summary: item.summary,
              timestamp: new Date(item.created_at),
              traits: {
                tone: item.tone || undefined,
                style: item.style || undefined,
                topics: item.topics || undefined,
              },
            }));
            set({ trainingData: formattedData });
          }
        } catch (error) {
          console.error('Failed to load training data:', error);
        }
      },
      
      addTrainingData: async (data) => {
        const { userId } = get();
        if (!userId) return;
        
        try {
          const { error } = await supabase
            .from('training_data')
            .insert({
              user_id: userId,
              content: data.content,
              summary: data.summary,
              tone: data.traits?.tone || null,
              style: data.traits?.style || null,
              topics: data.traits?.topics || null,
            } as any);
          
          if (error) {
            console.error('Failed to save training data:', error);
            return;
          }
          
          // Reload data from database to get the latest state
          await get().loadTrainingData();
        } catch (error) {
          console.error('Failed to save training data:', error);
        }
      },
      
      clearTrainingData: async () => {
        const { userId } = get();
        if (!userId) return;
        
        try {
          const { error } = await supabase
            .from('training_data')
            .delete()
            .eq('user_id', userId);
          
          if (error) {
            console.error('Failed to clear training data:', error);
            return;
          }
          
          set({ trainingData: [] });
        } catch (error) {
          console.error('Failed to clear training data:', error);
        }
      },
  })
);

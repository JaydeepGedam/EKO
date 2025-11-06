import { create } from 'zustand';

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
  addTrainingData: (data: TrainingData) => void;
  clearTrainingData: () => void;
}

export const useTrainingStore = create<TrainingState>((set) => ({
  trainingData: [],
  addTrainingData: (data) => set((state) => ({ 
    trainingData: [...state.trainingData, data] 
  })),
  clearTrainingData: () => set({ trainingData: [] }),
}));

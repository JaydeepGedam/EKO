import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, FileText, Loader2, Clock, Brain } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useTrainingStore, TrainingData } from '@/stores/trainingStore';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function TrainTab() {
  const [text, setText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedData, setSelectedData] = useState<TrainingData | null>(null);
  const { toast } = useToast();
  const { trainingData, addTrainingData } = useTrainingStore();

  const handleUpload = async () => {
    if (!text.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter some text to train your AI Twin',
        variant: 'destructive',
      });
      return;
    }

    setIsAnalyzing(true);

    // Simulate API call
    setTimeout(async () => {
      const newData: TrainingData = {
        id: Date.now().toString(),
        content: text,
        timestamp: new Date(),
        summary: text.slice(0, 100) + (text.length > 100 ? '...' : ''),
        traits: {
          tone: 'Professional',
          style: 'Conversational',
          topics: ['AI', 'Technology', 'Innovation'],
        },
      };

      await addTrainingData(newData);
      setText('');
      setIsAnalyzing(false);

      toast({
        title: 'Success',
        description: 'AI Twin updated successfully. New insights added.',
      });
    }, 2000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setText(content);
      toast({
        title: 'File loaded',
        description: `${file.name} has been loaded successfully`,
      });
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      {/* Upload Section */}
      <Card className="glass">
        <CardHeader>
          <CardTitle>Train Your AI Twin</CardTitle>
          <CardDescription>
            Upload text data to teach your AI Twin your unique voice and style
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Paste your text here or upload a file..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="min-h-[200px] resize-none"
          />
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={handleUpload}
              disabled={isAnalyzing}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Upload className="mr-2 h-4 w-4" />
                  Upload & Train
                </>
              )}
            </Button>
            <label htmlFor="file-upload">
              <Button
                type="button"
                variant="outline"
                className="w-full sm:w-auto"
                onClick={() => document.getElementById('file-upload')?.click()}
              >
                <FileText className="mr-2 h-4 w-4" />
                Load File
              </Button>
            </label>
            <input
              id="file-upload"
              type="file"
              accept=".txt,.pdf"
              className="hidden"
              onChange={handleFileUpload}
            />
          </div>
        </CardContent>
      </Card>

      {/* Training History */}
      <Card className="glass">
        <CardHeader>
          <CardTitle>Training History</CardTitle>
          <CardDescription>
            View and manage your training data
          </CardDescription>
        </CardHeader>
        <CardContent>
          {trainingData.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-muted/20 flex items-center justify-center mx-auto mb-4">
                <Brain className="h-8 w-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">
                No training data uploaded yet. Start by uploading your text to train your twin.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {trainingData.map((data, index) => (
                <motion.div
                  key={data.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card
                    className="cursor-pointer hover:shadow-lg hover:shadow-primary/10 transition-all"
                    onClick={() => setSelectedData(data)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {data.summary}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground whitespace-nowrap">
                          <Clock className="h-3 w-3" />
                          {new Date(data.timestamp).toLocaleDateString()}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Detail Modal */}
      <Dialog open={!!selectedData} onOpenChange={() => setSelectedData(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Training Data Details</DialogTitle>
          </DialogHeader>
          {selectedData && (
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium mb-2">Content</h4>
                <ScrollArea className="h-[200px] w-full rounded-md border p-4">
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                    {selectedData.content}
                  </p>
                </ScrollArea>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-2">Analyzed Traits</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass p-3 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Tone</p>
                    <p className="text-sm font-medium">{selectedData.traits?.tone}</p>
                  </div>
                  <div className="glass p-3 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Style</p>
                    <p className="text-sm font-medium">{selectedData.traits?.style}</p>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-xs text-muted-foreground mb-2">Topics</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedData.traits?.topics?.map((topic, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-primary/20 text-primary text-xs rounded-full"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
              <div className="text-xs text-muted-foreground">
                Uploaded: {new Date(selectedData.timestamp).toLocaleString()}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

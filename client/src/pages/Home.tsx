import { useTasks } from "@/hooks/use-tasks";
import { CreateTaskInput } from "@/components/CreateTaskInput";
import { TaskItem } from "@/components/TaskItem";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ListFilter, LayoutGrid, Calendar as CalendarIcon, Filter } from "lucide-react";
import { useState } from "react";
import { Progress } from "@/components/ui/progress";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Home() {
  const { data: tasks, isLoading, error } = useTasks();
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'priority'>('date');

  const categories = Array.from(new Set(tasks?.map(t => t.category) || [])).filter(Boolean);

  // Derived state for filtered tasks
  const filteredTasks = tasks?.filter(task => {
    const statusMatch = filter === 'all' || (filter === 'active' ? !task.completed : task.completed);
    const categoryMatch = categoryFilter === 'all' || task.category === categoryFilter;
    return statusMatch && categoryMatch;
  }).sort((a, b) => {
    if (sortBy === 'priority') {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      return priorityOrder[a.priority as keyof typeof priorityOrder] - priorityOrder[b.priority as keyof typeof priorityOrder];
    }
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
  });

  const activeCount = tasks?.filter(t => !t.completed).length ?? 0;
  const completedCount = tasks?.filter(t => t.completed).length ?? 0;
  const totalCount = tasks?.length ?? 0;
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary/30">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="h-12 w-12 bg-gray-200 rounded-full"></div>
          <div className="h-4 w-32 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-red-50">
        <div className="text-center p-8 max-w-md">
          <h2 className="text-2xl font-bold text-red-800 mb-2">Something went wrong</h2>
          <p className="text-red-600 mb-6">{error.message}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary/30 text-foreground font-sans selection:bg-primary/10">
      <div className="max-w-2xl mx-auto px-6 py-12 md:py-24">
        
        {/* Header */}
        <header className="mb-8 text-center md:text-left">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3 font-display">
              Focus.
            </h1>
            <p className="text-muted-foreground text-lg font-light">
              What do you want to accomplish today?
            </p>
          </motion.div>
        </header>

        {/* Progress Bar */}
        <div className="mb-10 space-y-2">
          <div className="flex justify-between text-sm font-medium text-muted-foreground">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Input Area */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-10"
        >
          <CreateTaskInput />
        </motion.div>

        {/* Filters & Sorting */}
        <div className="space-y-4 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
            <div className="flex gap-4">
              <button 
                onClick={() => setFilter('all')}
                className={`transition-colors hover:text-foreground ${filter === 'all' ? 'text-foreground font-medium underline underline-offset-4 decoration-primary/30' : ''}`}
              >
                All
              </button>
              <button 
                onClick={() => setFilter('active')}
                className={`transition-colors hover:text-foreground ${filter === 'active' ? 'text-foreground font-medium underline underline-offset-4 decoration-primary/30' : ''}`}
              >
                Active ({activeCount})
              </button>
              <button 
                onClick={() => setFilter('completed')}
                className={`transition-colors hover:text-foreground ${filter === 'completed' ? 'text-foreground font-medium underline underline-offset-4 decoration-primary/30' : ''}`}
              >
                Completed ({completedCount})
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 bg-white/50 p-1 rounded-lg border border-border/40">
              <Filter className="w-4 h-4 text-muted-foreground ml-2" />
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-[130px] h-8 border-0 bg-transparent focus:ring-0">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(cat => (
                    <SelectItem key={cat} value={cat!}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2 bg-white/50 p-1 rounded-lg border border-border/40">
              <LayoutGrid className="w-4 h-4 text-muted-foreground ml-2" />
              <Select value={sortBy} onValueChange={(v: any) => setSortBy(v)}>
                <SelectTrigger className="w-[130px] h-8 border-0 bg-transparent focus:ring-0">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date">Due Date</SelectItem>
                  <SelectItem value="priority">Priority</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Task List */}
        <div className="space-y-3 pb-20">
          <AnimatePresence mode="popLayout">
            {filteredTasks && filteredTasks.length > 0 ? (
              filteredTasks.map((task) => (
                <TaskItem key={task.id} task={task} />
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-16 border-2 border-dashed border-border/60 rounded-xl bg-white/50"
              >
                <div className="flex flex-col items-center gap-3">
                  <div className="p-4 bg-secondary rounded-full">
                    {filter === 'completed' ? (
                      <CheckCircle2 className="w-8 h-8 text-muted-foreground" />
                    ) : (
                      <ListFilter className="w-8 h-8 text-muted-foreground" />
                    )}
                  </div>
                  <p className="text-muted-foreground">
                    {filter === 'completed' 
                      ? "No completed tasks yet." 
                      : filter === 'active'
                        ? "No active tasks. You're all caught up!"
                        : "Your list is empty. Add a task to get started."}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { useCreateTask } from "@/hooks/use-tasks";
import { Plus, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export function CreateTaskInput() {
  const [title, setTitle] = useState("");
  const createTask = useCreateTask();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    createTask.mutate(
      { title: title.trim(), completed: false },
      {
        onSuccess: () => {
          setTitle("");
        },
        onError: (error) => {
          toast({
            title: "Error",
            description: error.message,
            variant: "destructive",
          });
        },
      }
    );
  };

  return (
    <form onSubmit={handleSubmit} className="relative group">
      <div className="relative flex items-center">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          className="w-full py-4 pl-4 pr-14 text-lg bg-white border border-border rounded-xl shadow-sm focus:outline-none focus:ring-1 focus:ring-primary/20 focus:border-primary/40 transition-all placeholder:text-muted-foreground/50 font-light"
          disabled={createTask.isPending}
        />
        <button
          type="submit"
          disabled={!title.trim() || createTask.isPending}
          className="absolute right-2 p-2 rounded-lg bg-primary text-primary-foreground opacity-0 scale-90 group-focus-within:opacity-100 group-focus-within:scale-100 transition-all duration-200 hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {createTask.isPending ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Plus className="w-5 h-5" />
          )}
        </button>
      </div>
    </form>
  );
}

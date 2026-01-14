import { useState, useRef, useEffect } from "react";
import { useUpdateTask, useDeleteTask } from "@/hooks/use-tasks";
import { Task } from "@shared/schema";
import { Check, Trash2, X, Loader2, Calendar as CalendarIcon, Tag, Flag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

interface TaskItemProps {
  task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleToggle = () => {
    updateTask.mutate({ id: task.id, completed: !task.completed });
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this task?")) {
      deleteTask.mutate(task.id);
    }
  };

  const handleSave = () => {
    if (!editTitle.trim()) return;
    if (editTitle !== task.title) {
      updateTask.mutate({ id: task.id, title: editTitle.trim() });
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") {
      setEditTitle(task.title);
      setIsEditing(false);
    }
  };

  const priorityColors = {
    high: "bg-red-100 text-red-700 border-red-200",
    medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
    low: "bg-blue-100 text-blue-700 border-blue-200",
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={cn(
        "group flex flex-col gap-2 p-4 rounded-xl bg-white border border-border/40 shadow-sm transition-all hover:shadow-md hover:border-border",
        task.completed && "bg-secondary/30 opacity-75"
      )}
    >
      <div className="flex items-center gap-4">
        {/* Checkbox */}
        <button
          onClick={handleToggle}
          disabled={updateTask.isPending}
          className={cn(
            "flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300",
            task.completed
              ? "bg-primary border-primary text-primary-foreground"
              : "border-muted-foreground/30 hover:border-primary/50"
          )}
        >
          <AnimatePresence>
            {task.completed && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
              >
                <Check className="w-3.5 h-3.5" strokeWidth={3} />
              </motion.div>
            )}
          </AnimatePresence>
        </button>

        {/* Content */}
        <div className="flex-grow min-w-0">
          {isEditing ? (
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={handleSave}
                className="w-full bg-transparent border-b border-primary/20 focus:outline-none focus:border-primary px-0 py-1"
              />
            </div>
          ) : (
            <span
              onClick={() => !task.completed && setIsEditing(true)}
              className={cn(
                "block truncate cursor-pointer select-none transition-all duration-300",
                task.completed 
                  ? "text-muted-foreground line-through decoration-muted-foreground/50" 
                  : "text-foreground font-medium"
              )}
            >
              {task.title}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={handleDelete}
            disabled={deleteTask.isPending}
            className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
            title="Delete task"
          >
            {deleteTask.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Trash2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Meta info */}
      <div className="flex flex-wrap items-center gap-2 ml-10">
        <Badge variant="outline" className={cn("text-[10px] h-5 px-1.5 font-normal uppercase tracking-wider", priorityColors[task.priority as keyof typeof priorityColors])}>
          <Flag className="w-2.5 h-2.5 mr-1" />
          {task.priority}
        </Badge>
        
        {task.category && (
          <Badge variant="secondary" className="text-[10px] h-5 px-1.5 font-normal bg-secondary/50">
            <Tag className="w-2.5 h-2.5 mr-1" />
            {task.category}
          </Badge>
        )}

        {task.dueDate && (
          <div className="flex items-center text-[10px] text-muted-foreground">
            <CalendarIcon className="w-2.5 h-2.5 mr-1" />
            {format(new Date(task.dueDate), "MMM d")}
          </div>
        )}
      </div>
    </motion.div>
  );
}

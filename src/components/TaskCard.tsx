import { Task } from "@/hooks/useTasks";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Edit, Trash2, Clock, CheckCircle2, Circle } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Task["status"]) => void;
}

const statusConfig = {
  pending: {
    label: "Pending",
    icon: Circle,
    className: "bg-secondary text-secondary-foreground",
  },
  in_progress: {
    label: "In Progress",
    icon: Clock,
    className: "bg-warning/20 text-warning-foreground border-warning/30",
  },
  completed: {
    label: "Completed",
    icon: CheckCircle2,
    className: "bg-success/20 text-success border-success/30",
  },
};

const priorityConfig = {
  low: { label: "Low", className: "bg-muted text-muted-foreground" },
  medium: { label: "Medium", className: "bg-primary/20 text-primary" },
  high: { label: "High", className: "bg-destructive/20 text-destructive" },
};

export function TaskCard({ task, onEdit, onDelete, onStatusChange }: TaskCardProps) {
  const status = statusConfig[task.status];
  const priority = priorityConfig[task.priority];
  const StatusIcon = status.icon;

  return (
    <Card className="group hover:shadow-medium transition-all duration-200 animate-fade-in">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <button
                onClick={() => {
                  const nextStatus: Record<Task["status"], Task["status"]> = {
                    pending: "in_progress",
                    in_progress: "completed",
                    completed: "pending",
                  };
                  onStatusChange(task.id, nextStatus[task.status]);
                }}
                className="flex-shrink-0 p-0.5 rounded-full hover:bg-secondary transition-colors"
              >
                <StatusIcon
                  className={`h-5 w-5 ${
                    task.status === "completed"
                      ? "text-success"
                      : task.status === "in_progress"
                      ? "text-warning"
                      : "text-muted-foreground"
                  }`}
                />
              </button>
              <h3
                className={`font-medium truncate ${
                  task.status === "completed" ? "line-through text-muted-foreground" : ""
                }`}
              >
                {task.title}
              </h3>
            </div>
            
            {task.description && (
              <p className="text-sm text-muted-foreground line-clamp-2 mb-3 ml-7">
                {task.description}
              </p>
            )}

            <div className="flex items-center gap-2 ml-7">
              <Badge variant="outline" className={priority.className}>
                {priority.label}
              </Badge>
              <Badge variant="outline" className={status.className}>
                {status.label}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {formatDistanceToNow(new Date(task.created_at), { addSuffix: true })}
              </span>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8"
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit(task)}>
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onDelete(task.id)}
                className="text-destructive"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
    </Card>
  );
}

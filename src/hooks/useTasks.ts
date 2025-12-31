import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

export interface Task {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  status: "pending" | "in_progress" | "completed";
  priority: "low" | "medium" | "high";
  created_at: string;
  updated_at: string;
}

export interface TaskFilters {
  search: string;
  status: string;
  priority: string;
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<TaskFilters>({
    search: "",
    status: "all",
    priority: "all",
  });
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchTasks = useCallback(async () => {
    if (!user) return;
    
    setLoading(true);
    let query = supabase
      .from("tasks")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (filters.status !== "all") {
      query = query.eq("status", filters.status);
    }
    if (filters.priority !== "all") {
      query = query.eq("priority", filters.priority);
    }
    if (filters.search) {
      query = query.ilike("title", `%${filters.search}%`);
    }

    const { data, error } = await query;

    if (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to fetch tasks",
      });
    } else {
      setTasks(data as Task[]);
    }
    setLoading(false);
  }, [user, filters, toast]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const createTask = async (task: Omit<Task, "id" | "user_id" | "created_at" | "updated_at">) => {
    if (!user) return { error: new Error("Not authenticated") };

    const { data, error } = await supabase
      .from("tasks")
      .insert([{ ...task, user_id: user.id }])
      .select()
      .single();

    if (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to create task",
      });
      return { error };
    }

    setTasks((prev) => [data as Task, ...prev]);
    toast({
      title: "Task created",
      description: "Your task has been created successfully.",
    });
    return { data };
  };

  const updateTask = async (id: string, updates: Partial<Task>) => {
    const { data, error } = await supabase
      .from("tasks")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to update task",
      });
      return { error };
    }

    setTasks((prev) =>
      prev.map((task) => (task.id === id ? (data as Task) : task))
    );
    toast({
      title: "Task updated",
      description: "Your task has been updated successfully.",
    });
    return { data };
  };

  const deleteTask = async (id: string) => {
    // Optimistic update
    const previousTasks = tasks;
    setTasks((prev) => prev.filter((task) => task.id !== id));

    const { error } = await supabase.from("tasks").delete().eq("id", id);

    if (error) {
      setTasks(previousTasks);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to delete task",
      });
      return { error };
    }

    toast({
      title: "Task deleted",
      description: "Your task has been deleted successfully.",
    });
    return { success: true };
  };

  return {
    tasks,
    loading,
    filters,
    setFilters,
    createTask,
    updateTask,
    deleteTask,
    refetch: fetchTasks,
  };
}

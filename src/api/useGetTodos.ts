import { useEffect, useState, useCallback } from "react";
import { makeRequest } from "../utils/makeRequest";
import { Todo } from "../types/todo.type";
import { getCompletedIds } from "../utils/completedStorage";



export function useGetTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await makeRequest<Todo[]>({
        pathname: "todos",
        method: "GET",
        showMessage: false,
        checkStatus: false,
      });


      const raw = res as any;
      const apiTodos = Array.isArray(raw) ? raw : Object.values(raw);

      const completedIds = await getCompletedIds();

      const merged = apiTodos.map((todo: any) => ({
        ...todo,
        completed: completedIds.includes(todo.id) ? true : todo.completed,
      }));

      setTodos(merged);

    } catch (err: any) {
      setError(err?.message || "Failed to load todos");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  return {
    todos,
    loading,
    error,
    refetch: fetchTodos,
  };
}

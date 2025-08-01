"use client"

import { useEffect } from "react"
import { useSelector, useDispatch } from "react-redux"
import { AppDispatch, RootState } from "@/store/store"
import { fetchTasks, clearTasks } from "@/store/tasksSlice"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/contexts/AuthContext"
import { auth } from "@/lib/firebase"
import { signOut } from "firebase/auth"

import { TaskForm } from "@/components/task-form"
import { SearchAndFilters } from "@/components/search-and-filters"
import { TaskList } from "@/components/task-list"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"

export default function TasksPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { tasks, loading: tasksLoading } = useSelector((state: RootState) => state.tasks);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      dispatch(fetchTasks(user.uid));
    }
  }, [user, dispatch]);
  
  const handleSignOut = async () => {
      try {
          await signOut(auth);
          dispatch(clearTasks()); // Clear tasks from redux state on logout
          router.push('/login');
      } catch (error) {
          console.error("Error signing out: ", error);
      }
  };

  if (authLoading || !user) {
    // You can return a more sophisticated loading skeleton here
    return (
        <div className="p-8">
            <Skeleton className="h-8 w-1/4 mb-4" />
            <Skeleton className="h-4 w-1/2 mb-8" />
            <Skeleton className="h-24 w-full mb-6" />
            <Skeleton className="h-40 w-full" />
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <nav className="mb-4">
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
                ← Back to Home
              </Link>
            </nav>
            <h1 className="text-3xl font-bold tracking-tight">Task Management</h1>
            <p className="text-muted-foreground mt-1">
              Welcome, {user.email}! Manage your tasks efficiently.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm text-muted-foreground">
              {tasks.length} {tasks.length === 1 ? "task" : "tasks"} total
            </div>
            <ThemeToggle />
            <TaskForm />
            <Button variant="outline" onClick={handleSignOut}>Sign Out</Button>
          </div>
        </header>

        <div className="space-y-6">
          <SearchAndFilters />
          {tasksLoading === 'pending' ? <p>Loading tasks...</p> : <TaskList />}
        </div>
      </div>
    </div>
  )
}
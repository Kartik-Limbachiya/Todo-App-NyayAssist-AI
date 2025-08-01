import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Task, TaskState } from "@/types/task";

// Async Thunks
export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async (userId: string) => {
    const q = query(collection(db, "tasks"), where("userId", "==", userId));
    const querySnapshot = await getDocs(q);
    const tasks: Task[] = [];
    querySnapshot.forEach((doc) => {
        tasks.push({ id: doc.id, ...doc.data() } as Task);
    });
    return tasks;
});

export const addTaskAsync = createAsyncThunk('tasks/addTask', async (taskData: { task: Omit<Task, "id" | "createdAt">, userId: string }) => {
    const newTask = {
        ...taskData.task,
        userId: taskData.userId,
        createdAt: new Date().toISOString(),
    };
    const docRef = await addDoc(collection(db, "tasks"), newTask);
    return { id: docRef.id, ...newTask } as Task;
});

export const updateTaskAsync = createAsyncThunk('tasks/updateTask', async (task: Task) => {
    const taskRef = doc(db, "tasks", task.id);
    await updateDoc(taskRef, { ...task });
    return task;
});

export const deleteTaskAsync = createAsyncThunk('tasks/deleteTask', async (taskId: string) => {
    await deleteDoc(doc(db, "tasks", taskId));
    return taskId;
});


const initialState: TaskState & { loading: 'idle' | 'pending' | 'succeeded' | 'failed' } = {
  tasks: [],
  searchQuery: "",
  statusFilter: "All",
  priorityFilter: "All",
  sortBy: "createdAt",
  sortOrder: "desc",
  groupByStatus: false,
  loading: 'idle',
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload
    },
    setStatusFilter: (state, action: PayloadAction<TaskState["statusFilter"]>) => {
      state.statusFilter = action.payload
    },
    setPriorityFilter: (state, action: PayloadAction<TaskState["priorityFilter"]>) => {
      state.priorityFilter = action.payload
    },
    setSortBy: (state, action: PayloadAction<TaskState["sortBy"]>) => {
      state.sortBy = action.payload
    },
    setSortOrder: (state, action: PayloadAction<TaskState["sortOrder"]>) => {
      state.sortOrder = action.payload
    },
    toggleGroupByStatus: (state) => {
      state.groupByStatus = !state.groupByStatus
    },
    clearTasks: (state) => {
        state.tasks = [];
        state.loading = 'idle';
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = 'pending';
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.tasks = action.payload;
        state.loading = 'succeeded';
      })
      .addCase(addTaskAsync.fulfilled, (state, action) => {
        state.tasks.push(action.payload);
      })
      .addCase(updateTaskAsync.fulfilled, (state, action) => {
        const index = state.tasks.findIndex((task) => task.id === action.payload.id);
        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
      })
      .addCase(deleteTaskAsync.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter((task) => task.id !== action.payload);
      });
  }
});

export const {
  setSearchQuery,
  setStatusFilter,
  setPriorityFilter,
  setSortBy,
  setSortOrder,
  toggleGroupByStatus,
  clearTasks
} = tasksSlice.actions;

export default tasksSlice.reducer;
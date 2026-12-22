import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios.js';
import { logout } from './authSlice.js';


export const fetchTasks = createAsyncThunk(
    'tasks/fetchAll',
    async (_, { rejectWithValue }) => {
        try {
            const { data } = await api.get('/tasks');
            return data.tasks;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to fetch tasks.'
            );
        }
    }
);


export const addTask = createAsyncThunk(
    'tasks/add',
    async (taskData, { rejectWithValue }) => {
        try {
            const { data } = await api.post('/tasks', taskData);
            return data.task;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to create task.'
            );
        }
    }
);


export const editTask = createAsyncThunk(
    'tasks/edit',
    async ({ id, updates }, { rejectWithValue }) => {
        try {
          const {data} = await api.put(`/tasks/${id}`, updates);
          return data.task; 
        } catch (error) {
          return rejectWithValue(
            error.response?.data?.message || 'Failed to update task.'
          );
        }
    }
);




export const removeTask = createAsyncThunk(
    'tasks/remove',
    async (id, { rejectWithValue }) => {
        try {
            const { data } = await api.delete(`/tasks/${id}`);
            return data.deletedId;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'failed to delete task.'
            );
        }
    }
);


const taskSlice =  createSlice({
    name: 'tasks',
    initialState: {
        items: [],
        loading: false,
        actionLoading: false,
        error: null,
        searchQuery: '',
        statusFilter: 'All',
        priorityFilter: 'All'
    },
    reducers: {
        setSearchQuery: (state, action) => {
            state.searchQuery = action.payload;
        },
        setStatusFilter: (state, action) => {
            state.statusFilter = action.payload;
        },
        setPriorityFilter: (state, action) => {
            state.priorityFilter = action.payload;
        },
        clearTaskError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
        .addCase(fetchTasks.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(fetchTasks.fulfilled, (state, action) => {
            state.loading = false;
            state.items = action.payload;
        })
        .addCase(fetchTasks.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        })
        .addCase(addTask.pending, (state) => {
            state.actionLoading = true;
            state.error = null;
        })
        .addCase(addTask.fulfilled, (state, action) => {
            state.actionLoading = false;
            state.items.unshift(action.payload);
        })
        .addCase(addTask.rejected, (state, action) => {
            state.actionLoading = false;
            state.error = action.payload; 
        })
        .addCase(editTask.pending, (state) => {
            state.actionLoading = true;
            state.error = null;
        })
        .addCase(editTask.fulfilled, (state, action) => {
            state.actionLoading = false;
            const index = state.items.findIndex(
                (item) => item._id === action.payload._id
            );
            if (index !== -1){
              state.items[index] = action.payload;
            }
        })
        .addCase(editTask.rejected, (state, action) => {
            state.actionLoading = false;
            state.error = action.payload;
        })
        .addCase(removeTask.fulfilled, (state, action) => {
            state.items = state.items.filter((item) => item._id !== action.payload)
        })
        .addCase(removeTask.rejected, (state, action) => {
            state.error = action.payload
        })
        .addCase(logout, (state) => {
            state.items = [];
            state.error = null;
        });
    },
});


export const {
    setSearchQuery,
    setStatusFilter,
    setPriorityFilter,
    clearTaskError,
} = taskSlice.actions;


export default taskSlice.reducer;
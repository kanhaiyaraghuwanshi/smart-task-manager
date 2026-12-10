import mongoose from "mongoose";
import Task from "../models/Task.js";

export const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ user: req.user._id }).
        sort({createdAt: -1}).lean();
            

        return res.status(200).json({
            success: true,
            count: tasks.length,
            tasks
        });
    } catch (error) {
        console.error('Error fetching tasks', error)
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch tasks!'
        });
    }
}


export const createTask = async (req, res) => {
    try {
        const { title, description, priority, dueDate } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Task title is required',
            });
        }

        const task = await Task.create({
            user: req.user._id,
            title: title.trim(),
            description: description?.trim() || '',
            priority,
            dueDate: dueDate || null,
        });

        return res.status(201).json({
            success: true,
            message: 'Task created successfully.',
            task
        });

    } catch (error) {
        console.error('Error creating task:', error);
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                success: false,
                message: error.message,
            });
        }
        return res.status(500).json({
            success: false,
            message: 'Failed to create task.',
        });
    }
};


export const updateTask = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid task ID format.',
            });
        }

        const task = await Task.findById(id);
        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found.'
            });

            if (task.user.toString() !== req.user._id.toString()) {
                return res.status(403).json({
                    success: false,
                    message: 'Not authorized to modify this task.'
                });
            }

            const allowedUpdates = ['title', 'description', 'priority', 'status', 'dueDate'];
            allowedUpdates.forEach((field) => {
                if (req.body[field] !== undefined) {
                    task[field] = req.body[field]
                }
            });

            const updatedTask = await task.save();

            return res.status(200).json({
                success: true,
                message: 'Task updated successfully.'
            });
        }
    } catch (error) {
        console.error('Error updating task:', error);
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                success: false,
                message: error.message,
            });
        }
        return res.status(500).json({
            success: false,
            message: 'Failed to update task.',
        });
    }
}

export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid task ID format.'
            });
        }

        const task = await Task.findById(id);
        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found.'
            });
        }

        if (task.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to delete this task.'
            });
        }

        await task.deleteOne();

        return res.status(200).json({
            success: true,
            message: 'Task deleted successfully.',
            deleteId: id,
        });
    } catch (error) {
        console.error('Error deleting task:', error);
        return res.status(500).json({
            success: false,
            message: 'Failed to delete task.',
        });
    }
};
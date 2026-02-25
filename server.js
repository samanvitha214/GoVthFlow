const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const { initDatabase, tasks, sessions } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize database before starting server
(async () => {
    await initDatabase();
    console.log('✓ Database initialized');

    // Middleware
    app.use(cors());
    app.use(express.json());

    // Simple Request Logger
    app.use((req, res, next) => {
        console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
        next();
    });

    app.use(express.static(__dirname)); // Serve static files (app.html, etc.)

    // Root route
    app.get('/', (req, res) => {
        try {
            const filePath = path.join(__dirname, 'app.html');
            if (fs.existsSync(filePath)) {
                res.sendFile(filePath);
            } else {
                console.error(`ERROR: app.html not found at ${filePath}`);
                res.status(404).send('app.html not found on server');
            }
        } catch (error) {
            console.error('ERROR in / route:', error);
            res.status(500).send('Internal Server Error');
        }
    });

    // ============ TASK ROUTES ============

    // Get all tasks
    app.get('/api/tasks', (req, res) => {
        try {
            const allTasks = tasks.getAll();
            res.json(allTasks);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    // Create a new task
    app.post('/api/tasks', (req, res) => {
        try {
            const { title, icon, color } = req.body;
            if (!title) {
                return res.status(400).json({ error: 'Title is required' });
            }
            const newTask = tasks.create(title, icon, color);
            res.status(201).json(newTask);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    // Toggle task completion
    app.put('/api/tasks/:id/toggle', (req, res) => {
        try {
            const { id } = req.params;
            const updated = tasks.toggle(id);
            res.json(updated);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    // Update a task
    app.put('/api/tasks/:id', (req, res) => {
        try {
            const { id } = req.params;
            const { title, completed, icon, color } = req.body;
            const updated = tasks.update(id, title, completed, icon, color);
            res.json(updated);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    // Delete a task
    app.delete('/api/tasks/:id', (req, res) => {
        try {
            const { id } = req.params;
            tasks.delete(id);
            res.json({ success: true });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    // ============ SESSION ROUTES ============

    // Get today's total focus time
    app.get('/api/sessions/today', (req, res) => {
        try {
            const total = sessions.getTodayTotal();
            res.json({ total });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    // Create a new session
    app.post('/api/sessions', (req, res) => {
        try {
            const { duration } = req.body;
            if (!duration) {
                return res.status(400).json({ error: 'Duration is required' });
            }
            const newSession = sessions.create(duration);
            res.status(201).json(newSession);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    // Start server
    app.listen(PORT, () => {
        console.log(`🚀 GoVthFlow server running at http://localhost:${PORT}`);
        console.log(`📊 API endpoints available at http://localhost:${PORT}/api`);
    });
})();

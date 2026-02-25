const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'govthflow.db');

let db = null;

// Initialize database
async function initDatabase() {
    const SQL = await initSqlJs();

    // Check if database file exists
    if (fs.existsSync(dbPath)) {
        const buffer = fs.readFileSync(dbPath);
        db = new SQL.Database(buffer);
    } else {
        db = new SQL.Database();
    }

    // Create tables if they don't exist
    db.run(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      completed INTEGER DEFAULT 0,
      icon TEXT DEFAULT 'default',
      color TEXT DEFAULT 'purple',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

    db.run(`
    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      duration INTEGER NOT NULL,
      started_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      ended_at DATETIME
    );
  `);

    // Insert sample tasks if database is empty
    const taskCount = db.exec('SELECT COUNT(*) as count FROM tasks');
    const count = taskCount.length > 0 ? taskCount[0].values[0][0] : 0;

    if (count === 0) {
        db.run("INSERT INTO tasks (title, icon, color) VALUES ('Design Web Page', 'design', 'orange')");
        db.run("INSERT INTO tasks (title, icon, color) VALUES ('Write a Poem', 'write', 'blue')");
        db.run("INSERT INTO tasks (title, icon, color) VALUES ('Go for a Walk', 'walk', 'emerald')");
        saveDatabase();
        console.log('✓ Sample tasks inserted');
    }

    return db;
}

// Save database to file
function saveDatabase() {
    if (db) {
        const data = db.export();
        const buffer = Buffer.from(data);
        fs.writeFileSync(dbPath, buffer);
    }
}

// Helper to convert sql.js results to objects
function resultToObjects(result) {
    if (!result || result.length === 0) return [];
    const columns = result[0].columns;
    const values = result[0].values;
    return values.map(row => {
        const obj = {};
        columns.forEach((col, i) => {
            obj[col] = row[i];
        });
        return obj;
    });
}

// Task operations
const tasks = {
    getAll: () => {
        const result = db.exec('SELECT * FROM tasks ORDER BY created_at DESC');
        return resultToObjects(result);
    },

    get: (id) => {
        const result = db.exec(`SELECT * FROM tasks WHERE id = ${id}`);
        const objects = resultToObjects(result);
        return objects.length > 0 ? objects[0] : null;
    },

    create: (title, icon = 'default', color = 'purple') => {
        db.run(`INSERT INTO tasks (title, icon, color) VALUES ('${title}', '${icon}', '${color}')`);
        saveDatabase();
        const result = db.exec('SELECT * FROM tasks ORDER BY id DESC LIMIT 1');
        return resultToObjects(result)[0];
    },

    toggle: (id) => {
        db.run(`UPDATE tasks SET completed = NOT completed WHERE id = ${id}`);
        saveDatabase();
        return tasks.get(id);
    },

    update: (id, title, completed, icon, color) => {
        const completedVal = completed ? 1 : 0;
        db.run(`UPDATE tasks SET title = '${title}', completed = ${completedVal}, icon = '${icon}', color = '${color}' WHERE id = ${id}`);
        saveDatabase();
        return tasks.get(id);
    },

    delete: (id) => {
        db.run(`DELETE FROM tasks WHERE id = ${id}`);
        saveDatabase();
        return { success: true };
    }
};

// Session operations
const sessions = {
    create: (duration) => {
        db.run(`INSERT INTO sessions (duration) VALUES (${duration})`);
        saveDatabase();
        const result = db.exec('SELECT * FROM sessions ORDER BY id DESC LIMIT 1');
        const session = resultToObjects(result)[0];
        return { id: session.id };
    },

    update: (id) => {
        db.run(`UPDATE sessions SET ended_at = CURRENT_TIMESTAMP WHERE id = ${id}`);
        saveDatabase();
        return { success: true };
    },

    getTodayTotal: () => {
        const result = db.exec(`
      SELECT SUM(duration) as total 
      FROM sessions 
      WHERE DATE(started_at) = DATE('now')
    `);
        const objects = resultToObjects(result);
        return objects.length > 0 && objects[0].total ? objects[0].total : 0;
    }
};

module.exports = {
    initDatabase,
    tasks,
    sessions
};

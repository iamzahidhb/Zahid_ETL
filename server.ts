import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// In-Memory Fallback Store
const memoryDb: Record<string, any[]> = {
  gallery: [],
  partners: [
    { id: 1, name: 'DELL', logo: 'DELL', imageUrl: '' },
    { id: 2, name: 'Huawei', logo: 'HUAWEI', imageUrl: '' },
    { id: 3, name: 'Cisco', logo: 'CISCO', imageUrl: '' },
    { id: 4, name: 'Microsoft', logo: 'Microsoft', imageUrl: '' },
    { id: 5, name: 'Fortinet', logo: 'FORTINET', imageUrl: '' },
    { id: 6, name: 'HPE', logo: 'HPE', imageUrl: '' },
  ],
  stats: [],
  recognitions: [
    { id: 1, title: 'Digital Transformation', type: 'primary' },
    { id: 2, title: 'Member: Bangladesh Computer Samity', type: 'primary' },
    { id: 3, title: 'ESSAB', subtitle: 'Electronics Safety & Security Association of Bangladesh', type: 'secondary' },
    { id: 4, title: 'Corporate Recognition', type: 'banner' }
  ],
  contacts: []
};

// MySQL Connection Pool with health check
let pool: mysql.Pool | null = null;
let useMySQL = false;

try {
  pool = mysql.createPool({
    host: process.env.MYSQL_HOST || 'localhost',
    user: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD || '',
    database: process.env.MYSQL_DATABASE || 'etl_db',
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0,
    connectTimeout: 5000 // 5 seconds timeout
  });
} catch (e) {
  console.warn("MySQL pool creation failed. Falling back to memory store.");
}

// Auto-create tables and verify connection
async function initDB() {
  if (!pool) return;
  try {
    const connection = await pool.getConnection();
    console.log('Connected to MySQL database.');
    useMySQL = true;

    await connection.query(`
      CREATE TABLE IF NOT EXISTS contacts (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50),
        subject VARCHAR(255),
        message TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS gallery (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        category VARCHAR(255) NOT NULL,
        imageUrl TEXT NOT NULL,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS partners (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        logo VARCHAR(255),
        imageUrl TEXT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS recognitions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        subtitle TEXT,
        description TEXT,
        imageUrl TEXT,
        type ENUM('primary', 'secondary', 'banner') DEFAULT 'primary',
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS stats (
        id INT AUTO_INCREMENT PRIMARY KEY,
        label VARCHAR(255) NOT NULL,
        value VARCHAR(255) NOT NULL,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Pre-populate if empty
    const [rows]: any = await connection.query("SELECT COUNT(*) as count FROM partners");
    if (rows[0].count === 0) {
      console.log("Seeding default partners...");
      for (const p of memoryDb.partners) {
        await connection.query("INSERT INTO partners (name, logo) VALUES (?, ?)", [p.name, p.logo]);
      }
    }

    const [recRows]: any = await connection.query("SELECT COUNT(*) as count FROM recognitions");
    if (recRows[0].count === 0) {
      console.log("Seeding default recognitions...");
      for (const r of memoryDb.recognitions) {
        await connection.query("INSERT INTO recognitions (title, subtitle, type) VALUES (?, ?, ?)", [r.title, r.subtitle || null, r.type]);
      }
    }

    connection.release();
    console.log('Database tables initialized.');
  } catch (error) {
    console.error('Database connection failed. Falling back to memory store.');
    useMySQL = false;
  }
}

initDB();

app.use(express.json());

// Helper for database queries
async function dbQuery(sql: string, params: any[] = []) {
  if (useMySQL && pool) {
    try {
      const [rows] = await pool.query(sql, params);
      return rows;
    } catch (err) {
      console.error("MySQL query error:", err);
      throw err;
    }
  }
  
  // Memory Logic (Very basic mapping)
  const collectionMatch = sql.match(/FROM\s+(\w+)/i);
  const collection = collectionMatch ? collectionMatch[1] : '';
  
  if (sql.startsWith("SELECT")) {
    return memoryDb[collection] || [];
  }
  
  if (sql.startsWith("INSERT")) {
    const newItem = { id: Date.now(), createdAt: new Date() };
    const sqlMatch = sql.match(/\((.*?)\)\s+VALUES/i);
    if (sqlMatch) {
      const fields = sqlMatch[1].split(',').map(f => f.trim());
      fields.forEach((f, i) => {
        (newItem as any)[f] = params[i];
      });
    }
    if (memoryDb[collection]) memoryDb[collection].push(newItem);
    return { insertId: newItem.id };
  }
  
  if (sql.startsWith("DELETE")) {
    if (memoryDb[collection]) {
      memoryDb[collection] = memoryDb[collection].filter(i => i.id != params[0]);
    }
    return { affectedRows: 1 };
  }

  if (sql.startsWith("UPDATE")) {
    if (memoryDb[collection]) {
      const id = params[params.length - 1];
      const item = memoryDb[collection].find(i => i.id == id);
      if (item) {
        const sqlMatch = sql.match(/SET\s+(.*?)\s+WHERE/i);
        if (sqlMatch) {
          const assignments = sqlMatch[1].split(',');
          assignments.forEach((assign, i) => {
            const field = assign.split('=')[0].trim();
            item[field] = params[i];
          });
        }
      }
    }
    return { affectedRows: 1 };
  }

  return [];
}

// Login Route
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  if (username === 'iamzahidhb' && password === 'helloZahid@1213') {
    return res.json({ 
      user: { 
        uid: 'admin-id', 
        username: 'iamzahidhb', 
        email: 'iamzahidhb@etl.internal',
        role: 'super-admin'
      },
      token: 'mock-jwt-token'
    });
  }
  res.status(401).json({ error: "Invalid credentials" });
});

// API Routes
app.post("/api/contact", async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    await dbQuery(
      "INSERT INTO contacts (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)",
      [name, email, phone || null, subject || null, message]
    );
    res.status(201).json({ message: "Message submitted successfully!" });
  } catch (error) {
    console.error("Error saving contact:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Admin API Routes
app.get("/api/messages", async (req, res) => {
  try {
    const rows = await dbQuery("SELECT * FROM contacts ORDER BY created_at DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

app.delete("/api/messages/:id", async (req, res) => {
  try {
    await dbQuery("DELETE FROM contacts WHERE id = ?", [req.params.id]);
    res.json({ message: "Message deleted" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete message" });
  }
});

// Generic collection routes for gallery/partners/stats/recognitions
app.get("/api/:collection", async (req, res) => {
  const { collection } = req.params;
  const validCollections = ['gallery', 'partners', 'stats', 'recognitions'];
  if (!validCollections.includes(collection)) return res.status(404).json({ error: "Not found" });

  try {
    const rows = await dbQuery(`SELECT * FROM ${collection} ORDER BY createdAt DESC`);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: `Failed to fetch ${collection}` });
  }
});

app.post("/api/:collection", async (req, res) => {
  const { collection } = req.params;
  const validCollections = ['gallery', 'partners', 'stats', 'recognitions'];
  if (!validCollections.includes(collection)) return res.status(404).json({ error: "Not found" });

  try {
    const fields = Object.keys(req.body).filter(k => k !== 'id' && k !== 'createdAt');
    const values = fields.map(k => req.body[k]);
    const placeholders = fields.map(() => '?').join(', ');
    
    await dbQuery(
      `INSERT INTO ${collection} (${fields.join(', ')}) VALUES (${placeholders})`,
      values
    );
    res.status(201).json({ message: "Item added" });
  } catch (error) {
    res.status(500).json({ error: "Failed to add item" });
  }
});

app.put("/api/:collection/:id", async (req, res) => {
  const { collection, id } = req.params;
  const validCollections = ['gallery', 'partners', 'stats', 'recognitions'];
  if (!validCollections.includes(collection)) return res.status(404).json({ error: "Not found" });

  try {
    const fields = Object.keys(req.body).filter(k => k !== 'id' && k !== 'createdAt');
    const values = fields.map(k => req.body[k]);
    const setClause = fields.map(f => `${f} = ?`).join(', ');
    
    await dbQuery(
      `UPDATE ${collection} SET ${setClause} WHERE id = ?`,
      [...values, id]
    );
    res.json({ message: "Item updated" });
  } catch (error) {
    res.status(500).json({ error: "Failed to update item" });
  }
});

app.delete("/api/:collection/:id", async (req, res) => {
  const { collection, id } = req.params;
  const validCollections = ['gallery', 'partners', 'stats', 'recognitions'];
  if (!validCollections.includes(collection)) return res.status(404).json({ error: "Not found" });

  try {
    await dbQuery(`DELETE FROM ${collection} WHERE id = ?`, [id]);
    res.json({ message: "Item deleted" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete item" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

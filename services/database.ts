import * as SQLite from 'expo-sqlite';

const DB_NAME = 'starapp.db';

export interface Exercise {
    id: number;
    name: string;
    duration_seconds: number;
    stars_per_duration: number;
}

export interface Reward {
    id: number;
    name: string;
    cost: number;
}

export interface HistoryEntry {
    id: number;
    date: string;
    type: 'EARN' | 'SPEND';
    item_id?: number;
    amount: number;
    description: string;
}

export interface UserStats {
    id: number;
    current_stars: number;
}

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

export const getDb = async () => {
    if (!dbPromise) {
        dbPromise = SQLite.openDatabaseAsync(DB_NAME);
    }
    return dbPromise;
};

export const initDatabase = async () => {
    const database = await getDb();

    // Set journal mode to WAL for better concurrency and performance
    await database.execAsync('PRAGMA journal_mode = WAL;');

    // Migrations
    const userVersion = await database.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
    const currentVersion = userVersion ? userVersion.user_version : 0;

    if (currentVersion < 1) {
        await database.execAsync(`
      CREATE TABLE IF NOT EXISTS exercises (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        duration_seconds INTEGER NOT NULL,
        stars_per_duration INTEGER NOT NULL
      );
      
      CREATE TABLE IF NOT EXISTS rewards (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        cost INTEGER NOT NULL
      );
      
      CREATE TABLE IF NOT EXISTS history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date TEXT NOT NULL,
        type TEXT CHECK(type IN ('EARN', 'SPEND')) NOT NULL,
        item_id INTEGER,
        amount INTEGER NOT NULL,
        description TEXT
      );

      CREATE TABLE IF NOT EXISTS user_stats (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        current_stars INTEGER DEFAULT 0
      );
      
      -- Initialize user_stats with one row if empty
      INSERT OR IGNORE INTO user_stats (id, current_stars) VALUES (1, 0);

      PRAGMA user_version = 1;
    `);
    }
};

// --- Exercises ---
export const getExercises = async (): Promise<Exercise[]> => {
    const database = await getDb();
    return await database.getAllAsync<Exercise>('SELECT * FROM exercises');
};

export const addExercise = async (name: string, durationSeconds: number, stars: number) => {
    const database = await getDb();
    return await database.runAsync(
        'INSERT INTO exercises (name, duration_seconds, stars_per_duration) VALUES (?, ?, ?)',
        name, durationSeconds, stars
    );
};

export const updateExercise = async (id: number, name: string, durationSeconds: number, stars: number) => {
    const database = await getDb();
    return await database.runAsync(
        'UPDATE exercises SET name = ?, duration_seconds = ?, stars_per_duration = ? WHERE id = ?',
        name, durationSeconds, stars, id
    );
};

export const deleteExercise = async (id: number) => {
    const database = await getDb();
    return await database.runAsync('DELETE FROM exercises WHERE id = ?', id);
};

// --- Rewards ---
export const getRewards = async (): Promise<Reward[]> => {
    const database = await getDb();
    return await database.getAllAsync<Reward>('SELECT * FROM rewards');
};

export const addReward = async (name: string, cost: number) => {
    const database = await getDb();
    return await database.runAsync(
        'INSERT INTO rewards (name, cost) VALUES (?, ?)',
        name, cost
    );
};

export const updateReward = async (id: number, name: string, cost: number) => {
    const database = await getDb();
    return await database.runAsync(
        'UPDATE rewards SET name = ?, cost = ? WHERE id = ?',
        name, cost, id
    );
};

export const deleteReward = async (id: number) => {
    const database = await getDb();
    return await database.runAsync('DELETE FROM rewards WHERE id = ?', id);
};

// --- History & Stats ---
export const getHistory = async (): Promise<HistoryEntry[]> => {
    const database = await getDb();
    return await database.getAllAsync<HistoryEntry>('SELECT * FROM history ORDER BY date DESC');
};

export const getUserStars = async (): Promise<number> => {
    const database = await getDb();
    const result = await database.getFirstAsync<{ current_stars: number }>('SELECT current_stars FROM user_stats WHERE id = 1');
    return result ? result.current_stars : 0;
};

/**
 * Adds a history entry and updates the user's star count transactionally.
 */
export const addHistoryEntry = async (entry: Omit<HistoryEntry, 'id'>) => {
    const database = await getDb();
    await database.withTransactionAsync(async () => {
        // 1. Add history
        await database.runAsync(
            'INSERT INTO history (date, type, item_id, amount, description) VALUES (?, ?, ?, ?, ?)',
            entry.date, entry.type, entry.item_id ?? null, entry.amount, entry.description
        );

        // 2. Update stats
        const modifier = entry.type === 'EARN' ? entry.amount : -entry.amount;
        await database.runAsync(
            'UPDATE user_stats SET current_stars = current_stars + ? WHERE id = 1',
            modifier
        );
    });
};


const pool = require('../config/db');

class Feedback {
  static async create({ user_id, event_id, comment, rating }) {
    const [result] = await pool.query(
      `INSERT INTO feedback (user_id, event_id, comment, rating)
       VALUES (?, ?, ?, ?)`,
      [user_id, event_id, comment, rating]
    );
    return { feedback_id: result.insertId, user_id, event_id, comment, rating };
  }

  static async findAll() {
    const [rows] = await pool.query(
      `SELECT f.*, u.name AS username, e.title AS event_title, e.organizer_id
       FROM feedback f
       LEFT JOIN users u ON f.user_id = u.user_id
       LEFT JOIN events e ON f.event_id = e.event_id
       ORDER BY f.timestamp DESC`
    );
    return rows;
  }

  static async findByEvent(event_id) {
    const [rows] = await pool.query(
      `SELECT f.*, u.name AS username, u.email
       FROM feedback f
       LEFT JOIN users u ON f.user_id = u.user_id
       WHERE f.event_id = ?
       ORDER BY f.timestamp DESC`,
      [event_id]
    );
    return rows;
  }

  static async findByOrganizer(organizer_id) {
    const [rows] = await pool.query(
      `SELECT f.*, u.name AS username, e.title AS event_title
       FROM feedback f
       JOIN events e ON f.event_id = e.event_id
       LEFT JOIN users u ON f.user_id = u.user_id
       WHERE e.organizer_id = ?
       ORDER BY f.timestamp DESC`,
      [organizer_id]
    );
    return rows;
  }
}

module.exports = Feedback;


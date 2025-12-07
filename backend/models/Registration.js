const pool = require('../config/db');

class Registration {
  static async create({ user_id, event_id }) {
    const [result] = await pool.query(
      `INSERT INTO registrations (user_id, event_id) VALUES (?, ?)`,
      [user_id, event_id]
    );
    return { reg_id: result.insertId, user_id, event_id };
  }

  static async findByUser(user_id) {
    const [rows] = await pool.query(
      `SELECT r.*, e.title, e.event_date, e.location
       FROM registrations r
       JOIN events e ON r.event_id = e.event_id
       WHERE r.user_id = ?
       ORDER BY r.timestamp DESC`,
      [user_id]
    );
    return rows;
  }

  static async findByEventUser(event_id, user_id) {
    const [rows] = await pool.query(
      `SELECT * FROM registrations WHERE event_id = ? AND user_id = ?`,
      [event_id, user_id]
    );
    return rows[0];
  }

  static async findAllByEvent(event_id) {
    const [rows] = await pool.query(
      `SELECT r.*, u.name as username, u.email
       FROM registrations r
       LEFT JOIN users u ON r.user_id = u.user_id
       WHERE r.event_id = ?`,
      [event_id]
    );
    return rows;
  }

  static async findAll() {
    const [rows] = await pool.query(
      `SELECT r.*, e.title AS event_title, u.name AS username, u.email
       FROM registrations r
       LEFT JOIN users u ON r.user_id = u.user_id
       LEFT JOIN events e ON r.event_id = e.event_id
       ORDER BY r.timestamp DESC`
    );
    return rows;
  }
}

module.exports = Registration;

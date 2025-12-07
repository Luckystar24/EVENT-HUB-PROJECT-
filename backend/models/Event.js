/*const pool = require('../config/db');

class Event {
  static async create({ title, description, location, event_date, reg_start_date, reg_end_date, organizer_id, status }) {
    const [result] = await pool.query(
      `INSERT INTO events 
      (title, description, location, event_date, reg_start_date, reg_end_date, organizer_id, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, description, location, event_date, reg_start_date, reg_end_date, organizer_id, status]
    );
    return { event_id: result.insertId, title, description, location, event_date, reg_start_date, reg_end_date, organizer_id, status };
  }

  static async findAll() {
    const [rows] = await pool.query(`SELECT e.*, u.name AS organizer_name FROM events e LEFT JOIN users u ON e.organizer_id = u.user_id`);
    return rows;
  }

  static async findById(event_id) {
    const [rows] = await pool.query('SELECT * FROM events WHERE event_id = ?', [event_id]);
    return rows[0];
  }

  static async update(event_id, data) {
    const { title, description, location, event_date, reg_start_date, reg_end_date, status } = data;
    await pool.query(
      `UPDATE events SET title=?, description=?, location=?, event_date=?, reg_start_date=?, reg_end_date=?, status=? WHERE event_id=?`,
      [title, description, location, event_date, reg_start_date, reg_end_date, status, event_id]
    );
    return this.findById(event_id);
  }

  static async delete(event_id) {
    await pool.query('DELETE FROM events WHERE event_id = ?', [event_id]);
    return true;
  }

  static async cancel(event_id) {
    await pool.query('UPDATE events SET status = "Cancelled" WHERE event_id = ?', [event_id]);
    return this.findById(event_id);
  }
}

module.exports = Event;


*/


const pool = require('../config/db');

class Event {
  // ✅ CREATE EVENT
  static async create({ title, description, location, event_date, reg_start_date, reg_end_date, organizer_id, status }) {
    const [result] = await pool.query(
      `INSERT INTO events 
       (title, description, location, event_date, reg_start_date, reg_end_date, organizer_id, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, description, location, event_date, reg_start_date, reg_end_date, organizer_id, status]
    );
    return {
      event_id: result.insertId,
      title,
      description,
      location,
      event_date,
      reg_start_date,
      reg_end_date,
      organizer_id,
      status,
    };
  }

  // ✅ GET ALL EVENTS
  static async findAll() {
    const [rows] = await pool.query(`
      SELECT e.*, u.name AS organizer_name
      FROM events e
      LEFT JOIN users u ON e.organizer_id = u.user_id
      ORDER BY e.event_id DESC
    `);
    return rows;
  }

  // ✅ GET BY ID
  static async findById(event_id) {
    const [rows] = await pool.query('SELECT * FROM events WHERE event_id = ?', [event_id]);
    return rows[0];
  }

  // ✅ UPDATE EVENT (PARTIAL SAFE UPDATE)
  static async update(event_id, data) {
    // Fetch existing event first
    const existing = await this.findById(event_id);
    if (!existing) throw new Error('Event not found');

    // Merge new fields with existing ones
    const updated = {
      title: data.title ?? existing.title,
      description: data.description ?? existing.description,
      location: data.location ?? existing.location,
      event_date: data.event_date ?? existing.event_date,
      reg_start_date: data.reg_start_date ?? existing.reg_start_date,
      reg_end_date: data.reg_end_date ?? existing.reg_end_date,
      status: data.status ?? existing.status,
    };

    await pool.query(
      `UPDATE events 
       SET title=?, description=?, location=?, event_date=?, 
           reg_start_date=?, reg_end_date=?, status=? 
       WHERE event_id=?`,
      [
        updated.title,
        updated.description,
        updated.location,
        updated.event_date,
        updated.reg_start_date,
        updated.reg_end_date,
        updated.status,
        event_id,
      ]
    );

    return this.findById(event_id);
  }

  // ✅ DELETE EVENT
  static async delete(event_id) {
    await pool.query('DELETE FROM events WHERE event_id = ?', [event_id]);
    return true;
  }

  // ✅ CANCEL EVENT
  static async cancel(event_id) {
    await pool.query('UPDATE events SET status = "Cancelled" WHERE event_id = ?', [event_id]);
    return this.findById(event_id);
  }
}

module.exports = Event;



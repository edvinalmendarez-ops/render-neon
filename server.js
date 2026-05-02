import express from 'express';
import pool from './db.js';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('API funcionando correctamente');
});

app.post('/guardar', async (req, res) => {
  try {
    const { nombre, correo } = req.body;

    if (!nombre || !correo) {
      return res.status(400).json({ error: 'Nombre y correo son obligatorios' });
    }

    const result = await pool.query(
      'INSERT INTO estudiantes (nombre, correo) VALUES ($1, $2) RETURNING *',
      [nombre, correo]
    );

    res.json({
      mensaje: 'Estudiante guardado correctamente',
      estudiante: result.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al guardar estudiante' });
  }
});

app.get('/estudiantes', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM estudiantes ORDER BY id ASC');
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al consultar estudiantes' });
  }
});

const PORT = process.env.PORT || 10000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
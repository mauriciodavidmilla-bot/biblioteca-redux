const express = require('express');
const cors = require('cors');

const libros = [
  { id: 1, titulo: 'El señor presidente', autor: 'Miguel Ángel Asturias' },
  { id: 2, titulo: 'Hombres de maíz', autor: 'Miguel Ángel Asturias' },
  { id: 3, titulo: 'Popol Vuh', autor: 'Anónimo' },
  { id: 4, titulo: 'Rayuela', autor: 'Julio Cortázar' },
  { id: 5, titulo: 'Ficciones', autor: 'Jorge Luis Borges' },
  { id: 6, titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez' },
  { id: 7, titulo: 'Cosmos', autor: 'Carl Sagan' },
  { id: 8, titulo: 'Breve historia del tiempo', autor: 'Stephen Hawking' },
];

// Quita tildes y mayúsculas para que "maiz" encuentre "maíz"
const normalizar = (t) => String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const app = express();
app.use(cors());

// GET /libros?q=texto
app.get('/libros', (req, res) => {
  const q = normalizar(req.query.q ?? '').trim();
  res.json(libros.filter((l) => normalizar(`${l.titulo} ${l.autor}`).includes(q)));
});

const PUERTO = process.env.PORT || 3000;
app.listen(PUERTO, () => console.log(`API en http://localhost:${PUERTO}/libros`));

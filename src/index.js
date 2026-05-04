require("dotenv").config();
const express = require("express");
const pool = require("./config.js/db");

const peliculasRouter = require("./routes/PeliculasRouter");

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());

// Verificar conexión a BD
require("./config.js/db");

// Rutas
app.use("/api/peliculas", peliculasRouter);

// Ruta de prueba
app.get("/", (req, res) => {
  res.json({ mensaje: "API de Películas - PostgreSQL" });
});

// Ruta para obtener estadísticas de la BD
app.get("/api/stats", async (req, res) => {
  try {
    const result = await pool.query("SELECT COUNT(*) FROM peliculas");
    res.json({
      mensaje: "Estadísticas",
      total_peliculas: result.rows[0].count,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});

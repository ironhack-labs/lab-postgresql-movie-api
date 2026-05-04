const express = require("express");
const peliculasController = require("../controller/PeliculasController");

const router = express.Router();

// Rutas principales
router.get("/", peliculasController.obtenerTodas.bind(peliculasController));
router.get(
  "/stats",
  peliculasController.obtenerEstadisticas.bind(peliculasController),
);
router.post("/", peliculasController.crear.bind(peliculasController));

// Rutas por ID
router.get("/:id", peliculasController.obtenerPorId.bind(peliculasController));
router.put("/:id", peliculasController.actualizar.bind(peliculasController));
router.delete("/:id", peliculasController.eliminar.bind(peliculasController));

// Rutas de reseñas
router.get(
  "/:id/resenas",
  peliculasController.obtenerResenas.bind(peliculasController),
);
router.post(
  "/:id/resenas",
  peliculasController.crearResena.bind(peliculasController),
);

module.exports = router;

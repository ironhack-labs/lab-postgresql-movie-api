const peliculaService = require("../services/PeliculaService");

class PeliculasController {
  // GET /api/peliculas
  async obtenerTodas(req, res) {
    try {
      const filtros = {
        genero: req.query.genero,
        buscar: req.query.buscar,
      };
      const peliculas = await peliculaService.obtenerTodas(filtros);
      res.json({ data: peliculas, total: peliculas.length });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // GET /api/peliculas/:id
  async obtenerPorId(req, res) {
    try {
      const { id } = req.params;
      const pelicula = await peliculaService.obtenerPorId(id);
      res.json(pelicula);
    } catch (error) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  }

  // POST /api/peliculas
  async crear(req, res) {
    try {
      const pelicula = await peliculaService.crear(req.body);
      res.status(201).json(pelicula);
    } catch (error) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  }

  // PUT /api/peliculas/:id
  async actualizar(req, res) {
    try {
      const { id } = req.params;
      const peliculaActualizada = await peliculaService.actualizar(
        id,
        req.body,
      );
      res.json(peliculaActualizada);
    } catch (error) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  }

  // DELETE /api/peliculas/:id
  async eliminar(req, res) {
    try {
      const { id } = req.params;
      const peliculaEliminada = await peliculaService.eliminar(id);
      res.json({
        mensaje: "Película eliminada",
        pelicula: peliculaEliminada,
      });
    } catch (error) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  }

  // GET /api/peliculas/stats
  async obtenerEstadisticas(req, res) {
    try {
      const stats = await peliculaService.obtenerEstadisticas();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // GET /api/peliculas/:id/resenas
  async obtenerResenas(req, res) {
    try {
      const { id } = req.params;
      const resenas = await peliculaService.obtenerResenas(id);
      res.json(resenas);
    } catch (error) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  }

  // POST /api/peliculas/:id/resenas
  async crearResena(req, res) {
    try {
      const { id } = req.params;
      const resena = await peliculaService.crearResena(id, req.body);
      res.status(201).json(resena);
    } catch (error) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  }
}

module.exports = new PeliculasController();

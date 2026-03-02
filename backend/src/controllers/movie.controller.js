const movieModel = require('../models/movie.model');
const uploadMovieService = require('../services/movie.storage.service');

async function uploadMovieController(req, res) {
    try {

        const movie = req.file;
        const { movie_name, movie_description } = req.body;

        if (!movie || !movie_name || !movie_description) return res.status(401).json({ message: "All fields are required" });

        const responce = await uploadMovieService(movie, movie_name);

        const movieData = await movieModel.create({
            movie_url: responce.url,
            movie_name: movie_name,
            movie_description: movie_description
        });

        return res.status(201).json({
            message: "Movie uploaded",
            movie: {
                name: movieData.movie_name,
                url: movieData.movie_url,
                movieDescription: movieData.movie_description
            }
        })

    } catch (err) {
        console.log("Error while uploading movie", err);
        return res.status(500).json({ message: "Error while uploading movie" })
    }


}

module.exports = { uploadMovieController }
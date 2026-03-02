const express = require('express');
const movieController = require('../controllers/movie.controller');
const multer = require('multer');

const upload = multer({
    storage: multer.memoryStorage(),
    // fileFilter: (req, file, cb) => {
    //     if (file.mimetype === "video/mp4") {
    //         cb(null, true);
    //     } else {
    //         cb(new Error("Only MP4 videos allowed"));
    //     }
    // }
});

const router = express.Router();


router.post('/upload', upload.single('movie'), movieController.uploadMovieController);

module.exports = router
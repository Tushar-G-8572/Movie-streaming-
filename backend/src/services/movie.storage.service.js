const {ImageKit} = require('@imagekit/nodejs');

const imagekitClient = new ImageKit({
    privateKey:process.env.IMAGEKIT_PRIVATE_KEY
})

async function uploadMovieService(movieFile,movieName) {
    const responce = await imagekitClient.files.upload({
        file:movieFile.buffer.toString("base64"),
        fileName:`Movie_${movieName}.mp4`,
        folder:'netflix_cl/movies'
    });
    return responce
}

module.exports = uploadMovieService;
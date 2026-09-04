const ImageKit = require('@imagekit/nodejs')
const { toFile } = require('@imagekit/nodejs')

const imagekit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY
});

async function uploadImage(buffer, filename) {
    try {
        const result = await imagekit.files.upload({
            file: await toFile(buffer, filename),
            fileName: filename,
            folder: '/products'
        })
        return result
    }
    catch (error) {
        console.error('Error uploading image:', error)
    }
}

module.exports = { uploadImage }
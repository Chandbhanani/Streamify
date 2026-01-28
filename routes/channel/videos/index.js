const { checkChannel, asyncHandler, isloggedIn } = require("@lib/middlewares")
const { createVideo, deleteVideo, createUpload, getVideo, canEdit, getVideos } = require("@controllers/videoController")
const express = require("express")
const multer = require("multer")
const path = require('path')
const { createComment, getComments } = require("@controllers/commentController")

const router = express.Router()

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './public/temp-upload/')
    },
    filename: function (req, file, cb) {
        const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname)
        cb(null, uniqueName)
    }
})

router.get('/get-video/:id', checkChannel, isloggedIn, getVideo)


router.get('/can-edit/:id', checkChannel, isloggedIn, canEdit)

router.post('/upload', isloggedIn, asyncHandler(createVideo))

router.post('/create-upload', isloggedIn, asyncHandler(createUpload))

router.post('/create-video', isloggedIn, multer({ storage: storage }).single('thumbnail'), asyncHandler(createVideo))

router.get('/delete/:videoId', isloggedIn, deleteVideo)

router.post('/comment/:videoId', isloggedIn, createComment)
 
router.get('/:videoId/comments', getComments)



module.exports = router


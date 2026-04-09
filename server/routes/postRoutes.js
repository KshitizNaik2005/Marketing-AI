const express = require('express');
const { createPost, getAllPosts, deletePost, updatePost } = require('../controllers/postController');

const router = express.Router();

router.post('/create', createPost);
router.get('/all', getAllPosts);
router.delete('/delete/:id', deletePost);
router.put('/update/:id', updatePost);

module.exports = router;

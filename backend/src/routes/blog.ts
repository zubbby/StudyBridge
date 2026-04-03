import { Router } from 'express';
import { db } from '../db';
import { ApiResponse, BlogPost } from '../types';

const router = Router();

// GET /api/blog - Get all blog posts
router.get('/', (req, res) => {
  const { category } = req.query;
  
  let posts: BlogPost[];
  if (category && typeof category === 'string') {
    posts = db.getBlogPostsByCategory(category);
  } else {
    posts = db.getAllBlogPosts();
  }
  
  const response: ApiResponse<BlogPost[]> = {
    success: true,
    data: posts,
  };
  
  res.json(response);
});

// GET /api/blog/:slug - Get single blog post
router.get('/:slug', (req, res) => {
  const { slug } = req.params;
  const post = db.getBlogPostBySlug(slug);
  
  if (!post) {
    return res.status(404).json({
      success: false,
      data: null as any,
      message: 'Blog post not found',
    });
  }
  
  const response: ApiResponse<BlogPost> = {
    success: true,
    data: post,
  };
  
  res.json(response);
});

// POST /api/blog - Create blog post
router.post('/', (req, res) => {
  const postData = req.body;
  const newPost = db.createBlogPost({
    ...postData,
    isPublished: postData.isPublished ?? true,
  });
  
  const response: ApiResponse<BlogPost> = {
    success: true,
    data: newPost,
    message: 'Blog post created successfully',
  };
  
  res.status(201).json(response);
});

// PUT /api/blog/:id - Update blog post
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  
  const updated = db.updateBlogPost(id, updates);
  
  if (!updated) {
    return res.status(404).json({
      success: false,
      data: null as any,
      message: 'Blog post not found',
    });
  }
  
  const response: ApiResponse<BlogPost> = {
    success: true,
    data: updated,
    message: 'Blog post updated successfully',
  };
  
  res.json(response);
});

// DELETE /api/blog/:id - Delete blog post
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const deleted = db.deleteBlogPost(id);
  
  if (!deleted) {
    return res.status(404).json({
      success: false,
      data: null as any,
      message: 'Blog post not found',
    });
  }
  
  res.json({
    success: true,
    data: null,
    message: 'Blog post deleted successfully',
  });
});

export default router;

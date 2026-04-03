import { Router } from 'express';
import { db } from '../db';
import { ApiResponse, Testimonial } from '../types';

const router = Router();

// GET /api/testimonials - Get all testimonials
router.get('/', (req, res) => {
  const testimonials = db.getAllTestimonials();
  
  const response: ApiResponse<Testimonial[]> = {
    success: true,
    data: testimonials,
  };
  
  res.json(response);
});

// POST /api/testimonials - Create testimonial
router.post('/', (req, res) => {
  const testimonialData = req.body;
  const newTestimonial = db.createTestimonial({
    ...testimonialData,
    isActive: testimonialData.isActive ?? true,
  });
  
  const response: ApiResponse<Testimonial> = {
    success: true,
    data: newTestimonial,
    message: 'Testimonial created successfully',
  };
  
  res.status(201).json(response);
});

// PUT /api/testimonials/:id - Update testimonial
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  
  const updated = db.updateTestimonial(id, updates);
  
  if (!updated) {
    return res.status(404).json({
      success: false,
      data: null as any,
      message: 'Testimonial not found',
    });
  }
  
  const response: ApiResponse<Testimonial> = {
    success: true,
    data: updated,
    message: 'Testimonial updated successfully',
  };
  
  res.json(response);
});

// DELETE /api/testimonials/:id - Delete testimonial
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const deleted = db.deleteTestimonial(id);
  
  if (!deleted) {
    return res.status(404).json({
      success: false,
      data: null as any,
      message: 'Testimonial not found',
    });
  }
  
  res.json({
    success: true,
    data: null,
    message: 'Testimonial deleted successfully',
  });
});

export default router;

import { Router } from 'express';
import { db } from '../db';
import { ApiResponse, University } from '../types';

const router = Router();

// GET /api/universities - Get all universities
router.get('/', (req, res) => {
  const { partner } = req.query;
  
  let universities: University[];
  if (partner === 'true') {
    universities = db.getPartnerUniversities();
  } else {
    universities = db.getAllUniversities();
  }
  
  const response: ApiResponse<University[]> = {
    success: true,
    data: universities,
  };
  
  res.json(response);
});

// POST /api/universities - Create university
router.post('/', (req, res) => {
  const uniData = req.body;
  const newUni = db.createUniversity({
    ...uniData,
    isActive: uniData.isActive ?? true,
  });
  
  const response: ApiResponse<University> = {
    success: true,
    data: newUni,
    message: 'University created successfully',
  };
  
  res.status(201).json(response);
});

// PUT /api/universities/:id - Update university
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  
  const updated = db.updateUniversity(id, updates);
  
  if (!updated) {
    return res.status(404).json({
      success: false,
      data: null as any,
      message: 'University not found',
    });
  }
  
  const response: ApiResponse<University> = {
    success: true,
    data: updated,
    message: 'University updated successfully',
  };
  
  res.json(response);
});

// DELETE /api/universities/:id - Delete university
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const deleted = db.deleteUniversity(id);
  
  if (!deleted) {
    return res.status(404).json({
      success: false,
      data: null as any,
      message: 'University not found',
    });
  }
  
  res.json({
    success: true,
    data: null,
    message: 'University deleted successfully',
  });
});

export default router;

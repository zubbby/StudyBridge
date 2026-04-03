import { Router } from 'express';
import { db } from '../db';
import { ApiResponse, ProcessStep } from '../types';

const router = Router();

// GET /api/process - Get all process steps
router.get('/', (req, res) => {
  const steps = db.getAllProcessSteps();
  
  const response: ApiResponse<ProcessStep[]> = {
    success: true,
    data: steps,
  };
  
  res.json(response);
});

// POST /api/process - Create process step
router.post('/', (req, res) => {
  const stepData = req.body;
  const newStep = db.createProcessStep({
    ...stepData,
    isActive: stepData.isActive ?? true,
  });
  
  const response: ApiResponse<ProcessStep> = {
    success: true,
    data: newStep,
    message: 'Process step created successfully',
  };
  
  res.status(201).json(response);
});

// PUT /api/process/:id - Update process step
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  
  const updated = db.updateProcessStep(id, updates);
  
  if (!updated) {
    return res.status(404).json({
      success: false,
      data: null as any,
      message: 'Process step not found',
    });
  }
  
  const response: ApiResponse<ProcessStep> = {
    success: true,
    data: updated,
    message: 'Process step updated successfully',
  };
  
  res.json(response);
});

// DELETE /api/process/:id - Delete process step
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const deleted = db.deleteProcessStep(id);
  
  if (!deleted) {
    return res.status(404).json({
      success: false,
      data: null as any,
      message: 'Process step not found',
    });
  }
  
  res.json({
    success: true,
    data: null,
    message: 'Process step deleted successfully',
  });
});

export default router;

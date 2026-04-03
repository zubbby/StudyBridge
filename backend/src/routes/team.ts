import { Router } from 'express';
import { db } from '../db';
import { ApiResponse, TeamMember } from '../types';

const router = Router();

// GET /api/team - Get all team members
router.get('/', (req, res) => {
  const members = db.getAllTeamMembers();
  
  const response: ApiResponse<TeamMember[]> = {
    success: true,
    data: members,
  };
  
  res.json(response);
});

// POST /api/team - Create team member
router.post('/', (req, res) => {
  const memberData = req.body;
  const newMember = db.createTeamMember({
    ...memberData,
    isActive: memberData.isActive ?? true,
  });
  
  const response: ApiResponse<TeamMember> = {
    success: true,
    data: newMember,
    message: 'Team member created successfully',
  };
  
  res.status(201).json(response);
});

// PUT /api/team/:id - Update team member
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  
  const updated = db.updateTeamMember(id, updates);
  
  if (!updated) {
    return res.status(404).json({
      success: false,
      data: null as any,
      message: 'Team member not found',
    });
  }
  
  const response: ApiResponse<TeamMember> = {
    success: true,
    data: updated,
    message: 'Team member updated successfully',
  };
  
  res.json(response);
});

// DELETE /api/team/:id - Delete team member
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const deleted = db.deleteTeamMember(id);
  
  if (!deleted) {
    return res.status(404).json({
      success: false,
      data: null as any,
      message: 'Team member not found',
    });
  }
  
  res.json({
    success: true,
    data: null,
    message: 'Team member deleted successfully',
  });
});

export default router;

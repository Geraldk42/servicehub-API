// this file defines the routes for skill-related operations, such as creating a new skill. It uses Express to set up the routing and includes middleware for authentication to protect the route. The createSkill function from the skillController is called when a POST request is made to the root path of this router.
const express = require('express');
const router = express.Router();

const { createSkill, getSkills, getSkillById, updateSkill, deleteSkill } = require('../controllers/skillController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createSkill);
router.get('/', getSkills);
router.get('/:id', getSkillById);
router.put('/:id', protect, updateSkill);
router.delete('/:id', protect, deleteSkill);
module.exports = router;
const Skill = require('../models/Skill');
// this controller will handle all skill related operations like creating, updating, deleting and fetching skills
// @desc    Create a new skill
// @route   POST /api/skills
// @access  Private
const createSkill = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      level,
      sessionDuration,
      exchangeFor,
      availability
    } = req.body;

    const skill = await Skill.create({
      title,
      description,
      category,
      level,
      sessionDuration,
      exchangeFor,
      availability,
      provider: req.user._id
    });

    res.status(201).json(skill);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// @desc    Get all skills
// @route   GET /api/skills
// @access  Public
const getSkills = async (req, res) => {
  try {
    const skills = await Skill.find().populate('provider', 'name email');
    res.json(skills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single skill
// @route   GET /api/skills/:id
// @access  Public
const getSkillById = async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id)
      .populate('provider', 'name email');

    if (!skill) {
      return res.status(404).json({ message: 'Skill not found' });
    }

    res.json(skill);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// @desc    Update skill
// @route   PUT /api/skills/:id
// @access  Private (Owner only)
const updateSkill = async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);

    if (!skill) {
      return res.status(404).json({ message: 'Skill not found' });
    }

    // Ownership check
    if (skill.provider.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this skill' });
    }

    const updatedSkill = await Skill.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedSkill);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// @desc    Delete skill
// @route   DELETE /api/skills/:id
// @access  Private (Owner only)
const deleteSkill = async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);

    if (!skill) {
      return res.status(404).json({ message: 'Skill not found' });
    }

    // Ownership check
    if (skill.provider.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this skill' });
    }

    await skill.deleteOne();

    res.json({ message: 'Skill deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//the module exports the functions defined in this controller, making them available for import in other parts of the application, such as the skillRoutes where these functions will be used as route handlers for the corresponding endpoints.
module.exports = {
  createSkill,
  getSkills,
  getSkillById,
  updateSkill,
  deleteSkill
};
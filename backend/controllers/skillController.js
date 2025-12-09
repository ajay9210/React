import Skill from '../models/Skill.js';

export const getAllSkills = async (req, res) => {
  try {
    let { page = 1, limit = 10 } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    const skip = (page - 1) * limit;

    const total = await Skill.countDocuments();
    const skills = await Skill.find().skip(skip).limit(limit);

    res.json({
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      skills
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
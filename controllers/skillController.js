const Skill = require('../models/skillModel');

const pickFields = ({ name, level }) => ({ name: name.trim(), level: level.trim() });
const notFound = (res) => res.status(404).json({ error: 'Skill not found' });

exports.getAll = (req, res) => res.json(Skill.findAll());

exports.getById = (req, res) => {
  const skill = Skill.findById(Number(req.params.id));
  if (!skill) return notFound(res);
  res.json(skill);
};

exports.create = (req, res) => {
  res.status(201).json(Skill.create(pickFields(req.body)));
};

exports.update = (req, res) => {
  const skill = Skill.update(Number(req.params.id), pickFields(req.body));
  if (!skill) return notFound(res);
  res.json(skill);
};

exports.remove = (req, res) => {
  if (!Skill.remove(Number(req.params.id))) return notFound(res);
  res.json({ message: 'Skill deleted' });
};

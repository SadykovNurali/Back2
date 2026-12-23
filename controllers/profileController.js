const Profile = require('../models/profileModel');

// Take only the allowed fields, so a client cannot set id or extra properties
const pickFields = ({ name, email, title, biography }) => ({
  name: name.trim(),
  email: email.trim(),
  title: title.trim(),
  biography: biography.trim(),
});

const notFound = (res) => res.status(404).json({ error: 'Profile not found' });

exports.getAll = (req, res) => res.json(Profile.findAll());

exports.getById = (req, res) => {
  const profile = Profile.findById(Number(req.params.id));
  if (!profile) return notFound(res);
  res.json(profile);
};

exports.create = (req, res) => {
  res.status(201).json(Profile.create(pickFields(req.body)));
};

exports.update = (req, res) => {
  const profile = Profile.update(Number(req.params.id), pickFields(req.body));
  if (!profile) return notFound(res);
  res.json(profile);
};

exports.remove = (req, res) => {
  if (!Profile.remove(Number(req.params.id))) return notFound(res);
  res.json({ message: 'Profile deleted' });
};

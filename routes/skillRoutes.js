const express = require('express');
const controller = require('../controllers/skillController');
const { validateId, validateSkill } = require('../middleware/validate');

const router = express.Router();

router.get('/', controller.getAll);
router.get('/:id', validateId, controller.getById);
router.post('/', validateSkill, controller.create);
router.put('/:id', validateId, validateSkill, controller.update);
router.delete('/:id', validateId, controller.remove);

module.exports = router;

const express = require('express');
const upload = require('../middleware/upload');
const {
  createClaim,
  getAllClaims,
  getMyClaims,
  getClaimById,
  updateClaim,
} = require('../controllers/claimsController');

const router = express.Router();

router.post('/', upload.single('document'), createClaim);
router.get('/mine', getMyClaims);
router.get('/', getAllClaims);
router.get('/:id', getClaimById);
router.patch('/:id', updateClaim);

module.exports = router;

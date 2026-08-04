const Claim = require('../models/Claim');

const createClaim = async (req, res) => {
  try {
    const { name, email, claimAmount, description, submittedBy } = req.body;

    if (!name || !email || !claimAmount || !description || !submittedBy) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const documentUrl = req.file ? `/uploads/${req.file.filename}` : '';

    const claim = await Claim.create({
      name,
      email,
      claimAmount: Number(claimAmount),
      description,
      documentUrl,
      submittedBy,
      status: 'Pending',
    });

    res.status(201).json(claim);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getAllClaims = async (req, res) => {
  try {
    const { status, minAmount, maxAmount, fromDate, toDate } = req.query;
    const filter = {};

    if (status) {
      filter.status = status;
    }

    if (minAmount || maxAmount) {
      filter.claimAmount = {};
      if (minAmount) filter.claimAmount.$gte = Number(minAmount);
      if (maxAmount) filter.claimAmount.$lte = Number(maxAmount);
    }

    if (fromDate || toDate) {
      filter.submissionDate = {};
      if (fromDate) filter.submissionDate.$gte = new Date(fromDate);
      if (toDate) {
        const end = new Date(toDate);
        end.setHours(23, 59, 59, 999);
        filter.submissionDate.$lte = end;
      }
    }

    const claims = await Claim.find(filter).sort({ submissionDate: -1 });
    res.json(claims);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getMyClaims = async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({ message: 'Email query parameter is required' });
    }

    const claims = await Claim.find({ submittedBy: email }).sort({
      submissionDate: -1,
    });
    res.json(claims);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getClaimById = async (req, res) => {
  try {
    const claim = await Claim.findById(req.params.id);

    if (!claim) {
      return res.status(404).json({ message: 'Claim not found' });
    }

    res.json(claim);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid claim ID' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateClaim = async (req, res) => {
  try {
    const { status, approvedAmount, insurerComments } = req.body;

    const updateData = {};
    if (status) updateData.status = status;
    if (approvedAmount !== undefined) updateData.approvedAmount = approvedAmount;
    if (insurerComments !== undefined) updateData.insurerComments = insurerComments;

    const claim = await Claim.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!claim) {
      return res.status(404).json({ message: 'Claim not found' });
    }

    res.json(claim);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid claim ID' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createClaim,
  getAllClaims,
  getMyClaims,
  getClaimById,
  updateClaim,
};

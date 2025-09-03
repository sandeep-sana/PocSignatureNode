// controllers/employee.controller.js (no session)
const employeeDAO = require('../dao/employee');
const signatureDAO = require('../dao/signature');
const { MESSAGE } = require('../utils/message');
const { STATUS } = require('../utils/status');
const mongoose = require('mongoose');
const save = async (req, res) => {
  try {
    const payload = { ...req.body };
    const base64Signature = payload.signature || null;
    delete payload.signature;
    
    console.log('payload', payload)
    if (payload._id) {
      await employeeDAO.findOneAndUpdate({ _id: payload._id }, { ...payload });
      const updated = await employeeDAO.findOne({ _id: payload._id });

      if (base64Signature) {
        // append new signature version
        await signatureDAO.insertOne({ empId: updated._id, signature: base64Signature });
      }

      return res.status(STATUS.OK).json({ message: MESSAGE.EMAIL_UPDATED_SUCCESSFULLY, data: updated });
    }

    // create
    const exists = await employeeDAO.findOne({ email: payload.email });
    if (exists) {
      return res.status(STATUS.BAD_REQUEST).json({ message: MESSAGE.EMAIL_ALREADY_REGISTERED });
    }

    const created = await employeeDAO.insertOne({ ...payload });
    console.log('created', created)
    console.log('base64Signature', base64Signature)

    if (base64Signature) {
      await signatureDAO.insertOne({ empId: created._id, version: 1, signature: base64Signature });
    }

    return res.status(STATUS.CREATED).json({ message: MESSAGE.EMAIL_SAVED_SUCCESSFULLY, data: created });
  } catch (error) {
    console.error('Error saving employee:', error);
    return res.status(STATUS.INTERNAL_SERVER_ERROR).json({ message: MESSAGE.SERVER_ERROR });
  }
};

const fetch = async (req, res) => {
  try {
    const { query, projection, options } = req.query;
    const list = await employeeDAO.find(query, projection, options);
    return res.status(STATUS.OK).json({ list });
  } catch (error) {
    console.error('Error fetching employees:', error);
    return res.status(STATUS.INTERNAL_SERVER_ERROR).json({ message: 'Server error' });
  }
};
const fetchId = async (req, res) => {
  try {
    const { _id } = req.query;

    if (!_id || !mongoose.Types.ObjectId.isValid(_id)) {
      return res.status(STATUS.BAD_REQUEST).json({ message: 'Invalid or missing _id' });
    }
    const empObjectId = new mongoose.Types.ObjectId(_id);

    const pipeline = [
      { $match: { _id: empObjectId } },
      {
        $lookup: {
          from: 'signatures', // Signature collection
          let: { empId: '$_id' },
          pipeline: [
            { $match: { $expr: { $eq: ['$empId', '$$empId'] } } },
            { $sort: { version: -1, createdAt: -1 } }, // newest version first
            { $project: { _id: 1, version: 1, signature: 1, createdAt: 1 } }
          ],
          as: 'signatures'
        }
      },
      { $limit: 1 }
    ];

    const rows = await employeeDAO.aggregate(pipeline);
    const row = rows[0];

    if (!row) {
      return res.status(STATUS.NOT_FOUND).json({ message: 'Employee not found' });
    }

    return res.status(STATUS.OK).json({
      message: 'Employee fetched successfully',
      data: row
    });
  } catch (error) {
    console.error('Error fetching employee by id:', error);
    return res.status(STATUS.INTERNAL_SERVER_ERROR).json({ message: 'Server error' });
  }
};

module.exports = { save, fetch, fetchId };

const mongodb = require('../db/connect');
const ObjectId = require('mongodb').ObjectId;

// GET all contacts
const getAll = async (req, res) => {
  try {
    const result = await mongodb
      .getDb()
      .db('cse341')
      .collection('contacts')
      .find();

    const contacts = await result.toArray();

    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(contacts);
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

// GET one contact by ID
const getSingle = async (req, res) => {
  try {
    const contactId = new ObjectId(req.params.id);

    const result = await mongodb
      .getDb()
      .db('cse341')
      .collection('contacts')
      .find({ _id: contactId });

    const contacts = await result.toArray();

    if (contacts.length === 0) {
      return res.status(404).json({
        message: 'Contact not found'
      });
    }

    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(contacts[0]);
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

module.exports = {
  getAll,
  getSingle
};
const express = require('express');
const router = express.Router();

const contactsController = require('../controllers/contacts');

/*
 #swagger.tags = ['Contacts']
 #swagger.description = 'Get all contacts'
 #swagger.parameters['apiKey'] = {
    in: 'header',
    description: 'API Key (if required)',
    required: false,
    type: 'string'
 }
*/
router.get('/', contactsController.getAll);

/*
 #swagger.tags = ['Contacts']
 #swagger.description = 'Get a single contact by ID'
*/
router.get('/:id', contactsController.getSingle);

/*
 #swagger.tags = ['Contacts']
 #swagger.description = 'Create a new contact'

 #swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      favoriteColor: 'Blue',
      birthday: '1995-01-01'
    }
 }
*/
router.post('/', contactsController.createContact);

/*
 #swagger.tags = ['Contacts']
 #swagger.description = 'Update an existing contact'

 #swagger.parameters['body'] = {
    in: 'body',
    required: true,
    schema: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      favoriteColor: 'Blue',
      birthday: '1995-01-01'
    }
 }
*/
router.put('/:id', contactsController.updateContact);

/*
 #swagger.tags = ['Contacts']
 #swagger.description = 'Delete a contact'
*/
router.delete('/:id', contactsController.deleteContact);

module.exports = router;
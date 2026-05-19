import express from "express";
import { medicineController } from "../controllers/medicineController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const medicinesRouter = express.Router();

medicinesRouter.get("/", (req, res, next) => {
  // #swagger.tags = ['Medicines']
  // #swagger.summary = 'Get all medicines'
  // #swagger.description = 'Retrieve a list of all medicines with optional search filtering and pagination.'
  /* #swagger.parameters['page'] = {
        in: 'query',
        description: 'Page number for pagination',
        type: 'integer',
        default: 1
     } */
  /* #swagger.parameters['limit'] = {
        in: 'query',
        description: 'Number of medicines per page',
        type: 'integer',
        default: 10
     } */
  /* #swagger.parameters['search'] = {
        in: 'query',
        description: 'Search filter matching name, genericName, or manufacturer (case-insensitive)',
        type: 'string'
     } */
  /* #swagger.parameters['category'] = {
        in: 'query',
        description: 'Filter by specific medicine category',
        type: 'string'
     } */
  /* #swagger.parameters['requiresPrescription'] = {
        in: 'query',
        description: 'Filter by whether medicine requires a prescription',
        type: 'boolean'
     } */
  /* #swagger.responses[200] = {
        description: 'Medicines retrieved successfully',
        schema: {
          success: true,
          total: 15,
          page: 1,
          totalPages: 2,
          data: [{ $ref: '#/definitions/Medicine' }]
        }
     } */
  /* #swagger.responses[500] = {
        description: 'Internal server error',
        schema: {
          success: false,
          message: 'Error message details'
        }
     } */
  medicineController.getAllMedicines(req, res, next);
});

medicinesRouter.get("/:id", (req, res, next) => {
  // #swagger.tags = ['Medicines']
  // #swagger.summary = 'Get a single medicine'
  // #swagger.description = 'Retrieve detailed information of a single medicine using its unique MongoDB ID.'
  /* #swagger.parameters['id'] = {
        in: 'path',
        description: 'Unique MongoDB ID of the medicine',
        required: true,
        type: 'string'
     } */
  /* #swagger.responses[200] = {
        description: 'Medicine found successfully',
        schema: {
          success: true,
          data: { $ref: '#/definitions/Medicine' }
        }
     } */
  /* #swagger.responses[404] = {
        description: 'Medicine not found',
        schema: {
          success: false,
          message: 'Medicine not found'
        }
     } */
  /* #swagger.responses[500] = {
        description: 'Internal server error',
        schema: {
          success: false,
          message: 'Error message details'
        }
     } */
  medicineController.getMedicineById(req, res, next);
});

medicinesRouter.post("/", (req, res, next) => {
  // #swagger.tags = ['Medicines']
  // #swagger.summary = 'Add a new medicine'
  // #swagger.description = 'Add a new medicine to the pharmacy database. Requires name, genericName, and price.'
  /* #swagger.parameters['body'] = {
        in: 'body',
        description: 'Medicine details payload',
        required: true,
        schema: { $ref: '#/definitions/Medicine' }
     } */
  /* #swagger.responses[201] = {
        description: 'Medicine created successfully',
        schema: {
          success: true,
          data: { $ref: '#/definitions/Medicine' }
        }
     } */
  /* #swagger.responses[400] = {
        description: 'Validation error (e.g. missing required fields or negative numbers)',
        schema: {
          success: false,
          message: ['Medicine name is required', 'Price cannot be negative']
        }
     } */
  /* #swagger.responses[500] = {
        description: 'Internal server error',
        schema: {
          success: false,
          message: 'Error message details'
        }
     } */
  medicineController.createMedicine(req, res, next);
});

medicinesRouter.put("/:id", (req, res, next) => {
  // #swagger.tags = ['Medicines']
  // #swagger.summary = 'Update a medicine'
  // #swagger.description = 'Update details of an existing medicine using its unique MongoDB ID.'
  /* #swagger.parameters['id'] = {
        in: 'path',
        description: 'Unique MongoDB ID of the medicine to update',
        required: true,
        type: 'string'
     } */
  /* #swagger.parameters['body'] = {
        in: 'body',
        description: 'Updated medicine fields',
        required: true,
        schema: { $ref: '#/definitions/Medicine' }
     } */
  /* #swagger.responses[200] = {
        description: 'Medicine updated successfully',
        schema: {
          success: true,
          data: { $ref: '#/definitions/Medicine' }
        }
     } */
  /* #swagger.responses[400] = {
        description: 'Validation error',
        schema: {
          success: false,
          message: ['Price cannot be negative']
        }
     } */
  /* #swagger.responses[404] = {
        description: 'Medicine not found',
        schema: {
          success: false,
          message: 'Medicine not found'
        }
     } */
  /* #swagger.responses[500] = {
        description: 'Internal server error',
        schema: {
          success: false,
          message: 'Error message details'
        }
     } */
  medicineController.updateMedicine(req, res, next);
});

medicinesRouter.delete("/:id", (req, res, next) => {
  // #swagger.tags = ['Medicines']
  // #swagger.summary = 'Delete a medicine'
  // #swagger.description = 'Permanently delete a medicine from the pharmacy database by its ID.'
  /* #swagger.parameters['id'] = {
        in: 'path',
        description: 'Unique MongoDB ID of the medicine to delete',
        required: true,
        type: 'string'
     } */
  /* #swagger.responses[200] = {
        description: 'Medicine deleted successfully',
        schema: {
          success: true,
          message: 'Medicine deleted successfully'
        }
     } */
  /* #swagger.responses[404] = {
        description: 'Medicine not found',
        schema: {
          success: false,
          message: 'Medicine not found'
        }
     } */
  /* #swagger.responses[500] = {
        description: 'Internal server error',
        schema: {
          success: false,
          message: 'Error message details'
        }
     } */
  medicineController.deleteMedicine(req, res, next);
});

export default medicinesRouter;
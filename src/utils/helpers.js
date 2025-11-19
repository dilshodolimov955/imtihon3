/**
 * Response helper
 * @param {object} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {string} message - Response message
 * @param {object} data - Response data (optional)
 */
export const sendResponse = (res, statusCode, message, data = null) => {
  const response = { message };
  if (data) response.data = data;
  return res.status(statusCode).json(response);
};

/**
 * Paginate array or query result
 * @param {Array} items - array of items
 * @param {number} page - current page
 * @param {number} limit - items per page
 */
export const paginate = (items, page = 1, limit = 10) => {
  const offset = (page - 1) * limit;
  const paginatedItems = items.slice(offset, offset + limit);
  return {
    page,
    limit,
    total: items.length,
    data: paginatedItems,
  };
};

/**
 * Generate UUID (using v4)
 */
import { v4 as uuidv4 } from 'uuid';
export const generateId = () => uuidv4();

/**
 * Capitalize first letter
 * @param {string} str
 */
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Simple delay / sleep function
 * @param {number} ms
 */
export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Response Utilities
 */

/**
 * Success response format
 */
exports.successResponse = (message, data = null) => {
  const response = {
    success: true,
    message
  };

  if (data !== null) {
    response.data = data;
  }

  return response;
};

/**
 * Error response format
 */
exports.errorResponse = (message, errors = null) => {
  const response = {
    success: false,
    message
  };

  if (errors !== null) {
    response.errors = errors;
  }

  return response;
};

/**
 * Pagination response format
 */
exports.paginatedResponse = (message, data, pagination) => {
  return {
    success: true,
    message,
    data,
    pagination: {
      page: pagination.page,
      limit: pagination.limit,
      total: pagination.total,
      totalPages: Math.ceil(pagination.total / pagination.limit)
    }
  };
};

/**
 * Standardised API response helpers.
 * Ensures every response follows the { success, message, data } contract.
 */
class ApiResponse {
  /**
   * 200 OK
   */
  static success(res, data = null, message = 'Success') {
    return res.status(200).json({
      success: true,
      message,
      data,
    });
  }

  /**
   * 201 Created
   */
  static created(res, data = null, message = 'Resource created successfully') {
    return res.status(201).json({
      success: true,
      message,
      data,
    });
  }

  /**
   * 204 No Content — used for deletes
   */
  static noContent(res) {
    return res.status(204).send();
  }

  /**
   * Paginated 200 OK
   */
  static paginated(res, data, pagination, message = 'Success') {
    return res.status(200).json({
      success: true,
      message,
      data,
      pagination,
    });
  }
}

export default ApiResponse;

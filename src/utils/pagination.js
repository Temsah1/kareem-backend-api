/**
 * Build pagination metadata from query parameters and total document count.
 *
 * @param {object}  query         - Express req.query
 * @param {number}  totalResults  - Total document count matching the filter
 * @returns {{ page: number, limit: number, totalPages: number, totalResults: number, skip: number }}
 */
export const buildPagination = (query, totalResults) => {
  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(query.limit, 10) || 10, 1), 100); // Clamp 1-100
  const totalPages = Math.ceil(totalResults / limit) || 1;
  const skip = (page - 1) * limit;

  return {
    page,
    limit,
    totalPages,
    totalResults,
    skip,
  };
};

import * as db from '../../db/connect';
import { pageQuery } from '../../utils/database/query/page';

// Utils

/**
 * Fetch pages for one user
 * @param {*} userId User id
 * @returns Return pages
 */
export const fetchPagesByUserId = async (userId) => {
  // Find permission id
  const Pages = await db.query(
      pageQuery({
        userCondition: `WHERE users.id = $1`
      }),
      [userId]
    )
    .then((result) => result)
    .catch((err) => []);

  return Pages;
}

/**
 * Fetch pages for one user
 * @param {*} url Page url
 * @returns Return pages
 */
export const fetchPagesByUrl = async (url) => {
  // Find permission id
  const Pages = await db.query(
      pageQuery({
        userCondition: `WHERE pages.url = $1`
      }),
      [url]
    )
    .then((result) => result)
    .catch((err) => []);

  return Pages;
}

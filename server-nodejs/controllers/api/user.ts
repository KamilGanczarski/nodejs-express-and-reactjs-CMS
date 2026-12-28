import * as db from '../../db/connect';
import CustomError from '../../errors';
import { userQuery } from '../../utils/database/query/user';

export const fetchUserById = async (userId) => {
  // Fetch user
  return await db.query(
      userQuery({ userCondition: 'WHERE users.id = $1' }),
      [userId]
    )
    .then((result: any) => {
      if (result.length === 0) {
        throw new CustomError.BadRequestError(`No user with id: ${userId}`);
      }
      return result[0];
    })
    .catch((err) => {
      throw new CustomError.BadRequestError(`No user with id: ${userId}`);
    });
}

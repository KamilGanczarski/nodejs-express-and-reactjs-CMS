import { StatusCodes } from 'http-status-codes';
import * as db from '../db/connect';
import CustomError from '../errors';

// Utils
import { publicPages } from '../utils/permission';
import { pageQuery } from '../utils/database/query/page';

export const getAllPages = async (req, res) => {
  const publicPagesSQL = `AND page_roles.value IN ('${publicPages.join(`', '`)}')`;

  const pages = await db.query(
      pageQuery({ pageRolesCondition: publicPagesSQL }),
      []
    )
    .then((result) => result)
    .catch((err) => {
      throw new CustomError.BadRequestError(`No components`);
    });

  res.status(StatusCodes.OK).send({ pages });
}

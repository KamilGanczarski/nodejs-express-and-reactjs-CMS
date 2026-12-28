import * as db from '../../db/connect';
import CustomError from '../../errors';
import { Permission, TokenUser } from '../../interfaces/interfaces';

const rolesWithPermissions = [
  { role: 'admin', permission: 7 },
  { role: 'cooperator', permission: 3 },
  { role: 'customer', permission: 0 }
];

/**
 * Fetch permission
 * @param {*} permission Permission from Permission table in db
 * @returns Return permission value
 */
export const fetchPermissionValue = async (permissionName: string, valueType: string = 'value') => {
  // Find permission id
  const permissions: Permission[] = await db.query(
      `SELECT * FROM permissions WHERE name = $1`,
      [permissionName]
    )
    .then((result: Permission[]) => result)
    .catch((error: Error) => []);

  // If no permission like provided
  if (!permissions) {
    return 0;
  }

  if (valueType === 'deleteValue') {
    return permissions[0].deletevalue;
  }
  else {
    return permissions[0].value;
  }
}

/**
 * Check if user has specyfic permission
 * @param {Object} user Contain permission number
 * @param {String} permissionName Permission from Permission table in db
 * @returns 1 if User has permission or 0 if hasn't
 */
export const checkPermission = async (user: TokenUser, permissionName: string) => {
  const value = await fetchPermissionValue(permissionName);

  // If no permission like provided
  if (value === 0) {
    return 0;
  }

  // Compare two numbers and check result is the same as enter value
  return parseInt((value & user.permission) as any) === value;
}

/**
 * Search permission number
 * @param {String} role Role from Role table in mongodb
 * @returns Number of permission or 0 if role doesn't exist
 */
export const permissionByRole = (role: string) => {
  const roleWithPermission = rolesWithPermissions.find(element => 
    element.role === role
  );

  // If role doesn't exist
  if (!roleWithPermission) {
    return 0;
  }

  return roleWithPermission.permission;
}

/**
 * Convert permission value to array of permisssions
 * @param {number} number Permission value 
 * @returns Array of permissions which user possess
 */
export const convertPermissionNumberToArray = async (permissionNumber: number) => {
  // Fetch permissions
  const permissions: Permission[] = await db.query('SELECT * FROM permissions', [])
    .then((result: Permission[]) => result)
    .catch((err: Error) => {
      throw new CustomError.BadRequestError(`No permission with id: ${permissionNumber}`);
    });

  // Add only permission which user possess
  let results: string[] = [];
  permissions.forEach(permission => {
    if (permissionNumber & (2**permission.value === 2**permission.value) as any) {
      results.push(permission.name);
    }
  });

  return results;
}

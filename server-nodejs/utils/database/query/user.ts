export const userQuery = ({
  userCondition = '',
  roleCondition = '',
  contractCondition = '',
  sort = '',
  pagination = '',
  password = false
}: {
  userCondition?: string,
  roleCondition?: string,
  contractCondition?: string,
  sort?: string,
  pagination?: string,
  password?: boolean
}) => {
  return `SELECT
    users.id,
    users.login,
    users.email,
    users.description,
    ${password ? 'users.password,' : ''}
    users.passwordExpiryDate,
    users.permission,
    users.date,
    users.expiryDate,
    users.dir,
    users.disabled,
    (
      SELECT jsonb_agg(nested_roles)
      FROM (
        SELECT * FROM user_roles
          WHERE user_roles.id = users.role_id ${roleCondition}
      ) AS nested_roles
    ) AS roles,
    (
      SELECT jsonb_agg(nested_contract)
      FROM (
        SELECT * FROM contract WHERE contract.user_id = users.id
      ) AS nested_contract ${contractCondition}
    ) AS contract
  FROM users
  INNER JOIN user_roles ON (user_roles.id = users.role_id) ${roleCondition}
  INNER JOIN contract ON (contract.user_id = users.id) ${contractCondition}
  ${userCondition} ${sort} ${pagination}`;
}

export const usersCountQuery = ({
  userCondition = '',
  roleCondition = '',
  contractCondition = ''
}: {
  userCondition?: string,
  roleCondition?: string,
  contractCondition?: string
}) => {
  return `SELECT
    COUNT(*)
  FROM users
  INNER JOIN user_roles ON (user_roles.id = users.role_id) ${roleCondition}
  INNER JOIN contract ON (contract.user_id = users.id) ${contractCondition}
  ${userCondition}`;
}

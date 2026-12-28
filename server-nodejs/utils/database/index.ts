import { userQuery } from './query/user';
import { componentQuery } from './query/component';
import { pageQuery } from './query/page';

import {
  operatorsMap,
  filterUserOptions,
  setFilterQuery
} from './filter/user';
import { sortUserOptions, setSortQuery } from './sort/user';
import { setPagination } from './pagination';

export default {
  userQuery,
  componentQuery,
  pageQuery,
  operatorsMap,
  filterUserOptions,
  setFilterQuery,
  sortUserOptions,
  setSortQuery,
  setPagination
}

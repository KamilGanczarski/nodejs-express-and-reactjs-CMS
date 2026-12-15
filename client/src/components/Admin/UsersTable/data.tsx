import { SortValueModel } from '../../../interfaces/interfaces';

export const SortValuesDataUser: SortValueModel[] = [
  {
    id: 0,
    value: "userId",
    active: "down",
    name: "#",
    sortable: true
  }, {
    id: 1,
    value: "login",
    active: "no",
    name: "Login",
    sortable: true
  }, {
    id: 2,
    value: "description",
    active: "no",
    name: "Description",
    sortable: true
  }, {
    id: 3,
    value: "date",
    active: "no",
    name: "Date",
    sortable: true
  }, {
    id: 4,
    value: "expirydate",
    active: "no",
    name: "Expiration date",
    sortable: true
  }
];

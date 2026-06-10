export interface Order {
  id: number;
  CustomerName: string;
  Item: string;
  Price: number;
}

export enum FieldSortValue {
  CUSTOME_NAME = "CustomerName",
  PRICE = "Price",
}

export enum SortOrder {
  ASC = "asc",
  DESC = "desc",
}

export interface OrdersQuery {
  q?: string;
  field_sort?: FieldSortValue;
  sort?: SortOrder;
}

export interface OrdersTableProps {
  orders: Order[];
  field: FieldSortValue | null;
  dir: SortOrder;
  onSort: (f: FieldSortValue) => void;
}

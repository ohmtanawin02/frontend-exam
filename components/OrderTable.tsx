import {
  FieldSortValue,
  SortOrder,
  type OrdersTableProps,
} from "../types/order";

function arrow(active: boolean, dir: SortOrder) {
  if (!active) return ":";
  return dir === SortOrder.ASC ? "UP" : "DOWN";
}

export function OrdersTable(props: OrdersTableProps) {
  return (
    <table>
      <thead>
        <tr>
          <th>No.</th>
          <th>ชื่อสินค้า</th>
          <th onClick={() => props.onSort(FieldSortValue.CUSTOME_NAME)}>
            ชื่อลูกค้า{" "}
            {arrow(props.field === FieldSortValue.CUSTOME_NAME, props.dir)}
          </th>
          <th onClick={() => props.onSort(FieldSortValue.PRICE)}>
            ราคา (บาท) {arrow(props.field === FieldSortValue.PRICE, props.dir)}
          </th>
        </tr>
      </thead>
      <tbody>
        {props.orders.length === 0 ? (
          <tr>
            <td colSpan={4}>ไม่มีข้อมูลจ้า</td>
          </tr>
        ) : (
          props.orders.map((data, index) => (
            <tr key={data.id}>
              <td>{index + 1}</td>
              <td>{data.Item}</td>
              <td>{data.CustomerName}</td>
              <td>{data.Price.toFixed(2)}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

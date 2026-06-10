import { useEffect, useState } from "react";
import { OrdersTable } from "../components/OrderTable";
import { FieldSortValue, SortOrder, type Order } from "../types/order";
import { getOrders } from "../lib/api";

export default function Page() {
  const [input, setInput] = useState("");
  const [q, setQ] = useState("");
  const [field, setField] = useState<FieldSortValue | null>(null);
  const [dir, setDir] = useState<SortOrder>(SortOrder.ASC);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    getOrders({
      q,
      field_sort: field ?? undefined,
      sort: field ? dir : undefined,
    })
      .then(setOrders)
      .catch(console.error);
  }, [q, field, dir]);

  const handleSort = (sortField: FieldSortValue) => {
    if (field === sortField)
      setDir(dir === SortOrder.ASC ? SortOrder.DESC : SortOrder.ASC);
    else {
      setField(sortField);
      setDir(SortOrder.ASC);
    }
  };

  return (
    <div>
      <h1>รายการสั่งซื้อสินค้า</h1>
      <input
        type="text"
        placeholder="ชื่อลูกค้า"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && setQ(input.trim())}
      ></input>
      <button onClick={() => setQ(input.toString())}>ค้นหา</button>
      <OrdersTable
        orders={orders}
        field={field}
        dir={dir}
        onSort={handleSort}
      />
    </div>
  );
}

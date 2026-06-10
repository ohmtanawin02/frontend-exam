import type { Order, OrdersQuery } from "../types/order";

const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";
const API_ORDER_PREFIX = "orders";
export async function getOrders(params: OrdersQuery = {}): Promise<Order[]> {
  const searchParams = new URLSearchParams();
  if (params.q) searchParams.set("q", params.q);
  if (params.field_sort) searchParams.set("field_sort", params.field_sort);
  if (params.sort) searchParams.set("sort", params.sort);

  const res = await fetch(
    `${BASE}/${API_ORDER_PREFIX}?${searchParams.toString()}`,
  );
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

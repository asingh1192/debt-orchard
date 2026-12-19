// S2: dead store (expected Sonar rule S1854)
export function orderStatus(order) {
  let status = order.paid ? "paid" : "awaiting-payment";
  return status;
}

// S1: unused local variable (expected Sonar rule S1481)
export function totalPrice(items) {
  const taxRate = 0.18;
  return items.reduce((sum, item) => sum + item.price, 0);
}

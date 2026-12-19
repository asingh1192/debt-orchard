// S1: unused local variable (expected Sonar rule S1481)
export function totalPrice(items) {
  return items.reduce((sum, item) => sum + item.price, 0);
}

// Probe 3: expand the verified Sonar automatic-analysis rule map.
export function probeNaNCompare(x) {
  return x === Number.NaN;
}
export function probeDuplicateKeys() {
  return { status: "new", retries: 0, status: "pending" };
}
export function probeDuplicateCondition(x) {
  if (x > 10) {
    return "big";
  } else if (x > 10) {
    return "also big";
  }
  return "small";
}
export function probeIdenticalOperands(x) {
  return x && x;
}
export function probeAssignmentInCondition(x) {
  if ((x = 5)) {
    return "five";
  }
  return "other";
}
export function probeUnusedExpression(x) {
  x + 1;
  return x;
}
export function probeAlwaysTrue() {
  const limit = 3;
  if (limit === 3) {
    return "at limit";
  }
  return "under";
}
export function probeDuplicateCase(x) {
  switch (x) {
    case 1:
      return "one";
    case 1:
      return "uno";
    default:
      return "other";
  }
}
export function probeInvalidTypeof(x) {
  return typeof x === "strng";
}
export function probeGlobalIsNaN(x) {
  return isNaN(x);
}

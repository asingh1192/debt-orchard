// Probe 2: map which rules Sonar automatic analysis flags
export function probeUnreachable(x) {
  return x * 2;
  console.log("never runs");
}

export function probeSelfAssign(y) {
  y = y;
  return y;
}

export function probeEmpty() {}

export function probeNestedTernary(a, b) {
  return a ? (b ? "ab" : "a") : (b ? "b" : "none");
}

export function probeManyParams(a, b, c, d, e, f, g, h) {
  return a + b + c + d + e + f + g + h;
}

export function probeThrowLiteral() {
  throw "something broke";
}

export function probeIdenticalExpr(z) {
  if (z === z) {
    return "always";
  }
  return "never";
}

export function probeDebugger() {
  debugger;
  return 1;
}

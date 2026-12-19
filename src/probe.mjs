// Probe: which rules does Sonar automatic analysis flag?
export function probeFlag(a) {
  var x = 1;
  if (a == true) {
    return "same";
  } else {
    return "same";
  }
}

export function probeCatch() {
  try {
    JSON.parse("{}");
  } catch (e) {}
  return "ok";
}

// TODO: fix this later
export function probeDup() {
  return "duplicate-string" + "duplicate-string" + "duplicate-string";
}

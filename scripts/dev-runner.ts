// The kit has no server: `dev` rebuilds dist/ whenever a token file changes.
// @effect-diagnostics nodeBuiltinImport:off - standalone Node tooling.
import * as NodeChildProcess from "node:child_process";
import * as NodeFS from "node:fs";

const build = () =>
  NodeChildProcess.spawnSync(process.execPath, ["scripts/build.mjs"], { stdio: "inherit" });
build();
console.log("dev: watching tokens/ (Ctrl-C to stop)");
let timer: ReturnType<typeof setTimeout> | undefined;
NodeFS.watch("tokens", () => {
  clearTimeout(timer);
  timer = setTimeout(build, 100);
});

import { randomBytes, scryptSync } from "node:crypto";
import { stdin, stdout } from "node:process";

if (!stdin.isTTY || !stdin.setRawMode) {
  console.error("Run this script in an interactive terminal so the password can be entered without echo.");
  process.exit(1);
}
stdout.write("Choose an owner password (minimum 14 characters): ");
stdin.setRawMode(true);
stdin.resume();
stdin.setEncoding("utf8");
let password = "";
stdin.on("data", (chunk) => {
  for (const char of chunk) {
    if (char === "\\u0003") {
      stdout.write("\\nCancelled.\\n");
      process.exit(1);
    }
    if (char === "\\r" || char === "\\n") {
      stdin.setRawMode(false);
      stdin.pause();
      stdout.write("\\n");
      if (password.length < 14) {
        console.error("Use at least 14 characters.");
        process.exit(1);
      }
      const salt = randomBytes(16).toString("hex");
      const hash = scryptSync(password, salt, 64).toString("hex");
      const sessionSecret = randomBytes(48).toString("hex");
      console.log(`ADMIN_PASSWORD_HASH=scrypt$${salt}$${hash}`);
      console.log(`ADMIN_SESSION_SECRET=${sessionSecret}`);
      password = "";
      process.exit(0);
    }
    if (char === "\\u007f" || char === "\\b") password = password.slice(0, -1);
    else password += char;
  }
});

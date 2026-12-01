"use strict";

function readReelData(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || "null") ?? fallback; }
  catch { return fallback; }
}
function writeReelData(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch { throw new Error("Could not save data in this browser. Check storage permissions."); }
}
function readReelUsers() {
  let users;
  try { users = JSON.parse(localStorage.getItem("users") || "[]"); }
  catch { throw new Error("Account data is damaged. Check the users key before continuing."); }
  if (!Array.isArray(users)) throw new Error("Account data must be a list.");
  return users.filter(user => user && typeof user.email === "string" && typeof user.username === "string" && typeof user.salt === "string" && typeof user.hash === "string");
}
function readReelSession() {
  const session = readReelData("session", null);
  if (!session || typeof session.email !== "string" || typeof session.name !== "string" || !Number.isFinite(session.expires) || session.expires <= Date.now()) return null;
  try { return readReelUsers().some(user => user.email.toLowerCase() === session.email.toLowerCase()) ? session : null; }
  catch { return null; }
}

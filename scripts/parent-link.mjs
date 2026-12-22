// Loaded before each local worker. Windows can terminate a parent without SIGTERM.
if (typeof process.send === 'function') {
  process.once('disconnect', () => process.exit(0));
  if (!process.connected) process.exit(0);
}

// Entry point for Hostinger Node.js hosting (Passenger / systemd)
import('./dist/server.cjs').catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

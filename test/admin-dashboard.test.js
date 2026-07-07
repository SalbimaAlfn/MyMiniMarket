const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const { once } = require('node:events');

const app = require('../src/app');

function startServer() {
  const server = http.createServer(app);
  return new Promise((resolve) => {
    server.listen(0, () => resolve(server));
  });
}

test('admin page route returns HTML without requiring a bearer token', async () => {
  const server = await startServer();
  const { port } = server.address();

  try {
    const response = await fetch(`http://127.0.0.1:${port}/admin`);
    assert.equal(response.status, 200);
    const body = await response.text();
    assert.match(body, /Admin Dashboard/i);
  } finally {
    server.close();
    await once(server, 'close');
  }
});

test('admin dashboard endpoint returns dummy sales and inventory data for admin users', async () => {
  const server = await startServer();
  const { port } = server.address();

  try {
    const loginResponse = await fetch(`http://127.0.0.1:${port}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin', password: 'admin123' }),
    });

    assert.equal(loginResponse.status, 200);
    const loginPayload = await loginResponse.json();
    assert.equal(loginPayload.user.role, 'admin');

    const dashboardResponse = await fetch(`http://127.0.0.1:${port}/api/admin/dashboard`, {
      headers: { Authorization: `Bearer ${loginPayload.token}` },
    });

    assert.equal(dashboardResponse.status, 200);
    const dashboardPayload = await dashboardResponse.json();

    assert.ok(dashboardPayload.summary);
    assert.ok(Array.isArray(dashboardPayload.salesOverview));
    assert.ok(Array.isArray(dashboardPayload.recentOrders));
    assert.ok(Array.isArray(dashboardPayload.lowStockProducts));
    assert.ok(Array.isArray(dashboardPayload.outOfStockProducts));
    assert.ok(Array.isArray(dashboardPayload.topSellingProducts));
  } finally {
    server.close();
    await once(server, 'close');
  }
});

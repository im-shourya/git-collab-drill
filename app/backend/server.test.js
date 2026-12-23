const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createServer, openDb } = require("./server");

test("list and add events", async (t) => {
  const server = createServer(openDb(":memory:"));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => server.close());
  const base = `http://127.0.0.1:${server.address().port}`;
  const list = async () => (await fetch(`${base}/api/events`)).json();
  const post = (body) => fetch(`${base}/api/events`, { method: "POST", body });

  const before = (await list()).length;
  const added = await post(JSON.stringify({ title: "Demo", date: "2027-02-01", venue: "Lab" }));
  assert.equal(added.status, 201);
  assert.equal((await list()).length, before + 1);

  assert.equal((await post("not json")).status, 400);
  assert.equal((await post("null")).status, 400);
  assert.equal((await post(JSON.stringify({ title: " " }))).status, 400);

  assert.equal((await fetch(`${base}/`)).status, 200);
  assert.equal((await fetch(`${base}/../backend/server.js`)).status, 404);
});

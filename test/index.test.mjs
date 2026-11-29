import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { usePubSub } = require("../dist/index.js");

test("subscribe, publishSync, unsubscribe and debug inspection", () => {
  const pubsub = usePubSub({ logLevel: "error" });
  pubsub.clear();

  const received = [];
  const off = pubsub.subscribe("order:created", (payload) => {
    received.push(payload);
  });

  assert.equal(pubsub.debug.getSubscribersCount("order:created"), 1);
  assert.deepEqual(pubsub.debug.getAllKeys(), ["order:created"]);

  pubsub.publishSync("order:created", { id: 1 });
  assert.deepEqual(received, [{ id: 1 }]);

  off();
  assert.equal(pubsub.debug.getSubscribersCount("order:created"), 0);

  pubsub.publishSync("order:created", { id: 2 });
  assert.deepEqual(received, [{ id: 1 }]);
});

test("async publish waits for subscribers and isolates callback errors", async () => {
  const pubsub = usePubSub({ asyncTimeout: 200 });
  pubsub.clear();

  const order = [];
  const origError = console.error;
  console.error = () => {};

  try {
    pubsub.subscribe("job", async (val) => {
      await new Promise((r) => setTimeout(r, 15));
      order.push(`ok:${val}`);
    });
    pubsub.subscribe("job", async () => {
      throw new Error("boom");
    });

    await pubsub.publish("job", "v1");
    assert.deepEqual(order, ["ok:v1"]);
  } finally {
    console.error = origError;
    pubsub.clear();
  }
});

test("publishAllSync broadcasts to all keys and enforces maxSubscribers", () => {
  const pubsub = usePubSub({ maxSubscribers: 1, logLevel: "error" });
  pubsub.clear();

  const hits = [];
  pubsub.subscribe("a", (x) => hits.push(`a:${x}`));
  pubsub.subscribe("a", (x) => hits.push(`ignored:${x}`));
  pubsub.subscribe("b", (x) => hits.push(`b:${x}`));

  assert.equal(pubsub.debug.getSubscribersCount("a"), 1);
  pubsub.publishAllSync(42);
  assert.deepEqual(hits, ["a:42", "b:42"]);

  pubsub.clear();
  assert.deepEqual(pubsub.debug.getAllKeys(), []);
});

import { Hono } from "hono";
import { db } from "@my-better-t-app/db";
import { chunks } from "@my-better-t-app/db/schema";
import { randomUUID } from "crypto";

const chunkRoutes = new Hono();

chunkRoutes.post("/upload", async (c) => {
  const chunkId = randomUUID(); 

  await db.insert(chunks).values({
    id: chunkId,
  });

  return c.json({ success: true, chunkId });
});

export default chunkRoutes;
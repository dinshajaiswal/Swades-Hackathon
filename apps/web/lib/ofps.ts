export async function saveChunk(chunkId: string, data: string) {
  const root = await navigator.storage.getDirectory();
  const fileHandle = await root.getFileHandle(chunkId, { create: true });
  const writable = await fileHandle.createWritable();
  await writable.write(data);
  await writable.close();
}

// export async function readChunk(chunkId: string) {
//   const root = await navigator.storage.getDirectory();
//   const fileHandle = await root.getFileHandle(chunkId);
//   const file = await fileHandle.getFile();
//   return await file.text();
// }

export async function deleteChunk(chunkId: string) {
  const root = await navigator.storage.getDirectory();
  await root.removeEntry(chunkId);
}

export async function readChunk(id: string) {
  const root = await navigator.storage.getDirectory();
  const file = await root.getFileHandle(id);
  const f = await file.getFile();
  return await f.text();
}

export async function listChunks() {
  const root = await navigator.storage.getDirectory();
  const chunks: string[] = [];

  for await (const handle of (root as any).values()) {
    chunks.push(handle.name);
  }

  return chunks;
}
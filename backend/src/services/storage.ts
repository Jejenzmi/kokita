import { Client } from 'minio';

const endpoint = process.env.MINIO_ENDPOINT; // e.g. "minio:9000"
const BUCKET = process.env.MINIO_BUCKET ?? 'kokita';

let client: Client | null = null;
let ready = false;

function getClient(): Client | null {
  if (!endpoint) return null;
  if (client) return client;
  const [host, port] = endpoint.split(':');
  client = new Client({
    endPoint: host,
    port: port ? Number(port) : 9000,
    useSSL: false,
    accessKey: process.env.MINIO_ACCESS_KEY ?? 'minioadmin',
    secretKey: process.env.MINIO_SECRET_KEY ?? 'minioadmin',
  });
  return client;
}

async function ensureBucket(c: Client) {
  if (ready) return;
  const exists = await c.bucketExists(BUCKET).catch(() => false);
  if (!exists) await c.makeBucket(BUCKET);
  ready = true;
}

export const storageEnabled = () => !!endpoint;

/** Upload a buffer, return the object name. Throws a clear error if MinIO unset. */
export async function uploadFile(objectName: string, buffer: Buffer, contentType: string): Promise<string> {
  const c = getClient();
  if (!c) throw new Error('Object storage (MinIO) belum dikonfigurasi di server.');
  await ensureBucket(c);
  await c.putObject(BUCKET, objectName, buffer, buffer.length, { 'Content-Type': contentType });
  return objectName;
}

/** Presigned GET URL valid for 7 days (internal MinIO host — use streamObject for browsers). */
export async function fileUrl(objectName: string): Promise<string> {
  const c = getClient();
  if (!c) throw new Error('Object storage (MinIO) belum dikonfigurasi.');
  return c.presignedGetObject(BUCKET, objectName, 7 * 24 * 3600);
}

/** Stream an object (piped through the backend so browsers never touch MinIO directly). */
export async function streamObject(objectName: string) {
  const c = getClient();
  if (!c) throw new Error('Object storage (MinIO) belum dikonfigurasi.');
  return c.getObject(BUCKET, objectName);
}

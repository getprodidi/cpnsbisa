import { readFile } from "node:fs/promises";
import path from "node:path";

export async function GET(
  _req: Request,
  context: { params: Promise<{ size: string }> }
) {
  const { size } = await context.params;
  const filename = size === "512" ? "cpnsbisa-app-icon-512.png" : "cpnsbisa-app-icon-192.png";
  const filePath = path.join(process.cwd(), "public", "logos", filename);
  const png = await readFile(filePath);

  return new Response(png, {
    status: 200,
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}

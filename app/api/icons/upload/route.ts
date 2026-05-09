import { NextResponse, type NextRequest } from "next/server";
import sharp from "sharp";
import { createClient } from "@/lib/supabase/server";

const MAX_BYTES = 1024 * 1024; // 1 MB
const ALLOWED = new Set([
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/svg+xml",
  "image/webp",
]);

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file" }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "File too large (max 1 MB)." }, { status: 400 });
  }
  if (!ALLOWED.has(file.type)) {
    return NextResponse.json({ error: "Unsupported type." }, { status: 400 });
  }

  const buf = Buffer.from(await file.arrayBuffer());
  let outBuf: Buffer;
  let ext = "png";
  let contentType = "image/png";

  if (file.type === "image/svg+xml") {
    outBuf = buf;
    ext = "svg";
    contentType = "image/svg+xml";
  } else {
    outBuf = await sharp(buf)
      .resize(512, 512, { fit: "cover", position: "center" })
      .png({ quality: 90 })
      .toBuffer();
  }

  const path = `${user.id}/${crypto.randomUUID()}.${ext}`;
  const { error: upErr } = await supabase.storage
    .from("app-icons")
    .upload(path, outBuf, {
      contentType,
      cacheControl: "31536000",
      upsert: false,
    });
  if (upErr) {
    return NextResponse.json({ error: upErr.message }, { status: 500 });
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from("app-icons").getPublicUrl(path);

  return NextResponse.json({ url: publicUrl });
}

import { NextResponse } from "next/server"

const MAX_IMAGE_SIZE = 5 * 1024 * 1024
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"])

export async function POST(request: Request) {
  const key = process.env.IMGBB_API_KEY
  if (!key) return NextResponse.json({ message: "Image uploads are not configured" }, { status: 503 })

  const form = await request.formData()
  const file = form.get("image")
  if (!(file instanceof File)) return NextResponse.json({ message: "Choose an image file" }, { status: 400 })
  if (!ALLOWED_TYPES.has(file.type)) return NextResponse.json({ message: "Use a JPG, PNG, or WebP image" }, { status: 400 })
  if (file.size > MAX_IMAGE_SIZE) return NextResponse.json({ message: "Image must be 5 MB or smaller" }, { status: 400 })

  const imageForm = new FormData()
  imageForm.set("image", file)
  const response = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(key)}`, { method: "POST", body: imageForm })
  const result = (await response.json()) as { success?: boolean; data?: { url?: string }; error?: { message?: string } }
  if (!response.ok || !result.success || !result.data?.url) {
    return NextResponse.json({ message: result.error?.message ?? "Image upload failed" }, { status: 502 })
  }
  return NextResponse.json({ url: result.data.url })
}

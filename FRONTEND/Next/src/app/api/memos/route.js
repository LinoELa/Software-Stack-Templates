import { demoMemos } from "@/lib/demo-memos";

export function GET() {
  return Response.json({
    success: true,
    data: demoMemos,
    meta: {
      totalItems: demoMemos.length
    }
  });
}

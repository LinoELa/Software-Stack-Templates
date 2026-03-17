export function GET() {
  return Response.json({
    success: true,
    data: {
      status: "ok",
      service: "signal-deck-next",
      timestamp: new Date().toISOString()
    }
  });
}

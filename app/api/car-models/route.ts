import { NextResponse } from "next/server";
import { carBrandCatalog } from "@/lib/car-models";

export async function GET() {
  return NextResponse.json(
    { brands: carBrandCatalog },
    {
      status: 200,
      headers: {
        "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      },
    }
  );
}

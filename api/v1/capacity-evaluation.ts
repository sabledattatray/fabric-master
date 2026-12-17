import { VercelRequest, VercelResponse } from "@vercel/node";
import { calculateCapacity } from "../../src/lib/calculator";

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, error: "Method Not Allowed" });
  }

  const result = calculateCapacity(req.body);
  if (!result.success) {
    return res.status(400).json(result);
  }
  return res.status(200).json(result);
}

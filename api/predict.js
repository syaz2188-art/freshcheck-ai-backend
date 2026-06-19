export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method === "GET") {
    return res.status(200).json({
      message: "Backend working"
    });
  }

  let body = req.body;

  if (typeof body === "string") {
    body = JSON.parse(body);
  }

  const imageUri = body?.imageUri || "No image received";

  return res.status(200).json({
    receivedImage: imageUri,
    food: "Chicken",
    status: "Fresh",
    freshnessIndex: 99,
    estimatedShelfLife: "48 hours",
    recommendation: "Safe to consume. Keep refrigerated."
  });
}

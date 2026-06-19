export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");

  if (req.method === "POST") {
    const { imageUri } = req.body;

    return res.status(200).json({
      receivedImage: imageUri,
      status: "Fresh",
      freshnessIndex: 99,
      estimatedShelfLife: "48 hours",
      recommendation: "Safe to consume."
    });
  }

  return res.status(200).json({
    message: "Backend working"
  });
}

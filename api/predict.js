export default function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");

  return res.status(200).json({
    food: "Chicken",
    freshnessIndex: 72,
    status: "Consume Soon",
    estimatedShelfLife: "24 hours",
    recommendation: "Cook within 24 hours."
  });
}

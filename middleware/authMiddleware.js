const jwt = require("jsonwebtoken");
const SECRET = "bmw_secret_key";

function verifyToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json({ message: "No token provided ❌" });

  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token provided ❌" });

  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ message: "Invalid token ❌" });
    req.user = decoded;
    next();
  });
}

module.exports = verifyToken;

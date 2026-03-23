const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  // 1. Look at the incoming request and try to find the wristband
  // In the industry, wristbands are sent in the "Headers" under the name "Authorization"
  const token = req.header("Authorization");

  // 2. If there is no wristband at all, kick them out immediately
  if (!token) {
    return res
      .status(401)
      .json({ message: "❌ Access Denied. No wristband provided." });
  }

  try {
    // 3. Verify the wristband using our secret stamp
    // We have to remove the word "Bearer " that frontends usually attach to the front of the token
    const actualToken = token.replace("Bearer ", "");

    const decoded = jwt.verify(actualToken, process.env.JWT_SECRET);

    // 4. If it's real, extract the hidden User ID and attach it to the request
    req.user = decoded;

    // 5. Open the door and let them into the route they were trying to access!
    next();
  } catch (error) {
    // If the token is fake, expired, or tampered with, kick them out
    res.status(401).json({ message: "❌ Invalid wristband." });
  }
};

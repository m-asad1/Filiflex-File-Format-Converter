export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      // 1️⃣ Ensure user exists (protect middleware must run before this)
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: "Not authorized. No user found in request.",
        });
      }

      // 2️⃣ Check if user role is in allowed roles
      if (!allowedRoles.includes(req.user.role)) {
        return res.status(403).json({
          success: false,
          message: "Access denied. Insufficient permissions.",
        });
      }

      next();
    } catch (error) {
      console.error("Role authorization error:", error);
      res.status(500).json({
        success: false,
        message: "Server Error in Role Authorization",
      });
    }
  };
};

// Routes meant for crud operations on user data e.g creating account, deleting accounts, and login and logout
import { Router } from "express";
import { Request, Response } from "express";

const userRoutes = Router();

// Login flow, will include database check, let's make sure it works first
userRoutes.post("/login", (req: Request, res: Response) => {
  if (!req.body) {
    return res.status(400).json({
      error: "Username and Password must be provided for this endpoint",
    });
  }
  const { email, password } = req.body;

  try {
    if (email === "mrbeast@gmail.com" && password === "pass123") {
      return res.status(200).json({ message: "Login successful" });
    } else {
      return res.status(401).json({
        message: "Access denied",
      });
    }
  } catch (error: any) {
    return res.status(500).json({ error: error });
  }
});

userRoutes.post("/logout", (req: Request, res: Response) => {
  if (!req.body) {
    return res.status(400).json({
      error: "Username and Password must be provided for this endpoint",
    });
  }
  const { email, password } = req.body;
  try {
    if (email === "mrbeast@gmail.com" && password === "pass123") {
      return res.status(200).json({ message: "Logout successful" });
    } else {
      return res.status(401).json({
        message:
          "You do not have the credentials necessary to log out from this endpoint",
      });
    }
  } catch (error: any) {
    return res.status(500).json({ error: error });
  }
});

export { userRoutes };

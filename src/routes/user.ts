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
      return res
        .status(200)
        .json({ message: "Access granted, you are mr beast" });
    } else {
      return res.status(401).json({
        message: "Access denied, my friend get out, you are not mr beast",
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
      return res
        .status(200)
        .json({ message: "Bye bye our lord and saviour mr beast" });
    } else {
      return res.status(401).json({
        message:
          "My friend, who are you, you are not mr beast, and you have not right to log out",
      });
    }
  } catch (error: any) {
    return res.status(500).json({ error: error });
  }
});

export { userRoutes };

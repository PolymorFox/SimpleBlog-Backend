// Routes meant for crud operations on user data e.g creating account, deleting accounts, and login and logout
import { Router } from "express";
import { Request, Response } from "express";
import { checkUser, addUser } from "../database.js";
import { error } from "node:console";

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
    if (checkUser(email, password)) {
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

userRoutes.post("/signup", (req: Request, res: Response) => {
  // This only checks if a body was sent not if the contents of that body
  if (!req.body)
    return res.status(400).json({
      error: "Username, Password and Email must be sent to this endpoint",
    });

  const { username, email, password } = req.body;

  if (!username || !email || !password)
    return res.status(400).json({
      error: "Ensure all required user field are full and empty",
    });

  try {
    const result = addUser(username, email, password);
    if (!result) {
      return res.status(500).json({
        error: "Failed to create user",
      });
    } else {
      return res.status(201).json({
        message: "User created successfully",
      });
    }
  } catch (error: any) {
    return res.status(500).json({
      error: error,
    });
  }
});

export { userRoutes };

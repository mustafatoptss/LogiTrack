import { Request, Response } from "express";
import bcrypt from "bcrypt";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

export const register = async (req: Request, res: Response) => {
  try {
    const { username, password, role } = req.body;
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const newUser = new User({ username, password: hashedPassword, role });
    await newUser.save();

    res.status(201).json({ message: "Kullanıcı Oluşturuldu" });
  } catch (error) {
    res.status(500).json({ error: `${error}` });
  }
};
export const login = async (req: Request, res: Response): Promise<any> => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: "Kullanıcı adı veya şifre yanlış" });
    }
    const token = jwt.sign(
      {
        id: user?._id,
        role: user?.role,
        username: user?.username,
      },
      process.env.JWT_SECRET as string,
      { expiresIn: "1d" },
    );
    res.status(200).json({ token });
  } catch (error) {
    res.status(500).json({ error: "Giriş sırasında bir hata oluştu." });
  }
};

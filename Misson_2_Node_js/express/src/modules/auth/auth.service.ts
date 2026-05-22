import bcrypt from "bcryptjs";
import { pool } from "../../db";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../../config";

const loginUserIntoDB = async (payload: {
  email: string;
  password: string;
}) => {
  const { email, password } = payload;
  // Check if the user exists
  // Compare the password
  // Generate Token

  const userData = await pool.query(
    `
      SELECT * FROM users WHERE email=$1  
        `,
    [email],
  );

  if (userData.rows.length === 0) {
    throw new Error("Invalid Credentials");
  }

  const user = userData.rows[0];
  const matchPassword = await bcrypt.compare(password, user.password);
  if (!matchPassword) {
    throw new Error("Invalite Password");
  }
  // Generate Token
  const jwtpayload = {
    id: user.id,
    name: user.name,
    email: user.email,
    is_active: user.is_active,
    role: user.role,
  };

  const acceessToken = jwt.sign(jwtpayload, config.secret as string, {
    expiresIn: (config as any).access_token_expires_in,
  });

  const refreshToken = jwt.sign(jwtpayload, config.refresh_secret as string, {
    expiresIn: (config as any).refresh_token_expires_in,
  });

  return { acceessToken, refreshToken };
};

const generateRefreshToken = async (token: string) => {
  try {
    if (!token) {
      throw new Error("unauthorized");
    }

    const decoded = jwt.verify(
      token as string,
      config.refresh_secret as string,
    ) as JwtPayload;

    const userData = await pool.query(
      `
        SELECT * FROM users WHERE email = $1 
        `,
      [decoded.email],
    );

    const user = userData.rows[0];

    if (userData.rows.length === 0) {
      throw new Error("User not found");
    }

    if (!user?.is_active) {
      throw new Error("Forbidden");
    }

    const jwtpayload = {
      id: user.id,
      name: user.name,
      email: user.email,
      is_active: user.is_active,
      role: user.role,
    };

    const acceessToken = jwt.sign(jwtpayload, config.secret as string, {
      expiresIn: (config as any).access_token_expires_in,
    });

    return { acceessToken };
  } catch (error) {}
};

export const authService = {
  loginUserIntoDB,
  generateRefreshToken,
};

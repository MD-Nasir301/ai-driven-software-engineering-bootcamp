import type { Request, Response } from "express";
import { pool } from "../../db";
import { userService } from "./user.service";



const createUser = async (req: Request, res: Response) => {
  //console.log(req.body);
  //const { name, email, age, password } = req.body;
 

  try {
    const result = await userService.createUserIntoDB(req.body)
    res.status(200).json({
      message: "Created successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      data: error,
    });
  }
}

export const  userControler = {
    createUser
}
import type { Request, Response } from "express";
import { pool } from "../../db";
import { userService } from "./user.service";
import sendResponse from "../../utility/sendResponse";

const createUser = async (req: Request, res: Response) => {
  //console.log(req.body);
  //const { name, email, age, password } = req.body;
  try {
    const result = await userService.createUserIntoDB(req.body);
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
};

const getAllUsers = async (req: Request, res: Response) => {
  console.log("Controller: -", req.user);

  try {
    const result = await userService.getAllUsersFromDB();

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "All Data here",
      data: result.rows,
    });
  } catch (error) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: "error.message",
      data: error,
    });
  }
};

const getSingleUser = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const result = await userService.getSingleuserFromDB(id as string);
    if (result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "User not found ",
        data: {},
      });
    }

    res.status(200).json({
      success: true,
      message: "Single user",
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "error.message",
      data: error,
    });
  }
};

const updateUser = async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await userService.updateUserFromDB(req.body, id as string);
  if (result.rows.length === 0) {
    res.status(404).json({
      success: false,
      message: "User not found ",
      data: {},
    });
  }

  res.status(200).json({
    success: true,
    message: "User updated successfully ",
    data: result.rows[0],
  });
};

const deleteUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const result = await userService.deleteUserFromDB(id as string);
    if (result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "User not found ",
        data: {},
      });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully ",
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "error.message",
      data: error,
    });
  }
};

export const userControler = {
  createUser,
  getAllUsers,
  getSingleUser,
  updateUser,
  deleteUser,
};

import express from "express";
import Student from "../models/student.js";
import { StatusCodes } from "http-status-codes";

const scoreRoute = express.Router();

scoreRoute.get("/sections", async (req, res) => {
  try {
    const sections = await Student.aggregate([
      {
        $group: {
          _id: "$section",
          count: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);
    if (!sections)
      return res.status(StatusCodes.OK).json({ msg: "sections not found" });
    res.status(StatusCodes.OK).json({ count: sections.length, data: sections });
  } catch (error) {
    console.log(error);
  }
});

scoreRoute.get("/scores/:sec", async (req, res) => {
  const { sec } = req.params;
  try {
    const scores = await Student.find({ section: sec }).sort({ roll: 1 });
    if (!scores)
      return res.status(StatusCodes.OK).json({ msg: "Students not found" });
    res.status(StatusCodes.OK).json({ count: scores.length, data: scores });
  } catch (error) {
    console.log(error);
  }
});

export default scoreRoute;

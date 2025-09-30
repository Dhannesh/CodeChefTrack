import { dbConnect } from "./dbConnect.js";
import "dotenv/config";
import Student from "./models/student.js";
import { scores } from "./scores.js";

(async () => {
  try {
    await dbConnect(process.env.MONGO_URI);
    /*
    const updates = {
      "scores.12-Sep-25": 232,
      "scores.18-Sep-25": 244,
      "scores.17-Sep-25": 235,
    };
    await student.findByIdAndUpdate("2400320100872", { $set: updates },{new:true});
    const stu = await student.findById("2400320100872");
    stu.scores.set("12-Sep-25", 232);
    stu.scores.set("17-Sep-25", 235);
    stu.scores.set("18-Sep-25", 244);
    await stu.save();
    */

    for (const s of scores) {
      const updates = {};
      for (const [key, value] of Object.entries(s)) {
        if (key === "_id") continue;
        updates[`scores.${key}`] = value;
      }
      console.log(updates);

      await Student.findByIdAndUpdate(s._id, { $set: updates }, { new: true });
      console.log(`score updated ${s._id}`);
    }

    console.log("score updated");
    process.exit(0);
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
})();

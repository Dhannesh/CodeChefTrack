import { dbConnect } from "./dbConnect.js";
import "dotenv/config";
import student from "./models/student.js";
import { students } from "./data.js";

(async () => {
  try {
    const formattedData = students.map((s) => ({
      ...s,
      _id: s.roll,
    }));
    await dbConnect(process.env.MONGO_URI);
    await student.insertMany(formattedData,{ordered:false});
    console.log("success");
    process.exit(0);
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
})();

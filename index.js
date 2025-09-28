import express from "express";
import { ConnectDb } from "./db.js";
import List from "./model.js";
import {
  addToList,
  deleteSingleListItem,
  getAllList,
  getOneItemFromList,
  updateList,
} from "./controllers.js";

const PORT = 3000;

const app = express();
app.use(express.json());

ConnectDb(async (err) => {
  try {
    if (err) throw new Error("An error occurred while trying to connect to the atlas˝");
    app.listen(PORT, () => {
      console.log("app is running on port " + PORT);
    });
  } catch (error) {
    console.log({ error });
  }
});

app.get("/", getAllList);
app.post("/", addToList);
app.patch("/:id", updateList);
app.get("/:id", getOneItemFromList);
app.delete("/:id", deleteSingleListItem);

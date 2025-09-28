import mongoose, { isValidObjectId } from "mongoose";
import List from "./model.js";

export const getAllList = async (req, res) => {
  try {
    const list = await List.find({}).limit(10);
    const count = await List.countDocuments();
    res.status(200).json({ msg: "List fetched successfully", list, count });
  } catch (error) {
    res.status(500).json({ msg: "Something went wrong" });
  }
};
export const getOneItemFromList = async (req, res) => {
  try {
    const listId = req.params.id;

    // Validate ObjectId
    if (!mongoose.isValidObjectId(listId)) {
      return res.status(400).json({ msg: "Invalid list ID" });
    }

    // Fetch list item and count concurrently
    const [list, count] = await Promise.all([
      List.findById(listId).lean(), // Use findById for simplicity, lean for performance
      List.countDocuments(),
    ]);

    // Check if list item exists
    if (!list) {
      return res.status(404).json({ msg: "List item not found" });
    }

    res.status(200).json({
      msg: "List item fetched successfully",
      list,
      count,
    });
  } catch (error) {
    console.error("Fetch list error:", error); // Log for debugging
    res.status(500).json({ msg: "Server error, please try again later" });
  }
};

export const addToList = async (req, res) => {
  try {
    const body = req?.body;
    const data = await List.create(body);
    res.json({ msg: "Added to list successfully", data: body });
  } catch (error) {
    res.status(500).json({ msg: "Something went wrong", error });
  }
};

export const updateList = async (req, res) => {
  try {
    const bodyData = req?.body;
    const listId = req?.params?.id;
    if (!isValidObjectId(listId)) {
      return res.status(400).json({ msg: "Invalid list ID" });
    }
    console.log({ listId, check: !bodyData || !Object.keys(bodyData).length, bodyData });

    if (!bodyData || !Object.keys(bodyData).length) {
      return res.status(400).json({ msg: "No data provided for update" });
    }
    const data = await List.updateOne({ _id: listId }, { $set: bodyData });
    res.json({ msg: "List updated successfully", data });
  } catch (error) {
    res.status(500).json({ msg: "Something went wrong", error });
  }
};

export const deleteSingleListItem = async (req, res) => {
  try {
    const listId = req?.params?.id;
    if (!isValidObjectId(listId)) {
      return res.status(400).json({ msg: "Invalid list ID" });
    }
    const data = await List.deleteOne({ _id: listId });
    res.json({ msg: "List updated successfully after deletion", data });
  } catch (error) {
    res.status(500).json({ msg: "Something went wrong", error });
  }
};

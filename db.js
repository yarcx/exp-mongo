import { connect } from "mongoose";

const uri = process.env.MONGO_URI;

export const ConnectDb = async (cb) => {
  try {
    await connect(uri);
    return cb();
  } catch (error) {
    cb(error);
  }
};

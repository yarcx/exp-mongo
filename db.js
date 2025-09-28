import { connect } from "mongoose";

const uri = process.env.MONGO_URI;

export const ConnectDb = async (cb, uriPass = uri) => {
  try {
    await connect(uriPass);
    return cb();
  } catch (error) {
    cb(error);
  }
};

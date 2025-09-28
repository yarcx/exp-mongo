import { model, Schema } from "mongoose";

const listingSchema = new Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    host_id: {
      type: Number,
      required: true,
    },
    host_name: {
      type: String,
      required: true,
    },
    neighbourhood: {
      type: String,
      required: true,
    },
    latitude: {
      type: Number,
    },
    longitude: {
      type: Number,
    },
    room_type: {
      type: String,
    },
    price: {
      type: Number,
    },
    minimum_nights: {
      type: Number,
    },
    number_of_reviews: {
      type: Number,
    },
    last_review: {
      type: Date,
    },
    reviews_per_month: {
      type: Number,
    },
    calculated_host_listings_count: {
      type: Number,
    },
    availability_365: {
      type: Number,
    },
    number_of_reviews_ltm: {
      type: Number,
    },
  },
  {
    timestamps: true,
  }
);

const List = model("List", listingSchema);
export default List;

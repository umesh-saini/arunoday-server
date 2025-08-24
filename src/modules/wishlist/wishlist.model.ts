import mongoose from "mongoose";
import { Schema } from "mongoose";
import { IWishlist } from "../../lib";

const WishlistSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    products: [{ type: Schema.Types.ObjectId, ref: "Product" }],
  },
  { timestamps: true }
);

export const WishlistModel = mongoose.model<IWishlist>("Wishlist", WishlistSchema);

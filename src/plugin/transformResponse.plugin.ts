import { Schema } from "mongoose";

const transformResponsePlugin = (schema: Schema) => {
  const transform = (doc: any, ret: any) => {
    ret.uid = ret._id;
    delete ret._id;
    delete ret.__v;
    delete ret.password;
    return ret;
  };
  schema.set("toJSON", { transform });
  schema.set("toObject", { transform });
};

export default transformResponsePlugin;

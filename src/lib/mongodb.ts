import mongoose from "mongoose";

const globalForMongoose = globalThis as unknown as { _mongoose?: Promise<typeof mongoose> };

export function isDbConfigured() {
  return Boolean(process.env.MONGODB_URI);
}

export function connectDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");
  globalForMongoose._mongoose ??= mongoose.connect(uri);
  return globalForMongoose._mongoose;
}

const submission = (name: string) =>
  mongoose.models[name] ??
  mongoose.model(
    name,
    new mongoose.Schema({}, { strict: false, timestamps: true }),
  );

export const Appointment = () => submission("Appointment");
export const ContactMessage = () => submission("ContactMessage");

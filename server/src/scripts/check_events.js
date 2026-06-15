import mongoose from 'mongoose';
import 'dotenv/config';

const EventSchema = new mongoose.Schema({
  title: String,
  coverImage: String,
  status: String,
});

const Event = mongoose.model('Event', EventSchema);

async function check() {
  await mongoose.connect(process.env.MONGO_URI ? `${process.env.MONGO_URI}/event_management` : 'mongodb://127.0.0.1:27017/event_management');
  const events = await Event.find({});
  console.log("DB Events:\n", JSON.stringify(events, null, 2));
  await mongoose.disconnect();
}

check().catch(console.error);

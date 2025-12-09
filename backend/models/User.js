import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  basicInfo: {
    name: String,
    age: Number,
    location: String,
  },
  skills: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Skill' }],
});

const User = mongoose.model('User', userSchema);
export default User;

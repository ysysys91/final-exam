import mongoose, { Schema, model, models } from 'mongoose'

const TeamSchema = new Schema(
  {
    name: { type: String, required: true },
    role: { type: String, required: true },
    github: { type: String },
  },
  { timestamps: true }
)

export default models.Team || model('Team', TeamSchema)

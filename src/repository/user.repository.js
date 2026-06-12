import UserModel from "../model/user.model.js";

export default class UserRepo {
  async create(payload) {
    return await UserModel.create(payload);
  }

  async findByEmail(email) {
    return await UserModel.findOne({ email }).lean();
  }

  async findById(id) {
    return await UserModel.findById(id).lean();
  }
}

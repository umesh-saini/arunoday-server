import { UserModel } from "./user.model";
import { IUser } from "../../lib/types";

export class UserService {
  static async createUser(userData: Partial<IUser>): Promise<IUser> {
    const user = new UserModel(userData);
    return await user.save();
  }

  static async findByUsername(username: string): Promise<IUser | null> {
    return await UserModel.findOne({ username });
  }

  static async findByEmail(email: string): Promise<IUser | null> {
    return await UserModel.findOne({ email });
  }

  static async findById(id: string): Promise<IUser | null> {
    return await UserModel.findById(id);
  }

  static async updateUserStatus(
    userId: string,
    online: boolean
  ): Promise<IUser | null> {
    return await UserModel.findByIdAndUpdate(
      userId,
      {
        online,
        lastSeen: online ? new Date() : new Date(),
      },
      { new: true }
    );
  }

  static async getOnlineUsers(): Promise<IUser[]> {
    return await UserModel.find({ online: true });
  }
}

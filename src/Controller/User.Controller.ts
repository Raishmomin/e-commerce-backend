import { getUserById } from "../services/User.Service.ts";

export const getUserOne = async (req: any, res: any, next: any) => {
  try {
    const user = await getUserById(req?.params?.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

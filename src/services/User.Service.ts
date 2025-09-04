import User from "../modals/user.modal.ts";

export const getUserById = async (userId: string) => {
  return await User.findById(userId);
};

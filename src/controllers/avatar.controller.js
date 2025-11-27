import { errorResponse, successResponse } from "../utils/response.js";
import { firestore } from "../config/dbConnect.js";

const getAvatarController = async (req, res, next) => {
    try {
        const { userId } = req.params;

        const avatarDoc = await firestore.collection("photos_collection").where("userId", "==", userId).get();
        if (avatarDoc.empty) {
            return errorResponse(res, 404, "Avatar not found");
        }
        const avatarData = avatarDoc.docs.map(doc => ({
            photoUrl: doc.data().photoUrl,
        }));
        return successResponse(res, 200, "Avatar fetched successfully", avatarData);
    } catch (err) {
        // next(err);
        return errorResponse(res, 500, err.message || "Internal server error");
    }
};
export { getAvatarController };
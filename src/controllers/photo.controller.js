import { errorResponse, successResponse } from "../utils/response.js";
import { firestore } from "../config/dbConnect.js";

const getPhotoController = async (req, res, next) => {
    try {
        const { userId } = req.params;
        const photoDoc = await firestore.collection("photos_collection").where("userId", "==", userId).get();
        if (photoDoc.empty) {
            return errorResponse(res, 404, "Photo not found");
        }
        const photoData = photoDoc.docs.map(doc => ({
            photoUrl: doc.data().photoUrl,
        }));
        return successResponse(res, 200, "Photo fetched successfully", photoData);


    } catch (err) {
        return errorResponse(res, 500, err.message || "Internal server error");
    }
}

export { getPhotoController };
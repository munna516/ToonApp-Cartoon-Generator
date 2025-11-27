import { generateFilename } from "../utils/generateFile.js";
import { errorResponse, successResponse } from "../utils/response.js";
import { constants } from "../config/constant.js";
import { uploadBuffer } from "../services/firebase.service.js";
import { firestore } from "../config/dbConnect.js";

const generateAvatarController = async (req, res, next) => {
    try {

        const originalBuffer = req.file.buffer;
        // Upload photo to Firebase
        const photoName = generateFilename("png");
        const photoPath = `${constants.ORIGINAL_FOLDER}/${photoName}`;
        const photoUpload = await uploadBuffer(originalBuffer, photoPath);


        // Here I need to call the replicate model to generate the avatar


        // Post the photo and Userid to firebase firestore 
        const photoData = {
            photoUrl: photoUpload.publicUrl,
            photoPath: photoUpload.path,
            userId: req.userId,
            createdAt: new Date()
        }
        const photoDoc = await firestore.collection("photos_collection").add(photoData);
        return successResponse(res, 200, "Photo uploaded successfully", photoDoc);

    } catch (err) {
        // next(err);
        return errorResponse(res, 500, err.message || "Internal server error");
    }
};

export { generateAvatarController };  
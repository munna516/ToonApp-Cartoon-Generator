import { bucket } from "../config/dbConnect.js";
import { v4 as uuidv4 } from "uuid";

const uploadBuffer = async (
  buffer,
  destinationPath,
  contentType = "image/png"
) => {
  if (!bucket) {
    throw new Error("Firebase Storage bucket is not initialized");
  }

  const file = bucket.file(destinationPath);
  const downloadToken = uuidv4();

  try {
    await file.save(buffer, {
      metadata: {
        contentType,
        metadata: {
          firebaseStorageDownloadTokens: downloadToken,
        },
      },
      public: false, // no need to make it fully public
    });

    const publicUrl = `https://firebasestorage.googleapis.com/v0/b/${bucket.name}/o/${encodeURIComponent(
      destinationPath
    )}?alt=media&token=${downloadToken}`;

    return {
      publicUrl,
      path: destinationPath,
    };

  } catch (error) {
    throw new Error("Image upload failed: " + error.message);
  }
};


const saveJobRecord = async (record) => {
  if (!firestore) {
    throw new Error("Firestore is not initialized");
  }
  const ref = firestore.collection("avatarJobs").doc();
  record.id = ref.id;
  record.createdAt = new Date();
  await ref.set(record);
  return record;
}

export { uploadBuffer, saveJobRecord };
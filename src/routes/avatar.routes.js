import express from "express";
import multer from "multer";
import { generateAvatarController } from "../controllers/avatar_generate.controller.js";
import { attachUser } from "../middleware/authMiddleware.js";
import { getAvatarController } from "../controllers/avatar.controller.js";
import { getPhotoController } from "../controllers/photo.controller.js";
const avatarRouter = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

avatarRouter.post("/generate", attachUser, upload.single("faceImage"), generateAvatarController)

avatarRouter.get("/avatar/:userId", getAvatarController)

avatarRouter.get("/photo/:userId", getPhotoController)

export default avatarRouter;    
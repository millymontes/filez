import express from "express";
import { getFilesIncludingFolderName } from "#db/queries/files";

let router = express.Router();

router.get("/", async (req, res) => {
  let files = await getFilesIncludingFolderName();
  res.send(files);
});

export default router;

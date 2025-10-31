import express from "express";
let router = express.Router();

import { createFile } from "#db/queries/files";
import { getFolderByIdIncludingFiles, getFolders } from "#db/queries/folders";

router.get("/", async (req, res) => {
  let folders = await getFolders();
  res.send(folders);
});

router.param("id", async (req, res, next, id) => {
  let folder = await getFolderByIdIncludingFiles(id);
  if (!folder) return res.status(404).send("Folder not found.");

  req.folder = folder;
  next();
});

router.get("/:id", (req, res) => {
  res.send(req.folder);
});

router.post("/:id/files", async (req, res) => {
  if (!req.body) return res.status(400).send("Request body is required.");

  let { name, size } = req.body;
  if (!name || !size)
    return res.status(400).send("Request body requires: name, size");

  let file = await createFile(name, size, req.folder.id);
  res.status(201).send(file);
});

export default router;

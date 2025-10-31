import db from "#db/client";

export async function createFile(name, size, folderId) {
  let sql = `
  INSERT INTO files
    (name, size, folder_id)
  VALUES
    ($1, $2, $3)
  RETURNING *
  `;

  let {
    rows: [file],
  } = await db.query(sql, [name, size, folderId]);
  return file;
}

export async function getFilesIncludingFolderName() {
  let sql = `
  SELECT
    files.*,
    folders.name AS folder_name
  FROM
    files
    JOIN folders ON folders.id = files.folder_id
  `;

  let { rows: files } = await db.query(sql);
  return files;
}

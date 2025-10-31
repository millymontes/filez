import db from "#db/client";

export async function createFolder(name) {
  let sql = `
  INSERT INTO folders
    (name)
  VALUES
    ($1)
  RETURNING *
  `;

  let {
    rows: [folder],
  } = await db.query(sql, [name]);
  return folder;
}

export async function getFolders() {
  let sql = `
  SELECT *
  FROM folders
  `;
  let { rows: folders } = await db.query(sql);
  return folders;
}

// json_agg instead of to_json
export async function getFolderByIdIncludingFiles(id) {
  let sql = `
  SELECT
    *,
    (
      SELECT json_agg(files)
      FROM files
      WHERE files.folder_id = folders.id
    ) as files
  FROM folders
  WHERE id = $1
  `;
  let {
    rows: [folder],
  } = await db.query(sql, [id]);

  //   empty array
  if (folder && folder.files === null) {
    folder.files = [];
  }

  return folder;
}

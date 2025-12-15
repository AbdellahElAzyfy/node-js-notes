import { getDB, insertDB, saveDB } from "./db.js";

export async function newNote(note, tags) {
  const noteData = { id: Date.now(), content: note, tags };
  await insertDB(noteData);
  return noteData;
}

export async function getAllNotes() {
  const { notes } = await getDB();
  return notes;
}

export async function findNotes(filter) {
  const notes = await getAllNotes();
  return notes.filter(
    (note) =>
      note.content.toLowerCase().includes(filter.toLowerCase()) ||
      note.tags.includes(filter)
  );
}

export async function removeNote(id) {
  const notes = await getAllNotes();
  const newNotes = notes.filter((note) => note.id != id);
  const res = newNotes.length == notes.length ? undefined : id;
  await saveDB({ notes: newNotes });
  return res;
}

export async function deleteAllNotes() {
  await saveDB({ notes: [] });
}

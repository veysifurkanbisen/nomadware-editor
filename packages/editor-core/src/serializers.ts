import type { Editor } from "@tiptap/core";

export function getJson(editor: Editor): unknown {
  return editor.getJSON();
}

export function getHtml(editor: Editor): string {
  // TipTap zaten editor state üzerinden hızlı serialize ediyor.
  // generateHTML + extensions rebuild'e göre çok daha hafif.
  return editor.getHTML();
}
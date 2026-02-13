import { Editor } from "@tiptap/core";
import { buildExtensions } from "./extensions";
import type { EditorInit, ContentSnapshot } from "./types";
import { getHtml, getJson } from "./serializers";

export function createEditor(init: EditorInit) {
  const editor = new Editor({
    extensions: buildExtensions(init.placeholder),
    editable: init.editable ?? true,
    content: init.initialJson ?? init.initialHtml ?? "",
  });

  let dirty = false;

  function snapshot(): ContentSnapshot {
    return {
      json: getJson(editor),
      html: getHtml(editor),
      isDirty: dirty,
    };
  }

  function markDirty() {
    dirty = true;
  }

  function resetDirty() {
    dirty = false;
  }

  return { editor, snapshot, markDirty, resetDirty };
}

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { EditorContent } from "@tiptap/vue-3";
import { createEditor } from "@nomadware/editor-core";
import type { ContentSnapshot } from "@nomadware/editor-core";

type Output = "html" | "json" | "both";
type Theme = "light" | "dark" | "inherit";

const props = defineProps<{
  value?: string;           // initial HTML
  valueJson?: string;       // initial JSON string (optional, if host passes as attribute)
  output?: Output;
  readonly?: boolean;
  placeholder?: string;
  debounceMs?: number;
  theme?: Theme;
}>();

const emit = defineEmits<{
  (e: "content-change", payload: { format: "both"; content: { html: string; json: unknown }; isDirty: boolean }): void;
  (e: "save-request", payload: { content: { html: string; json: unknown } }): void;
  (e: "error", payload: { message: string }): void;
}>();

const debounceMs = computed(() => props.debounceMs ?? 400);

const parsedInitialJson = computed(() => {
  if (!props.valueJson) return null;
  try {
    return JSON.parse(props.valueJson);
  } catch {
    emit("error", { message: "valueJson is not valid JSON" });
    return null;
  }
});

const instance = ref<ReturnType<typeof createEditor> | null>(null);
let timer: any = null;

function getSnapshot(): ContentSnapshot | null {
  return instance.value?.snapshot() ?? null;
}

function emitChangeDebounced() {
  if (!instance.value) return;
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    const snap = getSnapshot();
    if (!snap) return;
    emit("content-change", {
      format: "both",
      content: { html: snap.html, json: snap.json },
      isDirty: snap.isDirty,
    });
  }, debounceMs.value);
}

function toggleBold() {
  instance.value?.editor.chain().focus().toggleBold().run();
}
function toggleItalic() {
  instance.value?.editor.chain().focus().toggleItalic().run();
}
function toggleBullet() {
  instance.value?.editor.chain().focus().toggleBulletList().run();
}
function undo() {
  instance.value?.editor.chain().focus().undo().run();
}
function redo() {
  instance.value?.editor.chain().focus().redo().run();
}
function requestSave() {
  const snap = getSnapshot();
  if (!snap) return;
  emit("save-request", { content: { html: snap.html, json: snap.json } });
  instance.value?.resetDirty();
}

onMounted(() => {
  const { editor, snapshot, markDirty, resetDirty } = createEditor({
    initialJson: parsedInitialJson.value,
    initialHtml: props.value ?? "",
    placeholder: props.placeholder ?? "Write…",
    editable: !(props.readonly ?? false),
  });

  instance.value = { editor, snapshot, markDirty, resetDirty };

  editor.on("update", () => {
    instance.value?.markDirty();
    emitChangeDebounced();
  });

  // emit initial snapshot once
  emitChangeDebounced();
});

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer);
  instance.value?.editor.destroy();
});

watch(
  () => props.readonly,
  (v) => {
    if (!instance.value) return;
    instance.value.editor.setEditable(!(v ?? false));
  }
);
</script>

<template> 
  <div class="editor-shell" :data-theme="theme ?? 'inherit'">
    <div class="toolbar">
      <button type="button" @click="toggleBold"><b>B</b></button>
      <button type="button" @click="toggleItalic"><i>I</i></button>
      <button type="button" @click="toggleBullet">• List</button>
      <button type="button" @click="undo">Undo</button>
      <button type="button" @click="redo">Redo</button>
      <button type="button" @click="requestSave">Save</button>
    </div>

    <div class="content">
      <EditorContent :editor="instance?.editor" />
    </div>
  </div>
</template>


<style>
@import "./style.css";
</style>

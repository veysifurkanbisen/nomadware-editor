import { defineCustomElement } from "vue";
import Component from "./NomadwareEditor.ce.vue";

const TAG = "nomadware-editor";

if (!customElements.get(TAG)) {
  const NomadwareEditorElement = defineCustomElement(Component);
  customElements.define(TAG, NomadwareEditorElement);
  console.log(`[nomadware-editor] defined: <${TAG}>`);
}
else {
  console.log(`[nomadware-editor] already defined: <${TAG}>`);
}

export {};
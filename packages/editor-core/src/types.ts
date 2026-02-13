export type OutputFormat = "html" | "json" | "both";

export type EditorTheme = "light" | "dark" | "inherit";

export interface EditorInit {
  /**
   * Canonical content: ProseMirror JSON doc.
   * If provided, it wins over initialHtml.
   */
  initialJson?: unknown | null;
  initialHtml?: string | null;
  placeholder?: string;
  editable?: boolean;
}

export interface ContentSnapshot {
  json: unknown;      // ProseMirror JSON
  html: string;       // Serialized HTML
  isDirty: boolean;
}

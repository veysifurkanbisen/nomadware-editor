// import "@nomadware/editor";
// //import "../../../packages/editor-wc/src/index";

// const app = document.querySelector("#app")!;

// app.innerHTML = `
//   <h1 style="font-family:system-ui">Nomadware Editor Playground</h1>

//   <nomadware-editor
//     placeholder="Write your travel story…"
//     debounce-ms="300"
//     output="both"
//     value="<p>Hello from <b>Nomadware</b> ✨</p>"
//   ></nomadware-editor>

//   <h3 style="font-family:system-ui">Latest snapshot</h3>
//   <pre id="out" style="padding:12px;border:1px solid rgba(0,0,0,.1);border-radius:12px;overflow:auto"></pre>
// `;

// const el = app.querySelector("nomadware-editor") as HTMLElement;
// const out = app.querySelector("#out") as HTMLPreElement;

// el.addEventListener("content-change", (e: any) => {
//   const safe = {
//     isDirty: e.detail.isDirty,
//     htmlLength: e.detail.content.html?.length ?? 0,
//     jsonKeys: Object.keys(e.detail.content.json ?? {}).length,
//     // Debug için istersen html'nin ilk 500 karakteri:
//     htmlPreview: (e.detail.content.html ?? "").slice(0, 500)
//   };

//   out.textContent = JSON.stringify(safe, null, 2);
// });

// el.addEventListener("save-request", (e: any) => {
//   console.log("SAVE:", e.detail);
//   alert("save-request fired (host handles saving).");
// });

import "@nomadware/editor";


const app = document.querySelector("#app")!;
app.innerHTML = `
  <div style="font-family:system-ui;padding:16px;max-width:900px;margin:0 auto">
    <h1>Nomadware Editor Playground</h1>

    <nomadware-editor
      placeholder="Write your travel story…"
      debounce-ms="800"
      output="both"
      value="<p>Hello ✨</p>"
    ></nomadware-editor>

    <h3>Latest snapshot (safe)</h3>
    <div style="display:flex;gap:12px;flex-wrap:wrap">
      <div style="flex:1;min-width:260px">
        <div style="font-weight:600;margin-bottom:6px">Meta</div>
        <pre id="meta" style="padding:12px;border:1px solid rgba(0,0,0,.12);border-radius:12px;overflow:auto;max-height:240px"></pre>
      </div>
      <div style="flex:1;min-width:260px">
        <div style="font-weight:600;margin-bottom:6px">HTML preview (first 2k chars)</div>
        <pre id="html" style="padding:12px;border:1px solid rgba(0,0,0,.12);border-radius:12px;overflow:auto;max-height:240px"></pre>
      </div>
    </div>
  </div>
`;

const el = app.querySelector("nomadware-editor") as HTMLElement;
const meta = app.querySelector("#meta") as HTMLPreElement;
const html = app.querySelector("#html") as HTMLPreElement;

let rafScheduled = false;
let lastDetail: any = null;

function render() {
  rafScheduled = false;
  const d = lastDetail;
  if (!d) return;

  // JSON'u komple stringify ETME — kilitliyor.
  const json = d.content?.json;
  const safeMeta = {
    isDirty: d.isDirty,
    htmlLength: d.content?.html?.length ?? 0,
    jsonType: typeof json,
    // çok kaba bir "boyut" tahmini
    jsonTopKeys: json && typeof json === "object" ? Object.keys(json).slice(0, 20) : [],
  };

  meta.textContent = JSON.stringify(safeMeta, null, 2);
  html.textContent = (d.content?.html ?? "").slice(0, 2000);
}

el.addEventListener("content-change", (e: any) => {
  lastDetail = e.detail;
  // DOM update'i her event'te değil, rAF ile tek frame'e sıkıştır
  if (!rafScheduled) {
    rafScheduled = true;
    requestAnimationFrame(render);
  }
});

// Şimdilik event listener YOK.
// el.addEventListener("content-change", ...)
// el.addEventListener("save-request", ...)

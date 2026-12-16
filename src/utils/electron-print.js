// ============================================================
// 1) PROCESO PRINCIPAL (main.js) — agrega esto
// ============================================================
const { app, BrowserWindow, ipcMain } = require("electron");
const fs = require("fs");
const os = require("os");
const path = require("path");

// Pon aquí el nombre EXACTO de tu impresora térmica tal como aparece en
// Windows (Configuración > Impresoras). Déjalo vacío para usar la predeterminada.
const PRINTER_NAME = "";

ipcMain.handle("print-ticket", async (_event, html) => {
  // Se guarda en un archivo temporal para evitar el límite de tamaño de los data: URLs
  const tmpFile = path.join(os.tmpdir(), `ticket-${Date.now()}.html`);
  fs.writeFileSync(tmpFile, html, "utf8");

  const win = new BrowserWindow({
    show: false,
    webPreferences: { offscreen: false },
  });

  try {
    await win.loadFile(tmpFile);

    // Esperar a que todas las imágenes (logo) estén cargadas
    await win.webContents.executeJavaScript(`
      Promise.all(
        Array.from(document.images).map((img) =>
          img.complete ? null : new Promise((r) => (img.onload = img.onerror = r))
        )
      )
    `);

    await new Promise((resolve, reject) => {
      win.webContents.print(
        {
          silent: true, // sin diálogo
          printBackground: true,
          deviceName: PRINTER_NAME || undefined,
          margins: { marginType: "none" },
          pageSize: { width: 80000, height: 200000 }, // micrones: 80 mm de ancho
        },
        (success, failureReason) => {
          success ? resolve() : reject(new Error(failureReason));
        }
      );
    });
  } finally {
    win.close();
    fs.unlink(tmpFile, () => {});
  }
});

// ============================================================
// 2) PRELOAD (preload.js) — expone la función al frontend
// ============================================================
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  printTicket: (html) => ipcRenderer.invoke("print-ticket", html),
});

// Nota: si ya tienes un preload.js con otras funciones en electronAPI,
// agrega solo la línea de printTicket dentro de tu exposeInMainWorld existente.
// Y solo deja el require de electron UNA vez por archivo.

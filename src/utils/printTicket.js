const STORE_INFO = {
  name: "YURAY'S NAILS STORE",
  address: "C. 26 x 43 y 45, Yocchenkax, Tekax",
  phone: "Tel: 997 124 2390",
  logoUrl: "/YNS.png",
};

// Ancho del papel de la impresora térmica: 80 o 58
const TICKET_WIDTH_MM = 80;
// Ancho útil del contenido (papel menos márgenes de la impresora)
const TICKET_CONTENT_MM = TICKET_WIDTH_MM === 58 ? 50 : 72;

// --- Carga la imagen y la convierte a dataURL para incrustarla en el HTML ---
function loadImageAsDataURL(url) {
  return new Promise((resolve) => {
    if (!url) return resolve(null);

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);
        resolve(canvas.toDataURL("image/png"));
      } catch (err) {
        console.warn("No se pudo procesar el logo:", err);
        resolve(null);
      }
    };
    img.onerror = () => {
      console.warn("No se encontró el logo en:", url);
      resolve(null);
    };
    img.src = url;
  });
}

function formatDate(dateStr) {
  const d = dateStr ? new Date(dateStr) : new Date();
  return d.toLocaleString("es-MX", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildTicketHTML(sale, logoDataUrl, extra = {}) {
  const items = sale?.details || [];

  const itemsRows = items
    .map((item) => {
      const name = escapeHtml(item.product?.name || "Producto");
      const qty = item.quantity;
      const unitPrice = Number(item.unit_price).toFixed(2);
      const subtotal = Number(item.subtotal).toFixed(2);

      return `
        <tr>
          <td class="item-name">${name}</td>
          <td class="num">${qty} x $${unitPrice}</td>
        </tr>
        <tr>
          <td></td>
          <td class="num item-subtotal">$${subtotal}</td>
        </tr>`;
    })
    .join("");

  const logoHtml = logoDataUrl
    ? `<img class="logo" src="${logoDataUrl}" alt="logo" />`
    : "";

  const changeHtml =
    extra.amountPaid != null
      ? `
        <div class="row"><span>Pagó con:</span><span>$${Number(extra.amountPaid).toFixed(2)}</span></div>
        <div class="row"><span>Cambio:</span><span>$${Number(extra.change ?? 0).toFixed(2)}</span></div>`
      : "";

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<title>Ticket ${escapeHtml(sale?.sale_number || "")}</title>
<style>
  @page {
    size: ${TICKET_WIDTH_MM}mm auto;
    margin: 0;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: ${TICKET_WIDTH_MM}mm;
    font-family: "Courier New", Courier, monospace;
    font-size: 12px;
    color: #000;
    background: #fff;
  }
  .ticket {
    width: ${TICKET_CONTENT_MM}mm;
    margin: 0 auto;
    padding: 4mm 2mm;
    text-align: center;
  }
  .logo { max-width: 20mm; max-height: 20mm; margin-bottom: 2mm; }
  .store-name { font-size: 15px; font-weight: bold; letter-spacing: 1px; }
  .store-info { font-size: 10px; margin-top: 1mm; line-height: 1.4; }
  .separator {
    border-top: 1px dashed #000;
    margin: 3mm 0;
  }
  .row {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    margin: 0.5mm 0;
    text-align: left;
  }
  .sale-meta { font-size: 11px; text-align: left; margin-bottom: 1mm; }
  table { width: 100%; border-collapse: collapse; }
  .item-name { text-align: left; font-size: 11px; word-break: break-word; }
  .num { text-align: right; font-size: 11px; white-space: nowrap; }
  .item-subtotal { font-weight: bold; }
  .total-row {
    display: flex;
    justify-content: space-between;
    font-size: 14px;
    font-weight: bold;
    margin-top: 2mm;
  }
  .footer { margin-top: 4mm; font-size: 11px; }
  .footer .thanks { font-size: 12px; font-weight: bold; }
</style>
</head>
<body>
  <div class="ticket">
    ${logoHtml}
    <div class="store-name">${escapeHtml(STORE_INFO.name)}</div>
    <div class="store-info">
      ${escapeHtml(STORE_INFO.address)}<br/>
      ${escapeHtml(STORE_INFO.phone)}
    </div>

    <div class="separator"></div>

    <div class="sale-meta">
      Folio: ${escapeHtml(sale?.sale_number || "-")}<br/>
      Fecha: ${formatDate(sale?.createdAt)}<br/>
      ${sale?.creatorName ? `Atendió: ${escapeHtml(sale.creatorName)}<br/>` : ""}
    </div>

    <div class="separator"></div>

    <table>
      <tbody>
        ${itemsRows || '<tr><td class="item-name">Sin productos</td></tr>'}
      </tbody>
    </table>

    <div class="separator"></div>

    ${changeHtml}

    <div class="total-row">
      <span>TOTAL:</span>
      <span>$${Number(sale?.total ?? 0).toFixed(2)}</span>
    </div>

    <div class="separator"></div>

    <div class="footer">
      <div class="thanks">¡Gracias por su compra!</div>
      <div>Vuelva pronto</div>
    </div>
  </div>
</body>
</html>`;
}

// Imprime el ticket. En la app de escritorio (Electron) usa IPC con una
// ventana oculta; en el navegador usa un iframe oculto como fallback.
export async function printSaleTicket(sale, extra = {}) {
  const logoDataUrl = await loadImageAsDataURL(STORE_INFO.logoUrl);
  const html = buildTicketHTML(sale, logoDataUrl, extra);

  if (window.electronAPI?.printTicket) {
    return window.electronAPI.printTicket(html);
  }

  return new Promise((resolve, reject) => {
    const iframe = document.createElement("iframe");
    iframe.style.cssText =
      "position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;";

    let printed = false;
    let finished = false;

    const cleanup = () => {
      if (finished) return;
      finished = true;
      iframe.remove();
      resolve();
    };

    iframe.onload = async () => {
      // El onload puede dispararse más de una vez: solo imprimimos la primera
      if (printed) return;
      printed = true;

      try {
        const win = iframe.contentWindow;

        // Esperar a que el logo termine de cargar
        await Promise.all(
          Array.from(win.document.images).map((img) =>
            img.complete
              ? Promise.resolve()
              : new Promise((r) => {
                  img.onload = img.onerror = r;
                }),
          ),
        );

        win.onafterprint = cleanup;
        win.focus();
        win.print();

        // Respaldo por si afterprint no se dispara
        setTimeout(cleanup, 60_000);
      } catch (err) {
        finished = true;
        iframe.remove();
        reject(err);
      }
    };

    iframe.onerror = () => {
      finished = true;
      iframe.remove();
      reject(new Error("No se pudo cargar el ticket para imprimir"));
    };

    // IMPORTANTE: asignar srcdoc ANTES de agregar el iframe al DOM,
    // así no se dispara el onload del "about:blank" (la ventana en blanco).
    iframe.srcdoc = html;
    document.body.appendChild(iframe);
  });
}

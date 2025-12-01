// Vänta tills Miro-SDK är redo
miro.onReady(() => {
  // När man klickar på app-ikonen i Miro
  miro.board.ui.on("icon:click", async () => {
    await createUpptimelyMaster();
  });
});

// ------------------ Huvudfunktionen ------------------

async function createUpptimelyMaster() {
  const FRAME_WIDTH = 1920;
  const FRAME_HEIGHT = 1080;

  // Hjälpare: placera saker inne i frame
  function insideFrame(frame, offsetX, offsetY) {
    return {
      x: frame.x - frame.width / 2 + offsetX,
      y: frame.y - frame.height / 2 + offsetY,
    };
  }

  // ===== FRAME 1: PIPELINE + PARKING LOT =====
  const frame1 = await miro.board.createFrame({
    title: "Upptimely Pipeline & Parking Lot",
    x: 0,
    y: 0,
    width: FRAME_WIDTH,
    height: FRAME_HEIGHT,
    style: { fillColor: "#FFFFFF" },
  });

  // Titel
  {
    const pos = insideFrame(frame1, 80, 100);
    await miro.board.createText({
      content: "Client Journey / Sales Funnel",
      x: pos.x,
      y: pos.y,
      width: 600,
      style: {
        fontSize: 48,
        textAlign: "l",
        color: "#008C7F",
        bold: true,
      },
    });
  }

  // Legend vänster
  const legendItems = [
    { label: "Veterinarians", color: "#7EDC8D" },
    { label: "Hospitals", color: "#79D6E8" },
    { label: "Dentists", color: "#A49BFF" },
    { label: "Laboratories", color: "#C9F07A" },
    { label: "Clinics", color: "#FFE38A" },
  ];

  for (let i = 0; i < legendItems.length; i++) {
    const item = legendItems[i];
    const boxPos = insideFrame(frame1, 80, 200 + i * 80);
    const textPos = insideFrame(frame1, 140, 200 + i * 80);

    await miro.board.createShape({
      x: boxPos.x,
      y: boxPos.y,
      width: 40,
      height: 40,
      content: "",
      shape: "round_rectangle",
      style: {
        fillColor: item.color,
        borderColor: item.color,
      },
    });

    await miro.board.createText({
      content: item.label,
      x: textPos.x,
      y: textPos.y,
      width: 250,
      style: {
        fontSize: 24,
        textAlign: "l",
        color: "#555555",
      },
    });
  }

  // Pipeline-kolumner
  const columns = ["Prospects", "Conversation", "Proposal", "Delivered"];
  const colWidth = 260;
  const colHeight = 600;
  const colStartX = 450;
  const colY = 230;

  for (let i = 0; i < columns.length; i++) {
    const title = columns[i];
    const rectPos = insideFrame(
      frame1,
      colStartX + i * (colWidth + 40),
      colY
    );
    const titlePos = insideFrame(
      frame1,
      colStartX + i * (colWidth + 40),
      colY - 60
    );

    // Kolumn-titel
    await miro.board.createText({
      content: title,
      x: titlePos.x + colWidth / 2,
      y: titlePos.y,
      width: colWidth,
      style: {
        fontSize: 28,
        textAlign: "l",
        color: "#555555",
        bold: true,
      },
    });

    // Kolumn-ram
    await miro.board.createShape({
      x: rectPos.x,
      y: rectPos.y + colHeight / 2,
      width: colWidth,
      height: colHeight,
      shape: "rectangle",
      style: {
        fillColor: "transparent",
        borderColor: "#DDDDDD",
      },
    });

    // Sticky notes (3x4)
    const stickyRows = 4;
    const stickyCols = 3;
    const stickyW = 80;
    const stickyH = 80;
    const stickyGapX = 10;
    const stickyGapY = 10;

    const startX =
      rectPos.x - colWidth / 2 + stickyW / 2 + 15;
    const startY = rectPos.y + stickyH / 2 - 40;

    for (let r = 0; r < stickyRows; r++) {
      for (let c = 0; c < stickyCols; c++) {
        await miro.board.createStickyNote({
          x: startX + c * (stickyW + stickyGapX),
          y: startY + r * (stickyH + stickyGapY),
          shape: "square",
          style: { fillColor: "light_yellow" },
          content: "",
        });
      }
    }
  }

  // Parking lot längst ner
  {
    const labelPos = insideFrame(
      frame1,
      80,
      FRAME_HEIGHT - 200
    );
    const rectPos = insideFrame(
      frame1,
      FRAME_WIDTH / 2,
      FRAME_HEIGHT - 130
    );

    await miro.board.createText({
      content: "Parking Lot – Leads with no movement / parked",
      x: labelPos.x,
      y: labelPos.y,
      width: 700,
      style: {
        fontSize: 24,
        textAlign: "l",
        color: "#777777",
        italic: true,
      },
    });

    await miro.board.createShape({
      x: rectPos.x,
      y: rectPos.y,
      width: FRAME_WIDTH - 160,
      height: 120,
      shape: "round_rectangle",
      style: {
        fillColor: "#F7F7F7",
        borderColor: "#DDDDDD",
      },
    });
  }

  console.log("✅ Upptimely Frame 1 created.");
}

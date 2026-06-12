const elements = {
    text:           document.getElementById("text"),
    qrContainer:    document.getElementById("qrcode"),
    qrPlaceholder:  document.getElementById("qrPlaceholder"),
    foreground:     document.getElementById("foreground"),
    background:     document.getElementById("background"),
    fgPreview:      document.getElementById("fgPreview"),
    bgPreview:      document.getElementById("bgPreview"),
    downloadButton: document.getElementById("downloadBtn")
};

const QR_CONFIG = {
    width: 240,
    height: 240
};

elements.foreground.addEventListener("input", () => {
    elements.fgPreview.style.background = elements.foreground.value;
});

elements.background.addEventListener("input", () => {
    elements.bgPreview.style.background = elements.background.value;
});

const createQRCode = ({ text, foreground, background }) => {
    // Remove only the canvas/img, keep placeholder markup available
    const existing = elements.qrContainer.querySelector("canvas, img");
    if (existing) existing.remove();

    return new QRCode(elements.qrContainer, {
        text,
        ...QR_CONFIG,
        colorDark:  foreground,
        colorLight: background
    });
};

const generateQR = () => {
    const text = elements.text.value.trim();

    if (!text) {
        elements.text.focus();
        elements.text.style.borderColor = "rgba(239,68,68,0.65)";
        elements.text.style.boxShadow   = "0 0 0 3px rgba(239,68,68,0.18)";
        setTimeout(() => {
            elements.text.style.borderColor = "";
            elements.text.style.boxShadow   = "";
        }, 1800);
        return;
    }

    if (elements.qrPlaceholder) {
        elements.qrPlaceholder.style.display = "none";
    }

    createQRCode({
        text,
        foreground: elements.foreground.value,
        background: elements.background.value
    });

    elements.downloadButton.style.display = "flex";
};

const downloadQR = () => {
    const canvas = elements.qrContainer.querySelector("canvas");
    const image  = elements.qrContainer.querySelector("img");

    const link = document.createElement("a");

    if (canvas) {
        link.href     = canvas.toDataURL("image/png");
        link.download = "qrcode.png";
    } else if (image) {
        link.href     = image.src;
        link.download = "qrcode.png";
    } else {
        return;
    }

    link.click();
};

document.getElementById("generateBtn").addEventListener("click", generateQR);
document.getElementById("downloadBtn").addEventListener("click", downloadQR);

elements.text.addEventListener("keydown", (e) => {
    if (e.key === "Enter") generateQR();
});
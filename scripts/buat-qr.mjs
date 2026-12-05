// Membuat qr-demo.png yang mengarah ke Mode Demo.
// Pemakaian: npm run qr -- https://domain-anda.vercel.app
import QRCode from "qrcode";

const dasar = (process.argv[2] ?? "https://droughtlink-petani.vercel.app").replace(/\/+$/, "");
const url = `${dasar}/?demo=1`;

await QRCode.toFile("qr-demo.png", url, {
  width: 1024,
  margin: 2,
  errorCorrectionLevel: "M",
  color: { dark: "#1B365D", light: "#FFFFFF" },
});
console.log(`qr-demo.png dibuat untuk ${url}`);

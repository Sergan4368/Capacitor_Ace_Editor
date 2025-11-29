const QRCode = require('qrcode');

const ip = '192.168.0.101';   // IP ПК
const port = 3000;            // BrowserSync порт

// const liveReloadURL = `http://${ip}:${port}`;
const liveReloadURL = `http://${ip}:${port}`;

// Deeplink для Capacitor
const deeplink = `capacitor://connect?server=${encodeURIComponent(liveReloadURL)}`;

QRCode.toString(deeplink, { type: 'terminal', small: true, margin: 1 }, (err, qr) => {
    if (err) throw err;
    console.log('\n📱 Отсканируй QR-код с телефона, чтобы подключить приложение:');
    console.log(qr);
    console.log(`\n🔗 Deeplink: ${deeplink}`);
    console.log(`🌍 Сервер: ${liveReloadURL}\n`);
});

console.log('🚀 Приложение будет использовать этот сервер для live reload при сканировании QR-кода.');
console.log('⚠️ Если не сканировать QR — приложение работает автономно из dist/');

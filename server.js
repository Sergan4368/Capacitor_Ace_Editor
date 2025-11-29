const express = require("express");
const fs = require("fs");
const path = require("path");
const bodyParser = require("body-parser");
const cors = require("cors");
const app = express();
const PORT = 3001; // отдельный порт для API

app.use(cors());
app.use(bodyParser.json({ limit: "20mb" })); // JSON до 10 MB
app.use(bodyParser.urlencoded({ limit: "20mb", extended: true }));


// Папка, где будем хранить файлы
const filesDir = path.join(__dirname, "files");
// Проверим, есть ли папка
if (!fs.existsSync(filesDir)) {
    fs.mkdirSync(filesDir);
}
// 📂 Получить список файлов
app.get("/files", (req, res) => {
    const files = fs.readdirSync(filesDir);
    res.json(files);
});
// 📝 Создать или перезаписать файл
app.post("/files", (req, res) => {
    const { fileName, content } = req.body;
    if (!fileName) return res.status(400).json({ error: "Нет имени файла" });
    fs.writeFileSync(path.join(filesDir, fileName), content || "");
    res.json({ success: true, message: `Файл ${fileName} сохранён` });
});
// 📖 Прочитать содержимое файла
app.get("/files/:name", (req, res) => {
    const fileName = req.params.name;
    console.log("req.params.name =", fileName);
    const files = fs.readdirSync(filesDir);
    console.log("Содержимое папки:", files);
    const filePath = path.join(filesDir, fileName);
    console.log("filePath =", filePath);
    if (fs.existsSync(filePath)) {
        const content = fs.readFileSync(filePath, "utf8");
        console.log("Файл найден, содержимое:", content);
        res.json({ success: true, content });
    } else {
        console.log("Файл не найден!");
        res.status(404).json({ error: "Файл не найден" });
    }
});
// ❌ Удалить файл
app.delete("/files/:name", (req, res) => {
    const filePath = path.join(filesDir, req.params.name);
    if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        res.json({ success: true, message: "Файл удалён" });
    } else {
        res.status(404).json({ error: "Файл не найден" });
    }
});
app.listen(PORT, () => {
    console.log(`🚀 Сервер запущен: http://localhost:${PORT}`);
});

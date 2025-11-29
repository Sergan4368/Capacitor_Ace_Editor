import fs from 'fs';
import path from 'path';
import imagemin from 'imagemin';
import imageminMozjpeg from 'imagemin-mozjpeg';
import imageminPngquant from 'imagemin-pngquant';
import imageminSvgo from 'imagemin-svgo';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
//const baseDir = path.join(__dirname, 'android/app/src/main/res');
 const baseDir = path.join(__dirname, 'src/img');

 //Рекурсивно находит все файлы с нужными расширениями
function getAllImages(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach((file) => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat.isDirectory()) {
            results = results.concat(getAllImages(filePath)); // Рекурсивный обход
        } else if (/\.(png|jpe?g|svg)$/i.test(filePath)) {   // Добавляем SVG
            results.push(filePath);
        }
    });
    return results;
}

 // Основная функция сжатия изображений
async function compressImages() {
    const files = getAllImages(baseDir);
    console.log(`🔍 Найдено ${files.length} изображений`);
    for (const file of files) {
        try {
            const buffer = fs.readFileSync(file);
            // Определяем формат файла
            const ext = path.extname(file).toLowerCase();
            // Настройки плагинов в зависимости от формата
            let plugins = [];
            if (ext === '.jpg' || ext === '.jpeg') {
                plugins = [imageminMozjpeg({ quality: 70 })];
            } 
            else if (ext === '.png') {
                plugins = [imageminPngquant({ quality: [0.6, 0.8] })];
            } 
            else if (ext === '.svg') {
                plugins = [
                   imageminSvgo({
                       plugins: [
                           {
                               name: 'preset-default',
                               params: {
                                   overrides: {
                                       // Отключаем удаление viewBox (иначе SVG может сломаться при масштабировании)
                                       removeViewBox: false,
                                       // Включаем оптимизацию ID
                                       cleanupIds: true,
                                   },
                               },
                           },
                           'removeMetadata',
                           'convertStyleToAttrs',
                           'removeDimensions',
                       ],
                   })
               ];
            }
            // Сжатие файла
            const optimized = await imagemin.buffer(buffer, { plugins });
            // Перезапись файла
            fs.writeFileSync(file, optimized);
            console.log(`✅ Сжато: ${file}`);
        } 
        catch (err) {
            console.error(`❌ Ошибка с файлом ${file}:`, err.message);
        }
    }
    console.log('🎉 Сжатие завершено!');
}
compressImages();

//import './less/style.less';
import './css/font-awesome.min.css';
import './css/style.css';
import ace from 'ace-builds/src-noconflict/ace';
import 'ace-builds/src-noconflict/ext-emmet';
//import 'ace-builds/src-noconflict/theme-cobalt';
//import 'ace-builds/src-noconflict/mode-html';
const emmet = require('emmet-core/emmet');
import 'ace-builds/src-noconflict/ext-language_tools';  // Поддержка автозаполнений и сниппетов
import { Keyboard } from '@capacitor/keyboard';//показ/скрытие клавиатуры
import { Clipboard } from '@capacitor/clipboard'; //работа с буфером обмена
const App = Capacitor.Plugins.App;
import { js as beautifyJs, html as beautifyHtml, css as beautifyCss } from 'js-beautify';
let Range = ace.require('ace/range').Range;
let snippetManager = ace.require("ace/snippets").snippetManager;
import { SplashScreen } from '@capacitor/splash-screen';
import { CapacitorZip } from '@capgo/capacitor-zip';
// let { SendIntent } = Plugins;
// import 'ace-builds/src-noconflict/ext-statusbar';
// const StatusBar = ace.require('ace/ext/statusbar').StatusBar;














// // Загрузить данные при запуске приложения
// function loadTabsFromStorage() {
//     const savedTabs = JSON.parse(localStorage.getItem('savedTabs')) || [];
    
//     savedTabs.forEach(function(tabData) {
//         // Восстановление вкладок и редакторов
//         const editor = createEditor(tabData.fileName);
//         // Устанавливаем путь файла в атрибут data-file-path
       
//         // Найдите соответствующий редактор по его id
//         let ed = document.querySelector(`[data-editor-id="${tabData.id}"]`);
//            ed.setAttribute('data-file-path', tabData.filePath);
//         if (ed) {
//             // Загрузите содержимое файла в соответствующий редактор
//             loadFileContent(tabData.filePath, editor);
//         }
//     });
// }














const themes = {
  monokai: () => import('ace-builds/src-noconflict/theme-monokai'),   
  oceanic: () => import('ace-builds/src-noconflict/theme-oceanic'), 
  cobalt: () => import('ace-builds/src-noconflict/theme-cobalt'),
  cloud_editor_dark: () => import('ace-builds/src-noconflict/theme-cloud_editor_dark'),
  chrome: () => import('ace-builds/src-noconflict/theme-chrome'), 
  terminal: () => import('ace-builds/src-noconflict/theme-terminal'),
  sqlserver: () => import('ace-builds/src-noconflict/theme-sqlserver'),
  tomorrow_night: () => import('ace-builds/src-noconflict/theme-tomorrow_night'),  
  tomorrow_night_blue: () => import('ace-builds/src-noconflict/theme-tomorrow_night_blue'),
  vibrant_ink: () => import('ace-builds/src-noconflict/theme-vibrant_ink')
};








document.addEventListener('DOMContentLoaded', function() {
    let tabButton = document.querySelector('.tabButton');
    let prevStep = document.querySelector('.prevStep');
    let nextStep = document.querySelector('.nextStep');
    let leftButton = document.querySelector('.left');
    let rightButton = document.querySelector('.right');
    let upButton = document.querySelector('.up');
    let downButton = document.querySelector('.down');
    let signsBlock = document.querySelector('.signsBlock');
    let mainMenuBlockFirst = document.querySelector('.mainMenuBlockFirst'); 
    let mainMenuBlockTwo = document.querySelector('.mainMenuBlockTwo');
    let menu = document.querySelector('.menu');
    let settings = document.querySelector('.settings');
    let tittle = document.querySelectorAll('.tittle');
    let back = document.querySelector('.back');
    let numberInput = document.querySelector('.numberInput');
   // let consoleTextarea = document.getElementById('consoleOutput');
    let consoleBlock = document.querySelector('.consoleBlock');
    let consoleBlockChild = document.querySelector('.consoleBlockChild');
    let clozeConsole = document.querySelector('.consoleBlock .fa-eraser');
    let choiceTems = document.querySelectorAll('.divTems');
    let dopButtons = document.querySelector('.dopButtons');
    let bottomMenu = document.querySelector('.bottomMenu');
    let st = document.querySelector('.st');
    let customMenu  = document.querySelector('.customMenu');
    let pencilButton = document.querySelector('.pencilButton');
    let pencilMenu = document.querySelector('.pencilMenu');
    let customMenuCopy = document.querySelector('.customMenuCopy');
    let customMenuCut  = document.querySelector('.customMenuCut');
    let customMenuPaste = document.querySelector('.customMenuPaste');
    let customMenuSelectAll = document.querySelector('.customMenuSelectAll');
    let customMenuCode = document.querySelector('.customMenuCode');
    let zaverBlock = document.querySelector('.zaverBlock');
    let inputRazv = document.querySelector('.inputRazv');
    let zaver = document.querySelector('.zaver');   
    let rangeSliderTabs = document.querySelector('.rangeSliderTabs');
    let changeTabsSpan = document.querySelector('.changeTabsSpan');
    let helpBlock = document.querySelector('.helpBlock');
    let searchBlock = document.querySelector('.searchBlock');
    let searchInput = document.querySelector('.searchInput');
    let windowError = document.querySelector('.windowError');
    let windowErrorP = document.querySelector('.windowErrorP');
    let clozeZaver = document.querySelector('.clozeZaver');
    let createSnipetHints = document.querySelector('.createSnipetHints');
    let createSnipet = document.querySelector('.createSnipet');
    let listSnippets = document.querySelector('.listSnippets');
    let snipetList = document.querySelector('.snipetList');
    let selectBlockContainer = document.querySelector('.selectBlockContainer');
    let selectBlockFirst = document.querySelector('.selectBlockFirst');
    let removeSnippet = document.querySelector('.removeSnippet');
    let rewriteSnipetButton = document.querySelector('.rewriteSnipetButton');
    let toolsComtainer = document.querySelector('.toolsComtainer');
    let iframeBlock = document.querySelector('.iframe-block');
    let iframe = document.getElementById("previewFrame");
    let container = document.querySelector('.container');
    let consoleButton = document.querySelector('.consoleButton');
    let backBrowser = document.querySelector('.backBrowser');
    let preprosContainer = document.querySelector('.preprosContainer');
    let campilLessTooltip = document.querySelector('.campilLessTooltip');
    let campilLessTooltipChild = document.querySelector('.campilLessTooltip p');
    let choiceBlockFirst = document.querySelector('.choiceBlockFirst');
    let choiceBlock = document.querySelector('.choiceBlock');
    let tabs = document.querySelector('.tabs');
    let selectFolderContainer = document.querySelector('.selectFolderContainer');
    let selectFolderBlock = document.querySelector('.selectFolderBlock');
    let selectFolderIn = document.querySelector('.selectFolderIn');
    let containerForEditor = document.querySelector('.containerForEditor');
    let openMenuSidabare = document.querySelector('.openMenuSidabare');
    let menuSidabare = document.querySelector('.menuSidabare');
    let cutContainer = document.querySelector('.cutContainer');
    let arrSnippet = [];
    let customSuggestions = [];
    let fileName = false;
    let snip = false;
    let completersPerem = false;
    let formatFile = false;
    let choiceSnipHints = false;
    let campilTemeout;
    let perem = arrSnippet;
    //переменные для пк и сохранения пути в сохрарённому файлу
    let fileHandle;
    let dirHandle;
    let fileNamePrav = false;
    let createFileButton = document.querySelector('.createFileButton');
    let openFileButton = document.querySelector('.openFileButton');
    let saveButton = document.querySelector('.saveButton'); // Одна кнопка Save в HTML
    let listDirectoriSidabareMenu = document.querySelector('.listDirectoriSidabareMenu');
    let text;
    let povt = false;
    let arrEditors = [];
    let activeEditor = null;
    let createSnipetFlag = false;
    let activeTab;
    let renameFile = false;
    let openFromEditor = false;
    let platform = "unknown";
    let focusForButton;
    let sidebarFlag = true;
    let fileNameInput = document.querySelector('.fileName');
    let selectDirectoryButton = document.querySelector('.selectDirectoryButton');
    let goBackButton = document.querySelector('.goBackButton');
    let fileList = document.querySelector('.fileList');
    let currentDirectoryDisplay = document.querySelector('.currentDirectory');
    let listContainer = document.querySelector('.listContainer');
    let windowSms = document.querySelector('.windowSms');
    let windowP = document.querySelector('.windowP');
    let exit = document.querySelector('.exit');
    let folderButton  = document.querySelector('.folderButton ');
    let fileBLockManager = document.querySelector('.fileBLockManager');
    let currentDirectory = null;
    let directoryStack = [];
    let creatingFile = false; // Добавлено для состояния создания файла
    let lastClosedDirectory = null; // Переменная для хранения последней закрытой директории
    let MAX_FILE_SIZE = 7 * 1024 * 1024; // 10MB - максимальный размер файла для текстового содержимого
    let pathDIr;
    let editorText;
    let gavEditor;
    let rootDirectory;
    let activeLiArr = [];
    let activeLiFlag = false;
    
    if (/Android/i.test(navigator.userAgent))platform = "android";
    else if (/Windows/i.test(navigator.userAgent)) platform = "windows";



     if (platform === 'android') {
          rootDirectory = cordova.file.externalRootDirectory;
          Keyboard.addListener('keyboardWillShow', info => {
            focusForButton  = true;
          });     
          Keyboard.addListener('keyboardWillHide', info => {
            focusForButton = false;
          });
              //АППАРАТНАЯ КНОПКА НАЗАД
          App.addListener('backButton', ({ canGoBack }) => {
              if (listContainer.style.display === 'block') {
                  if (directoryStack.length > 1) {
                      goBack(); // Возврат на уровень вверх
                  }
                   else {
                      listContainer.style.display = 'none';
                      directoryStack = [];
                      lastClosedDirectory = currentDirectory;
                  }
              } 
              else {
                  // Если файловый менеджер закрыт — выходим из приложения
                  saveLocalStorage();
                  App.exitApp();
              }
          });
     }


       // document.addEventListener('deviceready', function() {
       // // это /storage/emulated/0/
       //   // let splash = document.querySelector('.splashWindow');
       //   //  splash.style.display = 'flex';
       //   // setTimeout(() => {
       //   //   // if (splash) splash.classList.add('hide');
       //   //   splash.style.display = 'none';
       //   // }, 3000); // скрыть через 1.5 секунды
       //  // В вашем компоненте или сервисе
       // })



























const fileModes = {
     js: "javascript",
     html: "html",
     css: "css",
     less:"less",
     php: "php",
     py: "python",
     sass:"sass",
     scss:"scss",
     cs: "csharp",
     coffee:"coffee",
     jade:"jade",
     json:"json",
     java:"java",
     lua:"lua",
     pl:"perl",
     pas:"pascal",
      rb:"ruby",
      rs:"rust",           
      slim:"slim",
      svg:"svg",
      styl:"stylus",
      swift:"swift",
      ts:"typescript",
      tsx:"tsx",
      jsx:"jsx",
      yaml:"yaml",
      cpp:"c_cpp",
      go:"golang",
      kt:"kotlin",
      dart:"dart",
      scala:"scala",
      f:"fortan",
      m:"objective",
     vb:"vbscript",
     mlx:"matlab",
     hs:"haskell",
     r:"r",
     sql:"sql"
  }

// Функция генерирует случайную строку длиной 10 символов из букв и цыфр(в любом регистре)
function generateRandomMixedString(){
   let letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
   let digits = '0123456789_';
   let result ='';
  // Всегда начинаем с буквы
  result += letters.charAt(Math.floor(Math.random() * letters.length));
  // Добавляем ещё 9 случайных символов (буквы или цифры)
  for (let i = 0; i < 6; i++) {
    if (Math.random() < 0.5) result += letters.charAt(Math.floor(Math.random() * letters.length));
    else result += digits.charAt(Math.floor(Math.random() * digits.length));
  }
    // Проверяем регуляркой, что строка состоит только из букв и цифр
   if(arrEditors.length > 0){
      for (const item of arrEditors){
        if(item.firstName === result) return generateRandomMixedString();
        else if(item.firstName !== result) return result
     }
   }
   else if(arrEditors.length == 0) return result
}

   



    let timeoutClear;
    let ctrlActive = false;
    let multiCurs = false;
    let shiftActive = false;
    let altActive = false; 
    let curSave = 0;
    let fileNoName;
    let numberCopyTab = [];
    let focusedElement = document.activeElement;  //Элемент фокуса


function nonameFileFunction(){
   numberCopyTab = [];
   let missingNumbers = [];
   let rezult = false;
   let dotIndex;
   let dataSave = false;
   let between;
    fileNoName = 'noname.html';
    let maxCurrent = -Infinity;
    let curSave1 = 0;

  forEachChild( (child, index) => { 
       if(child.classList.contains('active')) {
           child.classList.remove('active');
       }
       if (child.children[0].innerText === fileNoName) rezult = child.children[0].innerText;
     });  
     for (const item of arrEditors) {
           between = item.current
           if (between > maxCurrent) maxCurrent = between;
            numberCopyTab.push(between);
     }
    let currentSet = new Set(numberCopyTab);
    // Проверяем все числа в диапазоне
    for (let i = 1; i <= maxCurrent; i++) {
        if (!currentSet.has(i)) {
            missingNumbers.push(i);
        }
    }
    if(rezult){
       // Проверяем, есть ли вообще точка в названии
      dotIndex =  rezult.lastIndexOf('.');
       if (dotIndex !== -1) {
           // Всё, что ДО точки — это имя файла
           let nameWithoutExt =   fileNoName.substring(0, dotIndex);
           // Всё, что ПОСЛЕ точки — это расширение
           let extension =   fileNoName.substring(dotIndex);
          if(maxCurrent !=  -Infinity && missingNumbers.length == 0) curSave = maxCurrent + 1;
          if(maxCurrent !=  -Infinity && missingNumbers.length > 0) curSave = missingNumbers[curSave1];
          fileNoName = 'noname' + `(${curSave})` + extension;
      } 
    }
   let generateString = generateRandomMixedString();
   let editorDiv = document.createElement('div');
   editorDiv.id = generateString;
   editorDiv.classList.add('editorClassAll');
   containerForEditor.appendChild(editorDiv);
   editorDiv.dataset.save = dataSave;
   let editor = ace.edit(editorDiv.id);
   createTabFunction(fileNoName,generateString)
   editorInit(fileNoName, editor);
   localStorageGetFunction(editor);
   activeEditor = editor;
   editor.focus();
   savedFileInfo = {
     name: fileNoName,
     firstName:generateString,
     editor:editor,
     handle: '',
     dirHandle:'',      // дескриптор файла (ключ для повторного открытия)     
     lastModified:'', //последнее изменение файла на диске
     current:curSave
   };
   arrEditors.push(savedFileInfo);
   addButtonFunction(activeEditor);
   editor.renderer.setScrollMargin(75, 20, 0, 0);
   focusedElement = document.activeElement;
   selectionEditor();




function handleTagInsert(delta) {
    // Проверяем, что это вставка символа (а не удаление)
    if (delta.action !== "insert" || !delta.lines || delta.lines.length !== 1) return;
    let inserted = delta.lines[0]; // вставленный символ
    let row = delta.start.row;
    let col = delta.start.column; // позиция курсора до вставки
    let line = editor.session.getLine(row);
    // Берём максимум 3 символа слева от курсора
    let startCheck = Math.max(0, col - 3);
    let leftChars = line.substring(startCheck, col) + inserted;
    // Проверяем опасные комбинации
    let replaceStart = null;
    let replaceText = "<></>";
    let cursorOffset = 2; // куда поставить курсор после замены
    if (leftChars.endsWith("<</")) {
        replaceStart = col - 1; // '<<' начинается на col-2
    } 
    else if (leftChars.endsWith("></")) {
        editor.setOption("foldStyle", "manual"); // запретить автоматическое
        setTimeout(function(){ editor.setOption("foldStyle", "markbegin");}, 5000)
    }
    if (replaceStart !== null) {
        // 🔹 Временно отключаем обработчик, чтобы избежать зацикливания
        editor.getSession().off("change", handleTagInsert);
        // 🔹 Делаем безопасную замену
        editor.session.replace({
            start: { row: row, column: replaceStart },
            end: { row: row, column: replaceStart + (col - replaceStart + inserted.length) }
        }, replaceText);
        editor.clearSelection();
       // 🔹 Перемещаем курсор между тегами
        setTimeout(() => {
            editor.moveCursorTo(row, replaceStart + cursorOffset); // ставим между тегами <|></>
            editor.getSession().on("change", handleTagInsert);
        }, 0);
    }
}
// Подключаем обработчик
editor.getSession().on("change", handleTagInsert);
}






 

async function editorInit(fileNameBezT, editorNew) {
   let modeName;
  let lastDotIndex = fileNameBezT.lastIndexOf('.');
  let ext;
  if (lastDotIndex !== -1) {
    ext = fileNameBezT.slice(lastDotIndex + 1).toLowerCase();
  }
   modeName = fileModes[ext];
   if(modeName == 'html'){
      document.querySelector('.customMenuCode').style.display = 'flex';
      document.querySelector('.wrapCode').style.display = 'flex';
   }
   else{
      document.querySelector('.customMenuCode').style.display = 'flex';
      document.querySelector('.wrapCode').style.display = 'none';
   }
  try {
    // ждём загрузку режима
   if(modeName){
     await import(`ace-builds/src-noconflict/mode-${modeName}.js`);
     editorNew.session.setMode("ace/mode/" + modeName);
   }
    
    console.log("Режим установлен:", modeName);
  } 
  catch(err){}

  // остальные настройки
  editorNew.setOptions({
    useWorker: false,
    enableSnippets: true,
    enableEmmet: true,
    enableBasicAutocompletion: true,
    enableMultiselect: true,
    enableBlockSelect: true,
    enableLiveAutocompletion: true,
    displayIndentGuides: true,
    scrollPastEnd: 0.2,
    highlightGutterLine: true,   //нужно возобновить
    showFoldWidgets: true,
    fadeFoldWidgets: false,
    animatedScroll: true,
    autoScrollEditorIntoView: true,
    enableAutoIndent: true,
    useSoftTabs:true,
    foldStyle: 'markbegin'
  });

  // пример пользовательской команды
    editorNew.renderer.setScrollMargin(35, 20, 0, 0);
    editorNew.commands.addCommand({
      name: "insertCurlyBrace1",
      bindKey: { win: "{", mac: "{" },
      exec: function (editorNew) {
        editorNew.insert("{}");
        const pos = editorNew.getCursorPosition();
        editorNew.moveCursorTo(pos.row, pos.column - 1);
      },
      readOnly: false
    });    
    editorNew.commands.addCommand({
      name: "insertCurlyBrace2",
      bindKey: { win: "(", mac: "(" },
      exec: function (editorNew) {
        editorNew.insert("()");
        const pos = editorNew.getCursorPosition();
        editorNew.moveCursorTo(pos.row, pos.column - 1);
      },
      readOnly: false
    });    
    editorNew.commands.addCommand({
      name: "insertCurlyBrace3",
      bindKey: { win: "[", mac: "[" },
      exec: function (editorNew) {
        editorNew.insert("[]");
        const pos = editorNew.getCursorPosition();
        editorNew.moveCursorTo(pos.row, pos.column - 1);
      },
      readOnly: false
    });
}














 //ВУНКЦИЯ ПРОВЕРКИ localStorage
async function localStorageGetFunction(editorNew){
//Проверка тем в хранилищи
   if (!localStorage.getItem('thems')) {
       loadAceTheme('cobalt', editorNew); 
          for(let i = 0; i < choiceTems.length; i++){
              if(choiceTems[i].getAttribute('data-them') == 'cobalt'){
                  choiceTems[i].classList.add('active');
                  break
                }
          }
   } 
   else {
       let storThems = localStorage.getItem('thems');
       loadAceTheme(storThems, editorNew);
         // console.log(`Загружена тема: ${storThems}`);
         for(let i = 0; i < choiceTems.length; i++){
           if( choiceTems[i].getAttribute('data-them') == `${storThems}`)
             choiceTems[i].classList.add('active')
           }
   }
   //  Запоминание размерашрифта
   if(localStorage.getItem('size')){
       let sizeStorage = parseInt(localStorage.getItem('size'))
      editorNew.setFontSize(sizeStorage)
      numberInput.value = sizeStorage
   } 
   else  editorNew.setFontSize(parseInt(numberInput.value))
   //Установка величина табов
   if(localStorage.getItem('sizeTabs')){
        let sizeTabsLocal = parseInt(localStorage.getItem('sizeTabs'))
        editorNew.session.setTabSize(sizeTabsLocal);
        changeTabsSpan.innerText = sizeTabsLocal;
        rangeSliderTabs.value = sizeTabsLocal;
   }
   else {
    editorNew.session.setTabSize( parseInt(rangeSliderTabs.value));
    editorNew.setOption("tabSize",  parseInt(rangeSliderTabs.value));
   }
};
// Функция для динамической загрузки темы
async function loadAceTheme(thems, editorNew = '') {
   if (!themes[thems]) return;
   try{
       await themes[thems]();
        if (editorNew) {
            editorNew.setTheme(`ace/theme/${thems}`);
        }
        if (createSnipetFlag) {
            forEachEditor((editor) => {
                editor.setTheme(`ace/theme/${thems}`);
            });
        }
        } catch (err) {
    } finally {
        // 🔹 Сбрасываем флаг после того, как тема применена ко всем редакторам
        if (createSnipetFlag) createSnipetFlag = false;
    }
}
function forEachEditor(callback) {
    for (let item in arrEditors) {
        callback(arrEditors[item].editor);
    }
}

































const tabEvent = new KeyboardEvent('keydown', {
        key: 'Tab',
        keyCode: 9,
        code: 'Tab',
        which: 9,
        bubbles: true,
        cancelable:false
 });
 const ctrlEvent = new KeyboardEvent('keydown', {
        key: 'Control',
        keyCode: 17,
        code: 'ControlLeft',
        which: 17,
        ctrlKey: true,
        cancelable: true,
        bubbles: true
 });
 const altEvent = new KeyboardEvent('keydown', {
        key: 'Alt',
        keyCode: 18,
        code: 'AltLeft',
        which: 18,
        bubbles: true
 });
 const shiftEvent = new KeyboardEvent('keydown', {
        key: 'Shift',
        keyCode: 16,
        code: 'ShiftLeft',
        which: 16,
        bubbles: true
 });




    prevStep.addEventListener('click', () =>{
      activeEditor.undo();
      if(focusForButton) activeEditor.focus()
      activeEditor.clearSelection();
    }); 
    nextStep.addEventListener('click', () =>{
      activeEditor.redo();
      if(focusForButton) activeEditor.focus()
      activeEditor.clearSelection();
    }); 







document.addEventListener('focusin', function(e) {
    if ((e.target && e.target.tagName === 'INPUT') || (e.target && e.target.tagName === 'TEXTAREA')){
         focusedElement = e.target;
    }
});
  
function insertChar(char) {
    // Вставляем символ так, как будто его набрали с клавиатуры
    activeEditor.commands.exec("insertstring", activeEditor, char);
}


let dataAttribute
let backCurs = false;
    signsBlock.addEventListener('click', (e) =>{
          if(e.target.tagName === 'BUTTON'){
            let inTent = e.target;
            try{
                 focusedElement.focus();
                 if(focusedElement.tagName === 'TEXTAREA' &&  focusedElement.classList.contains('ace_text-input') && (!focusedElement.classList.contains('contentSnipet') || !focusedElement.classList.contains('listSnipetContent'))) {
                    if(inTent.getAttribute('data-signs')){
                       dataAttribute = inTent.getAttribute('data-signs');
                       insertChar(dataAttribute);
                       dataAttribute = false;
                    } 
                    else if(!dataAttribute && (inTent.innerText != '[' && inTent.innerText != '{' && inTent.innerText != '(' && !ctrlActive && !shiftActive && !altActive)){
                          insertChar(inTent.innerText);
                    }
                 }
                let result;
                let cursor;
                let newCursorPosition;
                //функция вставки
            function skob(a){
                result = a;
                cursor = activeEditor.getCursorPosition();
                if (focusedElement.tagName === 'INPUT' || (focusedElement.classList.contains('contentSnipet') || focusedElement.classList.contains('listSnipetContent'))){
                 focusedElement.focus();
                 focusedElement.value =  focusedElement.value + result;
                 activeEditor.blur();
                }
               else if(focusedElement.tagName === 'TEXTAREA' && (!focusedElement.classList.contains('contentSnipet') || !focusedElement.classList.contains('listSnipetContent'))){
                activeEditor.focus();
                activeEditor.session.insert(cursor, result); 
                     newCursorPosition = {
                    row: cursor.row, 
                    column: cursor.column + 1
                };
                activeEditor.moveCursorToPosition(newCursorPosition);
                     if(a == '()' || a == '{}' || a == '[]'){
                        backCurs = true;
                         setTimeout(function(){
                            let ace_start = document.querySelector('.ace_start.ace_br15');
                            ace_start.style.background = 'transparent';
                         },80);
                     }
                } 
                return; // Прерываем дальнейшее выполнение, чтобы не вставлять текст снова
            }         
             if (dataAttribute  && (focusedElement.tagName === 'INPUT' || (focusedElement.classList.contains('contentSnipet') || focusedElement.classList.contains('listSnipetContent')))){
                   focusedElement.focus();
                   result = dataAttribute;
                   skob(dataAttribute)  
            } 
            else if (!dataAttribute && (focusedElement.tagName === 'INPUT' || (focusedElement.classList.contains('contentSnipet') || focusedElement.classList.contains('listSnipetContent')))){
                      focusedElement.focus();
                      skob(inTent.innerText);
            }
            else if (inTent.innerText == '(' && !ctrlActive && !shiftActive && !altActive){
                     skob('()');
                     activeEditor.clearSelection();
            }        
            else if (inTent.innerText == '{' && !ctrlActive && !shiftActive && !altActive){
                     skob('{}');
                     activeEditor.clearSelection();
            }
            else if (inTent.innerText == '[' && !ctrlActive && !shiftActive && !altActive){
                     skob('[]');
                     activeEditor.clearSelection();
            }            
             if (e.target.innerText == '</') {
                    activeEditor.selection.moveCursorRight(); 
             }
          }
          catch{}
        }
    });




    let thems;
    mainMenuBlockFirst.addEventListener('click', () =>{
        menu.classList.add('active');
    });
    document.addEventListener('click', (e) =>{
        if (!menu.contains(event.target) && !mainMenuBlockFirst.contains(event.target) && !event.target.classList.contains('clozeZaver')) {
            menu.classList.remove('active')
            back.classList.remove('arrowsBack');
            document.querySelector('.settings').classList.remove('activeBlock');
            menu.style.paddingTop = '5px';
            preprosContainer.classList.remove('active');
            document.querySelector('.settingsTems').classList.remove('activeBlock');
        }
    });

    menu.addEventListener('click', (e) =>{
      if(e.target.classList.contains('settingsTittle')){
         back.classList.add('arrowsBack');
         menu.cssText = 'left:0; bottom:0;'
         document.querySelector('.settings').classList.add('activeBlock');
         if(document.querySelector('.settings').classList.contains('activeBlock')) menu.style.paddingTop = '35px';
         preprosContainer.classList.remove('active');
      }
      if(e.target.classList.contains('settingsList')){
       document.querySelector('.settingsTems').classList.toggle('activeBlock');
       }
       if(e.target.classList.contains('divTems')){
            createSnipetFlag = true;
            for(let i = 0; i < choiceTems.length; i++){
             choiceTems[i].classList.remove('active')
            }
            e.target.classList.add('active')
            thems = e.target.getAttribute('data-them');
            localStorage.setItem('thems', thems);
            forEachEditor((editor) => {
                loadAceTheme(thems, editor);   
            });
       }
    
        if((e.target.classList.contains('pereclSpan')) || (e.target.tagName == 'B' && e.target.closest('span').classList.contains('pereclSpan'))){
          let activeSpan = e.target.closest('span');
           let activeSpanTrue = activeSpan.classList.toggle('active');
           if(activeSpanTrue && 'prep' in activeSpan.dataset){
           let listPrepros = document.querySelectorAll('.pereclSpan');
           fileName = activeSpan.dataset.prep;
                   for(let i = 0;i < listPrepros.length - 2;i++){
                      if (listPrepros[i] !== activeSpan && activeSpan.dataset.prep != 'pug') {
                          listPrepros[i].classList.remove('active');
                      }
                   }
                   if(activeSpan.dataset.prep){

                   }
           }
           if(!activeSpanTrue) fileName = false;
            //Кнопка переноса строки
           if(activeSpanTrue && activeSpan.classList.contains('wrapToggle')){
                   forEachEditor((editor) => {
                       editor.setOption("wrap",  true);
                          if (editor.container.offsetParent !== null) {
                               editor.renderer.updateFull();
                               editor.resize();
                           }
                   });
           }
           else if(!activeSpanTrue && activeSpan.classList.contains('wrapToggle')) {
            forEachEditor((editor) => {
                editor.setOption("wrap",  false);
                editor.resize();
            }); 
           }   
            setTimeout(function(){
                 //Кнопка режима чтения
               if(activeSpanTrue && activeSpan.classList.contains('readingMode')){
                     activeEditor.setReadOnly(true);
                     Keyboard.hide();
                     activeEditor.selection.clearSelection();
                      activeEditor.blur();
                      activeEditor.textInput.getElement().style.pointerEvents = "auto";
                      activeEditor.renderer.setShowCursor(false);
                      customMenu.classList.remove('active');
                }
                 else if(!activeSpanTrue && activeSpan.classList.contains('readingMode')){
                     activeEditor.setReadOnly(false);
                     activeEditor.focus();
                     Keyboard.show();
                     activeEditor.renderer.setShowCursor(true);
                      customMenu.classList.add('active');
                 }               
                 if(activeSpanTrue && activeSpan.classList.contains('contextMenuOff')){
                        customMenu.style.display = 'none';
                }
                 else if(!activeSpanTrue && activeSpan.classList.contains('contextMenuOff')){
                        customMenu.style.display = 'flex';
                 }
                 
            },600);      
           }
    });




        //Кнопка назад
back.addEventListener('click', () =>{
  document.querySelector('.settings').classList.remove('activeBlock');
  menu.style.paddingTop = '5px';
  document.querySelector('.settingsTems').classList.remove('activeBlock');
  back.classList.remove('arrowsBack');
})
 //Изменение размера шрифта
numberInput.onchange = function () {
  createSnipetFlag = true;
     localStorage.setItem('size', parseInt(numberInput.value));
      if (createSnipetFlag) {
          forEachEditor((editor) => {
              editor.setFontSize(parseInt(numberInput.value));

          });
      }
     activeEditor.clearSelection();
};

// Функция для эмуляции нажатия клавиши стрелки
 function simulateArrowKey(keyCode) {
  let evArrows = new KeyboardEvent('keydown', {
        key:keyCode,
        cancelable: true,
        bubbles: true
    });
 document.activeElement.dispatchEvent(evArrows);
 }
document.querySelector('.leftArrow').addEventListener('click', () => {
    activeEditor.focus();
    simulateArrowKey("ArrowLeft");
   if(!ctrlActive && !shiftActive && !altActive) activeEditor.execCommand('gotoleft'); // activeEditor.navigateLeft();
});
document.querySelector('.rightArrow').addEventListener('click', () => {
    activeEditor.focus();
    simulateArrowKey("ArrowRight");
    if(!ctrlActive && !shiftActive && !altActive)activeEditor.execCommand('gotoright'); //activeEditor.navigateRight();
});
document.querySelector('.upArrow').addEventListener('click', () => {
    activeEditor.focus();
    simulateArrowKey("ArrowUp");
  if(!ctrlActive && !shiftActive && !altActive) activeEditor.execCommand('golineup'); //activeEditor.navigateUp();
});
document.querySelector('.downArrow').addEventListener('click', () => {
    activeEditor.focus();
    simulateArrowKey("ArrowDown");
   if(!ctrlActive && !shiftActive && !altActive) activeEditor.execCommand('golinedown');
});

//показа/исчезновения стрелок
let intervalActive;
let timeoutActive;
let timeoutActive1;
let warnBlock = document.querySelector('.warnBlock');
let warnBlockP = document.querySelector('.warnBlock p');

mainMenuBlockTwo.addEventListener('click', () =>{
    if(focusForButton) activeEditor.focus();
    dopButtons.classList.toggle('activeBlockFlex');
    if(!dopButtons.classList.contains('activeBlockFlex') && (ctrlActive || shiftActive || altActive)){
       timeoutActive = setTimeout(function(){
           mainMenuBlockTwo.style.background = 'grey';
           warnBlock.style.display = 'flex';
           if(ctrlActive)warnBlockP.innerHTML = 'Ctrl';
           if(shiftActive)warnBlockP.innerHTML = 'Shift';
           if(altActive)warnBlockP.innerHTML = 'Alt';
           if(ctrlActive && altActive)warnBlockP.innerHTML = 'Ctrl</br>Alt';
           if(ctrlActive && shiftActive)warnBlockP.innerHTML = 'Ctrl</br>Shift';
           if(shiftActive && altActive)warnBlockP.innerHTML = 'Shift</br>Alt';
           if(ctrlActive  && shiftActive && altActive)warnBlockP.innerHTML = 'Ctrl</br>Alt</br>Shift';
    }, 2000);
    intervalActive = setInterval(function(){
           mainMenuBlockTwo.style.background = '#012D36';
          timeoutActive1 =  setTimeout(function(){mainMenuBlockTwo.style.background = 'grey'}, 2000);
        },6000)
    }
   else if(dopButtons.classList.contains('activeBlockFlex')){
        warnBlock.style.display = 'none';
        clearInterval(intervalActive);
       clearTimeout(timeoutActive);
        clearTimeout(timeoutActive1);
        mainMenuBlockTwo.style.background = '#012D36';
    }
});
//стрелка показа/исчезновения нижнего меню
st.addEventListener('click', (e) =>{
  bottomMenu.classList.toggle('hide');
  if(bottomMenu.classList.contains('hide')) {
    dopButtons.style.bottom = '5px';
    toolsComtainer.style.bottom = '5px';
    st.style.bottom = '47px';
    st.style.opacity = '0.2';
  }
    else{
     dopButtons.style.bottom = '47px';
     toolsComtainer.style.bottom = '46px';
     st.style.bottom = '5px';
     st.style.opacity = '0.7';
    }
    if(focusForButton) activeEditor.focus();
});

//Окно предупреждения/ошибки
function  windowErrorShow(windowErrorMessage){
    windowError.classList.add('show')
    windowErrorP.innerText = windowErrorMessage;
    timeoutClear = setTimeout(function(){
     windowError.classList.remove('show');
    clearTimeout(timeoutClear);
 },3000);
}



function selectionTextProv(){
     const value = inputRazv.value;
     const selectedText = activeEditor.getSelectedText(); // Получаем выделенный текст
    if (selectedText && value.length == 0) windowErrorShow('введите конструкцию Emmet!')
    else if(selectedText && value.length > 0){
        zaverText();
        // return true; // Текст выделен
    }
    else if(!selectedText && value.length == 0) windowErrorShow('введите конструкцию Emmet!')
    else if(!selectedText && value.length > 0) windowErrorShow('Текст не выделен!')
}
inputRazv.addEventListener('input', function(){
    const value = inputRazv.value;
    const regex = /^[a-zA-Z0-9\s!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]*$/;
    if (!regex.test(value)) {
        // Удаляем последние введенные символы
        inputRazv.value = value.replace(/[^a-zA-Z0-9\s!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g, '');
        document.querySelector('.nevalidSpan').style.display = 'block';
        setTimeout(function(){document.querySelector('.nevalidSpan').style.display = 'none'},2000)
    } 
    else{
       document.querySelector('.nevalidSpan').style.display = 'none';
    }
})





// Кнопка "Завернуть текст"
zaver.addEventListener('click', selectionTextProv);

// Функция заворачивания кода в конструкцию Emmet
function zaverText() {
    try {
        let wrapPattern = inputRazv.value; // Emmet-конструкция
       // activeEditor.focus();
        let session = activeEditor.getSession();
        let range = activeEditor.getSelectionRange();
        let currentLine = session.getLine(range.start.row);
        let currentIndent = currentLine.match(/^\s*/)[0] || '';
        let indentSize = parseInt(rangeSliderTabs.value);
        let newRange = new ace.Range(range.start.row, 0, range.end.row, range.end.column);
        activeEditor.getSelection().setSelectionRange(newRange);
        range = activeEditor.getSelectionRange();
        let selectedText  = activeEditor.getSelectedText();
        if (!selectedText || wrapPattern.length === 0) return;

        let expandedEmmet = emmet.expandAbbreviation(wrapPattern);
        // 2️⃣ Убираем плейсхолдер ${0}, если есть
       // expandedEmmet = expandedEmmet.replace(/\$\{0\}/g, '');
        expandedEmmet = expandedEmmet
          .replace(/(<\w+[^>]*>)/g, "$1\n") 
          .replace(/\$\{0\}/g, '')  // после открывающего
          .replace(/(<\/\w+>)/g, "\n$1");  
        // 3️⃣ Создаём временный контейнер DOM
        let tempDiv = document.createElement('div');
        tempDiv.innerHTML = expandedEmmet;
        // 4️⃣ Находим самый вложенный элемент
        function findDeepestElement(el) {
            let children = Array.from(el.children);
            if (children.length === 0) return el;
            return findDeepestElement(children[children.length - 1]);
        }
        let deepest = findDeepestElement(tempDiv);
        // 5️⃣ Вставляем выделенный текст внутрь самого вложенного тега
        deepest.innerHTML = selectedText;
        // 6️⃣ Получаем итоговый HTML
        let finalHTML = tempDiv.innerHTML;
        // 8️⃣ Форматируем
        finalHTML = beautifyHtml(finalHTML, {
            indent_size:indentSize,
            preserve_newlines: false,
            max_preserve_newlines: false,
            indent_inner_html: true
        });
        // 9️⃣ Заменяем выделенный текст в редакторе
        session.replace(range, finalHTML);
        // 🔟 Очищаем input и скрываем блок
        inputRazv.value = '';
        zaverBlock.classList.remove('show');
        let startRow = range.start.row;
        let endRow = startRow + finalHTML.split('\n').length - 1;
        let endColumn = finalHTML.split('\n').slice(-1)[0].length;
        // создаём Range для нового выделения
        newRange = new ace.Range(startRow, 0, endRow, endColumn);
        activeEditor.getSelection().setSelectionRange(newRange);
        // 🟩 Сместим курсор вниз, чтобы избежать попадания на тег родителя
        let cursorPos = activeEditor.getCursorPosition();
        if (cursorPos.row < endRow) {
            activeEditor.moveCursorTo(cursorPos.row + 1, 0);
        }
        activeEditor.renderer.updateFull();
        formatSelectedParentBlock(activeEditor)
    } 
    catch (e) {
        console.error('Ошибка при заворачивании текста:', e);
    }
}





let selectionTextForAll;
   // 1. Отслеживаем, изменяется ли выделение (пользователь реально тянет)
function selectionEditor(){
    let selectionChanged = false;
    document.addEventListener('selectionchange', () => { 
      // При каждом изменении выделения ставим флаг
       if(!selectionChanged &&  focusedElement.closest('.ace_text-input')) {
        selectionChanged = true; 
       } 
       else if((focusedElement.tagName === 'INPUT' || focusedElement.tagName === 'TEXTAREA') && !focusedElement.closest('.ace_text-input')){
               selectionTextForAll = window.getSelection().toString();
        }   
    });





    containerForEditor.addEventListener("mouseup", function() {handleSelectionEnd();});    
    containerForEditor.addEventListener("touchend", function() {handleSelectionEnd();});    
      
    function handleSelectionEnd() {
      if (!selectionChanged) return;
      let selectedText = activeEditor.getSelectedText();
      // Сбрасываем флаг (чтобы при следующем клике всё началось заново)
      if (selectedText.trim().length > 0) {
        // Можно также получить координаты нижнего угла выделения:
        let range = activeEditor.getSelectionRange();
        let endCoords = activeEditor.renderer.textToScreenCoordinates(range.end.row, range.end.column);
        let lineHeight = activeEditor.renderer.lineHeight;
        let verticalOffset = parseInt(window.innerHeight - (bottomMenu.clientHeight + customMenu.clientHeight + lineHeight));
        let gorizontalOffset = window.innerWidth - +customMenu.clientWidth;
        // console.log("Координаты нижнего правого угла:", endCoords.pageX, endCoords.pageY + lineHeight);
        if(endCoords.pageY <= verticalOffset && endCoords.pageX <= gorizontalOffset){
             customMenu.style.top = endCoords.pageY + lineHeight + 20 + 'px';
             customMenu.style.left = endCoords.pageX + 5 + 'px';
        } 
        else if(endCoords.pageY > verticalOffset && endCoords.pageX < gorizontalOffset){
            customMenu.style.top = verticalOffset - +customMenu.clientHeight + 'px';
            customMenu.style.left = endCoords.pageX + 5 + 'px';
        } 
        else if(endCoords.pageY < verticalOffset && endCoords.pageX > gorizontalOffset){
              customMenu.style.top = endCoords.pageY + lineHeight + 20 + 'px';
              customMenu.style.left = window.innerWidth - (+customMenu.clientWidth + 10) + 'px';
        } 
        else if(endCoords.pageY > verticalOffset && endCoords.pageX > gorizontalOffset){
             customMenu.style.top = verticalOffset - +customMenu.clientHeight + 'px';
             customMenu.style.left = window.innerWidth - (+customMenu.clientWidth + 10) + 'px';
        } 
        if(selectionChanged) customMenu.classList.add('active')
        selectionChanged = false;
      }
    }
}

  
    //КОНТЕКСТНОЕ МЕНЮ
document.addEventListener('contextmenu', function(e) {
   e.preventDefault();
   function contextMenuFunction(){
      let viewportWidth = window.innerWidth;
      let xCord = event.pageX;
      let yCord = event.pageY;
      if(!customMenu.classList.contains('active')) customMenu.classList.add('active');
      if(xCord + customMenu.clientWidth + 25 < window.innerWidth) customMenu.style.left = `${xCord + 25}px`
      else customMenu.style.left = +xCord -  +customMenu.clientWidth + 'px';
      if(yCord <= 50 +  customMenu.clientHeight) customMenu.style.top = yCord + (customMenu.clientHeight / 2) + 'px';
      else customMenu.style.top = yCord - 10 - customMenu.clientHeight  + 'px';
   }
      if(e.target.closest('.containerForEditor') || e.target.closest('.createSnipetHints') || focusedElement.tagName === 'INPUT') contextMenuFunction();
});
  


    document.addEventListener('mousedown', function(e) {customMenu.classList.remove('active');});
    customMenu.addEventListener('mousedown', function(event) {event.stopPropagation();});
    customMenu.addEventListener('click', function(event) {customMenu.classList.remove('active')});
    customMenuCopy.addEventListener('click', copySelectedText);
    customMenuCut.addEventListener('click', cutSelectedText);
    customMenuPaste.addEventListener('click', pasteText);
    customMenuSelectAll.addEventListener('click', () =>{focusedElement.select()});
    customMenuCode.addEventListener('click', customMenuCodeFunction);
    document.querySelector('.customMenuDel').addEventListener('click', delCodeFunction);
    document.querySelector('.copyButton').addEventListener('click', copySelectedText);
    document.querySelector('.cutButton').addEventListener('click', cutSelectedText);
    document.querySelector('.pasteButton').addEventListener('click', pasteText);
    document.querySelector('.copyAllButton').addEventListener('click', () =>{focusedElement.select()});
    document.querySelector('.delKode').addEventListener('click', delCodeFunction);
    document.querySelector('.wrapCode').addEventListener('click', customMenuCodeFunction);
    document.querySelector('.conentButton').addEventListener('click', () =>{activeEditor.execCommand('togglecomment')});
    document.querySelector('.selextNextTeg').addEventListener('click',  ()=>{activeEditor.execCommand("selecttomatching");});



    //Кнопка форматировать код
    document.querySelector('.formatCode').addEventListener('click', () =>{
        formatFile = activeTab;
        formatCodeFunction(activeEditor,formatFile);
    });
      
//КНОПКИ МЕНЮ ФУНКЦИЙ ТЕКСТА 
function  formatCodeFunction(editor,formatFile) {
    console.log(' fileName',   formatFile);
   let session = editor.getSession();
   let selection = editor.getSelection();
   let range = selection.getRange();
   // Получаем начальную позицию выделения
   let currentRow = range.start.row;
   let currentColumn = range.start.column;
   let endRow = range.end.row;
      //выравниваем выделение по левому краю редактора
   let newRange = new ace.Range(currentRow, 0, endRow, range.end.column);
   // Устанавливаем новое выделение
   selection.setSelectionRange(newRange);
    const beautifyMap = {
        'js': beautifyJs,
        'json': beautifyJs,
        'mjs': beautifyJs,
        'cjs': beautifyJs,
        'css': beautifyCss,
        'less': beautifyCss,
        'scss': beautifyCss,
        'sass': beautifyCss,
        'html': beautifyHtml,
        'htm': beautifyHtml,
        'xhtml': beautifyHtml,
        'xml': beautifyHtml,
        'svg': beautifyHtml
    };
    let selectedText = editor.getSelectedText();
    if (!selectedText){
         tooltipHideSchow('Выделите код!!')
    }
    let lastDotIndex =  formatFile.lastIndexOf('.');
    let ext;
    if (lastDotIndex !== -1) ext =  formatFile.slice(lastDotIndex + 1).toLowerCase();
    else ext = '';
    let formattedText 
    let beautifyFn = beautifyMap[ext];
    if (beautifyFn && ext != 'html'){
         formattedText = beautifyFn(selectedText, {
                  indent_size:Number(rangeSliderTabs.value),
                  preserve_newlines: false,
                  max_preserve_newlines: 2,
                  indent_inner_html: true
              });                             
        editor.session.replace(editor.getSelectionRange(), formattedText);
    }
    if(beautifyFn && ext == 'html'){
       formatSelectedParentBlock(editor);
    }
    else if(!beautifyFn && selectedText) {
        tooltipHideSchow('Файл этого расширения нельзя отформатировать!');
    }

}





// function formatSelectedParentBlock(editor) {
    // let session = editor.getSession();
    // let selection = editor.getSelection();
    // let range = selection.getRange();
    // // Получаем начальную позицию выделения
    // let currentRow = range.start.row;
    // let currentColumn = range.start.column;
    // let endRow = range.end.row;
    //    //выравниваем выделение по левому краю редактора
    // let newRange = new ace.Range(currentRow, 0, endRow, range.end.column);
    // // Устанавливаем новое выделение
    // selection.setSelectionRange(newRange);
    //range = selection.getRange();
    //  let selectedText = editor.getSelectedText();
    //  let foundParent = null;
    
//     // Проходим от текущей позиции вверх до начала документа
//     for (let row = currentRow; row >= 0; row--) {
//         const line = session.getLine(row);
//         console.log(`Анализ строки ${row}: "${line}"`);
//         // Ищем все теги в строке
//         const tagRegex = /<(\/?)(\w+)[^>]*>|<!--[\s\S]*?-->/g;
//         let matches = [];
//         let match;
//         while ((match = tagRegex.exec(line)) !== null) {
//             const fullTag = match[0];
//             const isClosing = match[1] === '/';
//             const tagName = match[2];
//             const position = match.index;
//             const isComment = fullTag.startsWith('<!--');
//             matches.push({
//                 fullTag: fullTag,
//                 tagName: tagName,
//                 isClosing: isClosing,
//                 isComment: isComment,
//                 position: position,
//                 row: row
//             });
//         }
//         // Сортируем matches по позиции (справа налево для текущей строки)
//         if (row === currentRow) {
//             matches = matches.filter(m => m.position <= currentColumn)
//                            .sort((a, b) => b.position - a.position);
//         } 
//         else {
//             matches = matches.sort((a, b) => b.position - a.position);
//         }
//         // Анализируем теги
//         for (const match of matches) {
//             if (match.isComment) continue;
//            // console.log(`Найден тег: ${match.fullTag} (закрывающий: ${match.isClosing})`);
//             if (match.isClosing) {
//                 // НАЙДЕН ПЕРВЫЙ ЗАКРЫВАЮЩИЙ ТЕГ - СОХРАНЯЕМ И ОСТАНАВЛИВАЕМ
//               //  console.log(`✅ Найден первый закрывающий тег: ${match.tagName}`);
//                 foundParent = {
//                     row: match.row,
//                     column: match.position,
//                     tagName: match.tagName,
//                     fullTag: match.fullTag,
//                     line: line,
//                     isClosingTag: true
//                 };
//                 // НЕМЕДЛЕННО ВЫХОДИМ ИЗ ЦИКЛА
//                 break;
//             } 
//             else {
//                 // Открывающий тег - игнорируем, ищем только закрывающие
//             }
//         }
//         // ЕСЛИ НАЙДЕН РОДИТЕЛЬ - ПРЕКРАЩАЕМ ПЕРЕБОР СТРОК
//         if (foundParent) {
//             break;
//         }  
//         // console.log(`Закрывающий тег не найден в строке ${row}, продолжаем поиск...`);
//     }
//     if (!foundParent) {
//        let  formattedText = beautifyHtml(selectedText, {
//                indent_size:Number(rangeSliderTabs.value),
//                preserve_newlines: false,
//                max_preserve_newlines: 2,
//                indent_inner_html: true
//            });                               
//       editor.session.replace(editor.getSelectionRange(), formattedText);
//     } 
//     else {
//       // console.log(`Найден родительский блок:`, foundParent);
//       let  formattedText = beautifyHtml(selectedText, {
//               indent_size:Number(rangeSliderTabs.value),
//               preserve_newlines: false,
//               max_preserve_newlines: 2,
//               indent_inner_html: true
//           });                               
//      editor.session.replace(editor.getSelectionRange(), formattedText);
//      // 🟩 После замены выделим заново весь форматированный блок
//       // Узнаём количество строк в отформатированном тексте
//       let formattedLines = formattedText.split("\n");
//       let newEndRow = currentRow + formattedLines.length - 1;
//       let lastLineLength = formattedLines[formattedLines.length - 1].length;
//       // Создаём новый диапазон (Range)
//       let formattedRange = new ace.Range(currentRow, 0, newEndRow, lastLineLength);
//       // Выделяем в редакторе именно этот новый текст
//       selection.setSelectionRange(formattedRange);
//       selectedText = editor.getSelectedText();
//      // разбиваем на строки
//      let lines = selectedText.split('\n');
//      // массив для хранения отступов
//      let indents = [];
//      // перебираем каждую строку
//      for (let line of lines) {
//          // находим ведущие пробелы или табы
//          let match = line.match(/^\s*/);
//          // если нашли — считаем их длину
//          let indent = match ? match[0].length : 0;
//          indents.push(indent);
//      }
//      // например, минимальный отступ среди всех строк
//      let minIndent = Math.min(...indents);
//     // считаем сдвиг
//     let shift = foundParent.column - minIndent;
//     // формируем сдвинутые строки
//     let shiftedLines = lines.map((line) => {
//         if (shift > 0) return ' '.repeat(shift) + line;  // сдвигаем вправо — добавляем пробелы
//         else if (shift < 0) {
//             // сдвигаем влево — удаляем пробелы
//             let removeCount = Math.min(Math.abs(shift), line.match(/^\s*/)[0].length);
//             return line.slice(removeCount);
//         } 
//         else return line;
//     });
//     // новый текст после сдвига
//     let newText = shiftedLines.join('\n');
//     // заменяем выделенный текст на новый
//     range = editor.getSelectionRange();
//     editor.session.replace(range, newText);
//       return foundParent;
//   }
// }





function  formatSelectedParentBlock(editor) {
    let session = editor.getSession();
    let selection = editor.getSelection();
    let range = selection.getRange();

    let originalColumn = range.start.column;
    // Получаем начальную позицию выделения
    let currentRow = range.start.row;
    let currentColumn = range.start.column;
    let endRow = range.end.row;
       //выравниваем выделение по левому краю редактора
    // let newRange = new ace.Range(currentRow, 0, endRow, range.end.column);
    // // Устанавливаем новое выделение
    // selection.setSelectionRange(newRange);
    let selectedText = editor.getSelectedText();
    // //console.log(`Поиск родителя для позиции: строка ${currentRow}, колонка ${currentColumn}`);
    let stack = [];
    let foundParent = null;
    
    // Проходим от текущей позиции вверх до начала документа
    for (let row = currentRow; row >= 0; row--) {
        const line = session.getLine(row);
       // console.log(`Анализ строки ${row}: "${line}"`);
        // Ищем все теги в строке
        const tagRegex = /<(\/?)(\w+)[^>]*>|<!--[\s\S]*?-->/g;
        let matches = [];
        let match;
        while ((match = tagRegex.exec(line)) !== null) {
            const fullTag = match[0];
            const isClosing = match[1] === '/';
            const tagName = match[2];
            const position = match.index;
            const isComment = fullTag.startsWith('<!--');
            matches.push({
                fullTag: fullTag,
                tagName: tagName,
                isClosing: isClosing,
                isComment: isComment,
                position: position,
                row: row
            });
        }
        // Сортируем matches по позиции (справа налево для текущей строки)
       if (row === currentRow) {
           matches = matches.filter(m => m.position < currentColumn)
                            .sort((a, b) => b.position - a.position);
       } 
        else {
            matches = matches.sort((a, b) => b.position - a.position);
        }
        // Анализируем теги
        for (const match of matches) {
            if (match.isComment) continue;
           // console.log(`Найден тег: ${match.fullTag} (закрывающий: ${match.isClosing})`);
            if (match.isClosing) {
                // Закрывающий тег - добавляем в стек
                stack.push(match.tagName);
               // console.log(`Добавлен в стек: ${match.tagName}, стек: [${stack.join(', ')}]`);
            } else {
                // Открывающий тег
                if (stack.length === 0) {
                    // Если стек пуст - это самый внешний родитель
                   // console.log(`Найден корневой родитель: ${match.tagName}`);
                    foundParent = {
                        row: match.row,
                        column: match.position,
                        tagName: match.tagName,
                        fullTag: match.fullTag,
                        line: line
                    };
                    break;
                } else {
                    // Убираем из стека соответствующий закрывающий тег
                    const lastInStack = stack[stack.length - 1];
                    if (lastInStack === match.tagName) {
                        stack.pop();
                       // console.log(`Удален из стека: ${match.tagName}, стек: [${stack.join(', ')}]`);
                    } else {
                        // Несоответствие тегов - возможно самозакрывающийся тег
                      //  console.log(`Несоответствие тегов: ожидался ${lastInStack}, найден ${match.tagName}`);
                    }
                }
            }
        }
        
        if (foundParent) break;
        // Если в текущей строке не нашли родителя, продолжаем поиск выше
      //  console.log(`Родитель не найден в строке ${row}, продолжаем поиск...`);
    }
    if (!foundParent) {
       // console.log('Родительский блок не найден');
         let  formattedText = beautifyHtml(selectedText, {
                 indent_size:Number(rangeSliderTabs.value),
                 preserve_newlines: false,
                 max_preserve_newlines: 2,
                 indent_inner_html: true
             });                               
        editor.session.replace(editor.getSelectionRange(), formattedText);
    }
    else{
        // console.log(`Найден родительский блок:`, foundParent);
        let  formattedText = beautifyHtml(selectedText, {
                indent_size:Number(rangeSliderTabs.value),
                preserve_newlines: false,
                max_preserve_newlines: 2,
                indent_inner_html: true
            });                               
       editor.session.replace(editor.getSelectionRange(), formattedText);
       // 🟩 После замены выделим заново весь форматированный блок
        // Узнаём количество строк в отформатированном тексте
        let formattedLines = formattedText.split("\n");
        let newEndRow = currentRow + formattedLines.length - 1;
        let lastLineLength = formattedLines[formattedLines.length - 1].length;
        // Создаём новый диапазон (Range)
        let formattedRange = new ace.Range(currentRow, 0, newEndRow, lastLineLength);
        // Выделяем в редакторе именно этот новый текст
        selection.setSelectionRange(formattedRange);
        selectedText = editor.getSelectedText();
       // разбиваем на строки
       let lines = selectedText.split('\n');
       // массив для хранения отступов
       let indents = [];
       // перебираем каждую строку
       for (let line of lines) {
           // находим ведущие пробелы или табы
           let match = line.match(/^\s*/);
           // если нашли — считаем их длину
           let indent = match ? match[0].length : 0;
           indents.push(indent);
       }
       // например, минимальный отступ среди всех строк
       let minIndent = Math.min(...indents);
      // считаем сдвиг
      let shift = foundParent.column - minIndent + Number(rangeSliderTabs.value);
      // формируем сдвинутые строки
      let shiftedLines = lines.map((line) => {
          if (shift > 0) return ' '.repeat(shift) + line;  // сдвигаем вправо — добавляем пробелы
          else if (shift < 0) {
              // сдвигаем влево — удаляем пробелы
              let removeCount = Math.min(Math.abs(shift), line.match(/^\s*/)[0].length);
              return line.slice(removeCount);
          } 
          else return line;
      });
      // новый текст после сдвига
      let newText = shiftedLines.join('\n');
      // заменяем выделенный текст на новый
      range = editor.getSelectionRange();
      editor.session.replace(range, newText);
    }
    return foundParent;
}





// Копирование текста в буфер обмена
async function copySelectedText() {
   if(focusedElement.closest('.ace_text-input')){
       let selectedText = activeEditor.getSelectedText(); // Получаем выделенный текст
       if (selectedText) await Clipboard.write({string: selectedText}); // Копируем в буфер обмена
   }
   else if(selectionTextForAll) {
         if(platform == 'windows') await navigator.clipboard.writeText(selectionTextForAll);
        else await Clipboard.write({string: selectionTextForAll})
   }
}
// Вырезание текста
async function cutSelectedText() {
  if(focusedElement.closest('.ace_text-input')){
    const selectedText = activeEditor.getSelectedText(); 
    if (selectedText) {
        await Clipboard.write({ string: selectedText }); // Копируем в буфер обмена
        activeEditor.session.replace(activeEditor.selection.getRange(), ""); // Удаляем выделенный текст
    }
  }
  else if(selectionTextForAll) {
          if(platform == 'windows') await navigator.clipboard.writeText(selectionTextForAll);
           else await Clipboard.write({string: selectionTextForAll});
           document.execCommand('delete');
  }
}
// Вставка текста из буфера обмена
async function pasteText() {
  if(focusedElement.closest('.ace_text-input')){
    const { value } = await Clipboard.read(); // Читаем текст из буфера обмена
    if(value) activeEditor.insert(value); // Вставляем текст в редактор
  }
  else{
     if(platform == 'windows'){
       let pasteText = await navigator.clipboard.readText();
       let start = focusedElement.selectionStart;
       let end = focusedElement.selectionEnd;
       let value = focusedElement.value;
       focusedElement.value = value.slice(0, start) + pasteText + value.slice(end);
       focusedElement.selectionStart = focusedElement.selectionEnd = start + pasteText.length;
     }
     else{
       const { value } = await Clipboard.read();
       if(value) focusedElement.value = value;
     }
  }
  focusedElement.focus();
}
 function delCodeFunction(){
  focusedElement.focus();
  if(focusedElement.closest('.ace_text-input')){
     if(activeEditor.getSelectedText()) activeEditor.session.replace(activeEditor.selection.getRange(), "");
  }
   else{
       if(selectionTextForAll) document.execCommand('delete');
   } 
}
function customMenuCodeFunction(){
    searchBlock.classList.remove('active');
    searchInput.value = '';
    zaverBlock.classList.add('show');
    activeEditor.blur();
    inputRazv.focus();
}

clozeZaver.addEventListener('click', () =>{
  zaverBlock.classList.remove('show');
  inputRazv.value = '';
});
pencilButton.addEventListener('click', () =>{
   pencilMenu.classList.add('active');
});
document.querySelector('.clozePencilMenu').addEventListener('click', () =>{
  pencilMenu.classList.remove('active');
});
let indentsTabs
rangeSliderTabs.addEventListener('input', () => {
    indentsTabs = parseInt(rangeSliderTabs.value, 10);
    changeTabsSpan.innerText = indentsTabs;
});
rangeSliderTabs.addEventListener('change', () =>{
   reindentCode(activeEditor, indentsTabs, true);
  localStorage.setItem('sizeTabs', indentsTabs);
})
// Привязываем события к кнопкам
document.querySelector('.ctrl').addEventListener('click', (e) => {
    if(focusedElement.tagName === 'TEXTAREA') activeEditor.focus();
    document.activeElement.dispatchEvent(ctrlEvent);
    e.target.classList.toggle('active');
    ctrlActive = e.target.classList.contains('active');
    if(!e.target.classList.contains('active')){
      multiCurs = false;
    }
});
document.querySelector('.shift').addEventListener('click', (e) => {
 if(focusedElement.tagName === 'TEXTAREA') activeEditor.focus();
 document.activeElement.dispatchEvent(shiftEvent);
  e.target.classList.toggle('active');
  shiftActive = e.target.classList.contains('active');
});
document.querySelector('.alt').addEventListener('click', (e) => {
 if(focusedElement.tagName === 'TEXTAREA') activeEditor.focus();
  document.activeElement.dispatchEvent(altEvent);
  e.target.classList.toggle('active');
  altActive = e.target.classList.contains('active');
});
document.querySelector('.zakommit').addEventListener('click', (e) =>{
    simulateArrowKey("/");
});
document.querySelector('.mooviRight').addEventListener('click', (e) =>{
    simulateArrowKey("[");
});
document.querySelector('.mooviLeft').addEventListener('click', (e) =>{
    simulateArrowKey("]");
});
document.querySelector('.sovp').addEventListener('click', (e) =>{
    simulateArrowKey("\\");
});

function addButtonFunction(activeEditor){
activeEditor.keyBinding.addKeyboardHandler({
    handleKeyboard: function(data, hashId, key, keyCode, event) {
        if (ctrlActive && shiftActive  && !altActive &&  key == 'd'){
            activeEditor.execCommand('duplicateSelection'); //дублировать строку и поставить её в той же строке кода
            return {command: 'null', passEvent: false}; // Останавливаем дальнейшую обработку
        } 
        if (ctrlActive && key == 'x' && !shiftActive && !altActive && !multiCurs) {
            cutSelectedText()
            return {command: 'null', passEvent: false};
        } 
         if (ctrlActive && key == 'v' && !shiftActive && !altActive && !multiCurs) {
            pasteText()
            return {command: 'null', passEvent: false};
         }       
         if (ctrlActive && key == 'c' && !shiftActive && !altActive  && !multiCurs) {
                 copySelectedText()
                 return {command: 'null', passEvent: false};
         }       
         if (ctrlActive && key == 'a' && !shiftActive && !altActive && !multiCurs) {
                activeEditor.getSelection().selectAll();
                return {command: 'null', passEvent: false};
         }      
         if (ctrlActive && key == 'd' && !shiftActive && !altActive && !multiCurs) {
               activeEditor.execCommand('removeline');//удалить строку
               return {command: 'null', passEvent: false};
         }             
         if (ctrlActive && key == '/' && !shiftActive && !altActive) {
               activeEditor.execCommand('togglecomment') //закоментировать строку
                    return {command: 'null', passEvent: false};
         }      
         if (ctrlActive && key == '[' && !shiftActive && !altActive) {
               activeEditor.execCommand('blockoutdent')// передвигает строку влево
               return {command: 'null', passEvent: false};
         }       
         if (ctrlActive && key == ']' && !shiftActive && !altActive) {
               activeEditor.execCommand('blockindent')// передвигает строку вправо
               return {command: 'null', passEvent: false};
         }      
         if (ctrlActive && key == '\\' && !shiftActive && !altActive) {
               activeEditor.execCommand('selecttomatching')// Выделяет текст до совпадающего символа, например, до закрывающей скобки
               return {command: 'null', passEvent: false};
         }  
         if (ctrlActive && key == 'u' && !shiftActive && !altActive && !multiCurs) {
               activeEditor.execCommand('touppercase')//перевести выделенное или слово на котором курсор в верхний регистр
              return {command: 'null', passEvent: false};
         }  
         if (ctrlActive && key == 'u' && shiftActive && !altActive) {
                activeEditor.execCommand('tolowercase')//перевести выделенное или слово на котором курсор в нижний регистр
               return {command: 'null', passEvent: false};
         } 
        if (ctrlActive && key == 'k' && !shiftActive && altActive) {
            activeEditor.execCommand('findAll')//выделить все одинаковые части кода
            return {command: 'null', passEvent: false};
        }      
         if (ctrlActive && key == 'k' && !shiftActive && !altActive) {
                activeEditor.execCommand('findnext')//выделить следующее совпадение в поиске.
                return {command: 'null', passEvent: false};
         }                                  
         if (ctrlActive && key == 'p' && shiftActive && !altActive  && !multiCurs) {
                activeEditor.execCommand("selecttomatching"); // Выделить до парного тега/скобки
             return {command: 'null', passEvent: false};
         }       
          if (ctrlActive && key == 'l' && shiftActive && !altActive  && !multiCurs) {
                activeEditor.execCommand("expandtoline"); //  Выбрать до конца строки выделенное или где курсор
             return {command: 'null', passEvent: false};
         }          
         if (ctrlActive && key == 'End' && !shiftActive && !altActive  && !multiCurs) {
                activeEditor.execCommand("goEnd"); //  перейти в конец документа
             return {command: 'null', passEvent: false};
         }          
         if (ctrlActive && key == 'Home' && !shiftActive && !altActive  && !multiCurs) {
                activeEditor.execCommand("goStart"); //  перейти в начало документа
             return {command: 'null', passEvent: false};
         }           
         if (!ctrlActive && key == '0' && !shiftActive && altActive  && !multiCurs) {
                activeEditor.execCommand("foldOther"); //  Свернуть всё
             return {command: 'null', passEvent: false};
         }        
         if (!ctrlActive && key == '0' && shiftActive && altActive  && !multiCurs) {
                activeEditor.execCommand("unfoldall"); //  Развернуть всё
             return {command: 'null', passEvent: false};
         }               
         activeEditor.focus();
         return true; // Разрешаем ввод для других комбинаций
    }

});

  activeEditor.container.addEventListener("mousedown", handlePointer, true);
  activeEditor.container.addEventListener("touchstart", handlePointer, { passive: false });
  activeEditor.selection.on("changeCursor", function() {
        if(backCurs == true){
          let cursor = activeEditor.getCursorPosition(); // текущая позиция курсора
          let row = cursor.row;
          let column = cursor.column;
          if (column > 0) {
              let leftRange = new Range(row, column - 2, row, column);
              // получаем текст в этом диапазоне
              let leftChar = activeEditor.session.getTextRange(leftRange);
              if(leftChar == '()' || leftChar == '{}' || leftChar == '[]') {
                  setTimeout(function(){
                      let ace_start = document.querySelector('.ace_start.ace_br15');
                      ace_start.style.background = 'transparent';
                      backCurs = false;
                   },70);
              }
          }
        }
  });
}



document.addEventListener('keydown', (e) =>{    
      if (!ctrlActive && e.key == 'ArrowUp' && shiftActive && altActive) {
           activeEditor.execCommand('copylinesup')//дублирует сроку и поднимает её вверх
     }      
      if (!ctrlActive && e.key == 'ArrowDown' && shiftActive && altActive) {
           activeEditor.execCommand('copylinesdown')//дублирует сроку и опускает её вниз
     }        
     if (ctrlActive && e.key == '/' && !shiftActive && !altActive) {
           activeEditor.execCommand('togglecomment') //закоментировать строку
     }      
     if (ctrlActive && e.key == '[' && !shiftActive && !altActive) {
           activeEditor.execCommand('blockoutdent')// передвигает строку влево
     }       
     if (ctrlActive && e.key == ']' && !shiftActive && !altActive) {
           activeEditor.execCommand('blockindent')// передвигает строку вправо
     }      
     if (ctrlActive && e.key == '\\' && !shiftActive && !altActive) {
           activeEditor.execCommand('selecttomatching')// Выделяет текст до совпадающего символа, например, до закрывающей скобки
     }        
      if (ctrlActive && e.key == 'ArrowDown' && !shiftActive && altActive) {
            activeEditor.execCommand('addCursorBelow')//добавить курсор вниз
     }       
      if (ctrlActive && e.key == 'ArrowUp' && !shiftActive && altActive) {
            activeEditor.execCommand('addCursorAbove')//добавить курсор вверх
     }       
     if (!ctrlActive && e.key == 'ArrowDown' && !shiftActive && altActive) {
            activeEditor.execCommand('movelinesdown')// перемещает выделеную или,на которой курсор строку вниз
     }       
      if (!ctrlActive && e.key == 'ArrowUp' && !shiftActive && altActive) {
            activeEditor.execCommand('movelinesup')// перемещает выделеную или,на которой курсор строку вверх
     }      
});












   //ФУНКЦИЯ ЗАКРЫТИЯ СВАЙПОМ МЕНЮ НАСТРОЕК PENSIL
let startX = 0; // Начальная позиция по X
let isScrolling = false; // Флаг для отслеживания прокрутки
pencilMenu.addEventListener('touchstart', function(e) {
    startX = e.touches[0].clientX; // Запоминаем начальную позицию по X
    isScrolling = false; // Сбрасываем флаг прокрутки
});
pencilMenu.addEventListener('touchmove', function(e) {
    let currentX = e.touches[0].clientX; // Текущая позиция по X
    let deltaX =  currentX - startX // Разница между начальной и текущей позицией по X
    // Проверяем, можно ли прокручивать блок по вертикали (если он имеет вертикальный скролл)
    if (pencilMenu.scrollLeft > 0 && pencilMenu.scrollLeft < pencilMenu.scrollWidth - pencilMenu.clientWidth) {
        isScrolling = true; // Если есть горизонтальный скролл, пользователь прокручивает содержимое
    }
    // Если не скроллим содержимое, проверяем свайп слева направо
    if (!isScrolling && deltaX > 70) { // Если движение слева направо больше 70px
        pencilMenu.classList.remove('active'); // Закрываем меню, перемещая его за экран
    }
});






  //КОНПКА ЗАКРЫТИЕ ПОМОЩИ
document.querySelector('.clozeHelp').addEventListener('click', () =>{
     helpBlock.classList.add('hide');
});
 //КНОПКА ОТКРЫТИЕ ПОМОЩИ
document.querySelector('.help').addEventListener('click', () =>{
     helpBlock.classList.remove('hide');
     helpBlock.classList.add('show');
});
//КНОПКА ОТКРЫТИЯ БЛОКА ПОИСКА ПО ФАЙЛУ
document.querySelector('.searchButton').addEventListener('click', () =>{
     zaverBlock.classList.remove('show');
     inputRazv.value = '';
     searchInput.value = '';
     searchBlock.classList.toggle('active');
     if(!searchBlock.classList.contains('active')){
       activeEditor.clearSelection();
       document.querySelector('.nextFind').style.display = 'none';
     }
     else searchInput.focus();
});
let lastSearchText = ''; // чтобы помнить последний запрос        
function searchFunction(searchTex){
    if (searchInput.value) {
    activeEditor.find(searchInput.value, {
        backwards: false,  // Искать вперед
        wrap: true,        // Закольцевать поиск в конце документа
        caseSensitive: false,  // Поиск без учета регистра
        wholeWord: false,  // Ищет вхождения частей слов
        regExp: true     // Не использовать регулярные выражения 16.09.2025 поменял на true
    });
}
}
            //Поиск по документу
document.querySelector('.search').addEventListener('click', () =>{
     searchFunction();
     document.querySelector('.nextFind').style.display = 'block';
});
//СЛЕД. СОВПАДЕНИЕ
document.querySelector('.nextFind').addEventListener('click', () =>{ activeEditor.execCommand('findprevious');});
//ВЫБРАТЬ ВСЕ СОВПАДЕНИЯ
document.querySelector('.allFind').addEventListener('click', () =>{
       searchFunction();
       activeEditor.execCommand('findAll');
       activeEditor.focus();
});
         //КНОПКА СБРОСА VALUE У ИНПУТЯ ПОИСКА ПО ФАЙЛУ
document.querySelector('.deleteValue').addEventListener('click', () =>{ searchInput.value = '';});






////////////////////////ВСЁ ЧТО КАСАЕТСЯ СНИППЕТОВ И ПОДСКАЗОК И ЗАГРУЗКА БАЗЫ ДАННЫХ
let nameSnipet = document.querySelector('.nameSnipet');
let contentSnipet = document.querySelector('.contentSnipet');
let typeFileSnipet = document.querySelector('.typeFileSnipet');
let triggerSnipet = document.querySelector('.triggerSnipet');
let createSnipetButton = document.querySelector('.createSnipetButton');
let listSnipetName = document.querySelector('.listSnipetName');
let listSnipetContent = document.querySelector('.listSnipetContent');
let listSnipetFile = document.querySelector('.listSnipetFile');
let listSnipetTrigger = document.querySelector('.listSnipetTrigger');
let nameDataBase;
let contentDataBase;
let trigerDataBasel;
let modeDataBase;



function noneFunction(){
   listSnipetName.style.display = 'none';
   listSnipetContent.style.display = 'none';
   listSnipetFile.style.display = 'none';
   listSnipetTrigger.style.display = 'none';
}
function bLockFunction(){
   listSnipetName.style.display = 'block';
   listSnipetContent.style.display = 'block';
   listSnipetFile.style.display = 'block';
   listSnipetTrigger.style.display = 'block';
}

// Универсальная функция для открытия базы данных
function openDatabase() {
     return new Promise((resolve, reject) => {
      let request = indexedDB.open("SnippetsDB", 1);
       request.onupgradeneeded = (event) => { 
       let db = event.target.result; // Создаём хранилище сниппетов 
       if (!db.objectStoreNames.contains("snippets")) {
            db.createObjectStore("snippets", { keyPath: "id", autoIncrement: true });
        } // Создаём хранилище подсказок 
         if (!db.objectStoreNames.contains("hints")) { 
            db.createObjectStore("hints", { keyPath: "id", autoIncrement: true }); 
         } 
            // --- Настройки (директория) ---
      if (!db.objectStoreNames.contains("settings")) {
          db.createObjectStore("settings", { keyPath: "id", autoIncrement: true });
      }
    }; 
    request.onsuccess = (event) => 
    resolve(event.target.result); 
    request.onerror = (event) => reject(event); 
    });
 }




//ПЕРЕБОР МАССИВОВ СНИППЕТА/ПОДСКАЗКИ И СОЗДАНИЕ СПИСКА с названием СНИППЕТОВ/ПОДСКАЗОК
function listSnipetsFunction(){
   selectBlockContainer.innerHTML = '';
   for (let i = 0;i < perem.length; i++) {
       nameDataBase = perem[i].name;
       listSnipetFile.value = perem[i].scope;
       modeDataBase = perem[i].scope;
       let selectBlock = document.createElement('div');
       selectBlock.classList.add('selectBlock');
       selectBlock.textContent = nameDataBase;
       selectBlockContainer.append(selectBlock);
   }   
};
 //ВЫБОР МАССИВОВ СНИППЕТА ИЛИ ПОДСКАЗКИ И ИХ ТРИГГЕРА И КОНТЕНТА
function choiceTriggerContent() {
  if(!choiceSnipHints) { 
        return { 
          content: 'content', 
          trigger: 'tabTrigger',
          info: 'Выбран сниппет',
          pust:'Список сниппетов пуст',
          perem: arrSnippet
        };
    } 
    else {
        return { 
          content: 'value', 
          trigger: 'trigger', 
          info: 'Выбрана подсказка',
          pust:'Список подсказок пуст',
          perem: customSuggestions
        };
    }
};





//  //ЗАГРУЗКА ИЗ БАЗЫ ДАННЫХ В МАССИВЫ СНИППЕТА/ПОДСКАЗКИ
function loadAllSnippets(db) {
  arrSnippet = [];
  customSuggestions  = [];
  selectBlockContainer.innerHTML = '';
  openDatabase().then((db) => {
                //Сниппеты
     let snippetsTransaction = db.transaction('snippets', 'readonly');
     let snippetsStore = snippetsTransaction.objectStore('snippets');
     let snippetsPromise = new Promise((resolve, reject) => {
        let request = snippetsStore.getAll();
        request.onsuccess = (e) => resolve(e.target.result);
        request.onerror = (e) => reject(e);
       });
       // --- Подсказки ---
       let hintsTransaction = db.transaction('hints', 'readonly');
       let hintsStore = hintsTransaction.objectStore('hints');
       let hintsPromise = new Promise((resolve, reject) => {
        let request = hintsStore.getAll();
        request.onsuccess = (e) => resolve(e.target.result);
        request.onerror = (e) => reject(e);
    });    

                //загрузка редактора и вкладок
    let settingsTransaction = db.transaction('settings', 'readonly');
    let settingsStore = settingsTransaction.objectStore('settings');
    let settingsPromise = new Promise((resolve, reject) => {
       let request = settingsStore.getAll();
       request.onsuccess = (e) => resolve(e.target.result);
       request.onerror = (e) => reject(e);
    });

    // Ждём, пока оба промиса завершатся
    Promise.all([snippetsPromise, hintsPromise, settingsPromise]).then(([snippets, hints, settings]) => {
      // Обработка сниппетов
      snippets.forEach((snippet) => {
         if(snippet.scope == '_') snippet.scope = '';
           nameDataBase = snippet.name;
           contentDataBase = snippet.content;
           trigerDataBasel = snippet.tabTrigger;
           listSnipetFile.value = snippet.scope;
            modeDataBase = snippet.scope;
               arrSnippet.push({
                 name: nameDataBase,
                 content: contentDataBase,
                 tabTrigger: trigerDataBasel,
                 scope:snippet.scope,
               });
          let selectBlock = document.createElement('div');
          selectBlock.classList.add('selectBlock');
          selectBlock.textContent = nameDataBase;
          selectBlockContainer.append(selectBlock);
          snippetManager.register([snippet], modeDataBase);
         });
         // Обработка подсказок
         hints.forEach((hint) => {
           if(hint.scope === '_') hint.scope = '';
           customSuggestions.push({
             name: hint.name,
             value: hint.value,
             trigger: hint.trigger,
             scope: hint.scope,
             meta: hint.meta
           });
           downloadHints();
         });      
         if(!createSnipetFlag && platform === 'windows'){
            if (settings.length >= 1) {
              for (const setting of settings) {
                  createEditor(setting.name,setting.textFile,setting.firstName);
                   arrEditors.push(setting);
              }
            } 
           else if(settings.length == 0) nonameFileFunction();
        }
         downloadHints();
    if(arrSnippet.length == 0 && !choiceSnipHints) noneFunction();


    }).catch((err) => {
      console.error('Ошибка при загрузке баз:', err);
    });
  });

}

openDatabase().then(() => {
  // После успешного открытия базы данных загружаем сниппеты
     loadAllSnippets();
});












//СОХРАНЕНИЕ СНИППЕТА/ПОДСКАЗИ
function saveSnippet(snippet) {
    let storeName;
    if (snip) {
      storeName = 'hints';
    } 
    else {
      storeName = 'snippets';
    }
  openDatabase().then((db) => {
    // Определяем хранилище
    // Создаём транзакцию для записи
    let transaction = db.transaction(storeName, 'readwrite');
    let objectStore = transaction.objectStore(storeName);
    let getAllRequest = objectStore.getAll();
    // Добавляем объект в хранилище

     getAllRequest.onsuccess = () => {
      const snippets = event.target.result;
      const existingSnippet = snippets.find((s) => s.name === snippet.name);
      if (existingSnippet) {
        // Если сниппет с таким именем уже существует
        windowErrorShow(`Сниппет с именем '${snippet.name}' уже существует,введите другое имя!`);
         return;
      } 
      else{
         let transaction = db.transaction(storeName, 'readwrite');
         let store = transaction.objectStore(storeName);
         let addRequest = store.add(snippet);
      if (!snip) {
          addRequest.onsuccess = () => {
            arrSnippet.push(snippet); 
             console.log('arrSnippet', arrSnippet);
            windowErrorShow(`Сниппет '${snippet.name}' успешно сохранён!`);
          };
      } 
      else {
        customSuggestions.push(snippet); 
        console.log('customSuggestions ', customSuggestions );
          windowErrorShow(`Подсказка'${snippet.name}' успешно сохранёна!`);
      }
      addRequest.onerror = (event) => {
        windowErrorShow(`Ошибка при сохранении: ${event.target.error}`);
      };
    };
   }

  });
}





// НАЖАТИЕ TAB(автоматическая активация сниппета)
tabButton.addEventListener('click', function(e) {
  if (!inputRazv.classList.contains('active') && activeEditor){
    activeEditor.focus();
    let expanded = snippetManager.expandWithTab(activeEditor);
    if (!expanded) document.activeElement.dispatchEvent(tabEvent);
  } 
});



//СОЗДАНИЕ СНИППЕТА/ПОДСКАЗКИ
createSnipetButton.addEventListener('click', () => {
  let snippetName = nameSnipet.value.trim();
  let snippetContent = contentSnipet.value.trim();
  let snippetType = typeFileSnipet.value.trim();
  let snippetTrigger = triggerSnipet.value.trim();
  if (snippetType.length == 0) snippetType = '';
  if (!snippetName || !snippetTrigger || !snippetContent) {
    if (!snippetName) windowErrorShow('Введите имя!');
    if (!snippetTrigger) windowErrorShow('Введите триггер!');
    if (!snippetContent) windowErrorShow('Введите текст!');
    return;
  }
  if (!snip && snippetTrigger.length > 0 && snippetContent.length > 0 && snippetName.length > 0) {
    // Сохраняем как обычный сниппет
    const snippetObject = {
      name: snippetName,
      content: snippetContent,
      tabTrigger: snippetTrigger,
      scope: snippetType || undefined
    };
    snippetManager.register([snippetObject], snippetType); // регистрируем в ACE
    saveSnippet(snippetObject); // сохраняем в IndexedDB
  } 
  else if(snip && snippetTrigger.length > 0 && snippetContent.length > 0 && snippetName.length > 0) {
          customSuggestions.push({
            name:snippetName,
            value: snippetContent,
            trigger: snippetTrigger,
            scope: snippetType,
            meta: "custom"
          });
         saveSnippet(customSuggestions[customSuggestions.length - 1])
  }
          setTimeout(function(){reserValueInput();}, 500);
});






 // РЕГИСТРАЦИЯ ПОДСКАЗКИ
function downloadHints(){
    //  const langTools = ace.require("ace/ext/language_tools");
    // activeEditor.completers = (activeEditor.completers || []).filter(
    //   c => c !== langTools.snippetCompleter
    // );
    if(!completersPerem){
            const langTools = ace.require("ace/ext/language_tools");
            const customCompleter = {
              getCompletions: function (editorInstance, session, pos, prefix, callback) {
                try {
                  const mode = session.$modeId; // например "ace/mode/javascript"

                  const matches = customSuggestions
                    .filter(item => {
                      const trig = item.trigger.toLowerCase();
                      const scope = (item.scope || '').toLowerCase();
                      const prefixMatch = trig.startsWith(prefix.toLowerCase());
                      return prefixMatch && (scope === '' || scope === mode);
                    })
                  .map(item => ({
                    //caption: item.name, // показываем сам контент
                    caption: item.name + " → " + item.trigger,
                    value: item.value,   // вставляем этот же контент
                    meta: item.meta || "custom",
                    score: Infinity
                    // при желании можно добавить snippet: true, если хотите, чтобы вставлялось как сниппет
                  }));

                  callback(null, matches);
                } catch (err) {
                  console.error("customCompleter error:", err);
                  callback(null, []);
                }
              }
            };

            // ✅ Получаем список уже добавленных комплитеров
            const currentCompleters = langTools.getCompleters
              ? langTools.getCompleters()
              : [];

            // Проверяем, не добавлен ли уже наш комплитер
            const alreadyAdded = currentCompleters.some(
              c => c.getCompletions === customCompleter.getCompletions
            );

            if (!alreadyAdded) {
              langTools.addCompleter(customCompleter);
            //  console.log("✅ Custom completer зарегистрирован глобально для всех редакторов");
            }
               completersPerem = true;
    }
    
}







  //СБРОСИТЬ ЗНАЧЕНИЯ В ПОЛЯХ ВВОДА
function reserValueInput(){
    contentSnipet.style.height = '60px';
    if(nameSnipet.value.length > 0) nameSnipet.value = '';
    if(contentSnipet.value.length > 0)contentSnipet.value = '';
    if(typeFileSnipet.value.length > 0)typeFileSnipet.value = '';
    if(triggerSnipet.value.length > 0)triggerSnipet.value = '';
    if(listSnipetName.value.length > 0) listSnipetName.value = '';
    if(listSnipetContent.value.length > 0) listSnipetContent.value = '';
    if(listSnipetFile.value.length > 0) listSnipetFile.value = '';
    if(listSnipetTrigger.value.length > 0) listSnipetTrigger.value = '';
}
//КРЕСТИК ЗАКРЫТЬ СОЗДАНИЕ СНИППЕТА
document.querySelector('.clozeCreateSnipet').addEventListener('click', () =>{
    reserValueInput();
    createSnipetHints.style.display = 'none';
    createSnipet.style.display = 'none';
});
//КОНПКА ПОКАЗАТЬ БЛОК СОЗДАТЬ СНИППЕТ
document.querySelector('.snipetOpen').addEventListener('click', () =>{
    snip = false;
    createSnipetHints.style.display = 'block';
   openClozeFunction(selectBlockFirst,pencilMenu,snipetList,choiceBlock,selectBlockContainer,createSnipetButton, 'Создать сниппет', createSnipet);
   listSnipetsFunction();
   reserValueInput();
});
//КНОПКА ПОКАЗАТЬ БЛОК СОЗДАТЬ ПОДСКАЗКУ
document.querySelector('.hintsOpen').addEventListener('click', () =>{
   createSnipetHints.style.display = 'block';
   snip = true;
   openClozeFunction(selectBlockFirst,pencilMenu,snipetList,choiceBlock,selectBlockContainer,createSnipetButton, 'Создать подсказку',createSnipet);
   listSnipetsFunction();
    reserValueInput();
});
   //КРЕСТИК ЗАКРЫТЬ СПИСОК СНИППЕТОВ
document.querySelector('.clozeListSnipet').addEventListener('click', () =>{
     createSnipetHints.style.display = 'none';
     snipetList.classList.add('hide');
     selectBlockContainer.classList.remove('active');
     choiceBlock.classList.remove('show');
     choiceBlock.textContent = 'Подсказки';
     choiceBlockFirst.children[0].textContent = 'Сниппеты';
     choiceBlock.setAttribute('data-choice', 'hints');
     choiceSnipHints = false;
});

function openClozeFunction(a,b,c,d,e,f,g,h){
       f.textContent = g;
       h.style.display = 'block';
       b.classList.remove('active');
       c.classList.add('hide');
       d.classList.remove('show');
       e.classList.remove('active');
       a.classList.remove('active');
}
 //КНОПКА ПОКАЗАТЬ СПИСОК СНИППЕТОВ
 listSnippets.addEventListener('click', () =>{
   createSnipetHints.style.display = 'block';
   createSnipetFlag = true;
   snipetList.classList.remove('hide');
   pencilMenu.classList.remove('active');
   createSnipet.style.display = 'none';
    reserValueInput();
  // openDatabase().then(() => {
    loadAllSnippets();
      // После успешного открытия базы данных загружаем сниппеты
       setTimeout(function(){
           snipetsList();
           if(arrSnippet.length > 0) rewriteSnipetButton.style.display = 'block';
              if(selectBlockContainer.children.length > 1){
                 let selectBlock = document.querySelectorAll('.selectBlock');
                  selectBlock[0].classList.add('hide');
              }
              createSnipetFlag = false;
       },150);
  // });
});
// ВБРАТЬ СНИППЕТ/ ПОДСКАЗКУ ИЗ СПИСКА
selectBlockFirst.addEventListener('click', () =>{
   let {perem} = choiceTriggerContent();
    if(perem.length > 1 ){
       selectBlockContainer.classList.toggle('active');
       selectBlockFirst.classList.toggle('active');
    }    
});
let contentChoiceBlock;
let contentChoiceBlockFirst;
 // ОТКРЫТИЕ/ЗАКРЫТИЕ СПИСКА СНИППЕТОВ/ПОДСКАЗОК
choiceBlockFirst.addEventListener('click', () =>{
     choiceBlock.classList.toggle('show');
});
 // ВЫЬОР СНИППЕТА ИЛИ ПОДСКАЗКИ
choiceBlock.addEventListener('click', (e) =>{
  let choiceBlockData = choiceBlock.dataset.choice;
  contentChoiceBlock = choiceBlock.innerText
  contentChoiceBlockFirst = choiceBlockFirst.children[0].innerText;
    if(choiceBlockData  == 'hints'){
     choiceBlockFirst.children[0].textContent = contentChoiceBlock;
      choiceBlock.textContent = contentChoiceBlockFirst;
      choiceBlock.setAttribute('data-choice', 'snip');
      choiceSnipHints = true;
      perem = customSuggestions; 
    }    
    else if(choiceBlockData  == 'snip'){
     choiceBlockFirst.children[0].textContent = contentChoiceBlock;
      choiceBlock.textContent = contentChoiceBlockFirst;
      choiceBlock.setAttribute('data-choice', 'hints');
       choiceSnipHints = false;
       perem = arrSnippet;
    }
    snipetsList();
   choiceBlock.classList.remove('show');
   listSnipetsFunction();
   hideFirstSelectBlock(e);
});

// КНОПКА Выбор сниппетов
snipetList.addEventListener('click', (e) =>{
   hideFirstSelectBlock(e);
});
     // ФУНКЦИЯ ВЫБОРА СНИППЕТА
function hideFirstSelectBlock(e){
   let innTextSnipet;
   if(e.target.classList.contains('selectBlock')){
      let {content, trigger, perem, info} = choiceTriggerContent();
      innTextSnipet = e.target.innerText;
      selectBlockFirst.children[0].innerText = info + ' ' + innTextSnipet;
      selectBlockContainer.classList.remove('active');
      selectBlockFirst.classList.remove('active');
      rewriteSnipetButton.style.display = 'block';
      removeSnippet.style.display = 'block';
      for(let i = 0;i < perem.length;i++){
         if(perem[i].name == innTextSnipet){
           listSnipetName.value =  perem[i].name;
           if(perem[i][content].length > 0) listSnipetContent.value = perem[i][content];
           listSnipetFile.value = perem[i].scope;
            listSnipetTrigger.value = perem[i][trigger];
         }
      }
      for(let i = 0;i < selectBlockContainer.children.length; i++){
          selectBlockContainer.children[i].classList.remove('hide');
        if(innTextSnipet == selectBlockContainer.children[i].innerText){
               selectBlockContainer.children[i].classList.add('hide');
        }
      }
   }
   if(e.target.classList.contains('choiceBlock')){     
         if(selectBlockContainer.children.length > 0) selectBlockContainer.children[0].classList.add('hide');
   }
}

 //ФУНКЦИЯ ПОКАЗА/СКРЫТИЯ ПОЛЕЙ ВВОДА ЕСЛИ КОЛЛ-ВО СНИППЕТОВ/ПОДСКАЗОК НЕ РАВНО НУЛЮ или равно нулю
function snipetsListChoice(){
   let {perem} = choiceTriggerContent();
   if(perem.length > 0){
      removeSnippet.style.display = 'block';
      bLockFunction();
   }
   else if(perem.length == 0){
      removeSnippet.style.display = 'none';
      noneFunction();
   }
}


function snipetsList(){
let {perem,content,trigger, info, pust} = choiceTriggerContent();
         if(perem.length > 0){
              selectBlockFirst.children[0].innerText = info + ' ' + perem[0].name;
              listSnipetName.value = perem[0].name;
              listSnipetContent.value = perem[0][content];
               listSnipetFile.value = perem[0].scope;
              listSnipetTrigger.value = perem[0][trigger];
        }
         else if(perem.length == 0){
           selectBlockFirst.children[0].innerText = pust;
    }
     snipetsListChoice();
}
   //ПЕРЕДЕЛАТЬ ПОДСКАЗКУ/СНИППЕТ
rewriteSnipetButton.addEventListener('click', () =>{
      let baza;
   let {perem,content,trigger} = choiceTriggerContent();
      if(!choiceSnipHints){
         baza = 'snippets'
      }
      else baza = 'hints'
    let snippetName = listSnipetName.value;
    let snippetContent = listSnipetContent.value;
    let snippetType = listSnipetFile.value;
    let snippetTrigger = listSnipetTrigger.value;
  if (snippetName.length > 0 && snippetTrigger.length > 0) {
    // Открываем IndexedDB
    openDatabase().then((db) => {
      let transaction = db.transaction(baza, 'readwrite');
      let store = transaction.objectStore(baza);
      // Перебираем все объекты в базе данных с помощью курсора
      let found = false; // Флаг, чтобы понять, был ли найден сниппет
      let cursorRequest = store.openCursor();
      cursorRequest.onsuccess = (event) => {
        let cursor = event.target.result;
        if (cursor) {
          let existingSnippet = cursor.value;
          // Проверяем, совпадает ли имя сниппета
          if (existingSnippet.name === snippetName) {
             found = true;
            // Проверяем, были ли изменения
            if (existingSnippet[content] !== snippetContent || existingSnippet[trigger] !== snippetTrigger || snippetType != existingSnippet.scope) {
              // Обновляем содержимое существующего сниппета
              existingSnippet[content] = snippetContent;
              existingSnippet[trigger] = snippetTrigger;
              existingSnippet.scope = snippetType;
              // Сохраняем обновлённый сниппет
              let updateRequest = cursor.update(existingSnippet);
                   let snippetObject = {
                        [content]: snippetContent,  
                        [trigger]: snippetTrigger
                      };
              // Регистрируем сниппет в ACE
              snippetManager.register([snippetObject], snippetType);
              snippetManager.expandWithTab(activeEditor);
              updateRequest.onsuccess = () => {
              if(baza == 'snippets') windowErrorShow(`Сниппет '${snippetName}' успешно обновлён!`);
              else if(baza == 'hints') windowErrorShow(`Подсказка '${snippetName}' успешно обновлёна!`);
               for (let i = 0; i < perem.length; i++) {
                  if (snippetName === perem[i].name) {
                    if (perem[i][content] !== snippetContent) {
                       perem[i][content] = snippetContent;
                    }
                    if (perem[i][trigger] !== snippetTrigger) {
                       perem[i][trigger] = snippetTrigger;
                    }
                    if (perem[i].scope !== snippetType) {
                       perem[i].scope = snippetType;
                    }
                    break;
                  }
                }
                      console.log(arrSnippet, 'массив после изменения');
              };
              updateRequest.onerror = (event) => {
                windowErrorShow(`Ошибка при обновлении сниппета: ${event.target.error}`);
              };
            }
             else {
              windowErrorShow('Сниппет не изменён, сохранение не требуется.');
            }
            return;
          }
          // Продолжаем движение курсора
          cursor.continue();
        } 
        else if (!found) {
          windowErrorShow('Сниппет с таким именем не найден.');
        }
      };
    });
  }
  else {
    windowErrorShow('Введите имя и тригер сниппета для обновления.');
  }
});




   //УДАЛЕНИЕ СНИППЕЕТА
removeSnippet.addEventListener('click', () =>{
   let baza;
   let {perem,content,trigger, pust} = choiceTriggerContent();
      if(!choiceSnipHints) baza = 'snippets'
      else baza = 'hints'
    openDatabase().then((db) => {
    let snippetNameToDelete = listSnipetName.value;
    // Создаем транзакцию для чтения и записи в хранилище 'snippets'
    let transaction = db.transaction(baza, 'readwrite');
    let objectStore = transaction.objectStore(baza);
       console.log(objectStore, 'транзакция');
    // Открываем курсор для перебора всех записей
    let request = objectStore.openCursor();
    request.onsuccess = (event) => {
      let cursor = event.target.result;
      if (cursor) {
        let snippet = cursor.value;
        // Проверяем, совпадает ли имя сниппета с тем, которое в поле ввода
        if (snippet.name === snippetNameToDelete) {
          // Удаляем сниппет, если имя совпадает
          let deleteRequest = cursor.delete();
          deleteRequest.onsuccess = () => {
             for (let i = 0; i < perem.length; i++) {
                  if (listSnipetName.value === perem[i].name) {
                      perem.splice(i, 1);
                      break;
                  }
              }
              for (let i = 0; i < selectBlockContainer.children.length; i++) {
                   let selectBlockContainerChildren = selectBlockContainer.children[i];
                if(selectBlockContainerChildren.textContent ==  snippetNameToDelete){
                    selectBlockContainerChildren.remove();
                    rewriteSnipetButton.style.display = 'none';
                    break;
                }
              }
            windowErrorShow(`Сниппет '${snippetNameToDelete}' успешно удалён!`);
                Object.keys(snippetManager.snippetMap).forEach(scope => {
                    // Получаем массив сниппетов для каждого scope
                    let snippetsForScope = snippetManager.snippetMap[scope];
                    // Ищем сниппет по имени в массиве сниппетов
                    for (let i = 0; i < snippetsForScope.length; i++) {
                      let snippetScop = snippetsForScope[i];
                      // Если имя сниппета совпадает с переданным, удаляем его
                      if (snippetScop.name === snippetNameToDelete) {
                        snippetsForScope.splice(i, 1); // Удаляем сниппет из массива
                        console.log(`Сниппет '${snippetNameToDelete}' удалён из scope '${scope}'`);
                        break; // Прекращаем дальнейший поиск, если нашли и удалили
                      }
                    }
                  });
                reserValueInput();
                 if(perem.length > 0){
                   selectBlockFirst.children[0].textContent = perem[0].name;
                   listSnipetName.value = perem[0].name;
                   listSnipetContent.value =  perem[0][content];
                   listSnipetFile.value =  perem[0].scope;
                   listSnipetTrigger.value =  perem[0][trigger];
                   selectBlockContainer.children[0].classList.add('hide');
                 }
               console.log(perem, 'массив после удаления');
               if(perem.length == 0) {
                   selectBlockFirst.children[0].innerText = pust;
                   noneFunction();
                   rewriteSnipetButton.style.display = 'none';
                   removeSnippet.style.display = 'none';
               }
          };
          deleteRequest.onerror = (event) => {
            windowErrorShow(`Ошибка при удалении сниппета: ${event.target.error}`);
          };
          return;
        } 
        else {
          // Переходим к следующему элементу
          cursor.continue();
        }
      }
    };
    // request.onerror = (event) => {
    //   windowErrorShow(`Ошибка при получении сниппетов: ${event.target.error}`);
    // };
  });
});


























      //ФУНКЦИИ ИНСТРУМЕНТОВ
document.querySelector('.indentRight').addEventListener('click', () =>{ activeEditor.execCommand('blockindent')});
document.querySelector('.indentLeft').addEventListener('click', () =>{ activeEditor.execCommand('blockoutdent')});
document.querySelector('.stringUp').addEventListener('click', () =>{ activeEditor.execCommand('movelinesup')});
document.querySelector('.stringDown').addEventListener('click', () =>{ activeEditor.execCommand('movelinesdown')});
document.querySelector('.commenting').addEventListener('click', () =>{ activeEditor.execCommand('togglecomment')});
document.querySelector('.cloneStringUp').addEventListener('click', () =>{activeEditor.execCommand('copylinesup')});
document.querySelector('.cloneStringDown').addEventListener('click', () =>{activeEditor.execCommand('copylinesdown')});
document.querySelector('.collapseButton').addEventListener('click', () =>{activeEditor.execCommand('foldOther')});
document.querySelector('.expandButton').addEventListener('click', () =>{activeEditor.execCommand('unfoldall')});
// document.querySelector('.collapseExpan').addEventListener('click', () =>{activeEditor.execCommand('toggleFoldWidget')});
document.querySelector('.nextTeg').addEventListener('click', () =>{activeEditor.execCommand("jumptomatching");});



 



//Создание консоли и Вывод в консоль
// function makeCaptureScriptTag() {
//     // Скрипт, который будет помещён внутрь iframe и перехватит console / window.onerror.
//     let capture = "(function(){\n" +
//         "  function send(type, args){\n" +
//         "    try {\n" +
//         "      parent.postMessage({source:'iframe-console', type:type, args:args}, '*');\n" +
//         "    } catch(e){}\n" +
//         "  }\n" +
//         "  function formatArg(arg){\n" +
//         "    if(arg === null) return 'null';\n" +
//         "    if(typeof HTMLElement !== 'undefined' && arg instanceof HTMLElement) return arg.outerHTML;\n" +
//         "    if(typeof NodeList !== 'undefined' && arg instanceof NodeList) return Array.from(arg).map(function(el){return el.outerHTML;}).join('\\n');\n" +
//         "    if(Array.isArray(arg)) return '[' + arg.map(formatArg).join(', ') + ']';\n" +
//         "    if(arg instanceof Error) return arg.stack || arg.message;\n" +
//         "    if(typeof arg === 'object' && arg !== null){ try{ return JSON.stringify(arg); }catch(e){ return String(arg); } }\n" +
//         "    return String(arg);\n" +
//         "  }\n" +
//         "  ['log','error','warn','info','debug'].forEach(function(m){\n" +
//         "    let orig = console[m];\n" +
//         "    console[m] = function(){\n" +
//         "      try{ orig.apply(console, arguments); }catch(e){}\n" +
//         "      let out = Array.prototype.map.call(arguments, formatArg);\n" +
//         "      send(m, out);\n" +
//         "    };\n" +
//         "  });\n" +
//         "  window.onerror = function(message, source, lineno, colno, error){\n" +
//         "    send('error', [message + ' at ' + source + ':' + lineno + ':' + colno]);\n" +
//         "  };\n" +
//         "})();\n";
//     return "<script>" + capture.replace(/<\/script>/gi, "<\\/script>") + "</script>";
// }

// // Нажатие кнопки — собираем код и загружаем iframe
 document.querySelector('.browserButton').addEventListener('click', function(){
     consoleBlockChild = document.querySelector('.consoleBlock').classList.remove('hide');
     consoleFunction();
  //  allLogs.forEach(log => createLogBlock(log.message, log.type)); // восстанавливаем все логи
 }); 













// document.querySelector('.reloadBrowser').addEventListener('click', function(){
//     consoleBlockChild.innerHTML = '';
//     reloadBrowser();
// }); 
// function reloadBrowser(){
//     container.style.display = 'none';
//    
//     iframeBlock.style.display = 'block';
//     let userCode = activeEditor.getValue();
//     let trimmed = (userCode || "").trim();
//     // Если это HTML
//     if (trimmed.startsWith('<')) {
//         let tag = makeCaptureScriptTag();
//         let modified = userCode;
//         if (/<head[\s>]/i.test(userCode)) modified = userCode.replace(/<head[^>]*>/i, function (m) { return m + tag; });
//         else if (/<body[\s>]/i.test(userCode)) modified = userCode.replace(/<body[^>]*>/i, function (m) { return m + tag; });
//         else  modified = tag + userCode;
//         iframe.srcdoc = modified;
//     }
//      else if (trimmed.startsWith("nav") || trimmed.includes("{")) {
//         let tag = makeCaptureScriptTag();
//         let cssShell = "<!doctype html><html><head>" + tag +
//             "<style>" + userCode + "</style>" +
//             "</head><body></body></html>";
//         iframe.srcdoc = cssShell;
//     } 
//     else {
//         let tag = makeCaptureScriptTag();
//         let shell = '<!doctype html><html><head>' + tag + '</head><body>' +
//             '<script>' +
//             'window.addEventListener("message", function(e){\n' +
//             '  if(e.data && e.data.type === "runCode"){\n' +
//             '    try{ eval(e.data.code); } catch(err){ console.error(err); }\n' +
//             '  }\n' +
//             '}, false);\n' +
//             'parent.postMessage({type:"iframeReady"}, "*");\n' +
//             '</script></body></html>';
//         iframe.srcdoc = shell;
//         function onReady(ev) {
//             if (ev.data && ev.data.type === 'iframeReady') {
//                 window.removeEventListener('message', onReady);
//                 try {
//                     iframe.contentWindow.postMessage({ type: 'runCode', code: userCode }, '*');
//                 } 
//                 catch (e) {
//                     console.error(e);
//                 }
//             }
//         }
//         window.addEventListener('message', onReady);
//     }
// }
// // Приём сообщений из iframe — пишем в consoleBlock
// window.addEventListener('message', function (event) {
//     if (!event.data) return;
//     if (event.data.source !== 'iframe-console') return;
//     let t = event.data.type;
//     let a = event.data.args;
//     let text = Array.isArray(a) ? a.join(' ') : String(a || '');
//     let line = document.createElement("div");
//     line.textContent = "[" + t.toUpperCase() + "] " + text;
//     // Красим в зависимости от типа
//     if (t === "error") line.style.color = "red";
//     else if (t === "warn") line.style.color = "orange";
//     else if (t === "info") line.style.color = "deepskyblue";
//     else line.style.color = "grey";
//     line.style.fontSize = '14px';
//     consoleBlockChild.appendChild(line);
//     consoleBlockChild.scrollTop = consoleBlockChild.scrollHeight; // автопрокрутка
// });


// // закрыть консоль
// clozeConsole.addEventListener('click', () => {consoleBlockChild.innerHTML = '';});
// consoleButton.addEventListener('click', () => {consoleBlock.classList.toggle('activeConsole');});
// backBrowser.addEventListener('click', () => {
//     iframeBlock.style.display = 'none';
//     consoleBlock.classList.remove('activeConsole')
//     container.style.display = 'block';
//    
//     consoleBlockChild.innerHTML = ''; // очищаем
//     iframe.srcdoc = '';
// });













  //ФУНКЦИЯ МУЛЬТИКУРСОРА
function handlePointer(e) {
   if(ctrlActive  && !shiftActive && !altActive){
       let clientX, clientY;
       if (e.type === "touchstart") {
           let touch = e.touches[0];
           clientX = touch.clientX;
           clientY = touch.clientY;
       } 
       else {
           clientX = e.clientX;
           clientY = e.clientY;
       }
       // Определяем позицию курсора в тексте
       let pos = activeEditor.renderer.screenToTextCoordinates(clientX, clientY);
       let cursorCount;
       if (ctrlActive && !shiftActive && !altActive) {
           e.preventDefault();
           e.stopPropagation();
           // создаём новый Range в этой точке
           let range = new Range(pos.row, pos.column, pos.row, pos.column);
           // Добавляем новый курсор
           activeEditor.selection.addRange(range);
           cursorCount = activeEditor.selection.getAllRanges().length;
           if (cursorCount >= 2) multiCurs = true;
           else if (cursorCount < 2) {
               multiCurs = false;
               activeEditor.selection.clearSelection();
           }
       } 
       else {
           multiCurs = false;
          if (cursorCount < 2) activeEditor.selection.clearSelection();
       }
       let selectedText = activeEditor.getSelectedText();
      setTimeout(function(){if(selectedText.length > 0 && !customMenu.classList.contains('active')) activeEditor.clearSelection();},400) 
  }
}
 



  //КОНСОЛЬ
function consoleFunction() {
      const consoleBlockChild = document.querySelector('.consoleBlockChild');
      // Вспомогательная функция для вывода текста
      function writeToConsole(text) {
        const line = document.createElement("div");
        line.textContent = text;
        consoleBlockChild.appendChild(line);
        consoleBlockChild.scrollTop = consoleBlockChild.scrollHeight; // автопрокрутка вниз
        line.style.fontSize = '14px';
        line.style.fontWeight = 'bold';
        line.style.borderBottom = '1px solid #ccc';
        line.style.padding = '3px 0';
      }
      // Ловим глобальные ошибки
      window.onerror = function (message, source, lineno, colno, error) {
        writeToConsole(`❌ ${message} at ${source}: ${lineno}: ${colno}`);
        if (error && error.stack) {
          writeToConsole(`Stack trace: ${error.stack}`);
        }
      };
      // Сохраняем оригинальные методы консоли
      const originalLog = console.log;
      const originalError = console.error;
      const originalWarn = console.warn;
      const originalInfo = console.info;
      const originalDebug = console.debug;
      // Переопределяем console.log
      console.log = function(...args) {
        originalLog.apply(console, args);
        writeToConsole(`📗 LOG: ${args.join(" ")}`);
      };
      console.error = function(...args) {
        originalError.apply(console, args);
        writeToConsole(`❌ ERROR: ${args.join(" ")}`);
      };
      console.warn = function(...args) {
        originalWarn.apply(console, args);
        writeToConsole(`⚠️ WARN: ${args.join(" ")}`);
      };
      console.info = function(...args) {
        originalInfo.apply(console, args);
        writeToConsole(`ℹ️ INFO: ${args.join(" ")}`);
      };
      console.debug = function(...args) {
        originalDebug.apply(console, args);
        writeToConsole(`🐞 DEBUG: ${args.join(" ")}`);
      };
    }
    consoleFunction();




// КОНСОЛЬ
// function createLogBlock(message, type) {
//   const consoleBlockChild = document.querySelector('.consoleBlockChild');
//     let wrapper1 = document.createElement('div');
//     wrapper1.style.borderBottom = '1px solid #ccc';
//     wrapper1.style.padding = '4px 0';
//     wrapper1.style.background = type === 'error' ? '#FCEBEB' : type === 'warn' ? '#FEF6D5'  : '#fff';
//      wrapper1.style.color ='#000';
//      wrapper1.style.fontSize = '14px';
//     // Если это объект, создаём раскрываемый JSON
//     if (typeof message === 'object' && message !== null) {
//         let summary = document.createElement('span');
//         summary.textContent = type.toUpperCase() + ' ' + (Array.isArray(message) ? '[Array]' : '[Object]');
//         summary.style.cursor = 'pointer';
//         summary.style.fontWeight = 'bold';
//         summary.onclick = () => {
//             let details = wrapper1.querySelector('details');
//             if (details) details.open = !details.open;
//         };
//         wrapper1.appendChild(summary);

//         let details = document.createElement('details');
//         let pre = document.createElement('pre');
//         pre.textContent = JSON.stringify(message, null, 2);
//         pre.style.margin = '4px 0 0 10px';
//         details.appendChild(pre);
//         wrapper1.appendChild(details);
//     }
//      else wrapper1.textContent = message;

//     consoleBlockChild.appendChild(wrapper1);
//     consoleBlockChild.scrollTop = consoleBlockChild.scrollHeight; // скроллим вниз
// }
    
//    function consoleMessFumction(...args){
//     // вспомогательная функция для обработки вывода
//     function handleConsoleOutput(args, type) {
//         let combined = args.map(arg => 
//             typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
//         ).join(' ');
        
//         // сохраняем в массив
//         allLogs.push({message: combined, type});
        
//         // выводим в блок
//         createLogBlock(combined, type);
//     }
//       // Переопределяем стандартные консольные методы
//       let originalConsole = {
//         log: console.log,
//         error: console.error,
//         warn: console.warn,
//         info: console.info
//       };
//        // переопределяем методы
//     console.log = function(...args) {
//         handleConsoleOutput(args, 'log');
//         originalConsole.log.apply(console, args);
//     };
//     console.error = function(...args) {
//         handleConsoleOutput(args, 'error');
//         originalConsole.error.apply(console, args);
//     };
//     console.warn = function(...args) {
//         handleConsoleOutput(args, 'warn');
//         originalConsole.warn.apply(console, args);
//     };
//     console.info = function(...args) {
//         handleConsoleOutput(args, 'info');
//         originalConsole.info.apply(console, args);
//     };
//   }

//  consoleMessFumction();





document.querySelector('.clozeConsol ').addEventListener('click', function(){
    document.querySelector('.consoleBlock').classList.add('hide');
  //  document.querySelector('.consoleBlockChild').textContent = '';

})











   //////////ПРЕПРОЦЕССОРЫ
 document.querySelector('.preprosOpen').addEventListener("click", function(){
     preprosContainer.classList.toggle('active');
});
// Функция для компиляции LESS
async function campilePreproFunction() {
  let outputEl = document.querySelector('.consoleBlockChild');
  let code = activeEditor.getValue();
  let pugLoaded = false;
  outputEl.textContent = ''; 
  try {
    let result;
    let css = '';
    let pugSource = activeEditor.getValue(); 
    // 1️⃣ Компиляция препроцессоров
    if (fileName === "less") {
      let less = await import("less"); 
      result = await less.render(code); 
      css = result.css;
     // let cssCamp =  beautifyCss(css, { indent_size: 2, preserve_newlines: true })
      activeEditor.setValue(css, -1);
    } 
    else if (fileName === "sass" || fileName === "scss") {
      let sass = await import("sass");
      if (fileName === "scss") {
        result = sass.compileString(code);
      } 
      else {
        result = sass.compileString(code, { syntax: "indented" }); // SASS синтаксис
      }
      css = result.css;
         activeEditor.setValue(css, -1);
    } 
    else if (fileName === "postcss") {
      let postcss = (await import("postcss")).default;
      result = await postcss([]).process(code, { from: undefined });
      css = result.css;
    }    
    else if (fileName === "pug") {
         if (pugLoaded) return;
          let script = document.createElement('script');
          script.src = '/js/pug-mini.js';
          script.onload = () => {
            pugLoaded = true;
            let pugSource = activeEditor.getValue(); // берём код из ACE
            let template = pugMini.compile(pugSource);
            let htmlOutput = template({});
            let formattedHtml = beautifyHtml(htmlOutput, { indent_size: parseInt(rangeSliderTabs.value), preserve_newlines: true });
            activeEditor.setValue(formattedHtml, -1);
          };
          script.onerror = () => {
            console.error('Не удалось загрузить pug-min.js');
          };
            const mainScript = document.querySelector('script[src="main.js"]');
            if (mainScript) document.body.insertBefore(script, mainScript);
    }
   if(fileName != "pug" && fileName != undefined && document.querySelector('.autopreficsOffOn').classList.contains('active')){
    // 2️⃣ Обработка CSS через Autoprefixer
        let postcss = (await import("postcss")).default;
        let autoprefixer = (await import("autoprefixer")).default;
        // const prefixed = await postcss([autoprefixer]).process(css, { from: undefined }); // для новых браузеров многих префиксов нет(не нужны в новых)
            let prefixedResult = await postcss([  //Для старых браузеров,вставляет вообще все префиксы
          autoprefixer({
            overrideBrowserslist: [
              'last 10 Chrome versions',
              'last 10 Android versions',
              'ie 10',
              'ie 11'
            ],
              grid: true  // 🔑 включаем поддержку CSS Grid
          })
        ]).process(css, { from: undefined });
           activeEditor.setValue(prefixedResult.css, -1); // -1 чтобы курсор остался в начале
           return prefixedResult.css;
       }
         // rezult = null;
     } 
          catch(error) {
            if(error)campilePrepros(error);
            
          }
}

 ///функция всплывающей подсказки
function tooltipHideSchow(tooltipText){
    campilLessTooltipChild.textContent = '';
    clearTimeout(campilTemeout);
     campilLessTooltipChild.textContent = tooltipText;
    campilLessTooltip.classList.add('active');
    campilTemeout = setTimeout(() => {
        campilLessTooltip.classList.remove('active');
    }, 9000);
}

document.querySelector('.campileLess').addEventListener('click', function(){
    if(fileName == false) {
       tooltipHideSchow('Вкючите препросессор в меню!');
    }
    else campilePreproFunction();
});
//Закрыть подсказку
document.querySelector('.clozeTooltipCampil').addEventListener('click', function() {
  campilLessTooltip.classList.remove('active');
  clearTimeout(campilTemeout);
});

function campilePrepros(error = null, css = '') {
  if (error) {
    console.log(error);
    campilLessTooltipChild.style.color = 'red';
    tooltipHideSchow(error)
  } 
}
            ///////////КОНЕЦ ПРЕПРОЦЕССОРОВ                          
                    


  //ФУНКЦИЯ ИЗМЕНЕНИЯ ОТСУПОВ
function reindentCode(editor, tabSize, useSoftTabs = true) {
  let session = editor.session;
  let value = session.getValue();
  let lines = value.split('\n');
  // Проверяем текущие настройки
  let currentTabSize = session.getTabSize();
  let currentUseSoftTabs = session.getUseSoftTabs();
  // Настраиваем редактор
  session.setTabSize(tabSize);
  session.setUseSoftTabs(useSoftTabs);
  // Если хочешь просто поменять отображение — всё, готово
  // Если нужно реально перестроить код:
  let tabChar = useSoftTabs ? ' '.repeat(tabSize) : '\t';
  let reformatted = lines.map(line => {
    // Определяем уровень отступа по количеству табов/пробелов
    let indentMatch = line.match(/^[\t ]*/)[0];
    let indentLevel = Math.floor(
      (currentUseSoftTabs ? indentMatch.length / currentTabSize : indentMatch.length)
    );
    // Перестраиваем отступы
    return tabChar.repeat(indentLevel) + line.trimStart();
  }).join('\n');
  session.setValue(reformatted);
};      


                  




//СОХРАНЕНИЕ ПОЗИЦИИ КУРСОРА И ПРОКРУТКИ ДЛЯ ПОДАЛЬШЕГО ВОСТАНОВЛЕНИЯ ПОЗИИ ПРИ ОТКРЫТИИ ФАЙЛА(АВТОПРОКРУТКА)
// При закрытии/выключении сохраняем в localStorage
function saveEditorState() {
    let cursorPos = activeEditor.getCursorPosition(); 
    let scrollTop = activeEditor.session.getScrollTop(); 
    localStorage.setItem("editorCursor", JSON.stringify(cursorPos));
    localStorage.setItem("editorScroll", scrollTop);
}
// При загрузке восстанавливаем
function restoreEditorState() {
    let savedCursor = JSON.parse(localStorage.getItem("editorCursor"));
    let savedScroll = localStorage.getItem("editorScroll");
    if (savedCursor) {
        activeEditor.moveCursorTo(savedCursor.row, savedCursor.column);
    }
    if (savedScroll !== null) {
        activeEditor.session.setScrollTop(parseInt(savedScroll, 10));
    }
            //Перемещает курсор к выбранной строке
     // activeEditor.scrollToLine(match.row, true, true, function() {});
}
window.addEventListener("beforeunload", saveEditorState); //Сохраняем при закрытии вкладки или смене файла сохраняем














 ///////////КНОПКИ ОТКРЫТИЯ,СОЗДАНИЯ,ПЕРЕИМЕНОВАНИЯ,СОХРАНЕНИЯ ФАЙЛОВ И СОХРАНЕНИЯ В БАЗУ ДАННЫХ

 let savedFileInfo = {};
 let saveFile = false;
 let activeTabData;
 let existingFile;

openFileButton.addEventListener('click', async function(){
   sidebarFlag = false;
   directoryStack = [];
    currentDirectoryDisplay.innerHTML = '';
   if (platform === "android") {
           openFileFunctionAndroid()
   }
   else if (platform = "windows") {
     await openFileFunction();
   }

});

createFileButton.addEventListener('click',  function(){
     nonameFileFunction();
})
saveButton.addEventListener('click',  function(){
  sidebarFlag = false;
  if (platform === "android"){
       if(activeEditor.container.dataset.save == 'false') saveNewFileForDisk();
       else if(activeEditor.container.dataset.save == 'true') saveFileFOrDisk();
  }
   else if (platform = "windows"){
      if(activeEditor.container.dataset.save == 'false') saveNewFileForDisk();
      else if(activeEditor.container.dataset.save == 'true') saveFileFOrDisk();
   }
})

tabs.addEventListener('click', function(e){
   let rezult;
   let activeRed;
   let clickedTab = e.target.closest('.tab');
   let clickedTabData = clickedTab.dataset.editorId;
   if(tabs.children){
        let rezult = pereb(clickedTabData, activeRed);
        // Проверяем, найдено ли число
        if(e.target.tagName.toLowerCase() === 'button'){
            e.stopPropagation();
            let clickedButtonClose = e.target
            let closeEditir = document.getElementById(clickedTabData);
            let tabId = clickedButtonClose.closest('.tab');
            let allTabs = Array.from(tabs.children);  
            let tabIndex = allTabs.indexOf(clickedTab); 
            deleteFileFromDatabase(clickedTabData);

           if(allTabs.length > 1 && tabIndex != 0 && clickedButtonClose.closest('.active')){
             allTabs[tabIndex - 1].classList.add('active');
              document.getElementById(allTabs[tabIndex - 1].dataset.editorId).style.display = 'block';
              let newEdit = pereb(allTabs[tabIndex - 1].dataset.editorId, activeRed);
               activeEditor = newEdit.editor;
           }   
           if(allTabs.length > 1 && tabIndex == 0 && clickedButtonClose.closest('.active')){
              allTabs[tabIndex + 1].classList.add('active');
              document.getElementById(allTabs[tabIndex + 1].dataset.editorId).style.display = 'block';
              let newEdit = pereb(allTabs[tabIndex + 1].dataset.editorId, activeRed);
               activeEditor = newEdit.editor;
           }
          if(allTabs.length > 1){
               pereb(clickedTabData);
               closeEditir.remove();
               clickedTab.remove();
          }
           else if(allTabs.length == 1 && e.target.dataset.editorId != 'noname_html'){
                 pereb(clickedTabData);
                 closeEditir.remove();
                 clickedTab.remove();
                 nonameFileFunction();
                 activeEditor.session.setValue("");
                 activeEditor.setValue("", -1);
        }      
          activeEditor.focus();
          let index = numberCopyTab.indexOf(rezult.current - 1);
          if (index !== -1 && rezult.current > 0) numberCopyTab.splice(index, 1); // Удаляем один элемент по найденному индексу
          return     
     }
     if(clickedTab  && tabs.contains(clickedTab) && Array.from(tabs.children).length > 1){
          forEachChild( (child) => {child.classList.remove('active')})
          hideOtherEditors(clickedTabData);
          clickedTab.classList.add('active');
          activeTab = clickedTab.querySelector('p').innerText;
          activeEditor = rezult.editor;
     };
     let lastDotIndex = clickedTab.querySelector('p').innerText.lastIndexOf('.');
     if (lastDotIndex !== -1) {
      let extension = clickedTab.querySelector('p').innerText.substring(lastDotIndex + 1);
         if(extension == 'html'){
            document.querySelector('.customMenuCode').style.display = 'flex';
            document.querySelector('.wrapCode').style.display = 'flex';
         }
         else{
            document.querySelector('.customMenuCode').style.display = 'flex';
            document.querySelector('.wrapCode').style.display = 'none';
         } 
     }
     activeEditor.focus();
   }
})







function createTabFunction(name,firstName){
    let tab = document.createElement('div');
    tab.classList.add('tab', 'active');
    tab.dataset.editorId = firstName;
    tabs.appendChild(tab);
    let tabPar = document.createElement('p');
    tab.appendChild(tabPar);
    tabPar.textContent = name;
    activeTab = name;
    let closeButton = document.createElement('button');
    closeButton.dataset.editorId = firstName;
    tab.appendChild(closeButton);
};
let cur = 0;
    //СОЗДАНИЕ РЕДАКТОРА И ТАБОВ
function createEditor(name = '',text = '',firstName = '') { 
  let dataSave = true;
   if(!povt){
       let editorDiv = document.createElement('div');
       editorDiv.id = firstName;
       editorDiv.classList.add('editorClassAll');
       containerForEditor.appendChild(editorDiv);
       // создаём редактор
       let editor = ace.edit(editorDiv.id);
       editor.setValue(text);
       editor.clearSelection();
       localStorageGetFunction(editor);
       editorInit(name,editor);
       // Создание ТАБОВ
        createTabFunction(name,firstName);
        activeEditor = editor;
        addButtonFunction(activeEditor);
        editorDiv.dataset.save = dataSave;
        if(Object.keys(savedFileInfo).length !== 0) savedFileInfo.editor = editor;
        if(Object.keys(savedFileInfo).length === 0 &&  arrEditors.length >= 1){
         setTimeout(function(){
             arrEditors[cur].editor = editor;
             cur ++
         },0)
        }
       if(tabs.children && tabs.children.length > 1){
          forEachChild((child) => {
             if(child.classList.contains('active'))child.classList.remove('active');
          });
       }
       Array.from(tabs.children)[tabs.children.length - 1].classList.add('active');
         //  После создания сразу скрываем все остальные редакторы
        hideOtherEditors(firstName);
        selectionEditor();
   }
   else{
          hideOtherEditors(firstName)
          let editor = ace.edit(document.getElementById(firstName));
          editor.setValue(text);
          editor.clearSelection();
          editorInit(name, editor);
         // activeEditor = editor;
   }
    console.log( arrEditors, ' arrEditors');
}











// Функция скрытия всех редакторов, кроме активного
function hideOtherEditors(activeEditorId) {
  let allEditors = document.querySelectorAll('.editorClassAll');
  allEditors.forEach(div => {
    if (div.id !== activeEditorId) {
      div.style.display = 'none';
    } 
    else {
      div.style.display = 'block';
        setTimeout(function(){
            activeEditor.renderer.updateFull();
            activeEditor.resize();
            activeEditor.focus();
        }, 0) 
    }
  });
}





// --- Удаление записи из базы settings при закрытии вкладки ---
async function deleteFileFromDatabase(clickedButton) {
  try {
    // 1. Получаем имя файла из data-атрибута кнопки
    const fileToDelete = clickedButton; // например "index.html" или "index(1).html"
    // 2. Открываем базу
    const db = await openDatabase();
    // 3. Читаем все файлы
    const txRead = db.transaction("settings", "readonly");
    const storeRead = txRead.objectStore("settings");
    const allFiles = await getAllFiles(storeRead);
    // 4. Создаём новую транзакцию для удаления
    const txWrite = db.transaction("settings", "readwrite");
    const storeWrite = txWrite.objectStore("settings");
    // 5. Перебираем все объекты в базе
    for (const item of allFiles) {
      let compareName;
        compareName = item.firstName;
      if (compareName === fileToDelete) {
        // 7. Удаляем запись из базы (по ключу)
       storeWrite.delete(item.id); // ⚠️ если у тебя другой ключ — измени здесь!
      }
    }
    // txWrite.oncomplete = () => console.log("Транзакция удаления завершена");
    // txWrite.onerror = e => console.error("Ошибка удаления из базы:", e);
  }
   catch(err){}
}






 //открытие окна с выбором файла и выбор файла
async function openFileFunction(fileEntry, textAndroid, fileAndroid) {
// try{
   let generateString = generateRandomMixedString();
   let dirTrue;
   let dirHandle = '';
   let handle;
   savedFileInfo = {};
   let existingFile = null;
   if (platform === "android" && arguments.length === 3) {
      text = textAndroid;
      savedFileInfo = {
        name: fileEntry.name,
        firstName:generateString,
        handle: fileEntry.nativeURL,  //путь к файлу
        dirHandle:dirHandle,       //путь к папке файла  
        lastModified:fileAndroid.lastModified, //последнее изменение файла на диске
        current:curSave
      };
   }
    if(!saveFile) {
       if (platform == "windows" && arguments.length == 0) {
           dirHandle = await window.showDirectoryPicker();
           dirTrue = dirHandle;
       }  
        saveFile = true;
    }
   if (platform == "windows" && arguments.length == 0){
       // Показываем диалог выбора файла
      let [fileHandle] = await window.showOpenFilePicker({
         multiple: false
       });
       let file = await fileHandle.getFile();
          // Читаем содержимое файла
        text = await file.text();
      savedFileInfo = {
        name: file.name,
        firstName:generateString,
        handle:fileHandle,  //путь к файлу
        dirHandle:dirTrue,       //путь к папке файла  
        lastModified:file.lastModified, //последнее изменение файла на диске
        current:curSave
      };
  }
    let path = false;
   for (const item of arrEditors) {
      if (item.handle && savedFileInfo.handle && typeof item.handle.isSameEntry === 'function') {
         path = await item.handle.isSameEntry(savedFileInfo.handle);
       }
       if(platform === "android" && item.handle === savedFileInfo.handle) path = true;
      if (path && item.name === savedFileInfo.name) {
            existingFile = item;
            break;
      }
     }
  if (!existingFile) {
    // Файл новый — добавляем
        arrEditors.push(savedFileInfo);
        createEditor(savedFileInfo.name,text,savedFileInfo.firstName);
         console.log("Файл добавлен в базе:", savedFileInfo.name);
  } 
  else if(existingFile) {
       console.log( arrEditors, 'До изменения');
    // Файл уже есть — проверяем lastModified
         if (savedFileInfo.lastModified > existingFile.lastModified) {
           // Обновляем существующий объект новым содержимым
           existingFile.lastModified = savedFileInfo.lastModified;
            existingFile.size = savedFileInfo.size;
           activeEditor.setValue(textAndroid);
           console.log("Файл обновлён в базе:", savedFileInfo.name);
          // windowErrorShow(`Файл ${savedFileInfo.name} обновлён`);
            povt = true;
            activeEditor.clearSelection();
         } 
         else {
           console.log("Файл в базе актуален, обновление не требуется:", savedFileInfo.name);
         }
          setTimeout(function(){ povt = false},200)
   }
// } 
// catch(err){}
  
}


    //СОХРАНЕНИЕ ФАЙЛА НА ДИСК
async function saveFileFOrDisk(){
    let existingFile = null;
    let activeTabData;
    let between;
     forEachChild((child) => {
        if(child.classList.contains('active')) {
          activeTabData = child.dataset.editorId;
          between = child.children[0].innerText;
        }
     });
    let rezult = pereb(activeTabData,existingFile,);
    let activeEditor = ace.edit(document.getElementById(activeTabData));
    let textUpdate = activeEditor.getValue();
    let dotIndex =  rezult.name.lastIndexOf('.');
    let lastBracketIndex = rezult.name.lastIndexOf("(");
         // Запрашиваем разрешение на запись (если ещё не дали)
    if (platform === 'windows'){
        let permission = await rezult.handle.requestPermission({ mode: "readwrite" });
        if (permission !== "granted") throw new Error("Нет разрешения на запись в файл!");
        // Создаём поток для записи
        let writable = await rezult.handle.createWritable();
        // Берём текущий текст из редактора (например, Ace)
        await writable.write(textUpdate);
        // Закрываем поток — данные записаны на диск
        await writable.close();
        let file = await rezult.handle.getFile();
        rezult.lastModified = new Date(file.lastModified);
        console.log("Файл успешно сохранён на диск:", between);
         windowErrorShow(`Файл ${between} успешно сохранён`);
     }
      if (platform === 'android'){
          window.resolveLocalFileSystemURL(rezult.handle, function(fileEntry) {
                 // Открываем поток записи
                 fileEntry.createWriter(function(fileWriter) {
                     fileWriter.onwriteend = function() {
                         console.log("Файл успешно сохранён!");
                     };
                     fileWriter.onerror = function(e) {
                         console.error("Ошибка записи в файл:", e);
                     };
                     let blob = new Blob([activeEditor.getValue()], { type: 'text/plain' });
                     fileWriter.write(blob);
                     rezult.lastModified = new Date(fileEntry.lastModified);
                 });
                 console.log("Файл успешно сохранён на диск:", rezult.name);
                  windowErrorShow(`Файл ${between} успешно сохранён`);
             }, function(error) {
                 console.error("Не удалось получить файл:", error);
                  windowErrorShow(`Файл ${between} удалён или перемещён!`);
             });
      }
            //Читаем файл
      //  const text = await file.text();
        activeEditor.focus();
}










//СОХРАНЕНИЕ МАССИВА В БАЗУ ДАННЫХ
async function saveEditorsToDB() {
   if(arrEditors.length > 0){
     let dublicateArr = arrEditors.map(item => ({ ...item }));
      dublicateArr = arrEditors.filter(item => item.handle !== '');
       forEachChild( (child) => {
          if(child.classList.contains('active')) activeTabData = child.dataset.editorId;
       });
      try {
            let db = await openDatabase();
            // Транзакция на запись
            let tx = db.transaction("settings", "readwrite");
            let store = tx.objectStore("settings");
            // Можно очистить и записать заново
            store.clear();
            for (let item of dublicateArr) {
              delete item.editor;
              store.put(item);
            }
            await new Promise((resolve, reject) => {
              tx.oncomplete = () => resolve();
              tx.onerror = () => reject("Ошибка при записи в базу");
            });
            console.log("Данные arrEditors сохранены в IndexedDB");
      } 
      catch (err) {
        console.error("Ошибка сохранения:", err);
      }
   }
}



function saveLocalStorage(){
   let dublicateArr = arrEditors.map(item => ({ ...item }));
   localStorage.removeItem("editorsInfo");
   for(let i = 0;i < arrEditors.length;i++){
    delete  dublicateArr[i].editor;
   }
   let filteredHandle =  dublicateArr.filter(item => item.handle !== '');
    setTimeout(function(){
       if(filteredHandle.length != 0) localStorage.setItem("editorsInfo", JSON.stringify(filteredHandle)); 
    },0) ;
};


function loadEditorLocalStorage(){
  if (platform === 'android'){
      let editorInfo = JSON.parse(localStorage.getItem("editorsInfo"));
      if(editorInfo){
          editorInfo.forEach(item => {
                  arrEditors.push(item)
                  window.resolveLocalFileSystemURL(item.handle, function(fileEntry) {
                      // Получаем объект File и читаем содержимое
                      fileEntry.file(function(file) {
                          let reader = new FileReader();
                          reader.onloadend = function() {
                             createEditor(item.name, this.result,item.firstName)
                          };
                          reader.readAsText(file);
                      });
                  });
          });
      }
      // else if(!editorInfo && openFromEditor) nonameFileFunction();
  }
}
loadEditorLocalStorage();




 // window.addEventListener('beforeunload', function(){
 //      if (platform === 'windows')  saveEditorsToDB();
 //      if (platform === 'android') saveLocalStorage();
 // });



//document.addEventListener('visibilitychange', saveEditorsToDB);
//window.addEventListener('pagehide', saveEditorsToDB);
//document.addEventListener('pause', saveEditorsToDB);
//document.addEventListener('resume', saveEditorsToDB);



// function timeoutReload(fileDisk, existingFile){
//       console.log(new Date(fileDisk.lastModified), 'Файл на диске');
//       console.log(existingFile.lastModified, 'Файл на в базе данных');
//       if(fileDisk.lastModified > existingFile.lastModified){
//     //     setTimeout(() =>{
//     //      timeoutReload(fileDisk, existingFile)
//     //     console.log(fileDisk.name, 'изменился,перезагрузить редактор?');
//     // }, 2000);
//     setTimeout(() => timeoutReload(fileDisk, existingFile), 3000);
//         }
           
//       }








  //ПРОВЕРКА НА СОВПАДЕНИЕ С АКТИВНОЙ ВКЛАДКОЙ
function pereb(activeTabData,existingFile){
  for(let i = 0;i <  arrEditors.length;i++){
     if(arrEditors[i].firstName == activeTabData) {
        if(arguments.length === 2){
        existingFile = arrEditors[i];
         if(existingFile){
           return existingFile;
         }
      }
       if(arguments.length === 1){            
           arrEditors.splice(i, 1);
           break;
      };
     };
  };
};

      //ПОИСК АКТИВНОЙ ВКЛАДКИ
function forEachChild(callback) {
  Array.from(tabs.children).forEach(child => {
    // Вызываем переданную функцию и передаём ей текущий элемент
    callback(child);
  });
}









function saveNewFileForDisk(){
   if (platform === 'windows') selectFolderContainer.style.display = 'block';
   selectFolderBlock.style.display = 'flex';
   let activChild;
    forEachChild( (child) => { 
       if(child.classList.contains('active')) {
            activChild = child;
       }
    });
        if (platform === 'android'){
              listContainer.style.display = 'block';
              if(!renameFile) creatingFile = true;
              if (lastClosedDirectory) {
                  listDirectory(lastClosedDirectory.nativeURL); // Открытие сохраненной директории
              } 
             else {
                 listDirectory(rootDirectory); // Открытие корневой директории, если нет сохраненной
             }
      }
      selectFolderIn.focus();
      selectFolderIn.value = activChild.children[0].innerText;
}
       //ВТОРАЯ ЧАСТЬ КОДА,УЖЕ СОХРАНЕНИЕ ФАЙЛА ПОСЛЕ НАЖАТИЯ КНОПКИ
  document.querySelector('.selectFolderBut').addEventListener('click', saveInit)

 async function saveInit(){
    let activeVk;
    let activChild;
    let redactor;
    let fileHandleforObj;
    let fileforObj;
    let editor;
    let dirHandle = '';
    let nameFileSave = selectFolderIn.value;

    forEachChild( (child) => { 
       if(child.classList.contains('active')) {
         activChild = child;
         activeVk = child.dataset.editorId;
       }
    });
    let searchRed = pereb(activeVk,redactor);
    let oldEditor = searchRed.editor;
    if(nameFileSave.length > 0){
      if (platform === 'windows'){
          selectFolderContainer.style.display = 'block';
        if(searchRed.handle === ''){
             dirHandle = await window.showDirectoryPicker();
             // 3. Создаём файл с этим именем в выбранной папке
              let fileHandle = await dirHandle.getFileHandle(nameFileSave, { create: true });
             // 4. Открываем поток записи
             let writable = await fileHandle.createWritable();
             // 5. Записываем содержимое файла
             await writable.write(activeEditor.getValue());
             await writable.close();
             let file = await fileHandle.getFile();
             editor = ace.edit(searchRed.firstName);
             fileHandleforObj = fileHandle;
             fileforObj = file;
              winAndr();
           }
     
       else if(searchRed.handle != ''){ 
             let file = await searchRed.handle.getFile();
              dirHandle = searchRed.dirHandle;
             // Читаем содержимое
             let contents = await file.text();
             await dirHandle.removeEntry(file.name);
             // Создаём новый файл с новым именем
             let newFileHandle = await dirHandle.getFileHandle(nameFileSave, { create: true });
             // Открываем поток для записи
             let writable = await newFileHandle.createWritable();
             await writable.write(contents);
             await writable.close();
             // Удаляем старый файл
            // await dirHandle.removeEntry(file.name);
             let newFile = await newFileHandle.getFile();
             fileHandleforObj = newFileHandle;
             fileforObj = newFile;
              winAndr();
        }   
      }
       else if (platform === 'android'){
          if(searchRed.handle === '' && creatingFile && !renameFile){
                  listContainer.style.display = 'none';
               currentDirectory.getFile(nameFileSave, { create: true, exclusive: false }, function(fileEntry) {
                   timer(`Файл ${nameFileSave} создан в папке: storage/emulated/0${currentDirectory.fullPath}`);
                    editor = ace.edit(searchRed.firstName);
                    fileHandleforObj = fileEntry.nativeURL;
                    fileEntry.file(function(fileObj) {
                       fileEntry.createWriter(function(fileWriter) {
                         // 1️⃣ сначала очищаем файл
                          fileWriter.truncate(0);
                             // 2️⃣ после очистки (length = 0) — записываем новый текст
                              fileWriter.onwriteend = function() {
                                if (fileWriter.length === 0) {
                                    let blob = new Blob([editor.getValue()], { type: 'text/plain' });
                                    fileWriter.write(blob);
                                } 
                              };
                             fileWriter.onerror = function(e) {
                                 console.error('Ошибка при записи в файл:', e);
                             };
                         });
                        fileforObj = fileObj
                        winAndr();
                        creatingFile = false;
                     })
                 });
           }   
      
          else if(searchRed.handle !== '' && renameFile){
            let oldFilePath = searchRed.handle;
              // Сначала получаем FileEntry старого файла
              window.resolveLocalFileSystemURL(oldFilePath, function(fileEntry) {
                  // Получаем директорию, в которой находится файл
                  let parentPath = oldFilePath.substring(0, oldFilePath.lastIndexOf("/"));
                  window.resolveLocalFileSystemURL(parentPath, function(dirEntry) {
                      // Переименовываем (по сути — moveTo в ту же папку)
                      fileEntry.moveTo(dirEntry, nameFileSave, function(newFileEntry) {
                          editor = ace.edit(searchRed.firstName);
                          // при желании можно обновить глобальный путь
                          fileHandleforObj = newFileEntry.nativeURL;
                          dirHandle = searchRed.dirHandle;
                          fileforObj = searchRed;
                          winAndr();
                      }
                     );
                    }
                  );
                }
              );
           }
     
           if(searchRed.handle === '' && renameFile){
                editor = ace.edit(searchRed.firstName);
                fileHandleforObj = searchRed.handle;
                fileforObj = searchRed;
                winAndr();
          }
      }
       function winAndr(){
          if (platform === 'windows')  editor = ace.edit(searchRed.firstName);
          activeEditor = editor;
          editorInit(nameFileSave, editor);
          localStorageGetFunction(editor);
          activeEditor = editor;
          editor.focus();
          addButtonFunction(activeEditor);
          editor.renderer.setScrollMargin(75, 20, 0, 0);
          savedFileInfo = {
              name: nameFileSave,
              firstName:searchRed.firstName,
              editor:editor,
              handle:fileHandleforObj,
              dirHandle:dirHandle,   
              lastModified:fileforObj.lastModified, 
              current:searchRed.current
          };
          redactor = savedFileInfo;
           let index = arrEditors.findIndex(item => item.firstName === activeVk);
           if (index !== -1) {
                arrEditors[index] = savedFileInfo;
               console.log("🟢 Объект обновлён в arrEditors:", arrEditors);
           }
            if(!renameFile) windowErrorShow(`Файл ${nameFileSave} успешно сохранён`);
            else windowErrorShow(`Файл ${nameFileSave} переименован`);
           if(!renameFile) activeEditor.container.dataset.save = 'true';
           selectFolderIn.value = '';
           selectFolderContainer.style.display = 'none';
           activChild.children[0].textContent = nameFileSave;
           if(renameFile) selectionEditor();
           renameFile = false;
        }
  } 
  else{
     setTimeout(function(){windowErrorShow('Введите имя файла');}) 
  }
     selectFolderContainer.style.display = 'none';
     selectFolderBlock.style.display = 'none';
     listContainer.style.display = 'none';
};
















   //Кнопка закрытия сохранения нового файла
document.querySelector('.clozeDelectFolder').addEventListener('click',function(){
   selectFolderContainer.style.display = 'none';
   selectFolderBlock.style.display = 'none';
    listContainer.style.display = 'none';
})




document.querySelector('.renameFile').addEventListener('click',function(){
    renameFile = true;
    saveNewFileForDisk();
    pencilMenu.classList.remove('active');
})



///////////КОНЕЦ КНОПОК ОТКРЫТИЯ,СОЗДАНИЯ,ПЕРЕИМЕНОВАНИЯ,СОХРАНЕНИЯ ФАЙЛОВ И СОХРАНЕНИЯ В БАЗУ ДАННЫХ

















        // Сделать функции доступными глобально
        window.navigateTo = navigateTo;
        window.openFile = openFile;



         function  openFileFunctionAndroid() {
            listContainer.style.display = 'block';
            creatingFile = false;
            // if (lastClosedDirectory) {
                // listDirectory(lastClosedDirectory.nativeURL); // Открытие сохраненной директории в переменной lastClosedDirectory
            // } 
          //  else {
               // directoryStack = [];
                listDirectory(rootDirectory); // Открытие корневой директории, если нет сохраненной
            //}
         };


          // Список содержимого директории
           function listDirectory(path) {
               window.resolveLocalFileSystemURL(path, function(dirEntry) {
                   let directoryReader = dirEntry.createReader();
                   directoryReader.readEntries(function(entries) {
                       currentDirectory = dirEntry;
                       if (directoryStack.length === 0 || directoryStack[directoryStack.length - 1].fullPath !== dirEntry.fullPath) {
                           directoryStack.push(dirEntry); // Добавить текущую директорию в стек, если она не уже в нем
                       }
                       // Очищаем панель пути перед добавлением
                         currentDirectoryDisplay.innerHTML = '';
                          // Добавляем все кнопки пути (например: /storage/emulated/0/Download/Test/)
                             directoryStack.forEach(function(stackEntry, index) {
                                 let pathButton = document.createElement('button');
                                 pathButton.classList.add('pathMain');
                                 pathButton.dataset.path = stackEntry.nativeURL;
                                 pathButton.innerHTML += stackEntry.name ? stackEntry.name : '<i class="fa fa-home" aria-hidden="true"></i>'; // корень показываем как "/"
                                 pathButton.dataset.index = index; // индекс, чтобы знать до какой удалить
                                 currentDirectoryDisplay.appendChild(pathButton);
                             });
                              currentDirectoryDisplay.children[0].classList.add('firstHome')
                             if(directoryStack.length == 1) currentDirectoryDisplay.children[0].classList.add('firstHome');
                              else currentDirectoryDisplay.children[0].classList.remove('firstHome');
                       // currentDirectoryDisplay.textContent =  rootDirectory.replace(/^file:\/{3,}/, '').replace(/\/$/, '') + dirEntry.fullPath;
                      if(!openFromEditor) displayEntries(entries);     //Показ списка файлов и папок в директории
                       openFromEditor = false;
                     //  updateGoBackButton(); // проверка на сброс кнопки и её пропажу
                   });
               });
           }

           currentDirectoryDisplay.addEventListener('click',function(e){
              let targetButton = e.target.closest('.pathMain');
                if(targetButton){
                    let index = parseInt(targetButton.dataset.index);
                      // Удаляем из стека все директории, которые правее выбранной
                     if(directoryStack.length != 1)listDirectory(targetButton.dataset.path);
                    directoryStack = directoryStack.slice(0, index + 1);
                                                    
                    
                }
           })






           
      // Рекурсивное отображение директорий и файлов
      function displayEntries(entries, parentElement = null) {
        // если parentElement не передан, создаём корневой контейнер
        let ulContainer = parentElement || document.createElement('ul');
        entries.forEach(function(entry) {
          if (entry.isDirectory) {
            // создаём элемент li
            let listItem = document.createElement('li');
            listItem.id = `dir-${entry.name}`;
            listItem.dataset.fileName = `${entry.name}`;
            listItem.classList.add('parentLi');
            listItem.innerHTML = `
             <i class="fa fa-folder-open folderI" aria-hidden="true"></i>
              <p class="nameEntry">
              <span>
                <b>${entry.name}</b>
                <span class="countSub"></span>
                </span>
              </p>
               <p class='checkFile'><i class="fa fa-check" aria-hidden="true"></i></p>
            `;
             listItem.dataset.path = entry.nativeURL;
             ulContainer.appendChild(listItem);
            // считаем количество элементов внутри папки
            let reader = entry.createReader();
            reader.readEntries(function(subEntries) {
              let count = subEntries.length;
              let countSpan = listItem.querySelector('.countSub');
              if (countSpan) {
                if (count === 1 || count % 100 === 1) countSpan.textContent = `${count} элемент`;
                else if ((count > 1 && count < 5) || [2, 3, 4].includes(count % 10)) countSpan.textContent = `${count} элемента`;
                else countSpan.textContent = `${count} элементов`;
              }
            });
            // обработчик клика — раскрытие / сворачивание подпапок
            listItem.addEventListener('click', function (event) {
             if(!listItem.classList.contains('active')){
                openFromEditor = true;
                event.stopPropagation();
                navigateTo(entry.nativeURL);
             }
             else return;
                let existingSubList = listItem.querySelector(':scope > ul.subList');
              // если уже есть подсписок — просто скрыть/показать
              if (existingSubList) {
                  existingSubList.classList.toggle('active');
                   return;
              }
              // создаём пустой подсписок сразу
              let subList = document.createElement('ul');
              subList.classList.add('subList');
             if (sidebarFlag){
                  listItem.appendChild(subList); // ← добавляем заранее
                  subList.style.borderLeft = '2px dashed #ccc';
            }
             else{
                 ulContainer.innerHTML = ''
                 ulContainer.appendChild(subList);
             }
              // создаём подсписок, если его ещё нет
              let reader = entry.createReader();
              reader.readEntries(function(subEntries) {
                if (subEntries.length === 0) {
                     subList.remove();
                     return;
                }
                // рекурсивно отображаем вложенные элементы
                displayEntries(subEntries, subList);
                subList.classList.add('active');
              });
            });
          } 
          else if (!creatingFile && entry.isFile) {
            // если это файл — создаём элемент списка
            let fileExtension = entry.name.split('.').pop().toLowerCase();
            let fileIcon = getFileIcon(fileExtension);
            let fileLi = document.createElement('li');
            fileLi.classList.add('parentLi');
            fileLi.innerHTML = `<p>
              <i class="fa ${fileIcon} folderI" aria-hidden="true"></i> 
              ${entry.name}</p>
               <p class='checkFile'><i class="fa fa-check" aria-hidden="true"></i></p>
            `;
            fileLi.dataset.path = entry.nativeURL;
            fileLi.dataset.fileName = `${entry.name}`;
            fileLi.addEventListener('click', function(e) {
                e.stopPropagation();
                 if(!fileLi.classList.contains('active')){
                    openFile(entry.nativeURL);
                    if (!sidebarFlag){
                        listContainer.style.display = 'none';
                    }
                 }
                  else return;
            });
              ulContainer.appendChild(fileLi);
          }
        });

        // вставляем контейнер в DOM, если это корневой уровень
        if (!parentElement) {
          if (!sidebarFlag) {
             fileList.innerHTML = '';
             fileList.appendChild(ulContainer );
          } 
          else {
            //listDirectoriSidabareMenu.innerHTML = '';
            listDirectoriSidabareMenu.appendChild(ulContainer);
          }
        }
      }





    
      // Открытие файла
    function openFile(filePath) {
        window.resolveLocalFileSystemURL(filePath, function(fileEntry) {
            fileEntry.file(function(file) {
                pathDIr = filePath;
                let fileSize = file.size;
                let fileExtension = file.name.split('.').pop().toLowerCase();
                // Список расширений для исключения
                let binaryExtensions = ['jpg', 'jpeg', 'png', 'bmp', 'tiff', 'webp', 'mp3', 'wav', 'ogg', 'aac', 'flac', 'm4a', 'mp4', 'avi', 'mkv', 'mov', 'flv', 'wmv', 'webm', 'mpg', 'zip', 'rar', 'tar', 'gz', '7z'];
                if (binaryExtensions.includes(fileExtension) || fileSize > MAX_FILE_SIZE) {
                    timer('Нельзя открыть этот файл');
                    return;
                }
                if(openFromEditor) listContainer.style.display = "none";
                let reader = new FileReader();
             reader.onloadend = function() {
                    openFileFunction(fileEntry, reader.result, file);
             };
                  reader.readAsText(file);
            }, function(error) {
                console.error('Ошибка при чтении файла:', error);
            });
        }, function(error) {
            console.error('Ошибка при разрешении файла:', error);
        });
    }



       
        // goBackButton.addEventListener('click', goBack);
         // Навигация в директорию
             function navigateTo(path) {
                 listDirectory(path);
                 // goBackButton.style.display = 'inline-block';
             }

             // Возврат к родительской директории
             function goBack() {
                 let parentDir
                 if (directoryStack.length > 1) {
                      directoryStack.pop(); // Удалить текущую директорию из стека
                      parentDir = directoryStack[directoryStack.length - 1]; // Получить родительскую директорию
                      setTimeout(function(){listDirectory(parentDir.nativeURL);},50) 
                 }
                  else {
                     listDirectory(rootDirectory);
                   //  lastClosedDirectory = null;
                 }
             }

             // Обновление состояния кнопки "Назад"
             // function updateGoBackButton() {
             //     if (directoryStack.length <= 1) {
             //         goBackButton.style.display = 'none';
             //         // currentDirectoryDisplay.textContent =  rootDirectory.replace(/^file:\/{2,}/, '');
             //       //  currentDirectoryDisplay.textContent =  'Home/';
             //         //lastClosedDirectory = null;
             //     }

             // }

              //Кнопка закрыть файловый менеджер
              exit.addEventListener('click', function() {
                 // lastClosedDirectory = currentDirectory; // Сохранение текущей директории
                  listContainer.style.display = 'none';
                  //  document.querySelector('.listInput').style.display = 'none';
                  directoryStack = [];
                  activeLiArr = [];
                  cutContainer.classList.remove('active');
                 document.querySelector('.moreContainerBlock').classList.remove('active');
                 document.querySelector('.moreContainerInfo').classList.remove('active');
                 document.querySelector('.spinnerContainer1').classList.remove('active');
              });


                function timer(content) {
                    windowSms.style.display = 'flex';
                    windowP.textContent = content;
                    setTimeout(function() {
                        windowSms.style.display = 'none';
                        windowP.textContent = '';
                    }, 3000);
                }


         // =================== Кнопка выбора директории ===================
        // selectDirectoryButton.addEventListener('click', function() {
        //     if (creatingFile) {
        //         listContainer.style.display = 'none';
        //        // document.querySelector('.listInput').style.display = 'none';
        //         let fileName = fileNameInput.value.trim();
        //         createFileInDirectory(currentDirectory, fileName);
        //     }
               
        // });










//     // Функция для получения соответствующей иконки на основе расширения файла
    function getFileIcon(fileExtension) {
        let iconPath;
        // Расширения для изображений
        let imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'tiff', 'svg', 'webp'];
        // Расширения для аудио
        let audioExtensions = ['mp3', 'wav', 'ogg', 'aac', 'flac', 'm4a'];
        // Расширения для видео
        let videoExtensions = ['mp4', 'avi', 'mkv', 'mov', 'flv', 'wmv', 'webm', 'mpg'];
        let powerPoint = ['ppt', 'pptx', 'pps', 'ppsx','pot', 'potx'];
        let arhivs = ["zip", "rar", "7z", "tar", "tar.gz", "tgz", "tar.bz2", "tbz2", "tar.xz", "txz", "gz", "bz2", "xz", "lz", "lzma", "iso", "cab", "arj", "ace", "z", "apk", ".jar", ".war", ".ear", ".cpio", ".rz", ".zst", ".zstd", ".paq", ".tar.lzma", ".tar.zst"];
        if (imageExtensions.includes(fileExtension)) iconPath = 'fa-file-image-o'; // Иконка для изображений
        else if (audioExtensions.includes(fileExtension)) iconPath = 'fa-file-audio-o'; // Иконка для аудиофайлов
        else if (videoExtensions.includes(fileExtension)) iconPath = 'fa-file-video-o'; // Иконка для видеофайлов     
        else if (arhivs.includes(fileExtension)) iconPath = 'fa-file-archive-o'; // Иконка для видеофайлов
        else if (powerPoint.includes(fileExtension)) iconPath = 'fa-file-powerpoint-o'; // Иконка для видеофайлов
        else if(fileExtension === 'excel')  iconPath = 'fa-file-excel-o'
        else if(fileExtension === 'pdf')  iconPath = 'fa-file-pdf-o'
        else if(fileExtension === 'word')  iconPath = 'fa-file-word-o'
        else if(fileExtension === 'txt')  iconPath = 'fa-file-text-o'
        else if(fileExtension === 'excel')  iconPath = 'fa-file-excel-o'
        else if(fileExtension === 'docs')  iconPath = 'fa-file-text-o'
        else if(fileModes.hasOwnProperty(fileExtension)) iconPath = 'fa-file-code-o';
        else iconPath = 'fa-file-o'; // Иконка по умолчанию для всех других типов файлов
        return iconPath;
    }


//Функция для загрузки содержимого файла
// function loadFileContent(filePath, editor) {
//     // Разрешение локального пути
//     window.resolveLocalFileSystemURL(filePath, function(fileEntry) {
//         // Получаем объект File и читаем содержимое
//         fileEntry.file(function(file) {
//             let reader = new FileReader();
            
//             reader.onloadend = function() {
//                 console.log('Файл загружен, содержимое:', this.result);
//                     console.log(this.result, 'Содержимое файла на андроид');
//             };
            
//             reader.readAsText(file);
//         }, function(error) {
//             console.error('Ошибка при получении файла:', error);
//         });
//     }, function(error) {
//         console.error('Ошибка при разрешении пути файла:', error);
//     });
// }
//let deviceReadyFired = false;
document.addEventListener('deviceready', function () {
    function openFileFromExplorer(){
      if (window.plugins && window.plugins.intentShim) {
          // 1. Обработка ИНТЕНТА при запуске
          window.plugins.intentShim.getIntent(
              function (intent) {
                  if (intent && intent.data) {
                      console.log("INTENT (getIntent):", intent.data);
                      handleFileURI(intent.data, intent.type);
                  }
                  else if(!intent.data && !localStorage.getItem("editorsInfo")) nonameFileFunction();     
              },
              function (e) {
                  console.error("Ошибка getIntent", e);
              }
          );
          // 2. Обработка новых интентов (если приложение уже запущено)
          window.plugins.intentShim.onIntent(function (intent) {
              if (intent && intent.data) {
                  console.log("INTENT (onIntent): НОВЫЙ ИНТЕНТ", intent);
                  handleFileURI(intent.data, intent.type);
              }
          });
      }
       else {
          console.error("intentShim плагин не найден");
      }

      // === ФУНКЦИЯ ОБРАБОТКИ ПОЛУЧЕННОГО URI ===
      function handleFileURI(contentUri, mimeType) {
          if (contentUri.startsWith("content://")) {
              window.FilePath.resolveNativePath(
                  contentUri,
                  function (filePath) {
                      console.log("Преобразованный путь:", filePath);
                       openFile(filePath);
                  },
                  function (error) {
                      console.error("Ошибка преобразования пути:", error);
                  }
              );
          }
           else if (contentUri.startsWith("file://")) {
              // Уже нормальный путь
                openFile(contentUri);
          } 
          else {
              console.warn("Неизвестный формат URI:", contentUri);
          }
      }
   }
       openFileFromExplorer();

        App.addListener('appStateChange', ({ isActive }) => {
          if(!isActive) saveLocalStorage();
        });
        App.addListener('backButton', () => {
            console.log('Пользователь нажал кнопку "Назад"');
        });
        // 2. Приложение открыто по URL ссылке/Intent(Отлавливает открытие приложением файла из проводника)
         App.addListener('appUrlOpen', function(event) {
            console.log("🌐 Приложение открыто через URL/Intent:", event.url);
        });




document.querySelector('.openMenuSidabare').addEventListener('click',  function(){
    sidebarFlag = true;
    document.querySelector('.menuSidabare').classList.toggle('active');
    selectFolderContainer.classList.toggle('active');
})
menuSidabare.addEventListener('click',function(){
    sidebarFlag = true;
})
// deviceReadyFired = true;
// // Ждём загрузки ресурсов страницы, чтобы убедиться что CSS/шрифты/скрипты применены
// window.addEventListener('load', function() {
//   // прячем безопасно
//   safeHideSplash();
// });
 listDirectory(rootDirectory);
 });





// --- Вспомогательная проверка, что плагин доступен ---
// function isSplashAvailable() {
//   return typeof SplashScreen !== 'undefined' && SplashScreen && typeof SplashScreen.hide === 'function';
// }
// // --- Функция — скрыть сплеш безопасно ---
// async function safeHideSplash() {
//   // если плагина нет — просто выходим
//   if (!isSplashAvailable()) {
//     return;
//   }
//   try {
//     // Небольшая задержка повышает стабильность на ряде устройств/SDK
//     // (200-500ms — обычно достаточно)
//     await new Promise(resolve => setTimeout(resolve, 300));
//     // Вызываем hide (может возвращать промис)
//     await SplashScreen.hide();
//   }
//    catch (err){}
// }
// // fallback: если deviceready не произойдёт через короткое время — используем window.load
// // (например при разработке в браузере)
// window.addEventListener('load', function() {
//   // если deviceready уже сработал — safeHideSplash уже будет вызвано; иначе — вызываем здесь
//   if (!deviceReadyFired) {
//     safeHideSplash();
//   }
// });





   let clipboard = { 
      action: null,   // сюда сохраняем действие: 'copy' или 'cut'
      htmlElem:null
  };
   let data;
  fileList.addEventListener('contextmenu', function(e){
     let li = e.target.closest('li');
     if (!li) return;
     else{
         clipboard.htmlElem = li;
         let checkFile =  li.querySelector('.checkFile');
         cutContainer.classList.add('active');
         fileBLockManager.classList.add('active');
         let path = li.dataset.path;
         e.stopPropagation();
         li.classList.toggle('active');
         cutContainer.classList.add('active');
         fileBLockManager.classList.add('active');
         window.resolveLocalFileSystemURL(path, function(entry) {
            if(li.classList.contains('active')){
              activeLiArr.push(entry);
            } 
            else if(!li.classList.contains('active')){
                for(let i = 0;i < activeLiArr.length;i++){
                    if(activeLiArr[i].name == li.dataset.fileName){
                        activeLiArr.splice(i, 1);
                    }
                }
            }
               if(activeLiArr.length == 0){
                  cutContainer.classList.remove('active');
                  fileBLockManager.classList.remove('active');
               }
        });
     }
   });

          fileBLockManager.addEventListener('click',function(e){
            let div = e.target.closest('div')
             if(div){
              if(div.dataset.file) data = div.dataset.file;
              else return;
                     if(data == 'del'){
                         cutContainer.classList.remove('active');
                         document.querySelector('.podtvDelBLock').classList.add('active');
                         document.querySelector('.podtvDel').addEventListener('click',function(){
                                 document.querySelector('.spinnerContainer').classList.add('active');
                                 for(let i = 0;i <  activeLiArr.length;i++){
                                     console.log(activeLiArr[i]);
                                     if (activeLiArr[i].isDirectory) {
                                             activeLiArr[i].removeRecursively(function() {
                                                console.log('Папка удалена');
                                                listDirectory(directoryStack[directoryStack.length - 1].nativeURL);
                                                timer(`Папка ${activeLiArr[i].name} удалена!`);
                                                if(i ==  activeLiArr.length - 1) {
                                                    document.querySelector('.spinnerContainer').classList.remove('active');
                                                    setTimeout(function(){ activeLiArr = [];});
                                                }
                                             });
                                      } 
                                    else{
                                        activeLiArr[i].remove(function() {
                                           console.log('Файл удален');
                                          listDirectory(directoryStack[directoryStack.length - 1].nativeURL);
                                           timer(`Файл ${activeLiArr[i].name} удалён!`);
                                            if(i ==  activeLiArr.length - 1) {
                                                setTimeout(function(){activeLiArr = [];});
                                               document.querySelector('.spinnerContainer').classList.remove('active');
                                            }
                                       });
                                    }
                                 }
        

                               cutContainer.classList.remove('active');
                               fileBLockManager.classList.remove('active');
                         })
                     }
                 if(data == 'copy'){
                      clipboard.action = 'copy';
                      console.log('Скопировано в буфер');
                      document.querySelector('.cutBlockOtm').classList.add('active');
                 }
                 else if(data == 'cut'){
                      clipboard.action = 'cut';
                      console.log('Скопировано в буфер');
                      document.querySelector('.cutBlockOtm').classList.add('active');
                 }               
                      // После действия можно скрыть меню
                      fileBLockManager.classList.remove('active');
                 }
             
          })
          document.querySelector('.cutBlock').addEventListener('click', function() {
              // Проверяем — есть ли вообще что вставлять
              if (activeLiArr.length == 0) {
                  console.log('Буфер пустой');
                  return;
              }
              document.querySelector('.spinnerContainer').classList.add('active');
              // Берём текущую директорию из стека
              let targetDir = directoryStack[directoryStack.length - 1];
              // Выполняем вставку
              for(let i = 0;i <  activeLiArr.length;i++){
                  if(clipboard.action === 'copy'){
                     activeLiArr[i].copyTo(targetDir,   activeLiArr[i].name, function(newEntry) {
                         console.log("Всавлено:", newEntry.fullPath);
                         listDirectory(directoryStack[directoryStack.length - 1].nativeURL);
                          timer(`${newEntry.name} скопировано!`);
                          if(i ==  activeLiArr.length - 1) {
                             document.querySelector('.spinnerContainer').classList.remove('active');
                             setTimeout(function(){activeLiArr = [];});
                          }
                     });
                  }
                 else if(clipboard.action === 'cut'){
                        activeLiArr[i].moveTo(targetDir,   activeLiArr[i].name, function(newEntry) {
                            console.log("Всавлено:", newEntry.fullPath);
                            listDirectory(directoryStack[directoryStack.length - 1].nativeURL);
                             timer(`${newEntry.name} сперемещено!`);
                             if(i == activeLiArr.length - 1) {
                                document.querySelector('.spinnerContainer').classList.remove('active');
                                setTimeout(function(){activeLiArr = [];});
                             }
                        });
                  }
              }
          });



  document.querySelector('.otm').addEventListener('click',function(){
        cutContainer.classList.remove('active');
        document.querySelector('.cutBlockOtm').classList.remove('active');
        clipboard.htmlElem.classList.remove('active');
         activeLiArr = [];
  });
document.querySelector('.cutBlock').addEventListener('click',function(){
    cutContainer.classList.remove('active');
    document.querySelector('.cutBlockOtm').classList.remove('active');
});
selectFolderContainer.addEventListener('click',function(){
   selectFolderContainer.classList.remove('active');
   if(menuSidabare.classList.contains('active')) menuSidabare.classList.remove('active');
});

document.querySelector('.mainMenuBlockBottom').addEventListener('click',async function(){
  stopFlag = false;
   document.querySelector('.moreContainerBlock').classList.toggle('active');
   let lastEntry = activeLiArr[activeLiArr.length -1];
   if (lastEntry.isDirectory){
    document.querySelector('.spinnerContainer1').classList.add('active');
        // getDirectorySize(lastEntry, function(totalSize) {
        //     document.querySelector('.moreContainerSize').textContent = 'Размер:' + ' ' + formatSizeFunction(totalSize);
        //     document.querySelector('.spinnerContainer1').classList.remove('active');
        // });
      // let total = await getDirectorySizeAsync(lastEntry);
      let result = await getDirectorySizeAsync(lastEntry, function(progress) {
                   document.querySelector('.moreContainerSize').textContent =
                       "Размер: " + formatSizeFunction(progress.size) +
                       " | Файлов: " + progress.files +
                       " | Папок: " + progress.folders +
                       " | Скорость: " + formatSizeFunction(progress.speed) + "/c";
               });
               document.querySelector('.moreContainerSize').textContent =
                   "Размер: " + formatSizeFunction(result.size) +
                   " (Файлов: " + result.files +
                   ", Папок: " + result.folders

       // document.querySelector('.moreContainerSize').textContent = 'Размер:' + ' ' + formatSizeFunction(total);
        document.querySelector('.spinnerContainer1').classList.remove('active');
   }
});
document.querySelector('.otmDel').addEventListener('click',function(){
   document.querySelector('.podtvDelBLock').classList.remove('active');
   clipboard.htmlElem.classList.remove('active');
   activeLiArr = [];
})

document.querySelector('.podtvDel').addEventListener('click',function(){
   document.querySelector('.podtvDelBLock').classList.remove('active');
   clipboard.htmlElem.classList.remove('active');
})

document.querySelector('.infoButton').addEventListener('click',function(){
  let lastEntry = activeLiArr[activeLiArr.length -1];
  let fileName =  lastEntry.name;
  let path = lastEntry.nativeURL;
  if(lastEntry.isFile){
    lastEntry.file(function(fileObject) {
         let exactDate = formatDate(fileObject.lastModified);
         let size = formatSizeFunction(fileObject.size);
         document.querySelector('.changeLast').textContent = 'Последнее изменение:' + ' ' + exactDate;
         document.querySelector('.moreContainerSize').textContent = 'Размер:' + ' ' + size;
    });
  }
    document.querySelector('.moreContainerName').textContent = 'Имя:' + ' ' + fileName;
    document.querySelector('.morePathFile').textContent = 'Путь:' + ' '   +  path.replace(/^file:\/{3,}/, '').replace(/\/$/, '');
    document.querySelector('.moreContainerInfo').classList.add('active');
})
document.querySelector('.moreInfoExit').addEventListener('click',function(){
    document.querySelector('.moreContainerInfo').classList.remove('active');
    // document.querySelector('.moreContainerInfo').textContent = '';
    cutContainer.classList.remove('active');
    document.querySelector('.moreContainerBlock').classList.remove('active');
    let parentLi = [...document.querySelectorAll('.parentLi')];
    for(let i = 0;i < parentLi.length;i++){
          parentLi[i].classList.remove('active');
    }
    activeLiArr = [];
    stopFlag = true;
})
function formatSizeFunction(initialSize) {
    let sizeInBytes = initialSize;
    let kb = sizeInBytes / 1024;
    let mb = sizeInBytes / (1024 * 1024);
    let gb = sizeInBytes / (1024 * 1024 * 1024);
    if (sizeInBytes < 1024) return sizeInBytes + " B";
    if (kb < 1024) return kb.toFixed(2) + " KB";
    if (mb < 1024) return mb.toFixed(2) + " MB";
    return gb.toFixed(2) + " GB";
}

function formatDate(timestamp) {
    let d = new Date(timestamp);
    let day = String(d.getDate()).padStart(2, '0');
    let month = String(d.getMonth() + 1).padStart(2, '0');
    let year = d.getFullYear();
    let hours = String(d.getHours()).padStart(2, '0');
    let minutes = String(d.getMinutes()).padStart(2, '0');
    let seconds = String(d.getSeconds()).padStart(2, '0');
    return `${day}.${month}.${year}   ${hours}:${minutes}:${seconds}`;
}

// function getDirectorySize(dirEntry, callback) {
//     let totalSize = 0;
//     let reader = dirEntry.createReader();
//     reader.readEntries(function(entries) {
//         let remaining = entries.length;
//         if (remaining === 0) {
//             callback(totalSize);
//             return;
//         }
//         entries.forEach(function(entryItem) {
//             if (entryItem.isFile) {
//                 entryItem.file(function(fileObject) {
//                     totalSize += fileObject.size;
//                     remaining--;
//                     if (remaining === 0) callback(totalSize);
//                 });
//             }
//             else if (entryItem.isDirectory) {
//                 getDirectorySize(entryItem, function(subSize) {
//                     totalSize += subSize;
//                     remaining--;
//                     if (remaining === 0) callback(totalSize);
//                 });
//             }

//         });
//     });
// }
let stopFlag = false; // глобальная переменная
async function getDirectorySizeAsync(rootEntry, onUpdate) {
    let totalSize = 0;
    let totalFiles = 0;
    let totalFolders = 0;
    let queue = [rootEntry];
    let visited = new Set();
    let activeTasks = [];
    let concurrentLimit = 20;
    async function addTask(fn) {
        if (activeTasks.length >= concurrentLimit) {
            await Promise.race(activeTasks);
        }
        let p = fn().finally(() => {
            let i = activeTasks.indexOf(p);
            if (i !== -1) activeTasks.splice(i, 1);
        });
        activeTasks.push(p);
    }
    let startTime = Date.now();
    while (queue.length > 0) {
        if (stopFlag) {
            return {
                size: totalSize,
                files: totalFiles,
                folders: totalFolders,
                stopped: true
            };
        }
        let entry = queue.shift();
        if (visited.has(entry.fullPath)) continue;
        visited.add(entry.fullPath);
        if (entry.isFile) {
            totalFiles++;
            await addTask(() => new Promise(resolve => {
                entry.file(function(fileObject) {
                    totalSize += fileObject.size;
                    resolve();
                }, resolve);
            }));
        } else if (entry.isDirectory) {
            totalFolders++;
            let reader = entry.createReader();
            let reading = true;
            while (reading) {
                if (stopFlag) {
                    return {
                        size: totalSize,
                        files: totalFiles,
                        folders: totalFolders,
                        stopped: true
                    };
                }
                let batch = await new Promise(resolve => {
                    reader.readEntries(resolve, () => resolve([]));
                });
                if (batch.length === 0) {
                    reading = false;
                } 
                else {
                    batch.forEach(child => {
                        if (child.name === "." || child.name === "..") return;
                        queue.push(child);
                    });
                }
            }
        }
        // обновление UI
        if (onUpdate) {
            let speed = totalSize;
            onUpdate({
                size: totalSize,
                files: totalFiles,
                folders: totalFolders,
                speed: speed
            });
        }
    }
    await Promise.all(activeTasks);
    return {
        size: totalSize,
        files: totalFiles,
        folders: totalFolders,
        stopped: false
    };
}




 // activeLiFlag
// async function compressFunction(){
//      console.log(activeLiArr);
//      let initialPath = activeLiArr[activeLiArr.length - 1].nativeURL;
//         console.log(initialPath );
//  const result = await CapacitorZip.zip({
//             sources: [initialPath],
//             zipFile: directoryStack[directoryStack.length - 1].nativeURL + 'MyArchive.zip',
//             progress: (p) => console.log(`Прогресс: ${p}%`)
//         });
//  }


const zipFolder = async () => {
  let initialPath = activeLiArr[activeLiArr.length - 1].nativeURL
   let initialPath1 =  initialPath.replace(/^file:\/\/\/?/, '/');
  let qut = directoryStack[directoryStack.length - 1].nativeURL + 'MyArchive.zip';
  // const cleanPathForNative = (path) => {
  //      return path.replace(/^file:\/\/\/?/, '/'); 
  //  };

  //  // 2. Извлекаем все URL из массива объектов и очищаем их
  //  const sourcePaths = activeLiArr.map(item => {
  //      if (item.nativeURL) {
  //          return cleanPathForNative(item.nativeURL);
  //      }
  //      return null; // Если по какой-то причине URL нет
  //  }).filter(path => path !== null); // Отфильтровываем пустые значения

  //  // 3. Подготавливаем путь назначения
  //  let destinationWithPrefix = directoryStack[directoryStack.length - 1].nativeURL + 'MyArchive.zip';
  //  const destinationForZip = cleanPathForNative(destinationWithPrefix);

  await CapacitorZip.zip({
     source: initialPath1, 
    destination: '/storage/emulated/0/MyArchive.zip'
  });
  console.log('Folder zipped successfully!');
};



document.querySelector('.compressButton').addEventListener('click', async function(){
         await zipFolder();
})






















if (platform === 'windows'){
     folderButton.addEventListener('click', async function(){
       let preprosSelectDir = await window.showDirectoryPicker();
        // 3. Создаём файл с этим именем в выбранной папке
        //  let fileHandle = await dirHandle.getFileHandle(nameFileSave, { create: true });
        // // 4. Открываем поток записи
        // let writable = await fileHandle.createWritable();
        // // 5. Записываем содержимое файла
        // await writable.write(activeEditor.getValue());
        // await writable.close();
        // let file = await fileHandle.getFile();
     })
}

















//}


























//  let statu = document.querySelector('.statusBar');

//  // Загружаем StatusBar через ace.require


// const statusBar = new StatusBar(activeEditor,  statu);




// Object.keys(activeEditor.commands.byName)
//   .filter(n => /cursor|selection|add|multi|more/i.test(n))
//   .sort()
//   .forEach(n => console.log(n));

 //console.log(editor.commands.byName);





// console.log(activeEditor.commands.commands);


 

});



// });







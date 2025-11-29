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
import { js as beautifyJs, html as beautifyHtml, css as beautifyCss } from 'js-beautify';
let Range = ace.require('ace/range').Range;
let snippetManager = ace.require("ace/snippets").snippetManager;
// import 'ace-builds/src-noconflict/ext-statusbar';
// const StatusBar = ace.require('ace/ext/statusbar').StatusBar;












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
   // let editorFirst = document.querySelector('#activeEditor');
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
    let editorBlock = document.querySelector('#activeEditor');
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
    // let editorId = 'activeEditor';
    let text;
    let povt = false;
    let arrEditors = {};
    let activeEditor = null;
    let createSnipetFlag = false;
    let activeTab;


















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




    let modeName;
    let timeoutClear;
    let ctrlActive = false;
    let  multiCurs = false;
    let shiftActive = false;
    let altActive = false; 
    // let editor = {};


   // let fileNoName = 'noname.html';
   // let fileNoNameReplace = fileNoName.replace(/\./g, "_");
   // let editorDiv = document.createElement('div');
   // editorDiv.id = fileNoNameReplace;
   // container.appendChild(editorDiv);
   // editorFirsr = ace.edit(editorDiv.id);

function nonameFileFunction(){
    let fileNoName = 'noname.html';
    let fileNoNameReplace = fileNoName.replace(/\./g, "_");
   let editorDiv = document.createElement('div');
   editorDiv.id = fileNoNameReplace;
   editorDiv.classList.add('editorClassAll');
   container.appendChild(editorDiv);
   let editor = ace.edit(editorDiv.id);
   createTabFunction(fileNoNameReplace,fileNoName)
   editor.renderer.setScrollMargin(35, 20, 0, 0);
   editorInit(fileNoName, editor);
   localStorageGetFunction(editor);
   arrEditors[fileNoNameReplace] = editor;
   activeEditor = editor;
}




 let focusedElement = document.activeElement;
// let activeEditor = ace.edit(editorFirst.id);
async function editorInit(fileNameBezT, editorNew) {
  let lastDotIndex = fileNameBezT.lastIndexOf('.');
  let ext;
  if (lastDotIndex !== -1) {
    ext = fileNameBezT.slice(lastDotIndex + 1).toLowerCase();
  }

  const modeName = fileModes[ext];
  if (!modeName) return;

  try {
    // ждём загрузку режима
    await import(`ace-builds/src-noconflict/mode-${modeName}.js`);
    editorNew.session.setMode("ace/mode/" + modeName);
    console.log("Режим установлен:", modeName);
  } catch (err) {
    console.warn("Не удалось загрузить режим:", modeName, err);
  }

  // остальные настройки
  editorNew.setOptions({
    useWorker: false,
    enableSnippets: true,
    enableEmmet: true,
    enableBehaviors: true,
    enableBasicAutocompletion: true,
    enableMultiselect: true,
    enableBlockSelect: true,
    enableLiveAutocompletion: true,
    displayIndentGuides: true,
    highlightBrackets: true,
    scrollPastEnd: 0.2,
    highlightGutterLine: true,
    showFoldWidgets: true,
    fadeFoldWidgets: true,
    animatedScroll: true,
    autoScrollEditorIntoView: true,
    enableAutoIndent: true,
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
        console.error(err);
    } finally {
        // 🔹 Сбрасываем флаг после того, как тема применена ко всем редакторам
        if (createSnipetFlag) createSnipetFlag = false;
    }
}
function forEachEditor(callback) {
    for (let item in arrEditors) {
        callback(arrEditors[item]);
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
      activeEditor.focus();
      activeEditor.clearSelection();
    }); 
    nextStep.addEventListener('click', () =>{
      activeEditor.redo();
      activeEditor.focus();
      activeEditor.clearSelection();
    }); 









document.addEventListener('focusin', function(e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA'){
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
                 if( inTent.getAttribute('data-signs')) {
                     dataAttribute =  inTent.getAttribute('data-signs');
                     insertChar(dataAttribute);
                 }
               activeEditor.focus();
                let result;
                let cursor;
                let newCursorPosition;
            function skob(a){
                result = a;
                cursor = activeEditor.getCursorPosition();
                if (focusedElement.tagName === 'INPUT' || (focusedElement.classList.contains('contentSnipet') || focusedElement.classList.contains('listSnipetContent'))){
                 focusedElement.value =  focusedElement.value + result;
                 focusedElement.focus();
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
                result = dataAttribute;
                skob(dataAttribute)  
            } 
            else if (!dataAttribute && (focusedElement.tagName === 'INPUT' || (focusedElement.classList.contains('contentSnipet') || focusedElement.classList.contains('listSnipetContent')))){
                      activeEditor.focus();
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
            else if(focusedElement.tagName === 'TEXTAREA' && (!focusedElement.classList.contains('contentSnipet') || !focusedElement.classList.contains('listSnipetContent'))){
                if (!dataAttribute &&  inTent.innerText != '[' && inTent.innerText != '{' && inTent.innerText != '(' && !ctrlActive && !shiftActive && !altActive){
                    activeEditor.focus();
                    skob(inTent.innerText) 
                } 
                // if(dataAttribute){
                //     result = dataAttribute;
                //     skob(dataAttribute)  
                //     activeEditor.clearSelection();
                // }
             if (e.target.innerText == '</') activeEditor.selection.moveCursorRight(); 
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
            loadAceTheme(thems);
           // createSnipetFlag = false;
       }
    
        if((e.target.classList.contains('pereclSpan')) || (e.target.tagName == 'B' && e.target.closest('span').classList.contains('pereclSpan'))){
          let activeSpan = e.target.closest('span');
           let activeSpanTrue = activeSpan.classList.toggle('active');
           if(activeSpanTrue && 'prep' in activeSpan.dataset){
           let listPrepros = document.querySelectorAll('.preprosContainer > p > span');
           fileName = activeSpan.dataset.prep;
                   for(let i = 0;i < listPrepros.length - 1;i++){
                    if (listPrepros[i] !== activeSpan) {
                        listPrepros[i].classList.remove('active');
                    }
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
               // editor.renderer.updateFull(); 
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
                      customMenu.classList.add('hide');
                }
                 else if(!activeSpanTrue && activeSpan.classList.contains('readingMode')){
                     activeEditor.setReadOnly(false);
                     activeEditor.focus();
                     Keyboard.show();
                     activeEditor.renderer.setShowCursor(true);
                      customMenu.classList.remove('hide');
                 }               
                 if(activeSpanTrue && activeSpan.classList.contains('contextMenuOff')){
                        customMenu.classList.add('hide');
                }
                 else if(!activeSpanTrue && activeSpan.classList.contains('contextMenuOff')){
                         customMenu.classList.remove('hide');
                 }
                 
            },600)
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
           if(ctrlActive  && shiftActive && altActive)warnBlockP.innerHTML = 'Ctrl</br>Shift</br>Alt';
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
st.addEventListener('click', () =>{
  bottomMenu.classList.toggle('hide');
  if(bottomMenu.classList.contains('hide')) {
    dopButtons.style.bottom = '5px';
    toolsComtainer.style.bottom = '5px';
    st.style.bottom = '35px';
    st.style.opacity = '0.3';
  }
    else{
     dopButtons.style.bottom = '47px';
     toolsComtainer.style.bottom = '46px';
     st.style.bottom = '5px';
     st.style.opacity = '0.7';
    }
    editorBlock.classList.toggle('nomenu');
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
        return true; // Текст выделен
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
zaver.addEventListener('click', zaverText);

// Функция заворачивания кода в конструкцию Emmet
function zaverText() {
    try {
        const wrapPattern = inputRazv.value; // Emmet-конструкция
        const selectedText = activeEditor.getSelectedText();
        if (!selectedText || wrapPattern.length === 0) return;

        activeEditor.focus();
        const session = activeEditor.getSession();
        const range = activeEditor.getSelectionRange();

        let currentLine = session.getLine(range.start.row);
        let currentIndent = currentLine.match(/^\s*/)[0] || '';
        let indentSize = parseInt(rangeSliderTabs.value);















        // 1️⃣ Раскрываем Emmet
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
            max_preserve_newlines: 2,
            indent_inner_html: true
        });
       // добавляем текущий отступ ко всем строкам (кроме пустых)
       finalHTML = finalHTML
           .split('\n')
           .map(line => (line.trim() ? currentIndent + line : line))
           .join('\n');
        // 9️⃣ Заменяем выделенный текст в редакторе
        session.replace(range, finalHTML);
        // 🔟 Очищаем input и скрываем блок
        inputRazv.value = '';
        zaverBlock.classList.remove('show');
        const lines = expandedEmmet.split('\n');
        const startRow = range.start.row;
        const endRow = startRow + lines.length - 1;
        // 🔹 6️⃣ Определяем колонку, где начинается нижняя строка
        let bottomLine = session.getLine(endRow);
        let bottomIndent = bottomLine.match(/^\s*/)[0].length;
        // 🔹 7️⃣ Получаем верхнюю строку
        let topLine = session.getLine(startRow);
        let topWithoutIndent = topLine.trimStart();
        // 🔹 8️⃣ Заменяем верхнюю строку с тем же отступом, что и нижняя
        let newTopLine = " ".repeat(bottomIndent) + topWithoutIndent;
        session.replace(
            new ace.Range(startRow, 0, startRow, topLine.length),
            newTopLine
        );
        // 🔹 9️⃣ Перевыделяем весь вставленный блок
        const finalEndColumn = lines[lines.length - 1].length;
        activeEditor.getSelection().setSelectionRange(
            new ace.Range(startRow, 0, endRow, finalEndColumn)
        );
    } catch (e) {
        console.error('Ошибка при заворачивании текста:', e);
    }
}













  
    //КОНТЕКСТНОЕ МЕНЮ
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
   if (e.target.closest(`#${CSS.escape(activeEditorContainer)}`)) {
     let viewportWidth = window.innerWidth;
     let xCord = event.pageX;
     let yCord = event.pageY;
     if(!customMenu.classList.contains('hide')) customMenu.classList.add('active');
     if(xCord + customMenu.clientWidth < window.innerWidth) customMenu.style.left = `${xCord}px`
     else customMenu.style.left = +xCord -  +customMenu.clientWidth + 'px';
     if(yCord <= 40 +  customMenu.clientHeight) customMenu.style.top = 40 + (customMenu.clientHeight / 2) + 'px';
     else customMenu.style.top = yCord - customMenu.clientHeight  + 'px';
   } 
});
  



    document.addEventListener('click', function(event) {customMenu.classList.remove('active');});
    customMenuCopy.addEventListener('click', copySelectedText);
    customMenuCut.addEventListener('click', cutSelectedText);
    customMenuPaste.addEventListener('click', pasteText);
    customMenuSelectAll.addEventListener('click', () =>{activeEditor.getSelection().selectAll()});
    customMenuCode.addEventListener('click', customMenuCodeFunction);
    document.querySelector('.customMenuDel').addEventListener('click', delCodeFunction);
    document.querySelector('.copyButton').addEventListener('click', copySelectedText);
    document.querySelector('.cutButton').addEventListener('click', cutSelectedText);
    document.querySelector('.pasteButton').addEventListener('click', pasteText);
    document.querySelector('.copyAllButton').addEventListener('click', () =>{activeEditor.getSelection().selectAll()});
    document.querySelector('.delKode').addEventListener('click', delCodeFunction);
    document.querySelector('.wrapCode').addEventListener('click', customMenuCodeFunction);
    document.querySelector('.conentButton').addEventListener('click', () =>{activeEditor.execCommand('togglecomment')});
    document.querySelector('.selextNextTeg').addEventListener('click',  ()=>{activeEditor.execCommand("selecttomatching");});
    document.querySelector('.selextEndLine').addEventListener('click',  ()=>{activeEditor.execCommand("expandtoline");});




    document.querySelector('.formatCode').addEventListener('click', () =>{
        formatFile = activeTab;
        formatCodeFunction(formatFile);
    });
      
//КНОПКИ МЕНЮ ФУНКЦИЙ ТЕКСТА 
function  formatCodeFunction(formatFile) {
       console.log(' fileName',   formatFile);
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
    let selectedText = activeEditor.getSelectedText();
    if (!selectedText){
         tooltipHideSchow('Выделите код!!')
    }
    let lastDotIndex =  formatFile.lastIndexOf('.');
    let ext;
    if (lastDotIndex !== -1) ext =  formatFile.slice(lastDotIndex + 1).toLowerCase();
    else ext = '';
    let formattedText 
    let beautifyFn = beautifyMap[ext];
       console.log(ext , 'УБРАНА ТОЧКА!!');
    if (beautifyFn){
         formattedText = beautifyHtml(selectedText, {
                                    indent_size:20,
                                    preserve_newlines: false,
                                    max_preserve_newlines: 2,
                                    indent_inner_html: true
                                });                               //beautifyFn(selectedText, {indent_size: parseInt(rangeSliderTabs.value),preserve_newlines: true});
         activeEditor.session.replace(activeEditor.getSelectionRange(), formattedText);
    }
    else if(!beautifyFn && selectedText) {
        tooltipHideSchow('Файл этого расширения нельзя отформатировать!');
    }
}








// Копирование текста в буфер обмена
async function copySelectedText() {
    const selectedText = activeEditor.getSelectedText(); // Получаем выделенный текст
    if (selectedText) {
        await Clipboard.write({ string: selectedText }); // Копируем в буфер обмена
    }
}
// Вырезание текста
async function cutSelectedText() {
    const selectedText = activeEditor.getSelectedText(); 
    if (selectedText) {
        await Clipboard.write({ string: selectedText }); // Копируем в буфер обмена
        activeEditor.session.replace(activeEditor.selection.getRange(), ""); // Удаляем выделенный текст
    }
}
// Вставка текста из буфера обмена
async function pasteText() {
    const { value } = await Clipboard.read(); // Читаем текст из буфера обмена
    if (value) {
        activeEditor.insert(value); // Вставляем текст в редактор
    } 
}
function  delCodeFunction(){
    if(activeEditor.getSelectedText()) activeEditor.session.replace(activeEditor.selection.getRange(), "");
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
   activeEditor.session.setTabSize( parseInt(rangeSliderTabs.value, 10));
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

function reyFunctionEditor(activeEditor){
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







document.querySelector('.clozeHelp').addEventListener('click', () =>{
     helpBlock.classList.add('hide');
});
document.querySelector('.help').addEventListener('click', () =>{
     helpBlock.classList.remove('hide');
     helpBlock.classList.add('show');
});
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
document.querySelector('.nextFind').addEventListener('click', () =>{
    activeEditor.execCommand('findprevious');
});
document.querySelector('.allFind').addEventListener('click', () =>{
       searchFunction();
       activeEditor.execCommand('findAll');
       activeEditor.focus();
});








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
         if(!createSnipetFlag){
            if (settings.length > 0) {
              for (const setting of settings) {
                  createEditor(setting.firstName, setting.textFile, setting.name);
              }
            } 
           else if(settings.length == 0){
            createEditor();
           }
        }
         downloadHints();
  if(arrSnippet.length == 0 && !choiceSnipHints){
       noneFunction();
  }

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
              console.log("✅ Custom completer зарегистрирован глобально для всех редакторов");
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
    createSnipet.style.display = 'none';
});
//КОНПКА ПОКАЗАТЬ БЛОК СОЗДАТЬ СНИППЕТ
document.querySelector('.snipetOpen').addEventListener('click', () =>{
    snip = false;
   openClozeFunction(selectBlockFirst,pencilMenu,snipetList,choiceBlock,selectBlockContainer,createSnipetButton, 'Создать сниппет', createSnipet);
   listSnipetsFunction();
   reserValueInput();
});
//КНОПКА ПОКАЗАТЬ БЛОК СОЗДАТЬ ПОДСКАЗКУ
document.querySelector('.hintsOpen').addEventListener('click', () =>{
   snip = true;
   openClozeFunction(selectBlockFirst,pencilMenu,snipetList,choiceBlock,selectBlockContainer,createSnipetButton, 'Создать подсказку',createSnipet);
   listSnipetsFunction();
    reserValueInput();
});
   //КРЕСТИК ЗАКРЫТЬ СПИСОК СНИППЕТОВ
document.querySelector('.clozeListSnipet').addEventListener('click', () =>{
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
   createSnipetFlag = true;
   snipetList.classList.remove('hide');
   pencilMenu.classList.remove('active');
   createSnipet.style.display = 'none';
    reserValueInput();
  // openDatabase().then(() => {
      // После успешного открытия базы данных загружаем сниппеты
      if (createSnipet) loadAllSnippets();
       setTimeout(function(){
           snipetsList();
           if(arrSnippet.length > 0) rewriteSnipetButton.style.display = 'block';
              if(selectBlockContainer.children.length > 1){
                 let selectBlock = document.querySelectorAll('.selectBlock');
                  selectBlock[0].classList.add('hide');
              }
              createSnipetFlag = false;
       },50);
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
               for (var i = 0; i < perem.length; i++) {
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
      if(!choiceSnipHints){
         baza = 'snippets'
      }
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
             for (var i = 0; i < perem.length; i++) {
                  if (listSnipetName.value === perem[i].name) {
                      perem.splice(i, 1);
                      break;
                  }
              }
              for (var i = 0; i < selectBlockContainer.children.length; i++) {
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


























document.querySelector('.toolsP').addEventListener('click', () =>{
 toolsComtainer.classList.toggle('active')
});

document.querySelector('.indentRight').addEventListener('click', () =>{ activeEditor.execCommand('blockindent')});
document.querySelector('.indentLeft').addEventListener('click', () =>{ activeEditor.execCommand('blockoutdent')});
document.querySelector('.stringUp').addEventListener('click', () =>{ activeEditor.execCommand('movelinesup')});
document.querySelector('.stringDown').addEventListener('click', () =>{ activeEditor.execCommand('movelinesdown')});
document.querySelector('.commenting').addEventListener('click', () =>{ activeEditor.execCommand('togglecomment')});
document.querySelector('.cloneStringUp').addEventListener('click', () =>{activeEditor.execCommand('copylinesup')});
document.querySelector('.cloneStringDown').addEventListener('click', () =>{activeEditor.execCommand('copylinesdown')});
document.querySelector('.collapseButton').addEventListener('click', () =>{activeEditor.execCommand('foldOther')});
document.querySelector('.expandButton').addEventListener('click', () =>{activeEditor.execCommand('unfoldall')});
document.querySelector('.collapseExpan').addEventListener('click', () =>{activeEditor.execCommand('toggleFoldWidget')});
document.querySelector('.nextTeg').addEventListener('click', () =>{activeEditor.execCommand("jumptomatching");});



 



//Создание консоли и Вывод в консоль
// function makeCaptureScriptTag() {
//     // Скрипт, который будет помещён внутрь iframe и перехватит console / window.onerror.
//     var capture = "(function(){\n" +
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
//         "    var orig = console[m];\n" +
//         "    console[m] = function(){\n" +
//         "      try{ orig.apply(console, arguments); }catch(e){}\n" +
//         "      var out = Array.prototype.map.call(arguments, formatArg);\n" +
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
 }); 
// document.querySelector('.reloadBrowser').addEventListener('click', function(){
//     consoleBlockChild.innerHTML = '';
//     reloadBrowser();
// }); 
// function reloadBrowser(){
//     container.style.display = 'none';
//     editorBlock.style.display = 'none';
//     iframeBlock.style.display = 'block';
//     var userCode = activeEditor.getValue();
//     var trimmed = (userCode || "").trim();
//     // Если это HTML
//     if (trimmed.startsWith('<')) {
//         var tag = makeCaptureScriptTag();
//         var modified = userCode;
//         if (/<head[\s>]/i.test(userCode)) modified = userCode.replace(/<head[^>]*>/i, function (m) { return m + tag; });
//         else if (/<body[\s>]/i.test(userCode)) modified = userCode.replace(/<body[^>]*>/i, function (m) { return m + tag; });
//         else  modified = tag + userCode;
//         iframe.srcdoc = modified;
//     }
//      else if (trimmed.startsWith("nav") || trimmed.includes("{")) {
//         var tag = makeCaptureScriptTag();
//         var cssShell = "<!doctype html><html><head>" + tag +
//             "<style>" + userCode + "</style>" +
//             "</head><body></body></html>";
//         iframe.srcdoc = cssShell;
//     } 
//     else {
//         var tag = makeCaptureScriptTag();
//         var shell = '<!doctype html><html><head>' + tag + '</head><body>' +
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
//     var t = event.data.type;
//     var a = event.data.args;
//     var text = Array.isArray(a) ? a.join(' ') : String(a || '');
//     var line = document.createElement("div");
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
//     editorBlock.style.display = 'block';
//     consoleBlockChild.innerHTML = ''; // очищаем
//     iframe.srcdoc = '';
// });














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
 




function consoleFunction() {
      const consoleBlockChild = document.querySelector('.consoleBlockChild');
      // Вспомогательная функция для вывода текста
      function writeToConsole(text) {
        const line = document.createElement("div");
        line.textContent = text;
        consoleBlockChild.appendChild(line);
        consoleBlockChild.scrollTop = consoleBlockChild.scrollHeight; // автопрокрутка вниз
        line.style.fontSize = '13px';
      }
      // Ловим глобальные ошибки
      window.onerror = function (message, source, lineno, colno, error) {
        writeToConsole(`❌ ERROR: ${message} at ${source}:${lineno}:${colno}`);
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
document.querySelector('.clozeConsol ').addEventListener('click', function(){
    document.querySelector('.consoleBlock').classList.add('hide');
    document.querySelector('.consoleBlockChild').textContent = '';

})




//отслеживание изменения положения курсора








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

// Основная функция для перехода к парной скобке/тегу
function goToMatchingBracket() {
    const cursor = activeEditor.getCursorPosition();
    const session = activeEditor.session;
    // Ищем парную скобку/тег
    let match = session.findMatchingBracket(cursor);
    if (match) {
        // Перемещаем курсор к парному элементу
        activeEditor.moveCursorTo(match.row, match.column);
        activeEditor.clearSelection();
        // Прокручиваем редактор чтобы была видна новая позиция
        activeEditor.scrollToLine(match.row, true, true, function() {});
    } 
    else {
        console.log("Парная скобка/тег не найдена!");
    }
}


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
}
window.addEventListener("beforeunload", saveEditorState); //Сохраняем при закрытии вкладки или смене файла сохраняем














 let savedFileInfo = {};
 let activeEditorContainer;
 let saveFile = false;
openFileButton.addEventListener('click', async function(){
   await openFileFunction();
})




createFileButton.addEventListener('click', async function(){

})
saveButton.addEventListener('click',  function(){
    saveFile = true;
    saveFileData();


    setTimeout(function(){saveFile = false;}, 400) 
})
tabs.addEventListener('click', function(e){
   let clickedTab = e.target.closest('.tab');
   if(tabs.children){
        if(clickedTab  && tabs.contains(clickedTab) && Array.from(tabs.children).length > 1){
          Array.from(tabs.children).forEach(child => {
            child.classList.remove('active');
          });
         hideOtherEditors(clickedTab.dataset.editorId);
         clickedTab.classList.add('active');
         activeEditor = arrEditors[clickedTab.dataset.editorId];
          activeEditorContainer = clickedTab.dataset.editorId;
           activeTab = clickedTab.querySelector('p').innerText;
        }  
        if(e.target.tagName.toLowerCase() === 'button'){
            let clickedButtonClose = e.target
            let closeEditir = document.getElementById(clickedButtonClose.dataset.editorId);
            let tabId = clickedButtonClose.closest('.tab');
           let allTabs = Array.from(tabs.children);  
           let tabIndex = allTabs.indexOf(clickedTab); 
           deleteFileFromDatabase(clickedButtonClose.dataset.editorId);

           if(allTabs.length > 1 && tabIndex != 0 && clickedButtonClose.closest('.active')){
              allTabs[tabIndex - 1].classList.add('active');
              document.getElementById(allTabs[tabIndex - 1].dataset.editorId).style.display = 'block';
           }   
           if(allTabs.length > 1 && tabIndex == 0 && clickedButtonClose.closest('.active')){
              allTabs[tabIndex + 1].classList.add('active');
              document.getElementById(allTabs[tabIndex + 1].dataset.editorId).style.display = 'block';
           }
          if(allTabs.length > 1){
               closeEditir.remove();
               clickedTab.remove();
              delete arrEditors[clickedButtonClose.dataset.editorId]
              console.log(arrEditors, 'После удаления!');
          }
           else if(allTabs.length == 1 && e.target.dataset.editorId != 'noname_html'){
                 closeEditir.remove();
                 clickedTab.remove();
                 nonameFileFunction();
                 activeEditor.session.setValue("");
                 activeEditor.setValue("", -1);
                delete arrEditors[clickedButtonClose.dataset.editorId]

        }           
     }
   }  
})


function createTabFunction(name,nameForTabe){
    let tab = document.createElement('div');
    tab.classList.add('tab', 'active');
    tab.dataset.editorId = name;
    tabs.appendChild(tab);
    let tabPar = document.createElement('p');
    tab.appendChild(tabPar);
    tabPar.textContent = nameForTabe;
    activeTab = nameForTabe;
    let closeButton = document.createElement('button');
    closeButton.dataset.editorId = name;
    tab.appendChild(closeButton);
};

    //СОЗДАНИЕ РЕДАКТОРА И ТАБОВ
function createEditor(name = '',text = '',nameForTabe = '') { 
   if(!povt){
       if(name == ''){
        nameForTabe = 'noname.html';
        name = nameForTabe.replace(/\./g, "_");
        text = '';
       }
       let editorDiv = document.createElement('div');
       editorDiv.id = name;
       editorDiv.classList.add('editorClassAll');

       activeEditorContainer = name;

       container.appendChild(editorDiv);
       // создаём редактор
       let editor = ace.edit(editorDiv.id);
       arrEditors[name] = editor;
       editor.setValue(text);
       editor.clearSelection();
       localStorageGetFunction(editor);
       editorInit(nameForTabe,editor);
       //Часть с создания ТАБОВ
        createTabFunction(name,nameForTabe);
        activeEditor = editor;
        reyFunctionEditor(activeEditor);
       if(tabs.children && tabs.children.length > 1){
          Array.from(tabs.children).forEach(child => {
            if(child.classList.contains('active'))child.classList.remove('active');
          });
       }
       Array.from(tabs.children)[tabs.children.length - 1].classList.add('active');
         //  После создания сразу скрываем все остальные редакторы
        hideOtherEditors(name);
   }
   else{
          hideOtherEditors(name)
          editor = ace.edit(document.getElementById(name));
          editor.renderer.setScrollMargin(35, 20, 0, 0);
          editor.setValue(text);
          editor.clearSelection();
          editorInit(nameForTabe, editor);
         // activeEditor = editor;
   }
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
async function openFileFunction() {
   savedFileInfo = null;
  try {
    // Показываем диалог выбора файла
    let [fileHandle] = await window.showOpenFilePicker({
      multiple: false
    });
    // Получаем сам файл
   let file = await fileHandle.getFile();
      // Читаем содержимое файла
    text = await file.text();
    savedFileInfo = {
      name: file.name,
      firstName:file.name.replace(/\./g, "_"),
      handle: fileHandle,        // дескриптор файла (ключ для повторного открытия)           // имя файла
      size: file.size,      //размер файла
      lastModified: new Date(file.lastModified), //последнее изменение файла на диске
      type: file.type,  //тип файла
      current:0,
      textFile:text
    };
   await saveFileData(savedFileInfo);
  } 
 catch(err){}
}





// --- Помощник для получения всех файлов из объекта store ---
function getAllFiles(store) {
  povt = false;
  return new Promise((resolve, reject) => {
    const request = store.getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}



//сохранение инфо о файле в объект и базу данных
async function saveFileData(savedFileInfo) {
   let activeTabData; 
  let db = await openDatabase();
  // Чтение всех файлов ---
  let txRead = db.transaction("settings", "readonly");
  let storeRead = txRead.objectStore("settings");
  let allFiles = await getAllFiles(storeRead);
  let existingFile = null;
       Array.from(tabs.children).forEach(child => {
        if(child.classList.contains('active')) {
             activeTabData = child.dataset.editorId;
        }
      });
  for (const item of allFiles) {
   // try {
      if(!saveFile){
      let path = await item.handle.isSameEntry(savedFileInfo.handle);
      if (path && item.firstName === savedFileInfo.firstName) {
            existingFile = item;
            break;
      }
      else if (item.firstName === savedFileInfo.firstName && !path){
             //Находим индекс последней точки/нижнего подчёркивания
              let dotIndex = savedFileInfo.firstName.lastIndexOf('_');
              savedFileInfo.current++
             // Проверяем, есть ли вообще точка в названии
              if (dotIndex !== -1) {
               // Всё, что ДО точки — это имя файла
                let nameWithoutExt = savedFileInfo.firstName.substring(0, dotIndex);
               // Всё, что ПОСЛЕ точки — это расширение
                let extension = savedFileInfo.firstName.substring(dotIndex);
                savedFileInfo.firstName = nameWithoutExt + `(${savedFileInfo.current})` + extension;
             } 
        } 
     }
      if(saveFile){
        if(item.firstName === activeTabData){
            existingFile = item;
            break;
        }
      }
   // } 
    //catch(err){}
  }
  // --- Новая транзакция для записи ---
  let txWrite = db.transaction("settings", "readwrite");
  let storeWrite = txWrite.objectStore("settings");
  if (!existingFile && !saveFile) {
    // Файл новый — добавляем
     storeWrite.add(savedFileInfo);
     createEditor(savedFileInfo.firstName,text, savedFileInfo.name);
     txWrite.oncomplete = () => console.log("Файл добавлен в базе:", savedFileInfo. firstName);
  } 
  else if(existingFile) {
    // Файл уже есть — проверяем lastModified
    if(!saveFile){
         if (savedFileInfo.lastModified > existingFile.lastModified) {
           // Обновляем существующий объект новым содержимым
           let updated = { ...existingFile, ...savedFileInfo };
           storeWrite.put(updated); // put обновляет по ключу
           txWrite.oncomplete = () => console.log("Файл обновлён в базе:", savedFileInfo.firstName);
            povt = true;
           createEditor(savedFileInfo.firstName,text,savedFileInfo.name);
         } 
         else {
           console.log("Файл в базе актуален, обновление не требуется:", savedFileInfo.firstName);
         }
    }
     if(saveFile){
        let activeEditor = ace.edit(document.getElementById(activeTabData));
        let textUpdate = activeEditor.getValue();
        let updated = {
            ...existingFile,
            textFile: textUpdate
          };
        storeWrite.put(updated); // put обновляет по ключу
        txWrite.oncomplete = () => console.log("Файл обновлён в базе:", existingFile.firstName);
        povt = true;
        // Запрашиваем разрешение на запись (если ещё не дали)
        let permission = await existingFile.handle.requestPermission({ mode: "readwrite" });
        if (permission !== "granted") {
          throw new Error("Нет разрешения на запись в файл!");
        }
        // Создаём поток для записи
        let writable = await existingFile.handle.createWritable();
        // Берём текущий текст из редактора (например, Ace)
        await writable.write(textUpdate);
        // Закрываем поток — данные записаны на диск
        await writable.close();
          console.log("Файл успешно сохранён на диск:", existingFile.firstName);
           //File, который содержит содержимое и метаданные (например, name, size, lastModified)
        let file = await existingFile.handle.getFile();
            //Читаем файл
        const text = await file.text();
         // Обновляем lastModified
        existingFile.lastModified = new Date(file.lastModified);
        activeEditor.focus();
        timeoutReload(file, existingFile);
     }
  }


  txWrite.onerror = (e) => console.error("Ошибка записи в базу:", e);
}






function timeoutReload(fileDisk, existingFile){
      console.log(new Date(fileDisk.lastModified), 'Файл на диске');
      console.log(existingFile.lastModified, 'Файл на в базе данных');
      if(fileDisk.lastModified > existingFile.lastModified){
    //     setTimeout(() =>{
    //      timeoutReload(fileDisk, existingFile)
    //     console.log(fileDisk.name, 'изменился,перезагрузить редактор?');
    // }, 2000);
    setTimeout(() => timeoutReload(fileDisk, existingFile), 3000);
        }
           
      }




























































//  let statu = document.querySelector('.statusBar');

//  // Загружаем StatusBar через ace.require


// const statusBar = new StatusBar(activeEditor,  statu);




// Object.keys(activeEditor.commands.byName)
//   .filter(n => /cursor|selection|add|multi|more/i.test(n))
//   .sort()
//   .forEach(n => console.log(n));

// console.log(activeEditor.commands.byName);





//console.log(activeEditor.commands.commands);





});
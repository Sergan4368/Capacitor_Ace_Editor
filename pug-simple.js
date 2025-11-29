const lexer = require('pug-lexer');
const parser = require('pug-parser');
const codeGen = require('pug-code-gen');
const runtime = require('pug-runtime');

function compilePug(template, options = {}) {
  options = { ...options, globals: [], self: true };
  const tokens = lexer(template, options);
  const ast = parser(tokens, options);
  let jsCode = codeGen(ast, options);
  jsCode = jsCode.replace(/try\s*\{/, 'try { with (locals || {}) {');
  jsCode = jsCode.replace(/\}\s*catch\s*\(/, '} } catch (');
  const render = new Function('pug', `${jsCode}; return template;`)(runtime);
  return function(locals) {
    return render(locals);
  };
}

// Экспорт для browserify (-s pugMini -> window.pugMini)
exports.compile = compilePug;
exports.runtime = runtime;

//npx browserify pug-simple.js -s pugMini > dist/js/pug-mini.js  - Создать минисборку для кампиляции pug с помощью browserify
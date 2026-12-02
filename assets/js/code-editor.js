/* Syntax highlighter for C++ code blocks (no compiler). */
const CodeEditor = (() => {
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const KW = /^(int|char|bool|float|double|void|return|if|else|for|while|do|switch|case|break|continue|using|namespace|std|const|string|auto|true|false|include)$/;
  const cm = t => /[\u0600-\u06FF]/.test(t) ? t.replace(/^(\/\/\s*|\/\*\s*)([\s\S]*)$/, (a, b, d) => b + '<bdi dir="rtl">' + d + "</bdi>") : t;
  function highlight(src) {
    const re = /(\/\/.*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*")|(^#.*)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)/gm;
    let out = "", last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index)); last = re.lastIndex; const t = esc(m[0]);
      out += m[1] ? `<span class=c>${cm(t)}</span>` : m[2] ? `<span class=s>${t}</span>` : m[3] ? `<span class=p>${t}</span>` : m[4] ? `<span class=n>${t}</span>` : KW.test(m[0]) ? `<span class=k>${t}</span>` : t;
    }
    return out + esc(src.slice(last));
  }

  const PKW = new Set("IF THEN ELSE WHILE DO FOR FROM TO EACH IN NEXT REPEAT UNTIL FUNCTION RETURN SET BREAK CALL STEP".split(" ")), IOW = new Set("READ INPUT PRINT DISPLAY OUTPUT".split(" ")), SE = new Set("START STOP END BEGIN".split(" ")), LG = new Set("AND OR NOT MOD DIV TRUE FALSE".split(" "));
  function pseudo(src) {
    const re = /(\/\/.*)|("(?:[^"\\]|\\.)*")|(\bEND (?:IF|WHILE|FOR|FUNCTION)\b)|(\b\d+(?:\.\d+)?\b)|(\b[A-Z]+\b)|(←)/g;
    let out = "", last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index)); last = re.lastIndex; const t = esc(m[0]);
      out += m[1] ? `<span class=c>${cm(t)}</span>` : m[2] ? `<span class=s>${t}</span>` : m[3] ? `<span class=k>${t}</span>` : m[4] ? `<span class=n>${t}</span>` : m[5] ? (PKW.has(m[0]) ? `<span class=k>${t}</span>` : IOW.has(m[0]) ? `<span class=p>${t}</span>` : SE.has(m[0]) ? `<span class=g>${t}</span>` : LG.has(m[0]) ? `<span class=s>${t}</span>` : t) : `<span class=a>${t}</span>`;
    }
    return out + esc(src.slice(last));
  }
  return { highlight, pseudo };
})();

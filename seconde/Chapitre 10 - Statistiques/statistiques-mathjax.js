window.MathJax = {
  tex: {
    inlineMath: [['\\(', '\\)']],
    displayMath: [['\\[', '\\]']],
    macros: {
      xb: '\\overline{x}',
      yb: '\\overline{y}',
      pv: '\\,;\\,',
      Card: '\\operatorname{Card}',
      vecteur: ['\\overrightarrow{#1}', 1],
      coordp: ['\\left(\\begin{smallmatrix}#1\\\\#2\\end{smallmatrix}\\right)', 2],
      Intff: ['\\left[#1\\pv #2\\right]', 2],
      Intfo: ['\\left[#1\\pv #2\\right[', 2],
      Intof: ['\\left]#1\\pv #2\\right]', 2],
      Intoo: ['\\left]#1\\pv #2\\right[', 2]
    }
  },
  svg: { fontCache: 'global' }
};


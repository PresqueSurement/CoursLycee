window.MathJax = {
  tex: {macros: {
      "coord": [
          "\\begin{pmatrix}#1\\\\#2\\end{pmatrix}",
          2
      ],
      "coordp": [
          "\\left(\\begin{smallmatrix}#1\\\\#2\\end{smallmatrix}\\right)",
          2
      ],
      "dt": [
          "\\det\\left(#1,#2\\right)",
          2
      ],
      "vecteur": [
          "\\overrightarrow{#1}",
          1
      ],
      "pv": "\\,;\\,",
      "vi": "\\vec{\\imath}",
      "vj": "\\vec{\\jmath}",
      "R": "\\mathbb R",
      "Intff": [
          "\\left[#1\\pv #2\\right]",
          2
      ],
      "Intoo": [
          "\\left]#1\\pv #2\\right[",
          2
      ]
  }},
  svg: {fontCache: 'global'}
};

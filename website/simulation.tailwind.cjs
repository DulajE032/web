// Run from website/ after editing public/simulation.html.
module.exports = {
  content: ['./public/simulation.html'],
  theme: {
    extend: {
      colors: { mint: '#E8F5E9', sage: '#A5D6A7', leaf: '#66BB6A', forest: '#1B5E20' },
      fontFamily: { sans: ['Poppins', 'Noto Sans Sinhala', 'Nirmala UI', 'system-ui', 'sans-serif'] }
    }
  }
};

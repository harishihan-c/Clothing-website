/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
      backgroundImage: {
        "hero-pattern": "url('/img/bg-1.jpg')",
        "footer-texture": "url('/img/footer-texture.png')",
      },
      gridTemplateAreas: {
        layout: [
          "group1 group1 group1 group1",
          "grp1 grp1 grp1 grp1",
          "img1 img2 img3 img4",
          "cont1 cont1 women women",
          "men men cont2 cont2",
          "footer footer footer footer",
        ],
      },
      gridTemplateRows: {
        custom: "600px 200px 450px 400px 450px 450px 700px",
      },

      gridTemplateAreas: {
        layout: [
          "img5 img6 img7 img8",
          "img9 img10 img11 img12",
          "img13 img14 img15 img16",
        ],
      },

      colors: {
        primary: "#6172F3", // dark blue
        secondary: "#D4D7F4", // secondary blue
        footer: "#B0B1F2",
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        ".grid-layout": {
          display: "grid",
          "grid-template-areas":
            '"group1 group1 group1 group1" "grp1 grp1 grp1 grp1 " "img1 img2 img3 img4" "cont1 cont1 women women" "men men cont2 cont2"  "slide slide slide slide" "footer footer footer footer"',
        },

        ".group1": { "grid-area": "group1" },
        ".group1-content": { "grid-area": "grp1" },
        ".content1": { "grid-area": "cont1" },
        ".women": { "grid-area": "women" },
        ".men": { "grid-area": "men" },
        ".content2": { "grid-area": "cont2" },
        ".img1": { "grid-area": "img1" },
        ".img2": { "grid-area": "img2" },
        ".img3": { "grid-area": "img3" },
        ".img4": { "grid-area": "img4" },
        ".footer": { "grid-area": "footer" },
        ".img-content1": { "grid-area": "imgcont1" },
        ".img-content2": { "grid-area": "imgcont2" },
        ".img-content3": { "grid-area": "imgcont3" },
        ".img-content4": { "grid-area": "imgcont4" },
        ".slide": { "grid-area": "slide" },

        ".grid-layout2": {
          display: "grid",
          "grid-template-areas":
            '"img5 img6 img7 img8" "img9 img10 img11 img12" "img13 img14 img15 img16"',
        },

        ".img5": { "grid-area": "img5" },
        ".img6": { "grid-area": "img6" },
        ".img7": { "grid-area": "img7" },
        ".img8": { "grid-area": "img8" },
        ".img9": { "grid-area": "img9" },
        ".img10": { "grid-area": "img10" },
        ".img11": { "grid-area": "img11" },
        ".img12": { "grid-area": "img12" },
        ".img13": { "grid-area": "img13" },
        ".img14": { "grid-area": "img14" },
        ".img15": { "grid-area": "img15" },
        ".img16": { "grid-area": "img16" },
      });
    },
  ],
};

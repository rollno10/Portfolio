/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        darkBg: '#0f172a',
      },
    },  
  },
  plugins: [
    function({addUtilities}){
      addUtilities({
        '.backface-hidden':{'backface-visibility':'hidden'},
        '.transform-style-preserve-3d':{'transform-style':'preserve-3d'},
        '.projectCard':{'padding':'10px','background':'#DBEAFE','border-radius':'20px','color':'black'},
        '.perspective':{perspective:'1000px'},
        '.rotate-y-180':{transform:'rotateY(180deg)'}
      })
    }
  ],
}

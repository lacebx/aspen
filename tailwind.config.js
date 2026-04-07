/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      screens: {
        mq450: { max: "449px" },
        mq925: { max: "924px" },
        mq1350: { max: "1349px" },
        mq1825: { max: "1824px" },
        mq1850: { max: "1849px" },
      },
    },
  },
  corePlugins: {
    preflight: false,
  },
};

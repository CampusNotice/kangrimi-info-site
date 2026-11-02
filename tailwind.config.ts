import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        knu: "#006DB8",
      },
      // 흰 배경 위 뉴모피즘: 밝은 쪽은 흰색이라 어두운 그림자 위주로 입체감
      boxShadow: {
        neu: "6px 6px 16px #dde3ec, -6px -6px 16px #ffffff",
        "neu-sm": "3px 3px 8px #dde3ec, -3px -3px 8px #ffffff",
        "neu-inset": "inset 3px 3px 7px #dde3ec, inset -3px -3px 7px #ffffff",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"Apple SD Gothic Neo"',
          '"Pretendard"',
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;

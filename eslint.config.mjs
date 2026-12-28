import nextVitals from "eslint-config-next/core-web-vitals";

const config = [
  ...nextVitals,
  {
    rules: {
      "react/no-unescaped-entities": "off",
      // لا يستخدم المشروع React Compiler. هذه القواعد الخمس تظهر كتحذيرات (لا أخطاء)
      // حتى تُراجع تدريجياً، فلا تُفشل lint ولا تُخفى. العدد المقاس: 82 موضعاً في 61 ملفاً
      // (تفصيل في docs/ALL-OPEN-ITEMS-AR.md §0.85، بند س25).
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/purity": "warn",
      "react-hooks/immutability": "warn",
      "react-hooks/preserve-manual-memoization": "warn",
      "react-hooks/refs": "warn",
    },
  },
];

export default config;

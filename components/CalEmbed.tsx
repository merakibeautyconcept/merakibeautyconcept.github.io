'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    Cal?: any;
  }
}

export default function CalEmbed() {
  useEffect(() => {
    (function (C, A, L) {
      let p = function (a: any, ar: any) {
        a.q.push(ar);
      };
      let d = C.document;
      C.Cal =
        C.Cal ||
        function () {
          let cal = C.Cal;
          let ar = arguments;
          if (!cal.loaded) {
            cal.ns = {};
            cal.q = cal.q || [];
            d.head.appendChild(d.createElement("script")).src = A;
            cal.loaded = true;
          }
          if (ar[0] === L) {
            const api: any = function () {
              p(api, arguments);
            };
            const namespace = ar[1];
            api.q = api.q || [];
            if (typeof namespace === "string") {
              cal.ns[namespace] = cal.ns[namespace] || api;
              p(cal.ns[namespace], ar);
              p(cal, ["initNamespace", namespace]);
            } else p(cal, ar);
            return;
          }
          p(cal, ar);
        };
    })(window as any, "https://app.cal.com/embed/embed.js", "init");

    if (window.Cal) {
      window.Cal("init", "studio", { origin: "https://app.cal.com" });

      window.Cal.ns.studio("inline", {
        elementOrSelector: "#my-cal-inline-studio",
        config: { layout: "month_view", useSlotsViewOnSmallScreen: "true" },
        calLink: "meraki-beauty-concept/atendimentos",
      });

      window.Cal.ns.studio("ui", { hideEventTypeDetails: false, layout: "month_view" });
    }
  }, []);

  return (
    <div className="w-full h-[600px] overflow-hidden rounded-3xl border-2 border-primary/20 shadow-xl bg-white/80 dark:bg-white/5 backdrop-blur-md">
      <div style={{ width: "100%", height: "100%", overflow: "scroll" }} id="my-cal-inline-studio"></div>
    </div>
  );
}

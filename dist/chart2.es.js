(function(){"use strict";try{if(typeof document<"u"){var e=document.createElement("style");e.appendChild(document.createTextNode(".wb-chart-container[data-v-e33e54a6]{overflow:hidden}")),document.head.appendChild(e)}}catch(t){console.error("vite-plugin-css-injected-by-js",t)}})();
import * as p from "echarts";
function u(e, i, t, s, r, a, n, l) {
  var o = typeof e == "function" ? e.options : e;
  return o._scopeId = "data-v-" + a, {
    exports: e,
    options: o
  };
}
const f = {
  name: "WBChart",
  props: {
    src: {
      type: [Object, String],
      default: () => ({})
    },
    // 'options' as alias for 'src' for backward compatibility with vue-echarts
    options: {
      type: Object,
      default: null
    },
    theme: {
      type: [String, Object],
      default: null
    },
    wbcObj: { type: Object, default: () => ({}) },
    premiumKey: { type: String, default: () => "" }
  },
  data() {
    return {
      chartInstance: null,
      resizeObserver: null,
      loadedSrc: null
    };
  },
  computed: {
    _wbcDev() {
      var e, i;
      return ((i = (e = this.$store) == null ? void 0 : e.getters) == null ? void 0 : i._wbcDev) || !1;
    },
    isWbChartPro() {
      var e, i, t;
      return ((t = (i = (e = this.$store) == null ? void 0 : e.getters) == null ? void 0 : i.isPackageAuthorized) == null ? void 0 : t.call(i, "chart")) || !1;
    },
    userTier() {
      return this._wbcDev ? "development" : this.isWbChartPro ? "premium" : "free";
    },
    // Unify src and options props
    chartData() {
      return this.loadedSrc && Object.keys(this.loadedSrc).length > 0 ? this.loadedSrc : this.options || {};
    }
  },
  watch: {
    src: {
      handler: "resolveSrc",
      immediate: !0
    },
    chartData: {
      handler(e) {
        this.updateChart();
      },
      deep: !0
    },
    theme(e) {
      this.disposeChart(), this.initChart();
    }
  },
  created() {
    var i, t, s, r, a;
    if (!(typeof __WBC_DEV__ < "u" && __WBC_DEV__ === !0 || ((t = (i = this.$store) == null ? void 0 : i.getters) == null ? void 0 : t._wbcDev) === !0)) {
      const n = "chart", l = `_wb_${n}_auth`, o = (s = this.$cookies) == null ? void 0 : s.get(l);
      if (o)
        this.$store.commit("setTierStatus", {
          pkg: n,
          authorized: !0,
          details: typeof o == "object" ? o : null
        });
      else {
        const d = this.premiumKey || ((r = this.$wbcChartOptions) == null ? void 0 : r.premiumKey);
        (d === "WBChart_SIMULATE_PRO" || d === "WBC_SIMULATE_PRO") && (console.log(`[WB-CHART] Simulating PRO for tier: ${n}`), this.$store.commit("setTierStatus", { pkg: n, authorized: !0 }), (a = this.$cookies) == null || a.set(l, { simulated: !0 }, "1d"));
      }
    }
  },
  mounted() {
    this.initChart(), this.initResizeObserver();
  },
  beforeDestroy() {
    this.disposeChart(), this.resizeObserver && this.resizeObserver.disconnect();
  },
  methods: {
    async resolveSrc() {
      var i;
      if (!this.src) {
        this.loadedSrc = null;
        return;
      }
      let e = null;
      if (typeof this.src == "object")
        e = this.src;
      else if (typeof this.src == "string")
        if (this.src.startsWith("http") || this.src.startsWith("./") || this.src.startsWith("../") || this.src.startsWith("/")) {
          if ((i = this.$wbcUi2Options) != null && i.context)
            try {
              const t = this.$wbcUi2Options.context;
              let s = this.src;
              if (!s.startsWith("./") && !s.startsWith("../") && (s = "./" + s), t.keys().includes(s)) {
                console.log(`[WBChart] Resolving ${s} via require.context...`);
                const r = t(s);
                e = r.default || r, console.log("[WBChart] Resolved from context:", e);
              }
            } catch {
            }
          if (!e)
            try {
              console.log(`[WBChart] Fetching ${this.src}...`);
              const t = await fetch(this.src);
              if (!t.ok) throw new Error(`Failed to fetch ${this.src}: ${t.status} ${t.statusText}`);
              e = await t.json();
            } catch (t) {
              console.error("[WBChart] Error loading src:", t);
              return;
            }
        } else
          try {
            e = JSON.parse(this.src);
          } catch {
          }
      e && (this.isGeoJSON(e) ? this.handleGeoJSON(e) : this.loadedSrc = this.normalizeOptions(e));
    },
    isGeoJSON(e) {
      return e.type === "FeatureCollection" || e.type === "GeometryCollection";
    },
    handleGeoJSON(e) {
      if (e.features && e.features.some((t) => t.geometry && (t.geometry.type === "Point" || t.geometry.type === "MultiPoint")))
        console.log("[WBChart] Detected GeoJSON Point Data. Rendering as Scatter on World Map."), this.loadedSrc = {
          backgroundColor: "#404a59",
          title: {
            text: typeof this.src == "string" ? this.src.split("/").pop().split("?")[0] : "Map Data",
            left: "center",
            textStyle: { color: "#fff" }
          },
          tooltip: {
            trigger: "item",
            formatter: (t) => `<b>${t.name}</b><br/>Val: ${t.value[2] || "N/A"}`
          },
          geo: {
            map: "world",
            // Default to world map context
            roam: !0,
            label: { show: !1 },
            itemStyle: {
              areaColor: "#323c48",
              borderColor: "#111"
            },
            emphasis: {
              itemStyle: {
                areaColor: "#2a333d"
              }
            }
          },
          series: [{
            name: "Points",
            type: "scatter",
            coordinateSystem: "geo",
            data: e.features.map((t) => ({
              name: t.properties.title || t.properties.name || t.id || "Point",
              value: t.geometry.coordinates.concat([t.properties.mag || t.properties.value || 1])
            })),
            symbolSize: function(t) {
              return Math.max((t[2] || 1) * 3, 5);
            },
            itemStyle: {
              color: "#ddb926"
            }
          }]
        };
      else {
        const t = typeof this.src == "string" ? this.src.split("/").pop().split(".")[0].split("?")[0] : "dynamicMap_" + Date.now();
        p.registerMap(t, e), console.log(`[WBChart] Registered map: ${t}`), !this.options || Object.keys(this.options).length === 0 ? this.loadedSrc = {
          series: [{
            type: "map",
            map: t,
            roam: !0,
            label: { show: !0 }
          }]
        } : this.loadedSrc = null;
      }
      this.updateChart();
    },
    normalizeOptions(e) {
      if (!e || typeof e != "object") return e;
      const i = ["series", "xAxis", "yAxis", "dataset", "timeline", "media", "polar", "radiusAxis", "angleAxis", "radar", "parallel", "parallelAxis"];
      if (Object.keys(e).some((r) => i.includes(r)))
        return e;
      let t = e.type || "bar", s = e.data;
      if (s === void 0 && !e.type && Object.keys(e).length > 0 && (s = e), s && typeof s == "object" && !Array.isArray(s)) {
        const a = Object.keys(s).sort().filter((l) => {
          const o = s[l];
          return typeof o == "number" || !isNaN(parseFloat(o)) && isFinite(o);
        });
        if (a.length === 0)
          return console.warn("[WBChart] No valid numeric data found in source object."), null;
        const n = a.map((l) => s[l]);
        if (n.length > 0)
          return {
            tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
            grid: { left: "3%", right: "4%", bottom: "3%", containLabel: !0 },
            xAxis: {
              type: "category",
              data: a,
              axisTick: { alignWithLabel: !0 }
            },
            yAxis: { type: "value" },
            series: [{
              type: t,
              // Default 'bar'
              data: n,
              itemStyle: {
                // Simple random color or default
                color: "#5470C6"
              }
            }]
          };
      }
      if (e.type && Array.isArray(e.data)) {
        const r = {
          tooltip: { trigger: e.type === "pie" ? "item" : "axis" },
          legend: { orient: "vertical", left: "left" },
          series: [{
            type: e.type,
            data: e.data,
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: "rgba(0, 0, 0, 0.5)"
              }
            }
          }]
        };
        return e.type === "pie" ? r.series[0].radius = "50%" : ["bar", "line", "scatter"].includes(e.type) && (r.xAxis = { type: "category" }, r.yAxis = { type: "value" }, r.legend = { top: "0" }), r;
      }
      return e;
    },
    initChart() {
      this.$refs.chartRef && (this.chartInstance = p.init(this.$refs.chartRef, this.theme), this.updateChart(), Object.keys(this.$listeners).forEach((e) => {
        this.chartInstance.on(e, (i) => this.$emit(e, i));
      }));
    },
    updateChart() {
      this.chartInstance && this.chartData && this.chartInstance.setOption(this.chartData, !0);
    },
    disposeChart() {
      this.chartInstance && (this.chartInstance.dispose(), this.chartInstance = null);
    },
    initResizeObserver() {
      typeof ResizeObserver < "u" ? (this.resizeObserver = new ResizeObserver(() => {
        this.chartInstance && this.chartInstance.resize();
      }), this.resizeObserver.observe(this.$el)) : window.addEventListener("resize", this.handleWindowResize);
    },
    handleWindowResize() {
      this.chartInstance && this.chartInstance.resize();
    }
  },
  render(e) {
    let t = {
      // default_0: '<VCard,grey pa-15>',
      default_main: e("div", {
        ref: "chartRef",
        class: "wb-chart-container",
        // Set default min-height to ensure visibility even if parent has no height
        style: { width: "100%", height: "100%", minHeight: "350px" }
      }),
      ...this.wbcObj || {}
    };
    return e("WBC", {
      props: {
        item: {
          comp: "div",
          options: {
            html: t
            // Pass classes/styles from parent to the wrapper
            // class: "wb-chart-wrapper-inner",
            // style: { width: '100%', height: '100%' }
          }
        }
      }
    });
  }
}, m = null, y = null;
var b = /* @__PURE__ */ u(
  f,
  m,
  y,
  !1,
  null,
  "e33e54a6"
);
const h = b.exports, c = function(e, i = {}) {
  var s;
  if (e.prototype.$wbcChartOptions = i, c.installed) return;
  c.installed = !0;
  const t = e.options.components.WBC;
  if (!t)
    console.warn(
      "[@wbc-ui2/chart] Warning: The core <WBC> component is not registered. WBChart requires WBC prototype methods. Ensure you install @wbc-ui2/core first: Vue.use(Core)"
    );
  else {
    const r = ((s = t.options) == null ? void 0 : s.methods) || {};
    h.methods = {
      ...r,
      ...h.methods || {}
    };
  }
  e.component("WBChart", h);
};
typeof window < "u" && window.Vue && c(window.Vue);
const g = {
  install: c
};
export {
  h as WBChart,
  g as default
};

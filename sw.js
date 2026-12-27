let version = "";
if (globalThis.serviceWorker) {
  // 在 chrome 和 safari 内
  // 从 serviceWorker.scriptURL 上获取 v 参数版本
  const urlParams = new URLSearchParams(
    new URL(serviceWorker.scriptURL).search,
  );

  version = urlParams.get("v") || "";
} else {
  // firefox内没有serviceWorker，则从 location 上获取 v 参数版本
  const urlParams = new URLSearchParams(new URL(location.href).search);
  version = urlParams.get("v") || "";
}

// NoneOS Core v4 SW（处理 /nos/、/gh/、/npm/ 等命名空间）
importScripts(
  "https://cdn.jsdelivr.net/gh/kirakiray/noneos-core@v4/sw/dist.js?v=" + version,
);

// 宿主离线缓存（index.html + mz/，清单 /cache-manifest.json）
// 必须在 core dist.js 之后加载，fetch 监听器处于兜底位
importScripts("/sw/host-cache.js");

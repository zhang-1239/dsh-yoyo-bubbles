/**
 * 首次运行种子 / First-run seed.
 *
 * 这个 bundle 唯一的持久化状态在浏览器里（`localStorage`，键
 * `yoyo-bubbles:settings:v1`），宿主侧没有任何数据目录要写，所以这里没有
 * 可“种”的数据。下面导出的就是客户端 `DEFAULT_SETTINGS` 的参考副本：
 * 用途是让工具、测试和人工核对有一个和客户端一致的初始值来源，
 * 不参与运行时读写，也不会被写进用户目录或仓库。
 *
 * The only state this bundle keeps lives in the browser (`localStorage`, key
 * `yoyo-bubbles:settings:v1`); the host writes nothing on first run. This
 * export mirrors the client defaults so tooling and manual checks share one
 * initial value, and it is never written to disk.
 */
export const DEFAULT_SETTINGS = Object.freeze({
  minutes: 2,
  reminder: 'voice',
  customAudio: '',
});

export const STORAGE = Object.freeze({
  kind: 'localStorage',
  key: 'yoyo-bubbles:settings:v1',
});

export default {
  version: 1,
  storage: STORAGE,
  settings: DEFAULT_SETTINGS,
};

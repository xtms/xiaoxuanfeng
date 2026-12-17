/** Vite `?raw` 后缀的 markdown 导入类型声明（供 import.meta.glob 使用）。 */
declare module '*.md?raw' {
  const content: string;
  export default content;
}

import MarkdownIt from "markdown-it";
import sanitizeHtml from "sanitize-html";

const markdown = new MarkdownIt({ html: false, linkify: false, breaks: false });
type MarkdownToken = ReturnType<typeof markdown.parse>[number];

/** 忽略加粗等行内标记，只比较实际表头文字。 */
function rowLabels(tokens: MarkdownToken[]): string[] {
  return tokens.filter((token) => token.type === "inline").map((token) =>
    (token.children || [])
      .filter((child) => child.type === "text" || child.type === "code_inline")
      .map((child) => child.content).join("").trim(),
  );
}

function sameColumns(left: string[], right: string[]): boolean {
  return left.length > 1 && left.length === right.length
    && left.slice(1).every((label, index) => label !== "" && label === right[index + 1]);
}

/** 一张表内重复的分类表头也使用 th，不再只靠加粗文字模拟表头。 */
function promoteGroupHeaders(tokens: MarkdownToken[], headers: string[]): void {
  let inBody = false;
  for (let index = 0; index < tokens.length; index++) {
    const token = tokens[index]!;
    if (token.type === "tbody_open") inBody = true;
    if (token.type === "tbody_close") inBody = false;
    if (!inBody || token.type !== "tr_open") continue;
    let end = index + 1;
    while (end < tokens.length && tokens[end]!.type !== "tr_close") end++;
    if (sameColumns(headers, rowLabels(tokens.slice(index, end)))) {
      for (let cell = index + 1; cell < end; cell++) {
        const current = tokens[cell]!;
        if (current.type !== "td_open" && current.type !== "td_close") continue;
        current.type = current.type === "td_open" ? "th_open" : "th_close";
        current.tag = "th";
        if (current.nesting === 1) current.attrSet("scope", "col");
      }
    }
    index = end;
  }
}

// 空行分隔但列结构相同的相邻表格连成一张，分类名称可以不同。
// 后续表头放入 tbody 中并保留 th，避免一张表出现多个 thead。
markdown.core.ruler.after("inline", "join_parameter_tables", (state) => {
  const output: MarkdownToken[] = [];
  let previousHeaders: string[] = [];
  for (let index = 0; index < state.tokens.length; index++) {
    const token = state.tokens[index]!;
    if (token.type !== "table_open") {
      output.push(token);
      previousHeaders = [];
      continue;
    }
    let end = index + 1;
    while (end < state.tokens.length && state.tokens[end]!.type !== "table_close") end++;
    const table = state.tokens.slice(index, end + 1);
    const headEnd = table.findIndex((current) => current.type === "thead_close");
    const headers = rowLabels(table.slice(0, headEnd));
    promoteGroupHeaders(table, headers);
    if (output.at(-1)?.type === "table_close" && sameColumns(previousHeaders, headers)) {
      output.pop();
      table.shift();
      for (const current of table) {
        if (current.type === "thead_open" || current.type === "thead_close") {
          current.type = current.type === "thead_open" ? "tbody_open" : "tbody_close";
          current.tag = "tbody";
        } else if (current.type === "th_open") {
          current.attrSet("scope", "col");
        }
      }
    }
    for (const current of table) output.push(current);
    previousHeaders = headers;
    index = end;
  }
  state.tokens = output;
});

// 表格单独滚动，不让宽参数表撑开手机页面。
markdown.renderer.rules.table_open = () => '<div class="markdown-table-scroll"><table>\n';
markdown.renderer.rules.table_close = () => "</table></div>\n";

/** SSR 与浏览器使用同一白名单；不接受内嵌 HTML、脚本、图片或危险链接。 */
export function renderDetailMarkdown(source: string): string {
  if (!source.trim()) return "";
  return sanitizeHtml(markdown.render(source), {
    allowedTags: [
      "h1", "h2", "h3", "h4", "h5", "h6", "p", "br", "hr",
      "strong", "em", "s", "blockquote", "ul", "ol", "li", "pre", "code",
      "a", "div", "table", "thead", "tbody", "tr", "th", "td",
    ],
    allowedAttributes: {
      a: ["href", "title"],
      ol: ["start"],
      div: ["class"],
      th: ["style", "scope"],
      td: ["style"],
    },
    allowedClasses: { div: ["markdown-table-scroll"] },
    allowedStyles: { "*": { "text-align": [/^(left|center|right)$/] } },
    allowedSchemes: ["http", "https", "mailto"],
    allowProtocolRelative: false,
  });
}

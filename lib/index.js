import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "渲染时间估算";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "render_time",
    description: "渲染时间估算：按参数精确计算，返回详细结果。",
    parameters: {"video_minutes":{"type":"number","required":true,"description":"视频时长（分钟）"},"render_speed":{"type":"number","description":"实时渲染速度倍率，默认2"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const r2 = (x) => Math.round(x * 100) / 100;
  const minutes = Number(a.video_minutes), speed = Number(a.render_speed || 2);
  const renderMin = minutes / speed;
  return { output: { video_minutes: minutes, render_speed_x: speed, render_minutes: r2(renderMin), note: "渲染时间=素材时长/实时渲染速度。4K或特效多时速度降至1x以下，先试渲染1分钟估算。" } };
})(args),
  }));
}

export { apply, inject, name };

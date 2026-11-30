// An agent-preset-local policy, not a global guard. Keep this fail-closed even
// when another installed bundle registers a scoped tool in the reviewer.
export const name = 'dsh-ai-job-search-reviewer-policy'
export const inject = ['tools']

export function apply(ctx) {
  ctx.effect(() => ctx.tools.restrict({ allow: [] }))
  ctx.effect(() => ctx.tools.guard(() => 'Application reviewer cannot call tools.'))
}

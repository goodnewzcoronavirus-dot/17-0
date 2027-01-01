// The athlete, rig and motion data share Phase I's existing asset table.
export const asset = path => globalThis.STUDIO_ASSETS?.[path.replace(/^r\//,'')] || '../'+path

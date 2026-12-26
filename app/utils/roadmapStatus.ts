/** How far along a roadmap item is: its label, and the moon that shows it (0 = new, 0.5 = full). */
const ROADMAP_STATUSES = {
  'planned': { label: 'Planned', phase: 0 },
  'prototype': { label: 'Early prototype', phase: 0.125 },
  'in-progress': { label: 'In progress', phase: 0.25 },
  'ready': { label: 'Ready', phase: 0.5 }
} as const

export type RoadmapStatus = keyof typeof ROADMAP_STATUSES

/** Throws on an unknown status, so a typo in content/roadmap.md fails the build instead of showing a wrong moon. */
export const roadmapStatus = (status: string) => {
  if (!Object.hasOwn(ROADMAP_STATUSES, status)) {
    throw new Error(`Unknown roadmap status "${status}"; use one of: ${Object.keys(ROADMAP_STATUSES).join(', ')}`)
  }
  return ROADMAP_STATUSES[status as RoadmapStatus]
}

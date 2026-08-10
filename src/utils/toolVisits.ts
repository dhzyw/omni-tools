const TOOL_VISITS_KEY = 'dahai-tool-visits';

export type ToolVisitMap = Record<string, number>;

export const getToolVisits = (): ToolVisitMap => {
  try {
    const storedVisits = localStorage.getItem(TOOL_VISITS_KEY);
    return storedVisits ? (JSON.parse(storedVisits) as ToolVisitMap) : {};
  } catch {
    return {};
  }
};

export const recordToolVisit = (path: string): void => {
  const visits = getToolVisits();
  visits[path] = (visits[path] ?? 0) + 1;

  try {
    localStorage.setItem(TOOL_VISITS_KEY, JSON.stringify(visits));
  } catch {
    // The visit ranking is an enhancement; tool navigation must still work
    // when storage is blocked or full.
  }
};

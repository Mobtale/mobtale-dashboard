// The tab named in the query when it is one of tabs, otherwise the first.
export function readTab<Tab extends string>(value: string | string[] | undefined, tabs: readonly [Tab, ...Tab[]]): Tab {
  return tabs.find((tab) => tab === value) ?? tabs[0];
}

// Names are what people recognise; the id stays as the fallback when the API
// gave no name, such as for a campaign or app that has since gone.
export function nameOrId(name: string | undefined, id: string): string {
  return name && name.trim() !== "" ? name : id;
}

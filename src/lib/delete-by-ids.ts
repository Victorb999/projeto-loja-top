// Deletes each id with `DELETE ${baseUrl}/${id}` and returns the ids that were really deleted.
// shortcut: one request per id, fine for a page of rows; add a bulk endpoint if lists get large.
export const deleteByIds = async (baseUrl: string, ids: number[]) => {
  const results = await Promise.all(
    ids.map((id) =>
      fetch(`${baseUrl}/${id}`, { method: "DELETE" }).then(
        (response) => response.ok,
        () => false
      )
    )
  )
  return ids.filter((_, index) => results[index])
}

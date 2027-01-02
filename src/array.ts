import { inspectList, inspectProperty } from './helpers.js'
import type { Inspect, Options } from './types.js'

export default function inspectArray(array: ArrayLike<unknown>, options: Options) {
  // Indices come first, but holes don't appear in Object.keys. Walk back
  // from the end so ordinary arrays only need one index check.
  const keys = Object.keys(array)
  let start = keys.length
  while (start > 0) {
    const key = keys[start - 1]
    if (/^(0|[1-9]\d*)$/.test(key) && Number(key) < array.length) break
    start--
  }
  const nonIndexProperties = keys.slice(start)
  if (!array.length && !nonIndexProperties.length) return '[]'
  options.truncate -= 4
  const listContents = inspectList(array, options)
  options.truncate -= listContents.length
  let propertyContents = ''
  if (nonIndexProperties.length) {
    propertyContents = inspectList(
      nonIndexProperties.map(key => [key, array[key as keyof typeof array]]),
      options,
      inspectProperty as Inspect
    )
  }
  const separator = listContents && propertyContents ? ', ' : ''
  return `[ ${listContents}${separator}${propertyContents} ]`
}

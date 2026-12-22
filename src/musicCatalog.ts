export const musicPlatforms = {
  spotify: 'Spotify',
  soundcloud: 'SoundCloud',
  beatport: 'Beatport',
  apple_music: 'Apple Music',
} as const

export type MusicPlatform = keyof typeof musicPlatforms

export type MusicTrack = {
  title: string
  cover: string
  links: { platform: MusicPlatform; url: string }[]
}

function parseCsvRows(csv: string, delimiter: string) {
  const rows: string[][] = []
  let row: string[] = []
  let field = ''
  let inQuotes = false

  for (let index = 0; index < csv.length; index += 1) {
    const character = csv[index]

    if (character === '"') {
      if (inQuotes && csv[index + 1] === '"') {
        field += '"'
        index += 1
      } else {
        inQuotes = !inQuotes
      }
    } else if (character === delimiter && !inQuotes) {
      row.push(field)
      field = ''
    } else if ((character === '\n' || character === '\r') && !inQuotes) {
      if (character === '\r' && csv[index + 1] === '\n') index += 1
      row.push(field)
      rows.push(row)
      row = []
      field = ''
    } else {
      field += character
    }
  }

  if (inQuotes) throw new Error('CSV contains an unclosed quoted field.')
  if (field || row.length > 0) {
    row.push(field)
    rows.push(row)
  }

  return rows.filter(values => values.some(value => value.trim() !== '') && !(values[0] ?? '').trim().startsWith('#'))
}

export function parseMusicCatalog(csv: string): MusicTrack[] {
  const contents = csv.replace(/^\uFEFF/, '')
  const separatorDirective = /^sep=([;,])(?:\r?\n|$)/i.exec(contents)
  const source = separatorDirective ? contents.slice(separatorDirective[0].length) : contents
  const firstLine = source.split(/\r?\n/, 1)[0] ?? ''
  const delimiter = separatorDirective?.[1] ?? (firstLine.includes(';') ? ';' : ',')
  const rows = parseCsvRows(source, delimiter)
  const headers = rows.shift()?.map(header => header.trim().toLowerCase())

  if (!headers || !headers.includes('titre') || !headers.includes('pochette')) {
    throw new Error('CSV must include titre and pochette columns.')
  }
  if (new Set(headers).size !== headers.length) {
    throw new Error('CSV contains duplicate column names.')
  }
  const allowedHeaders = new Set(['titre', 'pochette', ...Object.keys(musicPlatforms)])
  const unsupportedHeader = headers.find(header => !allowedHeaders.has(header))
  if (unsupportedHeader) throw new Error(`CSV contains an unsupported column: ${unsupportedHeader}.`)

  const titleIndex = headers.indexOf('titre')
  const coverIndex = headers.indexOf('pochette')
  const platformColumns = headers
    .map((header, index) => ({ header, index }))
    .filter(({ header }) => Object.hasOwn(musicPlatforms, header))

  return rows.map((values, rowIndex) => {
    if (values.length !== headers.length) {
      throw new Error(`CSV row ${rowIndex + 2} has an unexpected number of columns.`)
    }

    const title = values[titleIndex]?.trim() ?? ''
    const coverName = values[coverIndex]?.trim() ?? ''
    if (!title || !coverName) {
      throw new Error(`CSV row ${rowIndex + 2} needs a title and cover filename.`)
    }
    if (coverName.includes('/') || coverName.includes('\\') || coverName === '.' || coverName === '..') {
      throw new Error(`CSV row ${rowIndex + 2} must use a cover filename, not a path.`)
    }

    const links = platformColumns.flatMap(({ header, index }) => {
      const value = values[index]?.trim() ?? ''
      if (!value) return []

      let url: URL
      try {
        url = new URL(value)
      } catch {
        throw new Error(`CSV row ${rowIndex + 2} has an invalid ${header} URL.`)
      }
      if (url.protocol !== 'https:' && url.protocol !== 'http:') {
        throw new Error(`CSV row ${rowIndex + 2} has an invalid ${header} URL.`)
      }

      return [{ platform: header as MusicPlatform, url: value }]
    })

    return { title, cover: `/pochettes/${coverName}`, links }
  })
}

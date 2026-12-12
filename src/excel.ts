const escapeXml = (text: string) => text.replace(/[&<>"]/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;',
}[character] ?? character))

function crc32(bytes: Uint8Array) {
  let crc = -1
  for (const byte of bytes) {
    crc ^= byte
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0)
  }
  return (crc ^ -1) >>> 0
}

// A small uncompressed ZIP containing the five required Office Open XML files.
export function spreadsheet(rows: readonly (readonly string[])[]) {
  const office = 'http://schemas.openxmlformats.org'
  const sheet = `${office}/spreadsheetml/2006/main`
  const relation = `${office}/officeDocument/2006/relationships`
  const pkg = `${office}/package/2006`
  const files = {
    '[Content_Types].xml': `<Types xmlns="${pkg}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>`,
    '_rels/.rels': `<Relationships xmlns="${pkg}/relationships"><Relationship Id="rId1" Type="${relation}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
    'xl/workbook.xml': `<workbook xmlns="${sheet}" xmlns:r="${relation}"><sheets><sheet name="Étudiants M2" sheetId="1" r:id="rId1"/></sheets></workbook>`,
    'xl/_rels/workbook.xml.rels': `<Relationships xmlns="${pkg}/relationships"><Relationship Id="rId1" Type="${relation}/worksheet" Target="worksheets/sheet1.xml"/></Relationships>`,
    'xl/worksheets/sheet1.xml': `<worksheet xmlns="${sheet}"><cols><col min="1" max="5" width="28" customWidth="1"/></cols><sheetData>${rows.map((row) => `<row>${row.map((value) => `<c t="inlineStr"><is><t xml:space="preserve">${escapeXml(value)}</t></is></c>`).join('')}</row>`).join('')}</sheetData></worksheet>`,
  }
  const encoder = new TextEncoder()
  const body: number[] = []
  const directory: number[] = []
  function writer(target: number[]) {
    const u16 = (value: number) => target.push(value & 255, (value >>> 8) & 255)
    const u32 = (value: number) => { u16(value); u16(value >>> 16) }
    const bytes = (values: Uint8Array) => { for (const value of values) target.push(value) }
    return { u16, u32, bytes }
  }
  const local = writer(body)
  const central = writer(directory)
  for (const [path, xml] of Object.entries(files)) {
    const name = encoder.encode(path)
    const data = encoder.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>${xml}`)
    const offset = body.length
    const checksum = crc32(data)
    for (const entry of [local, central]) {
      entry.u32(entry === local ? 0x04034b50 : 0x02014b50)
      if (entry === central) entry.u16(20)
      entry.u16(20); entry.u16(0); entry.u16(0); entry.u16(0); entry.u16(33)
      entry.u32(checksum); entry.u32(data.length); entry.u32(data.length)
      entry.u16(name.length); entry.u16(0)
      if (entry === central) {
        entry.u16(0); entry.u16(0); entry.u16(0); entry.u32(0); entry.u32(offset)
      }
      entry.bytes(name)
      if (entry === local) entry.bytes(data)
    }
  }
  const end: number[] = []
  const footer = writer(end)
  const count = Object.keys(files).length
  footer.u32(0x06054b50); footer.u16(0); footer.u16(0); footer.u16(count); footer.u16(count)
  footer.u32(directory.length); footer.u32(body.length); footer.u16(0)
  return new Blob([Uint8Array.from(body), Uint8Array.from(directory), Uint8Array.from(end)], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  })
}

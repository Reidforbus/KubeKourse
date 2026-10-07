const { open } = require("node:fs/promises")

const hash = crypto.randomUUID()
const filename = "logs/logs.txt"

const stamp = (msg) => {
  const timestamp = new Date()
  return `${timestamp.toISOString()}: ${msg}\n`
}

const write_log = async (filename, msg) => {
  const file = await open(filename, "a")

  file.appendFile(stamp(msg))
  file.close()
}

write_log(filename, hash)
const interval = setInterval(() => write_log(filename, hash), 5000)

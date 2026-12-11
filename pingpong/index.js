const express = require("express")
const fs = require("node:fs")

const app = express()
const port = 8003
const filename = "logs/pings.txt"

var counter = 0

try {
  const data = fs.readFileSync(filename, 'utf8')
  counter = parseInt(data)
} catch (err) {
  console.log("Could not read pings, defaulting to 0")
}

app.get("/pingpong", (_req, res) => {
  res.send(`pong ${counter}`)
  counter += 1
  fs.writeFileSync(filename, `${counter}`)
})

app.listen(port, () => {
  console.log(`Listening on port ${port}`)
})

const express = require("express")
const { open } = require("node:fs/promises")

const app = express()
const port = 8002
const logfilename = "logs/logs.txt"
const pingfilename = "logs/pings.txt"

app.get("/", async (_req, res) => {
  try {
    const file1 = await open(logfilename, "r")
    const contents = await file1.readFile("utf8")
    file1.close()
    var pings = 0
    try {
      const file2 = await open(pingfilename, "r")
      const contents = await file2.readFile("utf8")
      pings = parseInt(contents)
    } catch (err){
      console.log(err)
    }
    res.type("text/plain")
    res.send(contents + '\n' + `Ping / Pongs: ${pings}\n`)
  } catch (e) {
    console.log(e)
    res.send("Could not read file")
    return
  }
})

app.listen(port, () => {
  console.log("Server is listening...")
})

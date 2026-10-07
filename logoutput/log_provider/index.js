const express = require("express")
const { open } = require("node:fs/promises")

const app = express()
const port = 8002
const filename = "logs/logs.txt"

app.get("/", async (_req, res) => {
  try {
    const file = await open(filename, "r")
    const contents = await file.readFile("ascii")
    file.close()
    res.type("text/plain")
    res.send(contents)
  } catch (e) {
    console.log(e)
    res.send("Could not read file")
    return
  }
})

app.listen(port, () => {
  console.log("Server is listening...")
})

const express = require("express")
const bodyParser = require("body-parser")
const path = require("path")

const { guides, detectDeviceAndProblem } = require("./guides")

const app = express()
app.use(bodyParser.json())
app.use(express.static(path.join(__dirname, "public")))
app.post("/webhook", (req, res) => {
  const text = req.body?.message?.text || ""

  if (!text) {
    return res.send({ reply: "پیامی دریافت نشد" })
  }

  const result = detectDeviceAndProblem(text, guides)

  res.send({
    reply: result.text
  })
})

app.listen(3000, () => {
  console.log("Repair service is running on port 3000")
})

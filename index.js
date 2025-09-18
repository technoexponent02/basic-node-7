const express = require('express');
const app = express();

app.get('/', function (req, res) {
  res.send('Hello World, We are at Euphoria GenX, How are you?')
})


app.listen(5000, ()=>{
    console.log("Started server");
}
)
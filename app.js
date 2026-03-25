/*
  ?Dotenv
   * d
*/
require("dotenv").config();
const express = require("express"); // first variable imports it
const app = express(); // second variable initializes it within app.js

console.log(process.env);
const PORT = process.env.PORT;
const HOST = process.env.HOST;

const public = `${__dirname}/public`;

app.use("/", express.static(public));

/*
app.get("/", (req, res) => {
  express.static(`${__dirname}/public`);
});
*/

app.get("/form", (req, res) => {
  // console.log(req);
  res.sendFile(`${public}/thankyou.html`);
});

app.listen(PORT, HOST, () => {
  console.log(`[server] listening on ${HOST}:${PORT}`);
});

/*
    ? Buffer
    * fixed size memory store
    * it stores bytes (8 bits per byte)
*/

/* 
	? Challenge
	* create another endpoint
	* this endpoint will be accessible from the /form page
	* the /form rendered page should have two things:
	* a button that says 'Go forth' that will take you to that new endpoint you created
	* a link that says 'go back' which will take you to back to the main page with the form
*/

// app.get("/", (req, res) => {});

/* 
	? An off topic tangent -- Buffer
	* fixed size memory store
	* it stores bytes (8 bits per byte)
	* more efficient
	* faster and lower level
*/

let firstName = "stuart";
console.log(firstName);

let fNameBuf = Buffer.from(firstName);
console.log(fNameBuf);

console.log(fNameBuf.toString());

# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

---

## Question 1: Server Basics

What does it mean for a server to be "listening"? In your answer, explain the roles of **host**, **port**, and **localhost**.

**Your answer here**:
A server is "listening" when it is running and waiting for incoming requests at a specific network address. The host identifies the machine or address where the server can be reached, and the port identifies the specific application or process on that host. `localhost` is a hostname that points back to your own computer, so `localhost:8080` means "connect to port 8080 on this same machine." When our server listens on port `8080`, it is ready to receive requests sent to that port.

---

## Question 2: req and res

In the callback passed to `http.createServer((req, res) => { ... })`, what are `req` and `res`? Give at least one example of a property or method from each, and explain what it does.

**Your answer here**:
In `http.createServer((req, res) => { ... })`, `req` is the request object and `res` is the response object. The `req` object contains information about what the client asked for, such as `req.method` for the HTTP method and `req.url` for the requested path and query string. The `res` object is used to build and send the response back to the client. For example, `res.writeHead(200, { 'Content-Type': 'application/json' })` sets the status code and headers, and `res.end(body)` sends the final response body and closes the connection.

---

## Question 3: Routing

What is **routing** in the context of a server, and how do you implement it using `node:http`? Why is it important to use `return` after calling `res.end()`?

**Your answer here**:
Routing is the process of checking the incoming request's method and URL to decide which response the server should send. With `node:http`, you implement routing inside the `createServer` callback by using conditionals that inspect values like `req.method` and the parsed URL pathname. For example, the server can respond one way for `GET /` and another way for `GET /api/joke`. It is important to use `return` after `res.end()` because the response has already been sent, and returning prevents later route or fallback code from trying to send another response for the same request.

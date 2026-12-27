# Assignment 2 - Songs API with Express

- Name: Ibraev Tamerlan
- Group: SE-2533
- Last digit of student ID: 7
- Variant: 7 (Songs)

A simple API for songs. It is built with Express 5. Songs are saved in `data/songs.json`.

A song has these fields:

| Field         | Type                 | Required |
| ------------- | -------------------- | -------- |
| `title`       | text                 | yes      |
| `artist`      | text                 | yes      |
| `genre`       | text                 | no       |
| `durationSec` | whole number above 0 | no       |

## How to run

You need Node.js 22 or newer.

```bash
npm install
npm start
```

For work on the code (the server restarts after each change):

```bash
npm run dev
```

The server opens on http://localhost:3000. You can set another port with `PORT`.

## Endpoints

| Method | Path             | What it does                        | Success | Errors   |
| ------ | ---------------- | ----------------------------------- | ------- | -------- |
| GET    | `/`              | Info about the API                  | 200     | -        |
| GET    | `/api/songs`     | All songs, filter: `?artist=T-Fest` | 200     | -        |
| GET    | `/api/songs/:id` | One song                            | 200     | 404      |
| POST   | `/api/songs`     | Add a song                          | 201     | 400      |
| PUT    | `/api/songs/:id` | Replace a song                      | 200     | 400, 404 |
| PATCH  | `/api/songs/:id` | Change some fields                  | 200     | 400, 404 |
| DELETE | `/api/songs/:id` | Delete a song                       | 204     | 404      |

A wrong method gives 405 with the `Allow` header. An unknown path gives 404.

## Architecture

First, a request goes through the middleware in `app.js`: it gets an ID, the logger starts to count time, and `express.json()` reads the body. Then the router in `songs.routes.js` finds the right function for the method and path. For POST, PUT and PATCH, `validate.js` checks the body first, using the rules from the model. The controller takes data from the request, calls the model and sends the answer. The model reads and writes `data/songs.json` and does not know about `req` and `res`. If there is an error, `errorHandler.js` sends the answer.

## What Express replaced

In Assignment 1 I wrote these things by hand:

1. Reading the body: `parseBody()` is now `express.json()`.
2. Finding the path: the list of regular expressions in `router.js` is now `express.Router()`.
3. Getting the id and the filter from the URL: now `req.params` and `req.query`.
4. Sending JSON: `sendJson()` is now `res.status()` and `res.json()`.
5. Catching errors: `try/catch` in `server.js` is now one error handler, and Express 5 sends async errors to it.

## Postman

Import `postman/assignment2.postman_collection.json` into Postman, start the server and run the requests in order. There are 8 requests for the endpoints and 5 for errors.

## AI usage

I used AI to check if my code was written correctly. It helped me understand and rewrite the code of the first assignment.

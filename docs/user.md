# User API Spec

## Register User API

Endpoint : POST /api/users

Request Body :

```json
{
  "username": "mtsh388",
  "password": "Rahasia",
  "name": "Muhammad Taufiq Syarif Hidayatullah"
}
```

Response Body Success:

```json
{
  "data": {
    "username": "mtsh388",
    "name": "Muhammad Taufiq Syarif Hidayatullah"
  }
}
```

Response Body Error:

```json
{
  "errors": "Username already registered."
}
```

## Login User API

Endpoint : POST api/users/login

Request Body :

```json
{
  "username": "mtsh388",
  "password": "Rahasia"
}
```

Request Body Success :

```json
{
  "data": {
    "token": "unique-token"
  }
}
```

Response Body Error :

```json
{
  "errors": "Username or Password wrong."
}
```

## Update User API

Endpoint : PATCH /api/users/current

Headers :

- Authorization : token

Request Body :

```json
{
  "name": "Muhammad Taufiq", //optional
  "passowrd": "New Password" //optional
}
```

Response Success :

```json
{
  "data": {
    "username": "mtsh388",
    "name": "Muhammad Taufiq"
  }
}
```

Response Body Error :

```json
{
  "errors": "Name length max 100."
}
```

## Get User API

Endpoint : GET /api/users/current

Headers :

- Authorization : token

Response Body Success :

```json
{
  "data": {
    "username": "mtsh388",
    "name": "Muhammad Taufiq"
  }
}
```

Response Body Error :

```json
{
  "errors": "Unauthorized."
}
```

## Logout User API

Endpoint DELETE /api/users/logout

Headers :

- Authorization : token

Response Body Success:

```json
{
  "data": "OK"
}
```

Response Body Error :

```json
{
  "errors": "Unauthorized."
}
```

# Contact API Spec

## Create Contact API

Endpoint POST /api/contacts

Headers :

- Authorization : token

Request Body :

```json
{
  "firstName": "Muhammad",
  "lastName": "Taufiq",
  "email": "mtsyarif388@gmail.com",
  "phone": "081908325229"
}
```

Response Body Success :

```json
{
    "data"{
        "id"        : 1,
        "firstName" : "Muhammad",
        "lastName"  : "Taufiq",
        "email"     : "mtsyarif388@gmail.com",
        "phone"     : "081908325229"
    }
}
```

Response Body Error :

```json
{
  "errors": "Email is not valid format."
}
```

## Update Contact API

Endpoint PUT /api/contacts

Headers :

- Authorization : token

Request Body :

```json
{
  "firstName": "Muhammad",
  "lastName": "Taufiq",
  "email": "mtsh388@gmail.com",
  "phone": "081908325229"
}
```

Response Body Success :

```json
{
    "data"{
        "id"        : 1,
        "firstName" : "Muhammad",
        "lastName"  : "Taufiq",
        "email"     : "mtsh388@gmail.com",
        "phone"     : "081908325229"
    }
}
```

Response Body Error :

```json
{
  "errors": "Email is not valid format."
}
```

## Get Contact API

Endpoint GET /api/contacts

Headers :

- Authorization : token

Response Body Success :

```json
{
  "data": {
    "id": 1
  }
}
```

Response Body Error :

```json
{
  "errors": "Contact is not found."
}
```

## Search Contact API

Endpoint GET /api/contacts

Headers :

- Authorization : token

Query Params:

- name : Search by firsName or lastName, using LIKE Query, optional.
- email : Search by email, using LIKE Query, optional.
- phone : Search by phone, using LIKE Query, optional.
- page : number of page, default 1.
- size : Size for page, default 10.

Response Body Success :

```json
{
  "data": [
    {
      "id": 1,
      "firstName": "Muhammad",
      "lastName": "Taufiq",
      "email": "mtsh388@gmail.com",
      "phone": "081908325229"
    },
    {
      "id": 2,
      "firstName": "Muhammad",
      "lastName": "Taufiq",
      "email": "mtsh388@gmail.com",
      "phone": "081908325229"
    }
  ],
  "paging": {
    "page": 1,
    "total_page": 3,
    "total_record": 30
  }
}
```

## Delete Contact API

Endpoint DELETE /api/contacts:id

Headers :

- Authorization : token

Response Body Success :

```json
{
  "data": "OK"
}
```

Response Body Error :

```json
{
  "errors": "Contact is not found."
}
```

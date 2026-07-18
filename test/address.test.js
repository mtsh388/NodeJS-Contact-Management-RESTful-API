import supertest from "supertest";
import { web } from "../src/application/web.js";
import {
  createTestUser,
  getTestUser,
  removeTestUser,
  removeAllTestContacts,
  createTestContact,
  getTestContact,
  createManyTestContacts,
  removeAllTestAddress,
  createTestAddress,
  getTestAddress,
} from "./testUtility.js";

describe("POST /api/contacts/:contactId/addresses", function () {
  beforeEach(async () => {
    await createTestUser();
    await createTestContact();
  });
  afterEach(async () => {
    await removeAllTestAddress();
    await removeAllTestContacts();
    await removeTestUser();
  });
  it("should be able to add address to contact", async () => {
    const testContact = await getTestContact();

    const result = await supertest(web)
      .post("/api/contacts/" + testContact.id + "/addresses")
      .set("Authorization", "test")
      .send({
        street: "street test",
        city: "city test",
        province: "province test",
        country: "country test",
        postalCode: "123456",
      });

    expect(result.status).toBe(200);
    expect(result.body.data.id).toBeDefined();
    expect(result.body.data.street).toBe("street test");
    expect(result.body.data.city).toBe("city test");
    expect(result.body.data.province).toBe("province test");
    expect(result.body.data.country).toBe("country test");
    expect(result.body.data.postalCode).toBe("123456");
  });

  it("should reject if address request is invalid", async () => {
    const testContact = await getTestContact();

    const result = await supertest(web)
      .post("/api/contacts/" + testContact.id + "/addresses")
      .set("Authorization", "test")
      .send({
        street: "street test",
        city: "city test",
        province: "province test",
        country: "",
        postalCode: "",
      });

    expect(result.status).toBe(400);
  });
  it("should reject if contact is not found", async () => {
    const testContact = await getTestContact();

    const result = await supertest(web)
      .post("/api/contacts/" + (testContact.id + 1) + "/addresses")
      .set("Authorization", "test")
      .send({
        street: "street test",
        city: "city test",
        province: "province test",
        country: "",
        postalCode: "",
      });

    expect(result.status).toBe(404);
  });
});

describe("GET /api/contacts/:contactId/addresses/:addressId", function () {
  beforeEach(async () => {
    await createTestUser();
    await createTestContact();
    await createTestAddress();
  });
  afterEach(async () => {
    await removeAllTestAddress();
    await removeAllTestContacts();
    await removeTestUser();
  });

  it("should can get contact", async () => {
    const testContact = await getTestContact();
    const testAddress = await getTestAddress();

    const result = await supertest(web)
      .get("/api/contacts/" + testContact.id + "/addresses/" + testAddress.id)
      .set("Authorization", "test");

    expect(result.status).toBe(200);
    expect(result.body.data.id).toBeDefined();
    expect(result.body.data.street).toBe("street test");
    expect(result.body.data.city).toBe("city test");
    expect(result.body.data.province).toBe("province test");
    expect(result.body.data.country).toBe("country test");
    expect(result.body.data.postalCode).toBe("123456");
  });

  it("should reject if contact is not found", async () => {
    const testContact = await getTestContact();
    const testAddress = await getTestAddress();

    const result = await supertest(web)
      .get(
        "/api/contacts/" +
          (testContact.id + 1) +
          "/addresses/" +
          testAddress.id,
      )
      .set("Authorization", "test");

    expect(result.status).toBe(404);
  });
  it("should reject if address is not found", async () => {
    const testContact = await getTestContact();
    const testAddress = await getTestAddress();

    const result = await supertest(web)
      .get(
        "/api/contacts/" +
          testContact.id +
          "/addresses/" +
          (testAddress.id + 1),
      )
      .set("Authorization", "test");

    expect(result.status).toBe(404);
  });
});

describe("PUT /api/contacts/:contactId/addresses/:addressId", function () {
  beforeEach(async () => {
    await createTestUser();
    await createTestContact();
    await createTestAddress();
  });
  afterEach(async () => {
    await removeAllTestAddress();
    await removeAllTestContacts();
    await removeTestUser();
  });

  it("should can update address", async () => {
    const testContat = await getTestContact();
    const testAddress = await getTestAddress();

    const result = await supertest(web)
      .put("/api/contacts/" + testContat.id + "/addresses/" + testAddress.id)
      .set("Authorization", "test")
      .send({
        street: "street update",
        city: "city update",
        province: "province update",
        country: "country update",
        postalCode: "654321",
      });
    expect(result.status).toBe(200);
    expect(result.body.data.id).toBe(testAddress.id);
    expect(result.body.data.street).toBe("street update");
    expect(result.body.data.city).toBe("city update");
    expect(result.body.data.province).toBe("province update");
    expect(result.body.data.country).toBe("country update");
    expect(result.body.data.postalCode).toBe("654321");
  });

  it("should reject if request is not valid", async () => {
    const testContat = await getTestContact();
    const testAddress = await getTestAddress();

    const result = await supertest(web)
      .put("/api/contacts/" + testContat.id + "/addresses/" + testAddress.id)
      .set("Authorization", "test")
      .send({
        street: "street update",
        city: "city update",
        province: "province update",
        country: "",
        postalCode: "",
      });
    expect(result.status).toBe(400);
  });

  it("should reject if address is not found", async () => {
    const testContat = await getTestContact();
    const testAddress = await getTestAddress();

    const result = await supertest(web)
      .put(
        "/api/contacts/" + testContat.id + "/addresses/" + (testAddress.id + 1),
      )
      .set("Authorization", "test")
      .send({
        street: "street update",
        city: "city update",
        province: "province update",
        country: "country update",
        postalCode: "654321",
      });
    expect(result.status).toBe(404);
  });
  it("should reject if contact is not found", async () => {
    const testContat = await getTestContact();
    const testAddress = await getTestAddress();

    const result = await supertest(web)
      .put(
        "/api/contacts/" + (testContat.id + 1) + "/addresses/" + testAddress.id,
      )
      .set("Authorization", "test")
      .send({
        street: "street update",
        city: "city update",
        province: "province update",
        country: "country update",
        postalCode: "654321",
      });
    expect(result.status).toBe(404);
  });
});

describe("DELETE /api/contacts/:contactId/addresses/:addressId", function () {
  beforeEach(async () => {
    await createTestUser();
    await createTestContact();
    await createTestAddress();
  });
  afterEach(async () => {
    await removeAllTestAddress();
    await removeAllTestContacts();
    await removeTestUser();
  });

  it("should can remove address", async () => {
    const testContact = await getTestContact();
    let testAddress = await getTestAddress();

    const result = await supertest(web)
      .delete(
        "/api/contacts/" + testContact.id + "/addresses/" + testAddress.id,
      )
      .set("Authorization", "test");

    expect(result.status).toBe(200);
    expect(result.body.data).toBe("OK");
    testAddress = await getTestAddress();
    expect(testAddress).toBeNull();
  });

  it("should reject if contact is not found", async () => {
    const testContact = await getTestContact();
    const testAddress = await getTestAddress();

    const result = await supertest(web)
      .delete(
        "/api/contacts/" +
          (testContact.id + 1) +
          "/addresses/" +
          testAddress.id,
      )
      .set("Authorization", "test");

    expect(result.status).toBe(404);
  });
  it("should reject if address is not found", async () => {
    const testContact = await getTestContact();
    const testAddress = await getTestAddress();

    const result = await supertest(web)
      .delete(
        "/api/contacts/" +
          testContact.id +
          "/addresses/" +
          (testAddress.id + 1),
      )
      .set("Authorization", "test");

    expect(result.status).toBe(404);
  });
});

describe("GET /api/contacts/:contactId/addresses", function () {
  beforeEach(async () => {
    await createTestUser();
    await createTestContact();
    await createTestAddress();
  });
  afterEach(async () => {
    await removeAllTestAddress();
    await removeAllTestContacts();
    await removeTestUser();
  });

  it("should can list addresses", async () => {
    const testContact = await getTestContact();

    const result = await supertest(web)
      .get("/api/contacts/" + testContact.id + "/addresses")
      .set("Authorization", "test");

    expect(result.status).toBe(200);
    expect(result.body.data.length).toBe(1);
  });

  it("should reject if contact is not found", async () => {
    const testContact = await getTestContact();

    const result = await supertest(web)
      .get("/api/contacts/" + (testContact.id + 1) + "/addresses")
      .set("Authorization", "test");

    expect(result.status).toBe(404);
  });
});

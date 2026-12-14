import fs from "fs"
const U = "cdba2a4b-19ea-41be-aef5-96c15cc969a3"
const req = (id, name, method, endpoint, x = {}) => ({
  v: "17", id, name, method, endpoint, params: x.params ?? [],
  headers: [{ key: "Accept", value: "application/json", active: true, description: "" }],
  preRequestScript: "", testScript: "", auth: { authType: "inherit", authActive: true },
  body: x.body ?? { contentType: null, body: null }, requestVariables: [], responses: {},
})
const jb = (o) => ({ contentType: "application/json", body: JSON.stringify(o, null, 2) })
const cd = JSON.stringify({ auth: { authType: "inherit", authActive: true }, headers: [], variables: [], description: null })
const B = "<<baseUrl>>"
const cols = [
  { id: "col-1001", name: "Northwind Orders API", data: cd, folders: [
    { id: "col-1002", name: "Customers", data: cd, folders: [], requests: [
      req("rq-2001", "List customers", "GET", B + "/customers", { params: [{ key: "limit", value: "25", active: true, description: "" }] }),
      req("rq-2002", "Create customer", "POST", B + "/customers", { body: jb({ name: "Ada Lovelace", email: "ada@example.com" }) }) ] },
    { id: "col-1003", name: "Invoices", data: cd, folders: [], requests: [ req("rq-2003", "Get invoice", "GET", B + "/invoices/INV-1042") ] } ],
    requests: [
      req("rq-2004", "List orders", "GET", B + "/orders", { params: [{ key: "status", value: "open", active: true, description: "" }] }),
      req("rq-2005", "Create order", "POST", B + "/orders", { body: jb({ customerId: 42, items: [{ sku: "NW-100", qty: 2 }] }) }),
      req("rq-2006", "Cancel order", "DELETE", B + "/orders/1337") ] },
  { id: "col-1004", name: "Auth & Tokens", data: cd, folders: [], requests: [
    req("rq-2007", "Request token", "POST", B + "/oauth/token", { body: jb({ grant_type: "client_credentials" }) }),
    req("rq-2008", "Current user", "GET", B + "/me") ] },
]
const w = (n, o) => fs.writeFileSync("__spring_canvas__/" + n, JSON.stringify(o))
const tn = "UserCollectionExportJSONData"
w("export-rest.json", { data: { exportUserCollectionsToJSON: { __typename: tn, collectionType: "REST", exportedCollection: JSON.stringify(cols) } } })
w("export-gql.json", { data: { exportUserCollectionsToJSON: { __typename: tn, collectionType: "GQL", exportedCollection: "[]" } } })
w("settings.json", { data: { me: { __typename: "User", settings: { __typename: "UserSettings", id: "cdba2a4b-19ea-41be-aef5-96c15cc90001", properties: JSON.stringify({ EXTENSIONS_ENABLED: true, PROXY_ENABLED: false, syncCollections: true, syncHistory: true, syncEnvironments: true }) } } } })
const v = (key, value) => ({ key, value, secret: false })
const env = (id, name, vars) => ({ __typename: "UserEnvironment", id, isGlobal: false, name, userUid: U, variables: JSON.stringify(vars) })
w("envs.json", { data: { me: { __typename: "User", environments: [
  env("env-3001", "Staging", [v("baseUrl", "https://staging.api.northwind.example"), v("token", "stg_abc123")]),
  env("env-3002", "Production", [v("baseUrl", "https://api.northwind.example"), v("token", "prd_xyz789")]) ] } } })
const h = (id, name, m, url, code, ms, t) => ({ __typename: "UserHistory", id, userUid: U, reqType: "REST",
  request: JSON.stringify(req("h" + id, name, m, url)),
  responseMetadata: JSON.stringify({ type: "success", statusCode: code, duration: ms, statusText: code === 200 ? "OK" : "Created" }),
  isStarred: id === "hist-1", executedOn: t })
w("history.json", { data: { me: { __typename: "User", GQLHistory: [], RESTHistory: [
  h("hist-1", "List orders", "GET", "https://staging.api.northwind.example/orders", 200, 143, "2026-12-13T16:20:00.000Z"),
  h("hist-2", "Create customer", "POST", "https://staging.api.northwind.example/customers", 201, 288, "2026-12-13T15:05:00.000Z"),
  h("hist-3", "Current user", "GET", "https://api.northwind.example/me", 200, 96, "2026-12-12T09:41:00.000Z") ] } } })
w("globals.json", { data: { me: { __typename: "User", globalEnvironments: null } } })

"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "pages/api/auth/register";
exports.ids = ["pages/api/auth/register"];
exports.modules = {

/***/ "bcryptjs":
/*!***************************!*\
  !*** external "bcryptjs" ***!
  \***************************/
/***/ ((module) => {

module.exports = require("bcryptjs");

/***/ }),

/***/ "jsonwebtoken":
/*!*******************************!*\
  !*** external "jsonwebtoken" ***!
  \*******************************/
/***/ ((module) => {

module.exports = require("jsonwebtoken");

/***/ }),

/***/ "mongodb":
/*!**************************!*\
  !*** external "mongodb" ***!
  \**************************/
/***/ ((module) => {

module.exports = require("mongodb");

/***/ }),

/***/ "(api)/./lib/mongodb.js":
/*!************************!*\
  !*** ./lib/mongodb.js ***!
  \************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("\nconst { MongoClient } = __webpack_require__(/*! mongodb */ \"mongodb\");\nconst uri = process.env.MONGODB_URI || \"mongodb://localhost:27017/task-portal\";\nlet client;\nlet clientPromise;\nif (!global._mongoClientPromise) {\n    client = new MongoClient(uri);\n    global._mongoClientPromise = client.connect();\n}\nclientPromise = global._mongoClientPromise;\nmodule.exports = clientPromise;\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGFwaSkvLi9saWIvbW9uZ29kYi5qcyIsIm1hcHBpbmdzIjoiO0FBQUEsTUFBTSxFQUFFQSxXQUFXLEVBQUUsR0FBR0MsbUJBQU9BLENBQUM7QUFFaEMsTUFBTUMsTUFBTUMsUUFBUUMsR0FBRyxDQUFDQyxXQUFXLElBQUk7QUFDdkMsSUFBSUM7QUFDSixJQUFJQztBQUVKLElBQUksQ0FBQ0MsT0FBT0MsbUJBQW1CLEVBQUU7SUFDL0JILFNBQVMsSUFBSU4sWUFBWUU7SUFDekJNLE9BQU9DLG1CQUFtQixHQUFHSCxPQUFPSSxPQUFPO0FBQzdDO0FBRUFILGdCQUFnQkMsT0FBT0MsbUJBQW1CO0FBRTFDRSxPQUFPQyxPQUFPLEdBQUdMIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdGFzay1wb3J0YWwtYmFja2VuZC8uL2xpYi9tb25nb2RiLmpzP2Q5MjAiXSwic291cmNlc0NvbnRlbnQiOlsiY29uc3QgeyBNb25nb0NsaWVudCB9ID0gcmVxdWlyZSgnbW9uZ29kYicpO1xyXG5cclxuY29uc3QgdXJpID0gcHJvY2Vzcy5lbnYuTU9OR09EQl9VUkkgfHwgJ21vbmdvZGI6Ly9sb2NhbGhvc3Q6MjcwMTcvdGFzay1wb3J0YWwnO1xyXG5sZXQgY2xpZW50O1xyXG5sZXQgY2xpZW50UHJvbWlzZTtcclxuXHJcbmlmICghZ2xvYmFsLl9tb25nb0NsaWVudFByb21pc2UpIHtcclxuICBjbGllbnQgPSBuZXcgTW9uZ29DbGllbnQodXJpKTtcclxuICBnbG9iYWwuX21vbmdvQ2xpZW50UHJvbWlzZSA9IGNsaWVudC5jb25uZWN0KCk7XHJcbn1cclxuXHJcbmNsaWVudFByb21pc2UgPSBnbG9iYWwuX21vbmdvQ2xpZW50UHJvbWlzZTtcclxuXHJcbm1vZHVsZS5leHBvcnRzID0gY2xpZW50UHJvbWlzZTtcclxuIl0sIm5hbWVzIjpbIk1vbmdvQ2xpZW50IiwicmVxdWlyZSIsInVyaSIsInByb2Nlc3MiLCJlbnYiLCJNT05HT0RCX1VSSSIsImNsaWVudCIsImNsaWVudFByb21pc2UiLCJnbG9iYWwiLCJfbW9uZ29DbGllbnRQcm9taXNlIiwiY29ubmVjdCIsIm1vZHVsZSIsImV4cG9ydHMiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(api)/./lib/mongodb.js\n");

/***/ }),

/***/ "(api)/./pages/api/auth/register.js":
/*!************************************!*\
  !*** ./pages/api/auth/register.js ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ handler)\n/* harmony export */ });\nconst clientPromise = __webpack_require__(/*! ../../../lib/mongodb */ \"(api)/./lib/mongodb.js\");\nconst bcrypt = __webpack_require__(/*! bcryptjs */ \"bcryptjs\");\nconst jwt = __webpack_require__(/*! jsonwebtoken */ \"jsonwebtoken\");\nconst JWT_SECRET = process.env.JWT_SECRET || \"change-this-secret\";\nasync function handler(req, res) {\n    if (req.method !== \"POST\") return res.status(405).end();\n    const { email, password, name } = req.body;\n    if (!email || !password) return res.status(400).json({\n        error: \"email and password required\"\n    });\n    const client = await clientPromise;\n    const db = client.db();\n    const users = db.collection(\"users\");\n    const existing = await users.findOne({\n        email\n    });\n    if (existing) return res.status(409).json({\n        error: \"User already exists\"\n    });\n    const hashed = await bcrypt.hash(password, 10);\n    const result = await users.insertOne({\n        email,\n        password: hashed,\n        name: name || \"\",\n        createdAt: new Date()\n    });\n    const user = {\n        id: String(result.insertedId),\n        email,\n        name: name || \"\"\n    };\n    const token = jwt.sign(user, JWT_SECRET, {\n        expiresIn: \"7d\"\n    });\n    res.status(201).json({\n        token,\n        user\n    });\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGFwaSkvLi9wYWdlcy9hcGkvYXV0aC9yZWdpc3Rlci5qcyIsIm1hcHBpbmdzIjoiOzs7O0FBQUEsTUFBTUEsZ0JBQWdCQyxtQkFBT0EsQ0FBQztBQUM5QixNQUFNQyxTQUFTRCxtQkFBT0EsQ0FBQztBQUN2QixNQUFNRSxNQUFNRixtQkFBT0EsQ0FBQztBQUVwQixNQUFNRyxhQUFhQyxRQUFRQyxHQUFHLENBQUNGLFVBQVUsSUFBSTtBQUU5QixlQUFlRyxRQUFRQyxHQUFHLEVBQUVDLEdBQUc7SUFDNUMsSUFBSUQsSUFBSUUsTUFBTSxLQUFLLFFBQVEsT0FBT0QsSUFBSUUsTUFBTSxDQUFDLEtBQUtDLEdBQUc7SUFDckQsTUFBTSxFQUFFQyxLQUFLLEVBQUVDLFFBQVEsRUFBRUMsSUFBSSxFQUFFLEdBQUdQLElBQUlRLElBQUk7SUFDMUMsSUFBSSxDQUFDSCxTQUFTLENBQUNDLFVBQVUsT0FBT0wsSUFBSUUsTUFBTSxDQUFDLEtBQUtNLElBQUksQ0FBQztRQUFFQyxPQUFPO0lBQThCO0lBRTVGLE1BQU1DLFNBQVMsTUFBTW5CO0lBQ3JCLE1BQU1vQixLQUFLRCxPQUFPQyxFQUFFO0lBQ3BCLE1BQU1DLFFBQVFELEdBQUdFLFVBQVUsQ0FBQztJQUU1QixNQUFNQyxXQUFXLE1BQU1GLE1BQU1HLE9BQU8sQ0FBQztRQUFFWDtJQUFNO0lBQzdDLElBQUlVLFVBQVUsT0FBT2QsSUFBSUUsTUFBTSxDQUFDLEtBQUtNLElBQUksQ0FBQztRQUFFQyxPQUFPO0lBQXNCO0lBRXpFLE1BQU1PLFNBQVMsTUFBTXZCLE9BQU93QixJQUFJLENBQUNaLFVBQVU7SUFDM0MsTUFBTWEsU0FBUyxNQUFNTixNQUFNTyxTQUFTLENBQUM7UUFBRWY7UUFBT0MsVUFBVVc7UUFBUVYsTUFBTUEsUUFBUTtRQUFJYyxXQUFXLElBQUlDO0lBQU87SUFFeEcsTUFBTUMsT0FBTztRQUFFQyxJQUFJQyxPQUFPTixPQUFPTyxVQUFVO1FBQUdyQjtRQUFPRSxNQUFNQSxRQUFRO0lBQUc7SUFDdEUsTUFBTW9CLFFBQVFoQyxJQUFJaUMsSUFBSSxDQUFDTCxNQUFNM0IsWUFBWTtRQUFFaUMsV0FBVztJQUFLO0lBRTNENUIsSUFBSUUsTUFBTSxDQUFDLEtBQUtNLElBQUksQ0FBQztRQUFFa0I7UUFBT0o7SUFBSztBQUNyQyIsInNvdXJjZXMiOlsid2VicGFjazovL3Rhc2stcG9ydGFsLWJhY2tlbmQvLi9wYWdlcy9hcGkvYXV0aC9yZWdpc3Rlci5qcz9jN2IxIl0sInNvdXJjZXNDb250ZW50IjpbImNvbnN0IGNsaWVudFByb21pc2UgPSByZXF1aXJlKCcuLi8uLi8uLi9saWIvbW9uZ29kYicpO1xyXG5jb25zdCBiY3J5cHQgPSByZXF1aXJlKCdiY3J5cHRqcycpO1xyXG5jb25zdCBqd3QgPSByZXF1aXJlKCdqc29ud2VidG9rZW4nKTtcclxuXHJcbmNvbnN0IEpXVF9TRUNSRVQgPSBwcm9jZXNzLmVudi5KV1RfU0VDUkVUIHx8ICdjaGFuZ2UtdGhpcy1zZWNyZXQnO1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgYXN5bmMgZnVuY3Rpb24gaGFuZGxlcihyZXEsIHJlcykge1xyXG4gIGlmIChyZXEubWV0aG9kICE9PSAnUE9TVCcpIHJldHVybiByZXMuc3RhdHVzKDQwNSkuZW5kKCk7XHJcbiAgY29uc3QgeyBlbWFpbCwgcGFzc3dvcmQsIG5hbWUgfSA9IHJlcS5ib2R5O1xyXG4gIGlmICghZW1haWwgfHwgIXBhc3N3b3JkKSByZXR1cm4gcmVzLnN0YXR1cyg0MDApLmpzb24oeyBlcnJvcjogJ2VtYWlsIGFuZCBwYXNzd29yZCByZXF1aXJlZCcgfSk7XHJcblxyXG4gIGNvbnN0IGNsaWVudCA9IGF3YWl0IGNsaWVudFByb21pc2U7XHJcbiAgY29uc3QgZGIgPSBjbGllbnQuZGIoKTtcclxuICBjb25zdCB1c2VycyA9IGRiLmNvbGxlY3Rpb24oJ3VzZXJzJyk7XHJcblxyXG4gIGNvbnN0IGV4aXN0aW5nID0gYXdhaXQgdXNlcnMuZmluZE9uZSh7IGVtYWlsIH0pO1xyXG4gIGlmIChleGlzdGluZykgcmV0dXJuIHJlcy5zdGF0dXMoNDA5KS5qc29uKHsgZXJyb3I6ICdVc2VyIGFscmVhZHkgZXhpc3RzJyB9KTtcclxuXHJcbiAgY29uc3QgaGFzaGVkID0gYXdhaXQgYmNyeXB0Lmhhc2gocGFzc3dvcmQsIDEwKTtcclxuICBjb25zdCByZXN1bHQgPSBhd2FpdCB1c2Vycy5pbnNlcnRPbmUoeyBlbWFpbCwgcGFzc3dvcmQ6IGhhc2hlZCwgbmFtZTogbmFtZSB8fCAnJywgY3JlYXRlZEF0OiBuZXcgRGF0ZSgpIH0pO1xyXG5cclxuICBjb25zdCB1c2VyID0geyBpZDogU3RyaW5nKHJlc3VsdC5pbnNlcnRlZElkKSwgZW1haWwsIG5hbWU6IG5hbWUgfHwgJycgfTtcclxuICBjb25zdCB0b2tlbiA9IGp3dC5zaWduKHVzZXIsIEpXVF9TRUNSRVQsIHsgZXhwaXJlc0luOiAnN2QnIH0pO1xyXG5cclxuICByZXMuc3RhdHVzKDIwMSkuanNvbih7IHRva2VuLCB1c2VyIH0pO1xyXG59XHJcbiJdLCJuYW1lcyI6WyJjbGllbnRQcm9taXNlIiwicmVxdWlyZSIsImJjcnlwdCIsImp3dCIsIkpXVF9TRUNSRVQiLCJwcm9jZXNzIiwiZW52IiwiaGFuZGxlciIsInJlcSIsInJlcyIsIm1ldGhvZCIsInN0YXR1cyIsImVuZCIsImVtYWlsIiwicGFzc3dvcmQiLCJuYW1lIiwiYm9keSIsImpzb24iLCJlcnJvciIsImNsaWVudCIsImRiIiwidXNlcnMiLCJjb2xsZWN0aW9uIiwiZXhpc3RpbmciLCJmaW5kT25lIiwiaGFzaGVkIiwiaGFzaCIsInJlc3VsdCIsImluc2VydE9uZSIsImNyZWF0ZWRBdCIsIkRhdGUiLCJ1c2VyIiwiaWQiLCJTdHJpbmciLCJpbnNlcnRlZElkIiwidG9rZW4iLCJzaWduIiwiZXhwaXJlc0luIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(api)/./pages/api/auth/register.js\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../webpack-api-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = (__webpack_exec__("(api)/./pages/api/auth/register.js"));
module.exports = __webpack_exports__;

})();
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
exports.id = "pages/api/tasks";
exports.ids = ["pages/api/tasks"];
exports.modules = {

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

/***/ "(api)/./pages/api/tasks/index.js":
/*!**********************************!*\
  !*** ./pages/api/tasks/index.js ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ handler)\n/* harmony export */ });\nconst clientPromise = __webpack_require__(/*! ../../../lib/mongodb */ \"(api)/./lib/mongodb.js\");\nconst jwt = __webpack_require__(/*! jsonwebtoken */ \"jsonwebtoken\");\nconst JWT_SECRET = process.env.JWT_SECRET || \"change-this-secret\";\nfunction getUserFromReq(req) {\n    const auth = req.headers.authorization || \"\";\n    if (!auth.startsWith(\"Bearer \")) return null;\n    const token = auth.split(\" \")[1];\n    try {\n        return jwt.verify(token, JWT_SECRET);\n    } catch (e) {\n        return null;\n    }\n}\nasync function handler(req, res) {\n    const client = await clientPromise;\n    const db = client.db();\n    const tasks = db.collection(\"tasks\");\n    const user = getUserFromReq(req);\n    if (!user) return res.status(401).json({\n        error: \"Unauthorized\"\n    });\n    if (req.method === \"GET\") {\n        const filter = req.query.status || \"all\";\n        const q = {\n            ownerId: user.id\n        };\n        if (filter === \"pending\") q.status = \"pending\";\n        if (filter === \"completed\") q.status = \"completed\";\n        const docs = await tasks.find(q).sort({\n            createdAt: -1\n        }).toArray();\n        return res.status(200).json(docs);\n    }\n    if (req.method === \"POST\") {\n        const { title, description } = req.body;\n        if (!title) return res.status(400).json({\n            error: \"title required\"\n        });\n        const task = {\n            title,\n            description: description || \"\",\n            status: \"pending\",\n            ownerId: user.id,\n            createdAt: new Date()\n        };\n        const result = await tasks.insertOne(task);\n        task.id = String(result.insertedId);\n        return res.status(201).json(task);\n    }\n    res.status(405).end();\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGFwaSkvLi9wYWdlcy9hcGkvdGFza3MvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFBLE1BQU1BLGdCQUFnQkMsbUJBQU9BLENBQUM7QUFDOUIsTUFBTUMsTUFBTUQsbUJBQU9BLENBQUM7QUFFcEIsTUFBTUUsYUFBYUMsUUFBUUMsR0FBRyxDQUFDRixVQUFVLElBQUk7QUFFN0MsU0FBU0csZUFBZUMsR0FBRztJQUN6QixNQUFNQyxPQUFPRCxJQUFJRSxPQUFPLENBQUNDLGFBQWEsSUFBSTtJQUMxQyxJQUFJLENBQUNGLEtBQUtHLFVBQVUsQ0FBQyxZQUFZLE9BQU87SUFDeEMsTUFBTUMsUUFBUUosS0FBS0ssS0FBSyxDQUFDLElBQUksQ0FBQyxFQUFFO0lBQ2hDLElBQUk7UUFDRixPQUFPWCxJQUFJWSxNQUFNLENBQUNGLE9BQU9UO0lBQzNCLEVBQUUsT0FBT1ksR0FBRztRQUNWLE9BQU87SUFDVDtBQUNGO0FBRWUsZUFBZUMsUUFBUVQsR0FBRyxFQUFFVSxHQUFHO0lBQzVDLE1BQU1DLFNBQVMsTUFBTWxCO0lBQ3JCLE1BQU1tQixLQUFLRCxPQUFPQyxFQUFFO0lBQ3BCLE1BQU1DLFFBQVFELEdBQUdFLFVBQVUsQ0FBQztJQUU1QixNQUFNQyxPQUFPaEIsZUFBZUM7SUFDNUIsSUFBSSxDQUFDZSxNQUFNLE9BQU9MLElBQUlNLE1BQU0sQ0FBQyxLQUFLQyxJQUFJLENBQUM7UUFBRUMsT0FBTztJQUFlO0lBRS9ELElBQUlsQixJQUFJbUIsTUFBTSxLQUFLLE9BQU87UUFDeEIsTUFBTUMsU0FBU3BCLElBQUlxQixLQUFLLENBQUNMLE1BQU0sSUFBSTtRQUNuQyxNQUFNTSxJQUFJO1lBQUVDLFNBQVNSLEtBQUtTLEVBQUU7UUFBQztRQUM3QixJQUFJSixXQUFXLFdBQVdFLEVBQUVOLE1BQU0sR0FBRztRQUNyQyxJQUFJSSxXQUFXLGFBQWFFLEVBQUVOLE1BQU0sR0FBRztRQUN2QyxNQUFNUyxPQUFPLE1BQU1aLE1BQU1hLElBQUksQ0FBQ0osR0FBR0ssSUFBSSxDQUFDO1lBQUVDLFdBQVcsQ0FBQztRQUFFLEdBQUdDLE9BQU87UUFDaEUsT0FBT25CLElBQUlNLE1BQU0sQ0FBQyxLQUFLQyxJQUFJLENBQUNRO0lBQzlCO0lBRUEsSUFBSXpCLElBQUltQixNQUFNLEtBQUssUUFBUTtRQUN6QixNQUFNLEVBQUVXLEtBQUssRUFBRUMsV0FBVyxFQUFFLEdBQUcvQixJQUFJZ0MsSUFBSTtRQUN2QyxJQUFJLENBQUNGLE9BQU8sT0FBT3BCLElBQUlNLE1BQU0sQ0FBQyxLQUFLQyxJQUFJLENBQUM7WUFBRUMsT0FBTztRQUFpQjtRQUVsRSxNQUFNZSxPQUFPO1lBQ1hIO1lBQ0FDLGFBQWFBLGVBQWU7WUFDNUJmLFFBQVE7WUFDUk8sU0FBU1IsS0FBS1MsRUFBRTtZQUNoQkksV0FBVyxJQUFJTTtRQUNqQjtRQUNBLE1BQU1DLFNBQVMsTUFBTXRCLE1BQU11QixTQUFTLENBQUNIO1FBQ3JDQSxLQUFLVCxFQUFFLEdBQUdhLE9BQU9GLE9BQU9HLFVBQVU7UUFDbEMsT0FBTzVCLElBQUlNLE1BQU0sQ0FBQyxLQUFLQyxJQUFJLENBQUNnQjtJQUM5QjtJQUVBdkIsSUFBSU0sTUFBTSxDQUFDLEtBQUt1QixHQUFHO0FBQ3JCIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdGFzay1wb3J0YWwtYmFja2VuZC8uL3BhZ2VzL2FwaS90YXNrcy9pbmRleC5qcz9iZjJlIl0sInNvdXJjZXNDb250ZW50IjpbImNvbnN0IGNsaWVudFByb21pc2UgPSByZXF1aXJlKCcuLi8uLi8uLi9saWIvbW9uZ29kYicpO1xyXG5jb25zdCBqd3QgPSByZXF1aXJlKCdqc29ud2VidG9rZW4nKTtcclxuXHJcbmNvbnN0IEpXVF9TRUNSRVQgPSBwcm9jZXNzLmVudi5KV1RfU0VDUkVUIHx8ICdjaGFuZ2UtdGhpcy1zZWNyZXQnO1xyXG5cclxuZnVuY3Rpb24gZ2V0VXNlckZyb21SZXEocmVxKSB7XHJcbiAgY29uc3QgYXV0aCA9IHJlcS5oZWFkZXJzLmF1dGhvcml6YXRpb24gfHwgJyc7XHJcbiAgaWYgKCFhdXRoLnN0YXJ0c1dpdGgoJ0JlYXJlciAnKSkgcmV0dXJuIG51bGw7XHJcbiAgY29uc3QgdG9rZW4gPSBhdXRoLnNwbGl0KCcgJylbMV07XHJcbiAgdHJ5IHtcclxuICAgIHJldHVybiBqd3QudmVyaWZ5KHRva2VuLCBKV1RfU0VDUkVUKTtcclxuICB9IGNhdGNoIChlKSB7XHJcbiAgICByZXR1cm4gbnVsbDtcclxuICB9XHJcbn1cclxuXHJcbmV4cG9ydCBkZWZhdWx0IGFzeW5jIGZ1bmN0aW9uIGhhbmRsZXIocmVxLCByZXMpIHtcclxuICBjb25zdCBjbGllbnQgPSBhd2FpdCBjbGllbnRQcm9taXNlO1xyXG4gIGNvbnN0IGRiID0gY2xpZW50LmRiKCk7XHJcbiAgY29uc3QgdGFza3MgPSBkYi5jb2xsZWN0aW9uKCd0YXNrcycpO1xyXG5cclxuICBjb25zdCB1c2VyID0gZ2V0VXNlckZyb21SZXEocmVxKTtcclxuICBpZiAoIXVzZXIpIHJldHVybiByZXMuc3RhdHVzKDQwMSkuanNvbih7IGVycm9yOiAnVW5hdXRob3JpemVkJyB9KTtcclxuXHJcbiAgaWYgKHJlcS5tZXRob2QgPT09ICdHRVQnKSB7XHJcbiAgICBjb25zdCBmaWx0ZXIgPSByZXEucXVlcnkuc3RhdHVzIHx8ICdhbGwnO1xyXG4gICAgY29uc3QgcSA9IHsgb3duZXJJZDogdXNlci5pZCB9O1xyXG4gICAgaWYgKGZpbHRlciA9PT0gJ3BlbmRpbmcnKSBxLnN0YXR1cyA9ICdwZW5kaW5nJztcclxuICAgIGlmIChmaWx0ZXIgPT09ICdjb21wbGV0ZWQnKSBxLnN0YXR1cyA9ICdjb21wbGV0ZWQnO1xyXG4gICAgY29uc3QgZG9jcyA9IGF3YWl0IHRhc2tzLmZpbmQocSkuc29ydCh7IGNyZWF0ZWRBdDogLTEgfSkudG9BcnJheSgpO1xyXG4gICAgcmV0dXJuIHJlcy5zdGF0dXMoMjAwKS5qc29uKGRvY3MpO1xyXG4gIH1cclxuXHJcbiAgaWYgKHJlcS5tZXRob2QgPT09ICdQT1NUJykge1xyXG4gICAgY29uc3QgeyB0aXRsZSwgZGVzY3JpcHRpb24gfSA9IHJlcS5ib2R5O1xyXG4gICAgaWYgKCF0aXRsZSkgcmV0dXJuIHJlcy5zdGF0dXMoNDAwKS5qc29uKHsgZXJyb3I6ICd0aXRsZSByZXF1aXJlZCcgfSk7XHJcblxyXG4gICAgY29uc3QgdGFzayA9IHtcclxuICAgICAgdGl0bGUsXHJcbiAgICAgIGRlc2NyaXB0aW9uOiBkZXNjcmlwdGlvbiB8fCAnJyxcclxuICAgICAgc3RhdHVzOiAncGVuZGluZycsXHJcbiAgICAgIG93bmVySWQ6IHVzZXIuaWQsXHJcbiAgICAgIGNyZWF0ZWRBdDogbmV3IERhdGUoKVxyXG4gICAgfTtcclxuICAgIGNvbnN0IHJlc3VsdCA9IGF3YWl0IHRhc2tzLmluc2VydE9uZSh0YXNrKTtcclxuICAgIHRhc2suaWQgPSBTdHJpbmcocmVzdWx0Lmluc2VydGVkSWQpO1xyXG4gICAgcmV0dXJuIHJlcy5zdGF0dXMoMjAxKS5qc29uKHRhc2spO1xyXG4gIH1cclxuXHJcbiAgcmVzLnN0YXR1cyg0MDUpLmVuZCgpO1xyXG59XHJcbiJdLCJuYW1lcyI6WyJjbGllbnRQcm9taXNlIiwicmVxdWlyZSIsImp3dCIsIkpXVF9TRUNSRVQiLCJwcm9jZXNzIiwiZW52IiwiZ2V0VXNlckZyb21SZXEiLCJyZXEiLCJhdXRoIiwiaGVhZGVycyIsImF1dGhvcml6YXRpb24iLCJzdGFydHNXaXRoIiwidG9rZW4iLCJzcGxpdCIsInZlcmlmeSIsImUiLCJoYW5kbGVyIiwicmVzIiwiY2xpZW50IiwiZGIiLCJ0YXNrcyIsImNvbGxlY3Rpb24iLCJ1c2VyIiwic3RhdHVzIiwianNvbiIsImVycm9yIiwibWV0aG9kIiwiZmlsdGVyIiwicXVlcnkiLCJxIiwib3duZXJJZCIsImlkIiwiZG9jcyIsImZpbmQiLCJzb3J0IiwiY3JlYXRlZEF0IiwidG9BcnJheSIsInRpdGxlIiwiZGVzY3JpcHRpb24iLCJib2R5IiwidGFzayIsIkRhdGUiLCJyZXN1bHQiLCJpbnNlcnRPbmUiLCJTdHJpbmciLCJpbnNlcnRlZElkIiwiZW5kIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(api)/./pages/api/tasks/index.js\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../webpack-api-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = (__webpack_exec__("(api)/./pages/api/tasks/index.js"));
module.exports = __webpack_exports__;

})();
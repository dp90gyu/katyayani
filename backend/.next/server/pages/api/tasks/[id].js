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
exports.id = "pages/api/tasks/[id]";
exports.ids = ["pages/api/tasks/[id]"];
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

/***/ "(api)/./pages/api/tasks/[id].js":
/*!*********************************!*\
  !*** ./pages/api/tasks/[id].js ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ handler)\n/* harmony export */ });\nconst clientPromise = __webpack_require__(/*! ../../../lib/mongodb */ \"(api)/./lib/mongodb.js\");\nconst jwt = __webpack_require__(/*! jsonwebtoken */ \"jsonwebtoken\");\nconst JWT_SECRET = process.env.JWT_SECRET || \"change-this-secret\";\nfunction getUserFromReq(req) {\n    const auth = req.headers.authorization || \"\";\n    if (!auth.startsWith(\"Bearer \")) return null;\n    const token = auth.split(\" \")[1];\n    try {\n        return jwt.verify(token, JWT_SECRET);\n    } catch (e) {\n        return null;\n    }\n}\nasync function handler(req, res) {\n    const { id } = req.query;\n    const client = await clientPromise;\n    const db = client.db();\n    const tasks = db.collection(\"tasks\");\n    const user = getUserFromReq(req);\n    if (!user) return res.status(401).json({\n        error: \"Unauthorized\"\n    });\n    if (req.method === \"PATCH\") {\n        const { status } = req.body;\n        if (![\n            \"pending\",\n            \"completed\"\n        ].includes(status)) return res.status(400).json({\n            error: \"invalid status\"\n        });\n        const { ObjectId } = __webpack_require__(/*! mongodb */ \"mongodb\");\n        const result = await tasks.findOneAndUpdate({\n            _id: new ObjectId(id),\n            ownerId: user.id\n        }, {\n            $set: {\n                status\n            }\n        }, {\n            returnDocument: \"after\"\n        });\n        if (!result.value) return res.status(404).json({\n            error: \"Not found\"\n        });\n        return res.status(200).json(result.value);\n    }\n    res.status(405).end();\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGFwaSkvLi9wYWdlcy9hcGkvdGFza3MvW2lkXS5qcyIsIm1hcHBpbmdzIjoiOzs7O0FBQUEsTUFBTUEsZ0JBQWdCQyxtQkFBT0EsQ0FBQztBQUM5QixNQUFNQyxNQUFNRCxtQkFBT0EsQ0FBQztBQUVwQixNQUFNRSxhQUFhQyxRQUFRQyxHQUFHLENBQUNGLFVBQVUsSUFBSTtBQUU3QyxTQUFTRyxlQUFlQyxHQUFHO0lBQ3pCLE1BQU1DLE9BQU9ELElBQUlFLE9BQU8sQ0FBQ0MsYUFBYSxJQUFJO0lBQzFDLElBQUksQ0FBQ0YsS0FBS0csVUFBVSxDQUFDLFlBQVksT0FBTztJQUN4QyxNQUFNQyxRQUFRSixLQUFLSyxLQUFLLENBQUMsSUFBSSxDQUFDLEVBQUU7SUFDaEMsSUFBSTtRQUNGLE9BQU9YLElBQUlZLE1BQU0sQ0FBQ0YsT0FBT1Q7SUFDM0IsRUFBRSxPQUFPWSxHQUFHO1FBQ1YsT0FBTztJQUNUO0FBQ0Y7QUFFZSxlQUFlQyxRQUFRVCxHQUFHLEVBQUVVLEdBQUc7SUFDNUMsTUFBTSxFQUFFQyxFQUFFLEVBQUUsR0FBR1gsSUFBSVksS0FBSztJQUN4QixNQUFNQyxTQUFTLE1BQU1wQjtJQUNyQixNQUFNcUIsS0FBS0QsT0FBT0MsRUFBRTtJQUNwQixNQUFNQyxRQUFRRCxHQUFHRSxVQUFVLENBQUM7SUFFNUIsTUFBTUMsT0FBT2xCLGVBQWVDO0lBQzVCLElBQUksQ0FBQ2lCLE1BQU0sT0FBT1AsSUFBSVEsTUFBTSxDQUFDLEtBQUtDLElBQUksQ0FBQztRQUFFQyxPQUFPO0lBQWU7SUFFL0QsSUFBSXBCLElBQUlxQixNQUFNLEtBQUssU0FBUztRQUMxQixNQUFNLEVBQUVILE1BQU0sRUFBRSxHQUFHbEIsSUFBSXNCLElBQUk7UUFDM0IsSUFBSSxDQUFDO1lBQUM7WUFBVztTQUFZLENBQUNDLFFBQVEsQ0FBQ0wsU0FBUyxPQUFPUixJQUFJUSxNQUFNLENBQUMsS0FBS0MsSUFBSSxDQUFDO1lBQUVDLE9BQU87UUFBaUI7UUFDdEcsTUFBTSxFQUFFSSxRQUFRLEVBQUUsR0FBRzlCLG1CQUFPQSxDQUFDO1FBQzdCLE1BQU0rQixTQUFTLE1BQU1WLE1BQU1XLGdCQUFnQixDQUFDO1lBQUVDLEtBQUssSUFBSUgsU0FBU2I7WUFBS2lCLFNBQVNYLEtBQUtOLEVBQUU7UUFBQyxHQUFHO1lBQUVrQixNQUFNO2dCQUFFWDtZQUFPO1FBQUUsR0FBRztZQUFFWSxnQkFBZ0I7UUFBUTtRQUN6SSxJQUFJLENBQUNMLE9BQU9NLEtBQUssRUFBRSxPQUFPckIsSUFBSVEsTUFBTSxDQUFDLEtBQUtDLElBQUksQ0FBQztZQUFFQyxPQUFPO1FBQVk7UUFDcEUsT0FBT1YsSUFBSVEsTUFBTSxDQUFDLEtBQUtDLElBQUksQ0FBQ00sT0FBT00sS0FBSztJQUMxQztJQUVBckIsSUFBSVEsTUFBTSxDQUFDLEtBQUtjLEdBQUc7QUFDckIiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly90YXNrLXBvcnRhbC1iYWNrZW5kLy4vcGFnZXMvYXBpL3Rhc2tzL1tpZF0uanM/YmQ1NCJdLCJzb3VyY2VzQ29udGVudCI6WyJjb25zdCBjbGllbnRQcm9taXNlID0gcmVxdWlyZSgnLi4vLi4vLi4vbGliL21vbmdvZGInKTtcclxuY29uc3Qgand0ID0gcmVxdWlyZSgnanNvbndlYnRva2VuJyk7XHJcblxyXG5jb25zdCBKV1RfU0VDUkVUID0gcHJvY2Vzcy5lbnYuSldUX1NFQ1JFVCB8fCAnY2hhbmdlLXRoaXMtc2VjcmV0JztcclxuXHJcbmZ1bmN0aW9uIGdldFVzZXJGcm9tUmVxKHJlcSkge1xyXG4gIGNvbnN0IGF1dGggPSByZXEuaGVhZGVycy5hdXRob3JpemF0aW9uIHx8ICcnO1xyXG4gIGlmICghYXV0aC5zdGFydHNXaXRoKCdCZWFyZXIgJykpIHJldHVybiBudWxsO1xyXG4gIGNvbnN0IHRva2VuID0gYXV0aC5zcGxpdCgnICcpWzFdO1xyXG4gIHRyeSB7XHJcbiAgICByZXR1cm4gand0LnZlcmlmeSh0b2tlbiwgSldUX1NFQ1JFVCk7XHJcbiAgfSBjYXRjaCAoZSkge1xyXG4gICAgcmV0dXJuIG51bGw7XHJcbiAgfVxyXG59XHJcblxyXG5leHBvcnQgZGVmYXVsdCBhc3luYyBmdW5jdGlvbiBoYW5kbGVyKHJlcSwgcmVzKSB7XHJcbiAgY29uc3QgeyBpZCB9ID0gcmVxLnF1ZXJ5O1xyXG4gIGNvbnN0IGNsaWVudCA9IGF3YWl0IGNsaWVudFByb21pc2U7XHJcbiAgY29uc3QgZGIgPSBjbGllbnQuZGIoKTtcclxuICBjb25zdCB0YXNrcyA9IGRiLmNvbGxlY3Rpb24oJ3Rhc2tzJyk7XHJcblxyXG4gIGNvbnN0IHVzZXIgPSBnZXRVc2VyRnJvbVJlcShyZXEpO1xyXG4gIGlmICghdXNlcikgcmV0dXJuIHJlcy5zdGF0dXMoNDAxKS5qc29uKHsgZXJyb3I6ICdVbmF1dGhvcml6ZWQnIH0pO1xyXG5cclxuICBpZiAocmVxLm1ldGhvZCA9PT0gJ1BBVENIJykge1xyXG4gICAgY29uc3QgeyBzdGF0dXMgfSA9IHJlcS5ib2R5O1xyXG4gICAgaWYgKCFbJ3BlbmRpbmcnLCAnY29tcGxldGVkJ10uaW5jbHVkZXMoc3RhdHVzKSkgcmV0dXJuIHJlcy5zdGF0dXMoNDAwKS5qc29uKHsgZXJyb3I6ICdpbnZhbGlkIHN0YXR1cycgfSk7XHJcbiAgICBjb25zdCB7IE9iamVjdElkIH0gPSByZXF1aXJlKCdtb25nb2RiJyk7XHJcbiAgICBjb25zdCByZXN1bHQgPSBhd2FpdCB0YXNrcy5maW5kT25lQW5kVXBkYXRlKHsgX2lkOiBuZXcgT2JqZWN0SWQoaWQpLCBvd25lcklkOiB1c2VyLmlkIH0sIHsgJHNldDogeyBzdGF0dXMgfSB9LCB7IHJldHVybkRvY3VtZW50OiAnYWZ0ZXInIH0pO1xyXG4gICAgaWYgKCFyZXN1bHQudmFsdWUpIHJldHVybiByZXMuc3RhdHVzKDQwNCkuanNvbih7IGVycm9yOiAnTm90IGZvdW5kJyB9KTtcclxuICAgIHJldHVybiByZXMuc3RhdHVzKDIwMCkuanNvbihyZXN1bHQudmFsdWUpO1xyXG4gIH1cclxuXHJcbiAgcmVzLnN0YXR1cyg0MDUpLmVuZCgpO1xyXG59XHJcbiJdLCJuYW1lcyI6WyJjbGllbnRQcm9taXNlIiwicmVxdWlyZSIsImp3dCIsIkpXVF9TRUNSRVQiLCJwcm9jZXNzIiwiZW52IiwiZ2V0VXNlckZyb21SZXEiLCJyZXEiLCJhdXRoIiwiaGVhZGVycyIsImF1dGhvcml6YXRpb24iLCJzdGFydHNXaXRoIiwidG9rZW4iLCJzcGxpdCIsInZlcmlmeSIsImUiLCJoYW5kbGVyIiwicmVzIiwiaWQiLCJxdWVyeSIsImNsaWVudCIsImRiIiwidGFza3MiLCJjb2xsZWN0aW9uIiwidXNlciIsInN0YXR1cyIsImpzb24iLCJlcnJvciIsIm1ldGhvZCIsImJvZHkiLCJpbmNsdWRlcyIsIk9iamVjdElkIiwicmVzdWx0IiwiZmluZE9uZUFuZFVwZGF0ZSIsIl9pZCIsIm93bmVySWQiLCIkc2V0IiwicmV0dXJuRG9jdW1lbnQiLCJ2YWx1ZSIsImVuZCJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(api)/./pages/api/tasks/[id].js\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../webpack-api-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = (__webpack_exec__("(api)/./pages/api/tasks/[id].js"));
module.exports = __webpack_exports__;

})();
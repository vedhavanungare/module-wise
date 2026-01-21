"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const condition_controller_1 = require("./condition.controller");
const router = (0, express_1.Router)();
router.get('/getConditionLog', condition_controller_1.getCondition);
router.post('/createConditionLog', condition_controller_1.newCondition);
router.patch('/updateCondition', condition_controller_1.updateRec);
exports.default = router;

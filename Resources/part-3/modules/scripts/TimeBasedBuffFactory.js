TimeBasedBuffFactory: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d5d2fhdPqRKoo67A3mU4sqC", "TimeBasedBuffFactory");
Object.defineProperty(o, "__esModule", {
value: !0
});
var i = t("../../gameconfigs/CFMgr"), n = t("./MpTrainingBonus"), r = function() {
function t() {}
t.getTimeBasedBuff = function(t) {
var e;
switch (i.getItem(t, "buff").Effect) {
case 23:
e = new n.MpTrainingBonus();
}
e.id = t;
return e;
};
return t;
}();
o.default = r;
cc._RF.pop();
}, {
"../../gameconfigs/CFMgr": "CFMgr",
"./MpTrainingBonus": "MpTrainingBonus"
} ],
SkillHelperFactory: [ function(t, e) {
"use strict";
cc._RF.push(e, "8bb4fkAsfJPR4+6aFiKvsVo", "SkillHelperFactory");
var o = {};
e.exports = o;
var i = t("./SkillHelper"), n = t("./SkHpr1181"), r = t("./SkHpr1182"), a = t("./SkHpr1183"), s = t("./SkHpr1485");
t("./SkHpr1790");
o.getHelper = function(t, e) {
switch (t) {
case 1181:
return new n(e, t);

case 1182:
return new r(e, t);

case 1790:
case 1183:
return new a(e, t);

case 1485:
return new s(e, t);

default:
return new i(e, t);
}
};
cc._RF.pop();
}, {
"./SkHpr1181": "SkHpr1181",
"./SkHpr1182": "SkHpr1182",
"./SkHpr1183": "SkHpr1183",
"./SkHpr1485": "SkHpr1485",
"./SkHpr1790": "SkHpr1790",
"./SkillHelper": "SkillHelper"
} ],
PassiveSkillFactory: [ function(t, e) {
"use strict";
cc._RF.push(e, "5b988OhBTFMLaXP3Ff5M1qr", "PassiveSkillFactory");
var o = t("../ConfigMgr"), i = t("./BonusPassiveSkill"), n = {
createPassiveSkill: function(t) {
var e;
switch (o.getItem(t, "skill").Type) {
case 3:
break;

default:
e = new i(t);
}
return e;
}
};
e.exports = n;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"./BonusPassiveSkill": "BonusPassiveSkill"
} ],
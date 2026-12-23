SkillHelper: [ function(t, e) {
"use strict";
cc._RF.push(e, "5992eRW+jFLDYKGN8mORppt", "SkillHelper");
var o = t("./../ConfigMgr"), i = t("./../SkillTypes"), n = function() {
function t(t, e) {
this.entity = t;
this.skillID = e;
}
t.prototype.isAvailable = function() {
var t = o.getItem(this.skillID, "skill").Type;
return (!this.entity.unarmed || t != i.BLADE && t != i.STICK && t != i.SWORD && t != i.WHIP) && this.entity.getSkillCDLeft(this.skillID) <= 0;
};
return t;
}();
e.exports = n;
cc._RF.pop();
}, {
"./../ConfigMgr": "ConfigMgr",
"./../SkillTypes": "SkillTypes"
} ],
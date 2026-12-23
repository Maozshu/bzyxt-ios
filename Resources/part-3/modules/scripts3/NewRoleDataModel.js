NewRoleDataModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3a676+rRGFORKkFU8/x26Bj", "NewRoleDataModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.NewRoleDataModel = void 0;
var i = t("../../scripts/models/RoleOtherInfo"), s = function() {
function t() {
this.surveyUrl = "";
}
t.prototype.init = function() {};
t.prototype.setRoleData = function(t) {
if (t.hasOwnProperty("surveyData") && t.surveyData.length > 0) {
var e = t.surveyData;
this.surveyUrl = e[0].ip + "?openid=" + i.RoleOtherInfo.welfareCode;
cc.log("调查问卷地址：" + this.surveyUrl);
} else this.surveyUrl = "";
};
return t;
}();
o.NewRoleDataModel = new s();
cc._RF.pop();
}, {
"../../scripts/models/RoleOtherInfo": void 0
} ],
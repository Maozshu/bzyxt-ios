PortalTrigger: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "22765zSP0NOIYUjvYWIoc+7", "PortalTrigger");
var i, n = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.PortalTrigger = void 0;
var r = t("../../gameconfigs/LangMgr"), a = t("../../gameconfigs/AppData"), s = t("../../mgrs/GSceneMgr"), l = t("./EventTrigger"), c = t("../../models/ActiveModel"), p = t("../../gui/uicomponents/Alert"), h = t("../../models/vos/RoleBaseInfo"), u = t("../../mgrs/LocalStorageMgr"), f = t("../../models/TaskModel"), d = t("../../models/GameSaveModel"), g = t("../../models/InventoryDB"), m = t("../../models/SpecialAdventureModel"), y = t("../../models/SchoolSquareModel"), v = t("../../models/CrossServiceModel"), _ = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemNeeded = null;
e.alertID = null;
return e;
}
e.prototype.execute = function() {
var t, e = this._name.split(":")[0];
if ("meple1402" != a.platfStr && "meple1401" != a.platfStr || "90001" != e) if (this.itemNeeded && g.InventoryDB.getItemQuantity(this.itemNeeded) <= 0) p.default.show(r.getText(this.alertID)); else {
var o = s.GSceneMgr.getCurSceneID(), i = h.RoleBaseInfo.finishTaskObj;
if (1008 == parseInt(o) && c.ActiveModel.getSaveVillageState()) p.default.show(r.getText("1013")); else if (1e3 != parseInt(e) || i.hasOwnProperty("L1000")) 7 == s.GSceneMgr.mode ? y.SchoolSquareModel.quitSchoolSquare(e) : v.CrossServiceModel.checkCrossServer() ? cc.log("Error, now is in wulin! Will force to go back to self server.") : null === (t = s.GSceneMgr.go2Scene(e)) || void 0 === t || t.then(function() {
m.SpecialAdventureModel.reqSpecialAdventure(7, null);
}); else {
i.L1000 = 1;
var n = JSON.stringify(h.RoleBaseInfo.finishTaskObj);
u.LocalStorageMgr.setItem(h.RoleBaseInfo.roleID + "$#&A", n);
f.TaskModel.addSpeciTask();
d.GameSaveModel.leaveTwonUI();
}
}
};
return e;
}(l.EventTrigger);
o.PortalTrigger = _;
cc._RF.pop();
}, {
"../../gameconfigs/AppData": "AppData",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/Alert": "Alert",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../mgrs/LocalStorageMgr": "LocalStorageMgr",
"../../models/ActiveModel": "ActiveModel",
"../../models/CrossServiceModel": "CrossServiceModel",
"../../models/GameSaveModel": "GameSaveModel",
"../../models/InventoryDB": "InventoryDB",
"../../models/SchoolSquareModel": "SchoolSquareModel",
"../../models/SpecialAdventureModel": "SpecialAdventureModel",
"../../models/TaskModel": "TaskModel",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"./EventTrigger": "EventTrigger"
} ],
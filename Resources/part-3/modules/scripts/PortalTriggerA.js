PortalTriggerA: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f82740TTaFFoZycmex2NPdW", "PortalTriggerA");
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
o.PortalTriggerA = void 0;
var r = t("../../mgrs/GSceneMgr"), a = t("./EventTrigger"), s = t("../../models/vos/RoleBaseInfo"), l = t("../../models/RoleOtherInfo"), c = t("../../gui/uicomponents/Alert"), p = t("../../gameconfigs/LangMgr"), h = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.mapID = 0;
e.task = null;
e.activeID = 0;
return e;
}
e.prototype.execute = function() {
var t = this._name.split(":")[0];
if (s.RoleBaseInfo.finishTaskObj.hasOwnProperty(this.task)) {
if (0 != this.activeID && l.RoleOtherInfo.activityList.indexOf(this.activeID) < 0) {
c.default.show(p.getText(1093));
return;
}
r.GSceneMgr.go2Scene(this.mapID);
} else r.GSceneMgr.go2Scene(t);
};
return e;
}(a.EventTrigger);
o.PortalTriggerA = h;
cc._RF.pop();
}, {
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/Alert": "Alert",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"./EventTrigger": "EventTrigger"
} ],
AdvancedTaskItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b90bbXbB2pFqqM9vCbjM7k7", "AdvancedTaskItem");
var i, s = this && this.__extends || (i = function(t, e) {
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
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.AdvancedTaskItem = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/mgrs/BundleMgr"), p = t("../../../../scripts/mgrs/LayerMgr"), l = t("../../../../scripts/gameconfigs/CFMgr"), h = t("../../../../scripts/gameconfigs/LangMgr"), u = t("../../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../../scripts/mgrs/TimeMgr"), g = t("../../../../scripts/gui/uicomponents/Alert"), m = t("../../../model3/AdvancedTaskModel"), f = t("../../../../scripts/models/TaskModel"), y = cc._decorator, v = y.ccclass, _ = y.property, M = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.status = null;
e.des = null;
e.btnHelp = null;
e.helpLabel = null;
e.helpMask = null;
e.completeIcon = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.status = this.getPathByNode("status").getComponent(cc.Label);
this.des = this.getPathByNode("des").getComponent(cc.Label);
this.helpLabel = this.getPathByNode("btnHelp/bg/helpLabel").getComponent(cc.Label);
this.addButtonListen(this.btnHelp, this, this.onClickHelp);
};
e.prototype.refresh = function() {
var t = l.getItem(this.data.id, "AdScet_task");
this.nameLabel.string = h.getText(t.name);
this.des.string = h.getText(t.describe);
this.setStatus();
this.btnHelp.active = 2 != this.data.state;
if (this.btnHelp.active) {
this.setHelpLabel();
this.setHelpMask();
}
this.completeIcon.active = 2 == this.data.state;
};
e.prototype.onClickHelp = function() {
var t = this;
if (m.AdvancedTaskModel.hasOtherDutyTask(this.data.id)) g.default.show(h.getText(6001712)); else if (0 == this.data.state) {
var e = h.getText(6001709).replace(/\[1\]/g, this.data.name);
g.default.show(e, [ {
flag: 0,
name: h.getText("332")
}, {
flag: 1,
name: h.getText("333")
} ], function(e) {
0 == e && m.AdvancedTaskModel.receiveTask(t.data.id);
});
} else if (1 == this.data.state) {
f.TaskModel.clickPageId = 1;
c.default.loadFrom(c.default.prefabs, "comUI/ComBgUI", cc.Prefab).then(function(t) {
var e = cc.instantiate(t);
r.PopUpMgr.addPopUp(e, p.LayerMgr.popUpLayer);
e.addComponent("TaskComBgUI");
});
}
};
e.prototype.setHelpMask = function() {
if (this.data.name == u.RoleBaseInfo.userName) this.helpMask.active = !1; else {
var t = l.getConstByID(497), e = new Date(d.TimeMgr.getSTByDate());
this.helpMask.active = e.getHours() < t;
}
};
e.prototype.setHelpLabel = function() {
1 == this.data.state ? this.helpLabel.string = h.getText(6001707) : 0 == this.data.state && (this.data.name == u.RoleBaseInfo.userName ? this.helpLabel.string = h.getText(6001710) : this.helpLabel.string = h.getText(6001705));
};
e.prototype.setStatus = function() {
if ("" == this.data.name) this.status.string = h.getText(6001718); else if (2 == this.data.state) this.status.string = h.getText(6001704).replace(/\[1\]/g, this.data.doneName); else if (1 == this.data.state) {
this.data.name != u.RoleBaseInfo.userName ? this.status.string = h.getText(6001706) : this.status.string = h.getText(6001703).replace(/\[1\]/g, this.data.name);
this.helpLabel.string = h.getText(6001707);
} else if (0 == this.data.state) if (this.data.name == u.RoleBaseInfo.userName) {
this.status.string = h.getText(6001711);
this.helpLabel.string = h.getText(6001710);
} else {
this.status.string = h.getText(6001703).replace(/\[1\]/g, this.data.name);
this.helpLabel.string = h.getText(6001705);
}
};
n([ _(cc.Node) ], e.prototype, "btnHelp", void 0);
n([ _(cc.Node) ], e.prototype, "helpMask", void 0);
n([ _(cc.Node) ], e.prototype, "completeIcon", void 0);
return n([ v ], e);
}(a.UIComponent);
o.AdvancedTaskItem = M;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/TaskModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../model3/AdvancedTaskModel": "AdvancedTaskModel"
} ],
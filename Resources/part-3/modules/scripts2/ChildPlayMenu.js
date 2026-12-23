ChildPlayMenu: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c12173jilVCRL0fkrRtvjvm", "ChildPlayMenu");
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
o.ChildPlayMenu = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/models/MarryModel"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/net/HttpConst"), d = t("../../../scripts/gui/uicomponents/Alert"), u = t("../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../scripts/models/vos/RoleBaseInfo"), f = t("../../../scripts/net/NetMgr"), m = t("../../../scripts/models/ChildrenModel"), v = cc._decorator.ccclass, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "marrySystem/ChildPlayUI";
e.labele = null;
e.lastTag = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.labele = this.getPathByNode("sprite/TitleText");
for (var e = 0; e < 5; e++) {
var o = this.getPathByNode("sprite/node/toggle" + (e + 1));
this.addButtonListen(o, this, this.onClick, e + 1);
}
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(h.HttpConst.ADD_CHILD_FOSTER, this.onAddChildFoster, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(h.HttpConst.ADD_CHILD_FOSTER, this.onAddChildFoster, this);
};
e.prototype.start = function() {
var t = l.MarryModel.childData;
this.labele.getComponent(cc.Label).string = a.getText(4568).replace(/\[1\]/, t.foster_point);
};
e.prototype.onAddChildFoster = function(t, e) {
if (1 == e.eRet) {
e.hasOwnProperty("foster_point") && (l.MarryModel.childData.foster_point = e.foster_point);
e.hasOwnProperty("playArr") && (l.MarryModel.childData.playArr = e.playArr);
d.default.show(a.getText(4570));
var o = l.MarryModel.childData;
this.labele.getComponent(cc.Label).string = a.getText(4568).replace(/\[1\]/, o.foster_point);
} else 2 == e.eRet || 3 == e.eRet || 4 == e.eRet || cc.log("error");
};
e.prototype.onClick = function(t) {
var e = parseInt(t.node.tag1);
if (5 == e) if (0 == l.MarryModel.childData.foster_point) {
u.PopUpMgr.removePopUp(this.node);
var o = r.getConstByID(202), i = a.getText(4566).replace(/\[1\]/, o);
d.default.show(i, [ {
flag: 0,
name: a.getText("579")
}, {
flag: 1,
name: a.getText("580")
} ], function(t) {
0 == t && f.NetMgr.http.sendReqWithMask(h.HttpConst.RESET_CHILD_FOSTER, {
roleID: g.RoleBaseInfo.roleID
});
});
} else d.default.show(a.getText(4571)); else if (0 == l.MarryModel.childData.foster_point) {
u.PopUpMgr.removePopUp(this.node);
m.ChildrenModel.reqChildPlayGame(e);
} else {
o = a.getText([ 41, 42, 44, 43 ][e - 1]), i = a.getText(4569).replace(/\[1\]/, o);
if (e == this.lastTag) f.NetMgr.http.sendReqWithMask(h.HttpConst.ADD_CHILD_FOSTER, {
type: e
}); else {
this.lastTag = e;
d.default.show(i, [ {
flag: 0,
name: a.getText("579")
}, {
flag: 1,
name: a.getText("580")
} ], function(t) {
0 == t && f.NetMgr.http.sendReqWithMask(h.HttpConst.ADD_CHILD_FOSTER, {
type: e
});
});
}
}
};
return n([ v ], e);
}(p.UIComponent);
o.ChildPlayMenu = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/ChildrenModel": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/net/HttpConst": void 0,
"../../../scripts/net/NetMgr": void 0
} ],
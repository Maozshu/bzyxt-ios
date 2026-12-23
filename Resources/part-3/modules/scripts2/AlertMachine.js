AlertMachine: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "56487PM6TBGLJT0Lt5n1nMW", "AlertMachine");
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
o.AlertMachine = void 0;
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/models/SlotMachModel"), c = t("../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "fuben/TigerMachineAlert";
e.label = null;
e.togBtn = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.label = this.getPathByNode("frame1/label2");
this.togBtn = this.getPathByNode("frame1/Toggle");
this.addButtonListen(this.togBtn, this, this.onToggle);
var e = JSON.parse(cc.sys.localStorage.getItem(c.RoleBaseInfo.roleID + "skipTigerAnim"));
this.togBtn.getComponent(cc.Toggle).isChecked = e;
for (var o = 0; o < 2; o++) {
var i = this.getPathByNode("frame1/button" + (o + 1));
this.addButtonListen(i, this, this.onClick, o);
}
};
e.prototype.start = function() {
this.label.getComponent(cc.Label).string = this.data.content;
};
e.prototype.onToggle = function() {
var t = JSON.parse(cc.sys.localStorage.getItem(c.RoleBaseInfo.roleID + "skipTigerAnim"));
t = !t;
cc.sys.localStorage.setItem(c.RoleBaseInfo.roleID + "skipTigerAnim", JSON.stringify(t));
this.togBtn.getComponent(cc.Toggle).isChecked = t;
};
e.prototype.onClick = function(t) {
var e = t.node.tag1;
if (0 == e) {
a.SlotMachModel.reqInsertCoins(this.data.npcId);
r.PopUpMgr.removePopUp(this.node);
} else if (1 == e) {
this.data.callBack();
r.PopUpMgr.removePopUp(this.node);
}
};
return n([ p ], e);
}(l.UIComponent);
o.AlertMachine = h;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/SlotMachModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],
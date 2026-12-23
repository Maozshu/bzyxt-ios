SearchScrollowRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0e0b2bvjlVIYLE0Sph2nPNk", "SearchScrollowRender");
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
o.SearchScrollowRender = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/models/HomePlantModel"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/utils/EvName"), d = t("../../../scripts/models/RoleOtherInfo"), u = cc._decorator, g = u.ccclass, f = (u.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.boxToggleBtn = null;
e.boxList = [];
e.icon = null;
e.img = null;
e.labels = [];
e.index = 0;
e.maxNum = 0;
e.bgIcon = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 1; e < 5; e++) {
var o = this.getPathByNode("bg/label" + e);
this.labels.push(o);
}
this.icon = this.getPathByNode("bg/icon_steal");
this.icon.active = !1;
this.addButtonListen(this.node, this, this.onClick);
this.bgIcon = this.getPathByNode("bg/bgIcon");
};
e.prototype.start = function() {
this.labels[0].getComponent(cc.Label).string = d.RoleOtherInfo.changeInputWordStr(this.data[1]);
this.labels[1].getComponent(cc.Label).string = a.getText("3260");
var t = r.getItem(this.data[3], "level"), e = t ? a.getText(t.SkillEvaluate) : "";
this.labels[2].getComponent(cc.Label).string = e;
this.labels[3].getComponent(cc.Label).string = this.data[4];
var o = this.data.length;
this.icon.active = this.data[o - 2];
this.bgIcon.active = this.data[o - 1];
};
e.prototype.setIndex = function(t) {
this.index = t;
};
e.prototype.onClick = function() {
p.MessageCenter.dispatch(h.EvName.CHANGE_PLANTHOME_LIST, {
index: this.index,
length: this.data.length
});
c.HomePlantModel.openFriendHome(this.data[0], this.data[6], this.data[4]);
};
return n([ g ], e);
}(l.UIComponent));
o.SearchScrollowRender = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/HomePlantModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],
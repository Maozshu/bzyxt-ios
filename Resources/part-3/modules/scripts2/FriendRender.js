FriendRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8b0c12ZuA9GVZpZmnlMHaXq", "FriendRender");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), l = cc._decorator, p = l.ccclass, h = (l.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.statedata = null;
e.checkMark = null;
e.selectedIcon = null;
e.awayIcon = null;
e.nameLabel = null;
e.friendIcon = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.checkMark = this.getPathByNode("checkmark");
this.selectedIcon = this.getPathByNode("selectedIcon");
this.awayIcon = this.getPathByNode("awayIcon");
this.friendIcon = this.getPathByNode("friendIcon");
this.nameLabel = this.getPathByNode("name");
};
e.prototype.start = function() {};
e.prototype.setData = function(t) {
this.statedata = t;
var e = c.getItem(this.statedata[0], "Friend");
this.setSpriteFrame(this.friendIcon, "ui/friend/P00" + this.statedata[0].toString(), !0);
this.nameLabel.getComponent(cc.Label).string = a.getText(e.name);
this.selectedIcon.active = 1 == this.statedata[1];
this.awayIcon.active = 2 == this.statedata[1];
};
return n([ p ], e);
}(r.UIComponent));
o.default = h;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],
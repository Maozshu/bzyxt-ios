RogueInitIdentity: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "31048fct79OQaTom+QnMo++", "RogueInitIdentity");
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
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/gui/uicomponents/Alert"), l = cc._decorator, h = l.ccclass, u = (l.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.bg = null;
e.mark = null;
e.lockIcon = null;
e.btn = null;
e.warmNode = null;
e.idx = null;
e.callback = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("name");
this.bg = this.getPathByNode("bg");
this.addButtonListen(this.node, this, this.onClickImg);
this.btn = this.getPathByNode("btn");
this.mark = this.getPathByNode("checkmark");
this.warmNode = this.getPathByNode("warm");
};
e.prototype.setData = function(t, e, o) {
this.data = t;
this.callback = e;
this.idx = o;
};
e.prototype.start = function() {
var t = this, e = this.data, o = this.getPathByNode("icon"), i = c.getItem(e.id, "rogue_career"), s = a.getText(i.name);
this.getPathByNode("name/lock").active = 1 == e.s;
this.warmNode.active = 2 == e.s;
var n = i.pic;
if (1 == e.s) {
this.node.active = !1;
this.setSpriteFrame(this.bg, "ui/rogue/careerbg", !0, function() {
t.node.active = !0;
});
} else if (2 == e.s) {
this.node.active = !1;
s = a.getText(6016961);
this.nameLabel.color = cc.color(255, 0, 0);
this.setSpriteFrame(this.bg, "ui/rogue/careerbg_warm", !0, function() {
t.node.active = !0;
});
}
this.mark.active = !1;
n.length > 0 ? this.setSpriteFrame(o, "ui/rogue/" + n) : o.active = !1;
this.nameLabel.getComponent(cc.Label).string = s;
};
e.prototype.unSelect = function() {
this.mark.active = !1;
};
e.prototype.onClickImg = function() {
if (2 != this.data.s) if (1 != this.data.s) {
this.mark.active = !0;
this.callback && this.callback(this.idx, 1);
} else {
var t = c.getItem(this.data.id, "rogue_career");
if (t.unlock.length > 0 && 2 == t.unlock[0]) {
var e = t.unlock[1], o = c.getTable("rogue_talent");
for (var i in o) {
var s = o[i].talent.indexOf(e);
if (s >= 0) {
p.default.show(a.getText(6003641).replace(/\[1\]/, a.getText(o[i].name[s])));
break;
}
}
}
}
};
return n([ h ], e);
}(r.UIComponent));
o.default = u;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],
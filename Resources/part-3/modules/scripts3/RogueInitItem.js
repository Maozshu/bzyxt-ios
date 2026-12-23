RogueInitItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2c9b6ijFA9O4K1bZ5AVb+2o", "RogueInitItem");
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
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = cc._decorator, l = p.ccclass, h = (p.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.desLabel = null;
e.bg = null;
e.callback = null;
e.idx = null;
e.lock = !1;
e.btn = null;
e.btnTitle = null;
e.status = null;
e.statusBg = null;
e.sprBg = null;
e.selected = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("name");
this.desLabel = this.getPathByNode("des");
this.status = this.getPathByNode("status");
this.statusBg = this.getPathByNode("statusBg");
this.bg = this.getPathByNode("bg");
this.sprBg = this.getPathByNode("sprBg");
this.addButtonListen(this.node, this, this.onClickImg);
this.btn = this.getPathByNode("btn");
this.btnTitle = this.getPathByNode("title");
this.btn.active = !1;
this.btnTitle.active = !1;
this.addButtonListen(this.btn, this, this.onSelected);
};
e.prototype.setData = function(t, e, o) {
this.data = t;
this.callback = e;
this.idx = o;
};
e.prototype.start = function() {
var t, e, o = this.data, i = "ui/rogue/";
if (0 == o) {
this.lock = !0;
t = a.getText(1226233);
e = a.getText(1226234);
i += "equip_lock";
} else {
var s = c.getItem(o[1], "rogue_book"), n = c.getItem(o[2], "rogue_book"), r = this.getPathByNode("spr");
i += "book" + s.rare;
t = a.getText(s.name);
var p = c.getItem(o[0], "item").Effect - 4;
e = a.getText(6003359 + p) + "\n" + a.getText(s.description) + "\n" + a.getText(n.description);
this.setSpriteFrame(r, "ui/rogue/skill" + s.type);
}
this.setSpriteFrame(this.bg, i);
this.status.active = !this.lock;
this.statusBg.active = !this.lock;
this.sprBg.active = !this.lock;
this.nameLabel.getComponent(cc.Label).string = t;
this.desLabel.getComponent(cc.Label).string = e;
};
e.prototype.onClickImg = function() {
if (!this.lock) if (this.selected) this.callback && this.callback(this.idx, 2); else {
this.btn.active = !0;
this.btnTitle.active = !0;
this.selected = !0;
this.callback && this.callback(this.idx, 1);
}
};
e.prototype.onSelected = function() {
this.callback && this.callback(this.idx, 2);
};
e.prototype.unSelect = function() {
this.selected = !1;
this.btn.active = !1;
this.btnTitle.active = !1;
};
return n([ l ], e);
}(r.UIComponent));
o.default = h;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],
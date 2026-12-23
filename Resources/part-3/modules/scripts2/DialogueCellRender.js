DialogueCellRender: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "aa0degpcBRJlqiT2M7y9plP", "DialogueCellRender");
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
o.DialogueCellRender = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/mgrs/BundleMgr"), l = cc._decorator, p = l.ccclass, h = (l.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.chatNode = null;
e.person = null;
e.kuang = null;
e.person1 = null;
e.obj = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.chatNode = this.getPathByNode("kuang/chatText");
this.person = this.getPathByNode("person");
this.person1 = this.getPathByNode("person1");
this.kuang = this.getPathByNode("kuang");
};
e.prototype.start = function() {};
e.prototype.setData = function(t) {
var e = this;
this.obj = t;
this.chatNode.getComponent(cc.Label).string = r.getText(this.obj[2]);
if (0 == this.obj[0]) c.default.prefabs.load("home/RoleDressUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
e.person1.addChild(i);
i.setScale(.3, .3);
var s = i.addComponent("RoleDressUI");
s.setDressData({}, 0, 1);
s.changeRoleExpress(e.obj[2]);
e.person1.active = !0;
e.person.active = !1;
}); else {
this.person1.active = !1;
this.setColorSpriteFrame(this.person, "npcs/" + this.obj[1]);
}
};
return n([ p ], e);
}(a.UIComponent));
o.DialogueCellRender = h;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0
} ],
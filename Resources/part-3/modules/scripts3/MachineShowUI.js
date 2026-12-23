MachineShowUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "211fefBo/lKIYOKZqcZj6Xs", "MachineShowUI");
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
o.MachineShowUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../model3/MonopoModel"), l = t("../../../../scripts/mgrs/BundleMgr"), h = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameTxt = null;
e.desTxt = null;
e.iconSpr = null;
e.curIndex = 0;
e.infoTxt = null;
e.prefabMap = {
bd: "monolopBundle",
prefab: "monopoly/MachineShowUI"
};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameTxt = this.getPathByNode("bg/name");
this.desTxt = this.getPathByNode("bg/des");
this.iconSpr = this.getPathByNode("bg/sprite");
this.infoTxt = this.getPathByNode("bg/infoTxt");
};
e.prototype.start = function() {
var t = a.getItem(this.curIndex, "dice_scenery");
this.nameTxt.getComponent(cc.Label).string = c.getText(t.title);
this.desTxt.getComponent(cc.Label).string = c.getText(t.text);
var e = p.MonopoModel.buildData[this.curIndex];
if (e.cellLv > 0) {
var o = a.getItem(e.cellLv, "dicebuilding"), i = c.getText(4977) + "lv " + e.cellLv + "\n";
i += c.getText(4978);
i += c.getText(4979).replace(/\[1\]/, o.capacity);
this.infoTxt.getComponent(cc.Label).string = i;
} else this.infoTxt.getComponent(cc.Label).string = "";
this.setSpriteFrameName(this.iconSpr, "dafuweng/dice_ui", "dice_scenery" + this.curIndex.toString(), null, l.default.monolopBundle);
};
e.prototype.setData = function(t) {
this.curIndex = t;
};
return n([ h ], e);
}(r.UIComponent);
o.MachineShowUI = u;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../model3/MonopoModel": "MonopoModel"
} ],
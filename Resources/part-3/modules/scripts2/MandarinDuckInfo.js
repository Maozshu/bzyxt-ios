MandarinDuckInfo: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2535dbYgg9ItbeMLByPPp6I", "MandarinDuckInfo");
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
o.MandarinDuckInfo = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = cc._decorator.ccclass, l = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "marrySystem/MandarinDuckInfo";
e.lbName = null;
e.lbSkillDes = null;
e.lbDes = null;
e.spHead = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.lbName = this.getPathByNode("frame1/sprite/label");
this.lbSkillDes = this.getPathByNode("frame1/sprite/label1");
this.lbDes = this.getPathByNode("frame1/label2");
this.spHead = this.getPathByNode("frame1/sprite/sprite1");
};
e.prototype.start = function() {
this.setSpriteFrameName(this.spHead, "ui/other/yuanyangpu", "tx_" + this.data.ModelID);
this.lbName.getComponent(cc.Label).string = r.getText(this.data.NpcName);
this.lbSkillDes.getComponent(cc.Label).string = r.getText(this.data.skillLevel);
this.lbDes.getComponent(cc.Label).string = r.getText(this.data.Description) + "\n" + r.getText(this.data.NPC_message);
};
return n([ c ], e);
}(a.UIComponent);
o.MandarinDuckInfo = l;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],
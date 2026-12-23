TrickRewardAlertUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ee88dGa9XhMxKqbyTxJpjQZ", "TrickRewardAlertUI");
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
o.TrickRewardAlertUI = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = cc._decorator, l = p.ccclass, h = (p.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.skillName = null;
e.nameLabel = null;
e.skill = null;
e.des = null;
e.Bg = null;
e.prefabMap = {
bd: "skillGrasp",
prefab: "prefabs/TrickLottery/TrickRewardAlertUI"
};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("Bg/nameLabel").getComponent(cc.RichText);
this.skill = this.getPathByNode("Bg/skill").getComponent(cc.Label);
this.des = this.getPathByNode("Bg/des");
this.Bg = this.getPathByNode("Bg");
};
e.prototype.start = function() {
var t = r.getText(this.data.nameID), e = c.getItem(this.data.Trick_quality, "trick_color").color;
this.nameLabel.string = "<color=#000000>" + t.split("-")[0] + "-</color><color=#" + e + ">" + t.split("-")[1] + "</color>";
this.skill.string = "（" + r.getText(this.skillName.Name) + "）";
var o = r.getText(this.data.Trick_skill_des);
this.setContent(o);
};
e.prototype.setData = function(t, e) {
this.data = t;
this.skillName = e;
};
e.prototype.setContent = function(t) {
var e = this.des.getComponent(cc.Label), o = new cc.Node().addComponent(cc.Label);
o.fontSize = 26;
o.lineHeight = 30;
e.horizontalAlign = cc.Label.HorizontalAlign.LEFT;
e.overflow = cc.Label.Overflow.RESIZE_HEIGHT;
e.string = t;
e._forceUpdateRenderData();
this.Bg.height = 350;
this.des.height = this.des.height + 20;
this.Bg.height += this.des.height;
};
return n([ l ], e);
}(a.UIComponent));
o.TrickRewardAlertUI = h;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],
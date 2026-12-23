GoodEvilHateItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7514107VV9H66M9bDMdGv4V", "GoodEvilHateItem");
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
o.GoodEvilHateItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/models/vos/RoleBaseInfo"), p = t("../../../model3/GoodEvilModel"), l = t("../../../gamescenes3/maputils3/GoodEvilUtil"), h = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), d = t("../../../../scripts/mgrs/SoundMgr"), g = cc._decorator, m = g.ccclass, f = g.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.picNode = null;
e.nameLabel = null;
e.num1 = null;
e.num2 = null;
e.layout = null;
e.star = null;
e.time = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.star.removeFromParent(!1);
this.addButtonListen(this.node, this, this.onClick);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.num1 = this.getPathByNode("num1").getComponent(cc.Label);
this.num2 = this.getPathByNode("num2").getComponent(cc.Label);
this.time = this.getPathByNode("time").getComponent(cc.Label);
this.refresh();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.star.destroy();
};
e.prototype.onClick = function() {
var t = this, e = p.GoodEvilModel.hateTargets[this.data];
p.GoodEvilModel.checkTarget(1, function() {
d.SoundMgr.playEffect("ge_detail");
h.MessageCenter.dispatch(u.EvName.GOOD_EVIL_SHOW_DETAIL, l.GoodEvilUtil.getTargetData(3, t.data));
}, e.ohterInfo.id, 2);
};
e.prototype.refresh = function() {
var t = this.data, e = p.GoodEvilModel.hateTargets[t];
l.GoodEvilUtil.setPlayerFace(this.picNode, e);
var o = e.ohterInfo;
this.nameLabel.string = a.getText(6000530) + o.name;
this.num1.string = a.getText(6000534) + e.prestige.toString();
l.GoodEvilUtil.setLvStars(e.level, this.layout, this.star, this);
this.num2.string = a.getText(6000535) + e.contribution.toString();
var i = a.getText(c.RoleBaseInfo.goodEvilCamp == c.RoleBaseInfo.goodCamp ? 6000540 : 6000539);
i = i.replace(/\[1\]/g, l.GoodEvilUtil.getTimeStr(e.time));
this.time.string = i;
};
n([ f(cc.Node) ], e.prototype, "picNode", void 0);
n([ f(cc.Node) ], e.prototype, "layout", void 0);
n([ f(cc.Node) ], e.prototype, "star", void 0);
return n([ m ], e);
}(r.UIComponent);
o.GoodEvilHateItem = y;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/SoundMgr": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../gamescenes3/maputils3/GoodEvilUtil": "GoodEvilUtil",
"../../../model3/GoodEvilModel": "GoodEvilModel"
} ],
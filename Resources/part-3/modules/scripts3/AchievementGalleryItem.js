AchievementGalleryItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b7ebbpSoTpFCJ+IQTaK7eMC", "AchievementGalleryItem");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../model3/AchievementModel"), l = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameLabel = null;
e.prgLabel = null;
e.desLabel = null;
e.achId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("name").getComponent(cc.Label);
this.prgLabel = this.getPathByNode("progress").getComponent(cc.Label);
this.desLabel = this.getPathByNode("des").getComponent(cc.Label);
};
e.prototype.showItem = function(t) {
this.achId = t;
this.refreshView();
};
e.prototype.refreshView = function() {
var t = a.getItem(this.achId, "achieve_list"), e = p.AchievementModel.checkAchieved(this.achId), o = p.AchievementModel.getPrg(this.achId), i = e ? o : p.AchievementModel.getAcheivementPrg1(this.achId), s = cc.color().fromHEX(e ? "#00740C" : "#000000"), n = cc.color().fromHEX(e ? "#00740C" : "#696767");
this.prgLabel.node.color = n;
this.nameLabel.node.color = s;
this.prgLabel.string = c.getText(3625) + "(" + i + "/" + o + ")";
this.nameLabel.string = c.getText(t.title);
this.desLabel.string = c.getText(t.des);
};
return n([ l ], e);
}(r.UIComponent);
o.default = h;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../model3/AchievementModel": "AchievementModel"
} ],
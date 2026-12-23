AchievementSuitLine: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "851fesSIZlPzppLt8Brc3EF", "AchievementSuitLine");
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
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/mgrs/BundleMgr"), p = t("../../../scripts/mgrs/LayerMgr"), l = t("../../../scripts/gameconfigs/CFMgr"), h = t("../../../scripts/gameconfigs/LangMgr"), u = t("../../model3/AchievementModel"), d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.num = 0;
e.suitId = 0;
e.des = null;
e.bako = null;
e.accBtn = null;
e.btnTitle = null;
e.final = null;
e.animNode = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.btnTitle = this.getPathByNode("acc/title").getComponent(cc.Label);
this.des = this.getPathByNode("des").getComponent(cc.Label);
this.bako = this.getPathByNode("bako");
this.accBtn = this.getPathByNode("acc");
this.final = this.getPathByNode("end");
this.animNode = this.getPathByNode("anim");
this.addButtonListen(this.bako, this, this.onClickBox);
this.addButtonListen(this.accBtn, this, this.onClickAcc);
};
e.prototype.setData = function(t, e) {
this.suitId = t;
this.num = e;
for (var o, i = 0, s = l.getItem(t, "achieve_suit"), n = s.reward.split("|"), r = 0; r < s.achieve.length; r++) u.AchievementModel.checkAchieved(s.achieve[r]) && i++;
for (r = 0; r < n.length; r++) {
var a = n[r].split(",");
a[0] == e && (o = a);
}
var c = u.AchievementModel.suitIds, p = !!c[t] && c[t].includes(this.num), d = i >= parseInt(o[0]), g = s.order[0] >= 0;
this.btnTitle.string = h.getText(p ? 791 : 593);
this.accBtn.active = d && !p;
this.animNode.active = d && !p;
this.des.string = p && !g ? h.getText(6011397) : h.getText(6011657).replace(/\[1\]/, h.getText(s.name)).replace(/\[2\]/, o[0]) + "(" + i + "/" + parseInt(o[0]) + ")";
this.des.node.color = cc.color().fromHEX(!d || p && !g ? "#000000" : "#00740C");
this.bako.active = !p;
this.final.active = p;
p && this.changeSpriteMaterial(this.node, !0);
};
e.prototype.onClickBox = function() {
var t = this;
c.default.prefabs.load("network/achievement/AchievementTakarabako", cc.Prefab, function(e, o) {
var i = cc.instantiate(o), s = i.addComponent("AchievementTakarabako");
r.PopUpMgr.addPopUp(i, p.LayerMgr.popUpLayer, 1, !0);
s.setSuitData(t.suitId, t.num);
});
};
e.prototype.onClickAcc = function() {
u.AchievementModel.reqReceiveAchieveSuitReward(this.suitId, this.num);
};
return n([ d ], e);
}(a.UIComponent);
o.default = g;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../model3/AchievementModel": "AchievementModel"
} ],
BossHurtRankUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ec87cfbQPFDEb07GJ+rFbGe", "BossHurtRankUI");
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
o.BossHurtRankUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/models/CopyFightModel"), l = t("../../../scripts/models/vos/RoleBaseInfo"), p = t("../../../scripts/utils/EvName"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = t("../../../scripts/gameconfigs/CFMgr"), u = t("../../../scripts/gameconfigs/LangMgr"), g = t("../../../scripts/models/RoleOtherInfo"), f = t("../../../scripts/gameconfigs/AppData"), m = cc._decorator, v = m.ccclass, y = m.property, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "fuben/rank";
e.curIndex = 0;
e.tempIndex = 0;
e.btList = [];
e.bossAy = [];
e.selfRandAy = [];
e.listView = null;
e.itemRender = null;
e.oneselfRender = null;
e.btnRender = null;
e.btnView = null;
e.frame1_Bback = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.listView = this.getPathByNode("frame1/scrollview1/view/content");
this.itemRender = this.getPathByNode("frame1/scrollview1/view/content/framecopy");
this.oneselfRender = this.getPathByNode("frame1/frame31");
this.btnView = this.getPathByNode("frame1/scrollview2/view/content");
this.btnRender.removeFromParent(!1);
this.selfRandAy.push(this.getPathByNode("frame1/frame31/label1").getComponent(cc.Label));
this.selfRandAy.push(this.getPathByNode("frame1/frame31/label2").getComponent(cc.Label));
this.selfRandAy.push(this.getPathByNode("frame1/frame31/label3").getComponent(cc.Label));
this.selfRandAy.push(this.getPathByNode("frame1/frame31/label4").getComponent(cc.Label));
this.frame1_Bback = this.getPathByNode("frame1/Bback");
this.addButtonListen(this.frame1_Bback, this, this.onCloseCallBack);
this.itemRender.removeFromParent(!1);
this.btnRender.removeFromParent(!1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemRender.destroy();
this.btnRender.destroy();
};
e.prototype.start = function() {
this.bossAy = d.getCopyBossAyList(c.CopyFightModel.copyType);
for (var t = 0; t < this.bossAy.length; ++t) {
var e = this.bossAy[t], o = cc.instantiate(this.btnRender);
o.name = String(e.NpcID);
cc.find("Label", o).getComponent(cc.Label).string = u.getText(e.NpcName);
this.btnView.addChild(o);
}
this.bossAy.length > 0 && c.CopyFightModel.reqBossHurtRank(this.bossAy[0].NpcID);
};
e.prototype.onCloseCallBack = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onBossRankCallBack = function(t, e) {
var o = e, i = o.dataTop10, s = o.self;
this.listView.removeAllChildren(!0);
for (var n = 100, r = 0; r < i.length; r++) {
var a = cc.instantiate(this.itemRender);
a.active = !0;
this.listView.addChild(a);
a.addComponent("BossRankRender").setData(r + 1, i[r]);
i[r].RoleID == l.RoleBaseInfo.roleID && (n = r + 1);
}
s ? this.showOneSelfRank(n, s) : this.oneselfRender.active = !1;
};
e.prototype.showOneSelfRank = function(t, e) {
this.oneselfRender.active = !0;
var o = this;
this.scheduleOnce(function() {
o.showCurrentOnwRank(t, e);
}, .1);
};
e.prototype.showCurrentOnwRank = function(t, e) {
this.selfRandAy[0].string = t > 10 ? u.getText("1424") : t;
var o = g.RoleOtherInfo.changeInputWordStr(e.RoleName);
this.selfRandAy[1].string = o;
this.selfRandAy[3].string = e.DamageValue.toString() + "(" + e.DamagePercent + "%)";
e.hasOwnProperty("SeniorSchool") && e.SeniorSchool > 0 ? this.selfRandAy[2].string = u.getSchool(e.RoleBangPai) + "|" + u.getSchool(e.SeniorSchool) : this.selfRandAy[2].string = u.getSchool(e.RoleBangPai);
if ("zh" == f.lang) {
o.length > 6 ? this.selfRandAy[1].fontSize = 20 : this.selfRandAy[1].fontSize = 24;
this.selfRandAy[2].string.length > 5 ? this.selfRandAy[2].fontSize = 20 : this.selfRandAy[2].fontSize = 24;
e.DamageValue > 99999 && (this.selfRandAy[3].fontSize = 22);
}
};
e.prototype.onOptionCallBack = function(t) {
c.CopyFightModel.reqBossHurtRank(+t.target.name);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(p.EvName.BOSS_WORLD_RANK_EVENT, this.onBossRankCallBack, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(p.EvName.BOSS_WORLD_RANK_EVENT, this.onBossRankCallBack, this);
};
n([ y(cc.Node) ], e.prototype, "btnRender", void 0);
return n([ v ], e);
}(h.UIComponent);
o.BossHurtRankUI = I;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/CopyFightModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],
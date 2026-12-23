InnBackground: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "31c398DUKhOn4MrSf8x3HR5", "InnBackground");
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
o.InnBackground = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/mgrs/BundleMgr"), l = t("../../../../scripts/mgrs/LayerMgr"), p = t("../../../../scripts/mgrs/TimeMgr"), h = t("../../../../scripts/models/InnManageModel"), d = t("../../../../scripts/models/RumorModel"), u = t("../../../../scripts/utils/EvName"), g = t("../../../../scripts/gui/uicomponents/UIComponent"), f = t("../../../../scripts/gameconfigs/CFMgr"), m = t("../../../../scripts/gameconfigs/LangMgr"), v = t("../../../../scripts/gui/uicomponents/Alert"), y = t("../../../../scripts/models/vos/RoleBaseInfo"), I = t("../../../../scripts/gamescenes/objects/roles/PlayerAvatar"), b = t("../../../../scripts/models/RoleOtherInfo"), C = t("../../../../scripts/models/StoreModel"), _ = cc._decorator, M = _.ccclass, B = (_.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.bgImg = null;
e.fields = {};
e.lastTime = 0;
e.mapData = null;
e.localData = {};
e.player = null;
e.tag = -1;
e.prefabName = "homeSim/InnManage/InnBackground";
e.pScale = .6;
e.route = [ [ cc.v3(70, -360), cc.v3(-300, -100) ], [ cc.v3(320, 320), cc.v3(220, 90) ] ];
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.mapData = {};
this.fields = {};
this.lastTime = p.TimeMgr.getSTimestamp();
this.mapData = h.InnManageModel.getBackgroudData();
var o = cc.view.getVisibleSize(), i = this.getPathByNode("bg"), s = o.height / i.height;
i.setScale(s, s);
for (var n = 0; n < 3; n++) {
var r = this.getPathByNode("bg/field_" + n + "/selectBtn" + n), a = this.getPathByNode("bg/field_" + n + "/ready"), l = this.getPathByNode("bg/field_" + n + "/lock/lockOne"), d = this.getPathByNode("bg/field_" + n + "/lock/lockTwo"), u = this.getPathByNode("bg/field_" + n + "/anim/speed"), g = {
node: this.getPathByNode("bg/field_" + n),
popular: this.getPathByNode("bg/field_" + n + "/popular"),
lock: this.getPathByNode("bg/field_" + n + "/lock"),
coinNode: this.getPathByNode("bg/field_" + n + "/coinNode"),
anim: this.getPathByNode("bg/field_" + n + "/anim"),
ready: a,
lockAr: [],
ingreAct: [],
costLabel: this.getPathByNode("bg/field_" + n + "/coinNode/costLabel"),
time: this.getPathByNode("bg/field_" + n + "/anim/timer").getComponent(cc.Label)
};
g.lockAr.push(l);
g.lockAr.push(d);
this.addButtonListen(r, this, this.onStartProductBtn, n + 1);
this.addButtonListen(u, this, this.onQuickBtn, n + 1);
this.fields[n + 1] = g;
}
var f = this.getPathByNode("back");
this.addButtonListen(f, this, this.onCloseEvent);
var m = c.default.prefabs.get("Player", cc.Prefab);
this.player = cc.instantiate(m);
var v = this.player.addComponent(I.PlayerAvatar);
v.refreshLook(b.RoleOtherInfo.getRoleCoatBaseData(), !0, "walk_F1", function() {
e.scheduleOnce(function() {
v.setAnimation("walk_F1", !0);
});
});
var y = this.route[Math.floor(2 * Math.random())], C = (Math.floor(2 * Math.random()), 
y[0]), _ = y[1];
this.player.setPosition(C);
this.node.getChildByName("bg").addChild(this.player);
v.nonPic.active = !1;
cc.tween(this.player).call(function() {
e.player.setScale(e.pScale, e.pScale);
}).to(10, {
position: _
}).call(function() {
e.player.setScale(-e.pScale, e.pScale);
}).to(10, {
position: C
}).union().repeatForever().start();
};
e.prototype.onStartProductBtn = function(t) {
var e = this, o = t.node.tag1, i = h.InnManageModel.hotVal;
cc.log("选择生产 " + o);
if (this.mapData.hasOwnProperty(parseInt(o)) && 0 == this.mapData[o].state) c.default.prefabs.load("homeSim/InnManage/GetIngredients", cc.Prefab, function(t, i) {
var s = cc.instantiate(i), n = s.addComponent("GetIngredients");
a.PopUpMgr.addPopUp(s, l.LayerMgr.popUpLayer, 1, !0);
n.setData(e.localData[o], o);
}); else if (this.mapData.hasOwnProperty(parseInt(o)) && 2 == this.mapData[o].state) h.InnManageModel.reqEndHarvest(o); else if (this.mapData.hasOwnProperty(parseInt(o)) && 1 == this.mapData[o].state) cc.log("收集中"); else {
var s = f.getItem(o, "productconfig");
if (i >= parseInt(s.unlock_pop)) {
var n = s.unlock_price;
y.RoleBaseInfo.getItemNum(n[0]) >= parseInt(n[1]) ? v.default.show(m.getText("202201238").replace(/\[1\]/, n[1]), [ {
name: m.getText(332),
flag: 0
}, {
name: m.getText(333),
flag: 1
} ], function(t) {
0 == t && h.InnManageModel.reqUnlockField(o);
}, "", !1) : v.default.show(m.getText(202201181));
}
}
};
e.prototype.onCloseEvent = function() {
this.tag >= 0 && h.InnManageModel.clearTextPop(this.tag);
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.setInnDatas = function(t) {
this.mapData = t.productList;
cc.log("进入----1");
var e = f.getTable("productconfig"), o = h.InnManageModel.hotVal;
this.localData = e;
for (var i in e) if (this.mapData.hasOwnProperty(Number(i))) this.showFieldUI(Number(i)); else {
this.fields[i].popular.getComponent(cc.Label).string = m.getText("202201012").replace(/\[1\]/, e[i].unlock_pop);
this.fields[i].costLabel.getComponent(cc.Label).string = e[i].unlock_price[1].toString();
this.fields[i].popular.active = !(o >= parseInt(e[i].unlock_pop));
this.fields[i].coinNode.active = o >= parseInt(e[i].unlock_pop);
this.fields[i].lockAr[0].active = !(o >= parseInt(e[i].unlock_pop));
this.fields[i].lockAr[1].active = o >= parseInt(e[i].unlock_pop);
}
};
e.prototype.updateLock = function() {
var t = f.getTable("productconfig"), e = h.InnManageModel.hotVal;
for (var o in t) if (!this.mapData.hasOwnProperty(Number(o))) {
var i = e >= parseInt(t[o].unlock_pop);
this.fields[o].popular.active = !i;
this.fields[o].coinNode.active = i;
this.fields[o].lockAr[0].active = !i;
this.fields[o].lockAr[1].active = i;
}
};
e.prototype.showFieldUI = function(t) {
this.fields[t].popular.active = !1;
this.fields[t].coinNode.active = !1;
this.fields[t].lock.active = !1;
if (1 == this.mapData[t].state) {
this.fields[t].anim.active = !0;
this.fields[t].ready.active = !1;
} else if (2 == this.mapData[t].state) {
this.fields[t].anim.active = !1;
this.fields[t].ready.active = !0;
cc.tween(this.fields[t].ready).by(.5, {
position: cc.v3(0, 10, 0)
}).by(.5, {
position: cc.v3(0, -10, 0)
}).union().repeatForever().start();
} else this.fields[t].ready.active = !1;
};
e.prototype.update = function() {
var t = .001 * p.TimeMgr.getSTimestamp();
for (var e in this.mapData) if (1 == this.mapData[e].state) {
var o = 3600 * this.mapData[e].productTaskInfo.foodsNumsId - (t - Math.floor(this.mapData[e].productTaskInfo.beginTime)), i = o > 0 ? o : 0;
if (i <= 0) {
this.mapData[e].state = 2;
this.showFieldUI(Number(e));
} else this.fields[e].time.string = d.RumorModel.showSecondTime(i);
}
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(u.EvName.COLLECT_START_EVENT, this.onCollectStart, this);
r.MessageCenter.on(u.EvName.INN_HOT_VAL_CHANGED, this.onHotValChanged, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(u.EvName.COLLECT_START_EVENT, this.onCollectStart, this);
r.MessageCenter.off(u.EvName.INN_HOT_VAL_CHANGED, this.onHotValChanged, this);
};
e.prototype.onHotValChanged = function() {
this.updateLock();
};
e.prototype.onCollectStart = function(t, e) {
var o = e.productData, i = 0;
h.InnManageModel.updateMainMenu();
for (var s in o) {
i = s;
this.mapData[s] = o[s];
this.showFieldUI(Number(s));
}
var n = e.showRewardFood, r = [];
for (var a in n) {
var c = f.getItem(a, "foodconfig"), p = m.getText(c.name) + "+" + n[a];
r.push(p);
}
if (r.length > 0) {
var d = this.fields[i].node.convertToWorldSpaceAR(cc.v2(0, 0));
this.tag = h.InnManageModel.popText(r, l.LayerMgr.topLayer.convertToNodeSpaceAR(d));
}
};
e.prototype.onQuickBtn = function(t) {
var e = t.node.tag1, o = f.getConstByID(344), i = [ 202201009, 202201010, 202201011 ];
if (this.mapData[e].st >= o) v.default.show(m.getText(202201239).replace(/\[1\]/, m.getText(i[e - 1]))); else {
var s = f.getItem(e, "productconfig").speed_price, n = m.getText(7897).replace(/\[1\]/, s) + m.getText(202201235).replace(/\[1\]/, m.getText(i[e - 1])).replace(/\[2\]/, String(this.mapData[e].st)).replace(/\[3\]/, String(o));
v.default.show(n, [ {
name: m.getText(332),
flag: 0
}, {
name: m.getText(333),
flag: 1
} ], function(t) {
0 == t && (y.RoleBaseInfo.gold >= s ? h.InnManageModel.reqQuickHarvest(e) : C.StoreModel.openChargeList());
}, "", !1);
}
};
return n([ M ], e);
}(g.UIComponent));
o.InnBackground = B;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gamescenes/objects/roles/PlayerAvatar": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/InnManageModel": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0
} ],
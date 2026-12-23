InnKitchen: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3b249aJ+OdJT5FocGTKt2uy", "InnKitchen");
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
o.InnKitchen = void 0;
var r = t("../../../../scripts/mgrs/TimeMgr"), a = t("../../../../scripts/models/InnManageModel"), c = t("../../../../scripts/models/RumorModel"), l = t("../../../../scripts/gui/uicomponents/Alert"), p = t("../../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../../scripts/gameconfigs/LangMgr"), d = t("../../../../scripts/mgrs/BundleMgr"), u = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../../scripts/mgrs/LayerMgr"), f = t("../../../../scripts/gameconfigs/CFMgr"), m = t("../../../../scripts/core/events/MessageCenter"), v = t("../../../../scripts/utils/EvName"), y = t("../../../../scripts/models/vos/RoleBaseInfo"), I = t("../../../../scripts/models/StoreModel"), b = cc._decorator, C = b.ccclass, _ = (b.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.tipBtn = null;
e.backBtn = null;
e.kitchenData = {};
e.benches = [];
e.lastTime = 0;
e.config = {};
e.collectIdx = 0;
e.prefabName = "homeSim/InnManage/InnKitchen";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.kitchenData = a.InnManageModel.getKitchenData();
var e = this.getPathByNode("BG/back");
this.addButtonListen(e, this, this.onBackBtn);
this.tipBtn = this.getPathByNode("bg1/info");
this.addButtonListen(this.tipBtn, this, this.onTipBtn);
for (var o = 0; o < 4; o++) {
var i = this.getPathByNode("BG/cook" + (o + 1)), s = i.getChildByName("ProgressBar"), n = {
node: i,
prog: s,
lvLabel: s.getChildByName("level").getChildByName("label"),
expLabel: s.getChildByName("exp"),
collectBtn: i.getChildByName("pop"),
timeLabel: i.getChildByName("countdown"),
coin: i.getChildByName("coin"),
lock: i.getChildByName("lock"),
cookBtn: i.getChildByName("start"),
anim: i.getChildByName("anim"),
unlock: i.getChildByName("unlock"),
unlockBtn: i.getChildByName("unlockBtn"),
label_1: i.getChildByName("first"),
label_2: i.getChildByName("second"),
state: -1
};
this.benches.push(n);
this.addButtonListen(n.timeLabel.getChildByName("quick"), this, this.onAccBtn, o + 1);
this.addButtonListen(n.cookBtn, this, this.onCookBtn, o + 1);
this.addButtonListen(n.unlockBtn, this, this.onUnlockBtn, o + 1);
this.addButtonListen(n.collectBtn, this, this.onCollectBtn, o + 1);
cc.tween(n.collectBtn).by(.5, {
position: cc.v3(0, 10)
}).by(.5, {
position: cc.v3(0, -10)
}).union().repeatForever().start();
}
var c = f.getTable("cookconfig");
for (var l in c) {
var p = c[l];
this.config.hasOwnProperty(p.num) || (this.config[p.num] = []);
this.config[p.num].push(p);
}
this.lastTime = r.TimeMgr.getSTimestamp();
};
e.prototype.addEventListeners = function() {
m.MessageCenter.on(v.EvName.UPDATE_BENCHES_DATA, this.updateBenchesData, this);
m.MessageCenter.on(v.EvName.ON_SELECT_COOK_MANAGE, this.onGotoInnBackground, this);
m.MessageCenter.on(v.EvName.INN_HOT_VAL_CHANGED, this.onHotValChanged, this);
};
e.prototype.removeEventListeners = function() {
m.MessageCenter.off(v.EvName.UPDATE_BENCHES_DATA, this.updateBenchesData, this);
m.MessageCenter.off(v.EvName.ON_SELECT_COOK_MANAGE, this.onGotoInnBackground, this);
m.MessageCenter.off(v.EvName.INN_HOT_VAL_CHANGED, this.onHotValChanged, this);
};
e.prototype.onHotValChanged = function() {
this.updateLock();
};
e.prototype.onGotoInnBackground = function() {
u.PopUpMgr.removePopUp(this.node);
};
e.prototype.updateBenchesData = function(t, e) {
this.data = a.InnManageModel.getKitchenData();
var o = this.getCurBenchConfig(e[0]);
this.unlockBench(e[0], o);
if (e[1] > 0) {
var i = this.benches[e[0] - 1].collectBtn.convertToWorldSpaceAR(cc.v3(0, 0)), s = a.InnManageModel.getPageBtn(2), n = cc.v3();
s && s.convertToWorldSpaceAR(cc.v3(0, 0), n);
var r = new cc.Node(), c = r.addComponent(cc.Sprite), l = f.getItem(e[1], "dishconfig");
c.spriteFrame = a.InnManageModel.getPlistImg(l.picture);
a.InnManageModel.rewardAnim(r, i, n);
if (e[2] > 0) {
var p = h.getText(l.name), d = this.benches[e[0] - 1].node.convertToWorldSpaceAR(cc.v2(0, 0));
a.InnManageModel.popText([ p + "+" + e[2] ], g.LayerMgr.topLayer.convertToNodeSpaceAR(d));
}
}
};
e.prototype.setInnDatas = function(t) {
this.data = t.cookList;
for (var e in this.config) {
var o = this.getCurBenchConfig(Number(e));
this.data.hasOwnProperty(Number(e)) ? this.unlockBench(Number(e), o) : this.lockBench(Number(e), o);
}
};
e.prototype.updateLock = function() {
for (var t in this.config) {
var e = this.getCurBenchConfig(Number(t));
this.data.hasOwnProperty(Number(t)) || this.lockBench(Number(t), e);
}
};
e.prototype.unlockBench = function(t, e) {
var o = this.benches[t - 1];
o.lock.active = !1;
o.unlock.active = !1;
o.unlockBtn.active = !1;
o.coin.active = !1;
o.prog.active = !0;
o.label_1.active = !0;
var i = this.getBetterBenchConfig(t).cookexp - e.cookexp, s = this.data[t].exp - e.cookexp, n = 0 == i ? 1 : s / i, r = 0 == i ? h.getText(202201276) : s + "/" + i;
o.prog.getComponent(cc.ProgressBar).progress = n;
o.expLabel.getComponent(cc.Label).string = r;
this.checkWorking(t, e);
};
e.prototype.lockBench = function(t, e) {
var o = a.InnManageModel.hotVal >= e.unlock_pop, i = this.benches[t - 1];
i.lock.active = !o;
i.prog.active = !1;
i.timeLabel.active = !1;
i.unlock.active = o;
i.unlockBtn.active = o;
i.coin.active = o;
i.label_1.active = !o;
i.label_2.active = !1;
i.anim.getComponent(sp.Skeleton).setAnimation(0, "cook_empty", !0);
o ? i.coin.getComponent(cc.Label).string = e.cost : i.label_1.getComponent(cc.Label).string = h.getText(202201012).replace(/\[1\]/, e.unlock_pop);
};
e.prototype.getCurBenchLv = function(t) {
var e = this.config[t], o = 1;
if (this.data.hasOwnProperty(t)) for (var i = this.data[t].exp, s = 1; s < e.length && i >= e[s].cookexp; s++) o = (e[s].id - 1) % 5 + 1;
return o;
};
e.prototype.getCurBenchConfig = function(t) {
var e = this.config[t], o = e[0];
if (this.data.hasOwnProperty(t)) for (var i = this.data[t].exp, s = 1; s < e.length && i >= e[s].cookexp; s++) o = e[s];
return o;
};
e.prototype.getBetterBenchConfig = function(t) {
var e = this.config[t], o = e[0];
if (this.data.hasOwnProperty(t)) for (var i = this.data[t].exp, s = 1; s < e.length; s++) {
o = e[s];
if (i < e[s].cookexp) break;
}
return o;
};
e.prototype.checkWorking = function(t, e) {
var o = this.benches[t - 1], i = this.data[t].state, s = "", n = "", l = this.data[t].cookTaskInfo, p = f.getItem(l.dishId, "dishconfig");
if (0 == i) {
s = h.getText(202201076);
n = "0/" + e.limit;
} else if (1 == i) {
var d = p.cooktime * l.dishNum * 1e3, u = r.TimeMgr.getSTimestamp() - 1e3 * l.beginTime, g = 0;
if (1 == (i = u < d ? 1 : 2)) {
s = h.getText(202201075).replace(/\[1\]/, h.getText(p.name));
g = d - u;
}
o.timeLabel.getComponent(cc.Label).string = c.RumorModel.showSecondTime(g / 1e3);
}
2 == i && (s = h.getText(7898).replace(/\[1\]/, h.getText(p.name)));
if (o.state != i) {
var m = "cook_";
m += 0 == i || 2 == i ? "empty" : f.getItem(this.data[t].cookTaskInfo.dishId, "dishconfig").type;
o.state = i;
o.anim.getComponent(sp.Skeleton).setAnimation(0, m, !0);
o.label_1.getComponent(cc.Label).string = s;
o.label_2.getComponent(cc.Label).string = n;
o.lvLabel.getComponent(cc.Label).string = String(this.getCurBenchLv(t));
o.label_2.active = 0 == i;
o.cookBtn.active = 0 == i;
o.timeLabel.active = 1 == i;
o.collectBtn.active = 2 == i;
2 == i && (o.collectBtn.getChildByName("dish").getComponent(cc.Sprite).spriteFrame = a.InnManageModel.getPlistImg(p.picture));
}
};
e.prototype.update = function() {
for (var t in this.data) {
var e = this.getCurBenchConfig(parseInt(t));
this.checkWorking(parseInt(t), e);
}
};
e.prototype.onAccBtn = function(t) {
var e = t.node.tag1, o = this.data[e].cookTaskInfo, i = f.getItem(o.dishId, "dishconfig"), s = r.TimeMgr.getSTimestamp() / 1e3, n = o.beginTime + i.cooktime * o.dishNum;
cc.log("now " + s + ", end" + n);
var c = f.getConstByID(320);
l.default.show(h.getText(7897).replace(/\[1\]/, String(c)), [ {
name: h.getText(332),
flag: 0
}, {
name: h.getText(333),
flag: 1
} ], function(t) {
if (0 == t) {
if (y.RoleBaseInfo.gold < c) {
I.StoreModel.openChargeList();
return;
}
a.InnManageModel.reqCookAccelerate(e);
}
});
};
e.prototype.onCookBtn = function(t) {
var e = this, o = t.node.tag1;
d.default.prefabs.load("homeSim/InnManage/InnCookList", cc.Prefab, function(t, i) {
var s = cc.instantiate(i), n = (s.addComponent("InnCookList"), e.getCurBenchConfig(o).limit);
a.InnManageModel.curBenchData = {
idx: parseInt(o),
max: n
};
u.PopUpMgr.addPopUp(s, g.LayerMgr.popUpLayer);
});
};
e.prototype.onBackBtn = function() {
u.PopUpMgr.removePopUp(this.node);
};
e.prototype.onTipBtn = function() {
l.default.show(h.getText(202201204));
};
e.prototype.onUnlockBtn = function(t) {
var e, o = t.node.tag1, i = f.getTable("cookconfig");
for (var s in i) if (i[s].num == o) {
e = i[s];
break;
}
var n = y.RoleBaseInfo.getItemNum(8114);
if (e.cost <= 0) cc.log("烹饪位数据错误，解锁价格为0"); else {
var r = h.getText(202201237).replace(/\[1\]/, e.cost);
l.default.show(r, [ {
name: h.getText(332),
flag: 0
}, {
name: h.getText(333),
flag: 1
} ], function(t) {
0 == t && (n > e.cost ? a.InnManageModel.reqCookUnlock(o) : l.default.show(h.getText(202201181)));
});
}
};
e.prototype.onCollectBtn = function(t) {
var e = t.node.tag1;
this.collectIdx = e;
a.InnManageModel.reqCookReceive(e);
};
return n([ C ], e);
}(p.UIComponent));
o.InnKitchen = _;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/InnManageModel": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0
} ],
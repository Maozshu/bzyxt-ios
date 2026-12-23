AnniversaryMainUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3b9dfD3MPNKGqw3En7wqHww", "AnniversaryMainUI");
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
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/Alert"), c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/mgrs/BundleMgr"), l = t("../../../scripts/gameconfigs/CFMgr"), h = t("../../../scripts/gameconfigs/LangMgr"), u = t("../../../scripts/gameconfigs/AppData"), d = t("../../../scripts/models/StoreModel"), g = t("../../../scripts/models/HalloweenShopModel"), m = t("../../../scripts/models/UserModel"), f = t("../../../scripts/utils/MadUtilsTS"), y = t("../../../scripts/utils/LayerMask"), v = t("../../model3/AnniversaryModel"), _ = t("../../../scripts/models/RoleOtherInfo"), M = t("../../../scripts/core/events/MessageCenter"), C = t("../../../scripts/utils/EvName"), I = t("../../../scripts/mgrs/StoryDialogMgr"), b = t("../../../scripts/gamescenes/objects/components/Runner"), N = t("../../../scripts/mgrs/TimeMgr"), T = t("../../../scripts/models/RumorModel"), R = t("../../../scripts/mgrs/GSceneMgr"), P = t("../../../scripts/mgrs/LocalStorageMgr"), S = t("../../../scripts/models/vos/RoleBaseInfo"), E = cc._decorator.ccclass, L = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.buildings = {};
e.btns = {};
e.prgBox = null;
e.tipBox = null;
e.tLabel = null;
e.exLimit = null;
e.tkLimit = null;
e.avatar = null;
e._moving = !1;
e._pNames = [];
e._curLv = 1;
e._curPNum = 0;
e._toPNum = 0;
e._numMap = {};
e._maxNum = 0;
e.pScale = .7;
e.prefabName = "activeUI/anniversary/AnniversaryMainUI";
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
R.GSceneMgr.hideScene();
var o = P.LocalStorageMgr.getItem("anniNum" + S.RoleBaseInfo.roleID);
o > 0 && (this._curPNum = o);
this.tLabel = this.getPathByNode("menuRoot/timeLabel").getComponent(cc.Label);
this.tipBox = this.getPathByNode("box/tipBox");
this.exLimit = this.getPathByNode("menuRoot/leftBox/btn_4/limit").getComponent(cc.Label);
this.tkLimit = this.getPathByNode("menuRoot/leftBox/btn_3/limit").getComponent(cc.Label);
var i = this.getPathByNode("menuRoot/back"), s = this.getPathByNode("menuRoot/tip");
this.addButtonListen(i, this, this.onClickBack);
this.addButtonListen(s, this, this.onClickTip);
var n = l.getTable("anniversary_pass_award");
for (var r in n) {
this._numMap[n[r].liveness] = parseInt(r);
n[r].liveness > this._maxNum && (this._maxNum = n[r].liveness);
}
for (var a = this.getPathByNode("mapRoot/scrollview/view/content/points").children, c = 0; c < a.length; c++) this._pNames.push(parseInt(a[c].name));
this._pNames.sort(function(t, e) {
return t < e ? -1 : t > e ? 1 : 0;
});
var p = this.getPathByNode("menuRoot/leftBox"), h = this.getPathByNode("menuRoot/rightBox"), d = p.children.concat(h.children), g = v.AnniversaryModel.isVip;
for (c = 0; c < d.length; c++) {
var M = d[c], C = parseInt(M.name.split("_")[1]);
this.btns[C] = M;
if (1 == C) {
var I = g <= 0;
M.active = I;
I && this.setSpriteFrame(M, "anniversary_pass/anniversary_pass_upgrade" + ("en" == u.lang ? "_en" : ""), void 0, void 0, cc.assetManager.getBundle("active"));
}
this.addButtonListen(M, this, this.onClickMenuBtn, C);
}
var b = v.AnniversaryModel.liveness, N = this.getPathByNode("mapRoot/scrollview/view/content/buildings").children;
N.sort(function(t, e) {
var o = parseInt(t.name), i = parseInt(e.name);
return o < i ? 1 : i < o ? -1 : 0;
});
N.forEach(function(t, o) {
t.setSiblingIndex(o);
e.addTipToBuilding(t);
var i = l.getItem(t.name, "anniversary_pass_award"), s = b < i.liveness;
e.buildings[t.name] = t;
e.setSpriteFrameName(t, "anniversary_pass/anniversary", t.name + (s ? "_lock" : ""), null, cc.assetManager.getBundle("active"));
e.addButtonListen(t, e, e.onClickBuilding);
});
this.updateTaskTip();
this.avatar = m.UserModel.getPlayerAvatar();
this.prgBox = this.getPathByNode("box/prgbox");
var T = this.getPathByNode("menuRoot/add");
this.addButtonListen(T, this, this.onClickBuyBtn);
this.prgBox.removeFromParent(!1);
this.avatar.addChild(this.prgBox);
this.prgBox.setPosition(0, -10);
var E = this.getPathByNode("mapRoot/scrollview/view/content"), L = this.avatar.getComponent("PlayerAvatar");
f.MadUtilsTS.changeLayerFor(this.avatar, y.LayerMask.default);
L.refreshLook(_.RoleOtherInfo.getRoleCoatBaseData(), null, void 0, function() {
e.showProgress(!0);
});
E.addChild(this.avatar);
this.avatar.setScale(this.pScale);
this.btns[4] && (this.btns[4].active = !1);
};
e.prototype.update = function() {
var t = N.TimeMgr.getSTimestamp(), e = v.AnniversaryModel.endT;
if (this.tLabel && e > 0) {
var o = e > t ? Math.floor((e - t) / 1e3) : 0, i = T.RumorModel.showSecond2DayTime(o);
this.tLabel.string = h.getText(6007128).replace(/\[1\]/, i);
}
if (this.btns[3] && this.tkLimit) {
var s = v.AnniversaryModel.storeT, n = t > s[0] && t < s[1];
this.btns[3].active = n;
n && (this.tkLimit.string = T.RumorModel.showSecond2DayTime(Math.floor((s[1] - t) / 1e3)));
}
};
e.prototype.addEventListeners = function() {
M.MessageCenter.on(C.EvName.ANN_LIVENESS_CHANGED, this.onLivenessChange, this);
M.MessageCenter.on(C.EvName.ANN_UPGRADE_SUCCESS, this.onAnnUprade, this);
M.MessageCenter.on(C.EvName.ANN_RECEIVE_AWARD, this.onReceiveBuildingRewards, this);
M.MessageCenter.on(C.EvName.ANN_BUILD_CLOSE, this.onBuildingUIClosed, this);
M.MessageCenter.on(C.EvName.ANN_SCORE_RECEIVE_REWARD, this.onTaskFinished, this);
};
e.prototype.removeEventListeners = function() {
M.MessageCenter.off(C.EvName.ANN_LIVENESS_CHANGED, this.onLivenessChange, this);
M.MessageCenter.off(C.EvName.ANN_UPGRADE_SUCCESS, this.onAnnUprade, this);
M.MessageCenter.off(C.EvName.ANN_RECEIVE_AWARD, this.onReceiveBuildingRewards, this);
M.MessageCenter.off(C.EvName.ANN_BUILD_CLOSE, this.onBuildingUIClosed, this);
M.MessageCenter.off(C.EvName.ANN_SCORE_RECEIVE_REWARD, this.onTaskFinished, this);
};
e.prototype.onTaskFinished = function() {
this.updateTaskTip();
};
e.prototype.onBuildingUIClosed = function() {
this._toPNum < this._curPNum && this.moveAvatar();
};
e.prototype.onReceiveBuildingRewards = function(t, e) {
var o = this.buildings[e.id];
this.addTipToBuilding(o);
};
e.prototype.onAnnUprade = function() {
this.btns[1].active = !1;
var t = v.AnniversaryModel.liveness;
for (var e in this.buildings) {
var o = this.buildings[e];
t < l.getItem(o.name, "anniversary_pass_award").liveness || this.addTipToBuilding(o);
}
};
e.prototype.onLivenessChange = function() {
var t = v.AnniversaryModel.liveness;
for (var e in this.buildings) {
var o = this.buildings[e];
t < l.getItem(o.name, "anniversary_pass_award").liveness || this.addTipToBuilding(o);
}
this.showProgress();
};
e.prototype.updateTaskTip = function() {
var t, e = null === (t = this.btns[3]) || void 0 === t ? void 0 : t.getChildByName("tip");
e && (e.active = v.AnniversaryModel.checkTaskTip());
};
e.prototype.showProgress = function(t) {
void 0 === t && (t = !1);
var e, o = v.AnniversaryModel.liveness, i = 1, s = l.getTable("anniversary_pass_award"), n = Object.keys(s);
n.sort(function(t, e) {
return parseInt(t) < parseInt(e) ? -1 : parseInt(t) > parseInt(e) ? 1 : 0;
});
for (var r = 0; r < n.length; r++) {
var a = n[r], c = s[a].liveness;
e = s[a];
if (o < c) break;
i = parseInt(a);
}
if (!t && this._curLv < i) for (r = this._curLv; r <= i; r++) {
var p = this.buildings[r];
this.setSpriteFrameName(p, "anniversary_pass/anniversary", p.name, null, cc.assetManager.getBundle("active"));
}
this._curLv = i;
this.player2Progress();
this.prgBox.getChildByName("label").getComponent(cc.Label).string = o + "/" + e.liveness;
};
e.prototype.player2Progress = function() {
for (var t = 0, e = v.AnniversaryModel.liveness, o = 0; o < this._pNames.length; o++) {
var i = this._pNames[o];
if (e < i) break;
t = i;
}
var s = o >= this._pNames.length - 1, n = t <= this._curPNum;
this._toPNum = this._curPNum;
this._curPNum = t;
if (n) {
this._toPNum = t;
var r = this.avatar.getComponent(b.Runner), a = this.getPathByNode("mapRoot/scrollview/view/content/points/" + t);
this.avatar.setPosition(a.x, a.y);
if (!s) {
var c = this.getPathByNode("mapRoot/scrollview/view/content/points/" + this._pNames[o]);
r.orientTo(c.x, c.y);
}
this.initCamera(a.x, a.y);
} else {
var p = this.getPathByNode("mapRoot/scrollview/view/content/points/" + this._toPNum);
this.avatar.setPosition(p.x, p.y);
this.initCamera(p.x, p.y);
this.moveAvatar();
}
P.LocalStorageMgr.setItem("anniNum" + S.RoleBaseInfo.roleID, t);
};
e.prototype.initCamera = function(t, e) {
var o = cc.view.getVisibleSize(), i = this.getPathByNode("mapRoot/scrollview/view/content"), s = o.width / 2 - t, n = o.height / 2 - e, r = o.height - i.height, a = o.width - i.width;
s > 0 ? s = 0 : s < a && (s = a);
n > 0 ? n = 0 : n < r && (n = r);
i.setPosition(s, n);
};
e.prototype.moveAvatar = function() {
var t = this, e = this.avatar.getComponent(b.Runner), o = this._pNames.indexOf(this._toPNum);
if (o >= this._pNames.length) {
var i = this.getPathByNode("mapRoot/scrollview/view/content/points/" + this._toPNum).getPosition();
e.orientTo(i.x, i.y);
} else {
for (var s = 0, n = [], r = 0, a = 0, c = 0, p = ++o; p < this._pNames.length; p++) {
s = this._pNames[p];
i = this.getPathByNode("mapRoot/scrollview/view/content/points/" + s).getPosition();
n.push(i);
r = i.x;
a = i.y;
if (this._numMap[s] > 0) {
c = this._numMap[s];
break;
}
if (s >= this._curPNum) break;
}
this._toPNum = s;
this.setPageTouchable(!1);
e.headTo(r, a, n).then(function() {
c > 0 ? t.showUI("AnniversaryBuildingUI", c) : t.setPageTouchable(!0);
});
}
};
e.prototype.showUI = function(t, e) {
var o = this;
this.setPageTouchable(!1);
p.default.prefabs.load("activeUI/anniversary/" + t, cc.Prefab, function(i, s) {
o.setPageTouchable(!1, .1);
var n = cc.instantiate(s), a = n.addComponent(t);
r.PopUpMgr.addPopUp(n);
a.setData(e);
});
};
e.prototype.addTipToBuilding = function(t) {
t.destroyAllChildren();
var e = parseInt(t.name), o = l.getItem(e, "anniversary_pass_award");
if ("0" != o.award1) {
var i = cc.instantiate(this.tipBox);
t.addChild(i);
var s = v.AnniversaryModel.isVip > 0, n = v.AnniversaryModel.liveness, r = v.AnniversaryModel.receivedRewards.includes(e), a = v.AnniversaryModel.receivedVipRewards.includes(e), c = n > o.liveness && (!r || s && !a), p = function(t, e, o) {
t.getChildByName(o).active = e;
}, h = i.getChildByName("base"), u = i.getChildByName("up");
p(h, r, "mark");
p(u, a, "mark");
p(i, c, "tip");
}
};
e.prototype.onClickMenuBtn = function(t) {
switch (t.node.tag1) {
case 1:
this.showUI("AnniversaryUpgradeUI", {});
break;

case 2:
g.HalloweenShopModel.reqExchangeItemDatas(16530);
break;

case 3:
this.showUI("AnniversaryTaskUI", {});
break;

case 4:
d.StoreModel.reqStoreList({
type: 11
});
}
};
e.prototype.onClickBuilding = function(t) {
t.node.tag1;
var e = parseInt(t.node.name);
e > 1 && this.showUI("AnniversaryBuildingUI", e);
};
e.prototype.onClickBack = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickTip = function() {
var t = "", e = l.getTable("anniversary_pass_liveness"), o = v.AnniversaryModel.lTaskRates;
for (var i in e) {
var s = o[i] ? o[i] : 0;
4 == e[i].type ? t += h.getText(e[i].name) + "(" + s * e[i].liveness + "/" + l.getConstByID(553) + ")\r\n" : t += h.getText(e[i].name) + "(" + s * e[i].liveness + "/" + e[i].limit + ")\r\n";
}
t += h.getText(6007129);
a.default.show(t);
};
e.prototype.onClickBuyBtn = function() {
v.AnniversaryModel.liveness >= this._maxNum ? a.default.show(h.getText(6016349)) : I.default.addBuyItemUI({}, 29);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
R.GSceneMgr.showScene();
};
return n([ E ], e);
}(c.UIComponent);
o.default = L;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gamescenes/objects/components/Runner": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/LocalStorageMgr": void 0,
"../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/HalloweenShopModel": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/RumorModel": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/LayerMask": void 0,
"../../../scripts/utils/MadUtilsTS": void 0,
"../../model3/AnniversaryModel": "AnniversaryModel"
} ],
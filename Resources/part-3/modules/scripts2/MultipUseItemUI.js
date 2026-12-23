MultipUseItemUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8862bvtbx9EY4Y834OaJJGx", "MultipUseItemUI");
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
o.MultipUseItemUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/utils/EvName"), h = t("../../../scripts/mgrs/TimeMgr"), d = t("../../../scripts/mgrs/StoryDialogMgr"), u = t("../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../scripts/models/TowerModel"), f = t("../../../scripts/models/vos/RoleBaseInfo"), m = t("../../../scripts/models/PackageModel"), v = t("../../../scripts/models/InventoryModel"), y = t("../../../scripts/utils/MadUtilsTS"), I = cc._decorator.ccclass, b = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "itemsUI/MultipUseItemUI";
e.title = null;
e.btn = null;
e.numLabel = null;
e.progressBar = null;
e.progress = null;
e.needTime = 0;
e.isOver = !1;
e.isStop = !1;
e.boxItemRewardObj = {};
e.boxEquipRewardObj = {};
e.boxGemRewardArr = [];
e.costTime = 0;
e.itemsAllNum = 0;
e.useNum = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.title = this.getPathByNode("Label");
this.progressBar = this.getPathByNode("ProgressBar");
this.progress = this.getPathByNode("ProgressBar/Bar");
this.btn = this.getPathByNode("Button");
this.addButtonListen(this.btn, this, this.onCloseUseItem);
this.numLabel = this.getPathByNode("Label2");
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(p.EvName.SAVE_BOX_REWARD_EVENT, this.saveRewardCallBack, this);
l.MessageCenter.on(p.EvName.FINISH_BOX_REWARD_EVENT, this.finishRewardCallBack, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(p.EvName.SAVE_BOX_REWARD_EVENT, this.saveRewardCallBack, this);
l.MessageCenter.off(p.EvName.FINISH_BOX_REWARD_EVENT, this.finishRewardCallBack, this);
};
e.prototype.start = function() {
this.title.getComponent(cc.Label).string = r.getText(this.data.Name);
this.costTime = parseInt(a.getConstByID(114));
this.needTime = h.TimeMgr.getSTimestamp() + this.costTime;
this.itemsAllNum = this.getCurItemNum();
this.useNum = 0 == this.useNum ? this.itemsAllNum : this.useNum;
this.numLabel.getComponent(cc.Label).string = "0/" + this.useNum.toString();
};
e.prototype.setData = function(t, e) {
this.data = t;
this.useNum = e;
};
e.prototype.saveRewardCallBack = function(t, e) {
var o = e.rewardArray, i = {}, s = {};
e.hasOwnProperty("equipObj") && (i = e.equipObj);
e.hasOwnProperty("gemId") && (s = e.gemId);
for (var n in o) this.boxItemRewardObj.hasOwnProperty(n) ? this.boxItemRewardObj[n] += o[n] : this.boxItemRewardObj[n] = o[n];
for (var r in i) if (this.boxEquipRewardObj.hasOwnProperty(r)) this.boxEquipRewardObj[r][1] += i[r][1]; else {
this.boxEquipRewardObj[r] = [];
this.boxEquipRewardObj[r] = i[r];
}
for (var a = 0; a < s.length; a++) this.boxGemRewardArr.push(s[a]);
var c = this.getCurItemNum();
if (this.itemsAllNum - c < this.useNum) {
this.needTime = h.TimeMgr.getSTimestamp() + this.costTime;
var l = this.itemsAllNum - c;
this.numLabel.getComponent(cc.Label).string = l.toString() + "/" + this.useNum.toString();
this.isStop ? this.showEndReward() : this.isOver = !1;
} else this.showEndReward();
};
e.prototype.onCloseUseItem = function() {
this.isStop = !0;
};
e.prototype.showEndReward = function() {
this.needTime = 0;
if (!y.MadUtilsTS.isNullObj(this.boxItemRewardObj) || !y.MadUtilsTS.isNullObj(this.boxEquipRewardObj)) {
d.default.addShowRewardUI1(this.boxItemRewardObj, 0, this.boxEquipRewardObj, {}, null, void 0, this.boxGemRewardArr);
var t = [];
for (var e in this.boxItemRewardObj) t.push({
itemId: parseInt(e),
numbers: parseInt(this.boxItemRewardObj[e])
});
l.MessageCenter.dispatch(p.EvName.REWARD_ITEM, t);
}
u.PopUpMgr.removePopUp(this.node);
};
e.prototype.finishRewardCallBack = function() {
this.showEndReward();
};
e.prototype.getCurItemNum = function() {
var t = this.data.ID;
return a.getItem(t, "lh_temporary") ? g.TowerModel.getTowerItemNum(t) : f.RoleBaseInfo.getItemNum(t);
};
e.prototype.update = function() {
var t = h.TimeMgr.getSTimestamp();
if (0 != this.needTime) {
var e = this.getCurItemNum();
if (this.needTime > t) {
var o = this.progressBar.width;
this.progress.width = (this.itemsAllNum - e) / this.useNum * o;
} else if (!this.isOver) if (this.itemsAllNum - e < this.useNum && !m.PackageModel.judgePackageLimit()) {
this.isOver = !0;
v.InventoryModel.reqBatchUseItem(this.data.ID, 1);
} else this.showEndReward();
}
};
return n([ I ], e);
}(c.UIComponent);
o.MultipUseItemUI = b;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/models/TowerModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/MadUtilsTS": void 0
} ],
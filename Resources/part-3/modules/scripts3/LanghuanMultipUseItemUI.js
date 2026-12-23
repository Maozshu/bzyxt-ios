LanghuanMultipUseItemUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "62b96vqclxDg7cq+FTykC2g", "LanghuanMultipUseItemUI");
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
o.LanghuanMultipUseItemUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/utils/EvName"), h = t("../../../scripts/mgrs/TimeMgr"), u = t("../../../scripts/mgrs/StoryDialogMgr"), d = t("../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../scripts/models/TowerModel"), m = t("../../../scripts/models/vos/RoleBaseInfo"), f = t("../../../scripts/models/PackageModel"), y = t("../../../scripts/models/InventoryModel"), v = t("../../../scripts/utils/MadUtilsTS"), _ = cc._decorator.ccclass, M = function(t) {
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
e.itemData = null;
e.allNum = 0;
e.total = 0;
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
p.MessageCenter.on(l.EvName.SAVE_BOX_REWARD_EVENT, this.saveRewardCallBack, this);
p.MessageCenter.on(l.EvName.FINISH_BOX_REWARD_EVENT, this.finishRewardCallBack, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(l.EvName.SAVE_BOX_REWARD_EVENT, this.saveRewardCallBack, this);
p.MessageCenter.off(l.EvName.FINISH_BOX_REWARD_EVENT, this.finishRewardCallBack, this);
};
e.prototype.start = function() {
this.changItemdata();
};
e.prototype.setData = function(t) {
this.data = t;
for (var e = 0; e < t.length; e++) this.allNum += t[e].numbers;
};
e.prototype.changItemdata = function() {
var t = this.data.pop();
this.itemData = a.getItem(t.itemId, "item");
this.useNum = t.numbers;
this.title.getComponent(cc.Label).string = r.getText(this.itemData.Name);
this.costTime = parseInt(a.getConstByID(114));
this.needTime = h.TimeMgr.getSTimestamp() + this.costTime;
this.itemsAllNum = this.getCurItemNum();
this.numLabel.getComponent(cc.Label).string = "0/" + this.allNum.toString();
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
this.numLabel.getComponent(cc.Label).string = this.total.toString() + "/" + this.allNum.toString();
this.isStop ? this.showEndReward() : this.isOver = !1;
} else if (this.total == this.allNum) this.showEndReward(); else if (this.total < this.allNum) {
this.isOver = !1;
this.changItemdata();
}
};
e.prototype.onCloseUseItem = function() {
this.isStop = !0;
};
e.prototype.showEndReward = function() {
this.needTime = 0;
if (!v.MadUtilsTS.isNullObj(this.boxItemRewardObj) || !v.MadUtilsTS.isNullObj(this.boxEquipRewardObj)) {
u.default.addShowRewardUI1(this.boxItemRewardObj, 0, this.boxEquipRewardObj, {}, null, void 0, this.boxGemRewardArr);
var t = [];
for (var e in this.boxItemRewardObj) t.push({
itemId: parseInt(e),
numbers: parseInt(this.boxItemRewardObj[e])
});
p.MessageCenter.dispatch(l.EvName.REWARD_ITEM, t);
}
d.PopUpMgr.removePopUp(this.node);
};
e.prototype.finishRewardCallBack = function() {
this.showEndReward();
};
e.prototype.getCurItemNum = function() {
var t = this.itemData.ID;
return a.getItem(t, "lh_temporary") ? g.TowerModel.getTowerItemNum(t) : m.RoleBaseInfo.getItemNum(t);
};
e.prototype.update = function() {
var t = h.TimeMgr.getSTimestamp();
if (0 != this.needTime) {
var e = this.getCurItemNum();
if (this.needTime > t) {
var o = this.progressBar.width;
this.progress.width = (this.itemsAllNum - e) / this.useNum * o;
} else if (!this.isOver) if (this.total == this.allNum) this.showEndReward(); else if (this.total < this.allNum) {
if (f.PackageModel.judgePackageLimit()) {
this.isOver = !0;
this.showEndReward();
return;
}
if (this.itemsAllNum - e < this.useNum) {
this.isOver = !0;
this.itemData && y.InventoryModel.reqBatchUseItem(this.itemData.ID, 1);
this.total++;
}
}
}
};
return n([ _ ], e);
}(c.UIComponent);
o.LanghuanMultipUseItemUI = M;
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
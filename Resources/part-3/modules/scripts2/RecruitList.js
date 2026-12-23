RecruitList: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "73c5cutHGlNP6mAKlXu+tx6", "RecruitList");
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
o.RecruitList = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/models/RecruitModel"), p = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/utils/EvName"), d = cc._decorator, u = d.ccclass, g = (d.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/RecruitList";
e.bindName = null;
e.rebates = null;
e.rebatesGoldNum = null;
e.itemList = [];
e.tanhaoList = [];
e.grayList = [];
e.clickBtnLabelList = [];
e.clickBtnList = [];
e.index = [];
e.taskNum = 0;
e.tanhaoTag = 0;
e.goldNum = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.bindName = this.getPathByNode("Bg/playerName");
this.rebates = this.getPathByNode("Bg/rebates");
this.rebatesGoldNum = this.getPathByNode("Bg/rebates/goldNum");
for (var e = 0; e < 5; e++) {
var o = this.getPathByNode("Bg/item" + (e + 1) + "/label"), i = this.getPathByNode("Bg/item" + (e + 1) + "/button");
i.getComponent(cc.Button).interactable = !0;
var s = this.getPathByNode("Bg/item" + (e + 1) + "/button/Background/tanhao"), n = this.getPathByNode("Bg/item" + (e + 1) + "/button/Background/gray");
n.active = !1;
var r = this.getPathByNode("Bg/item" + (e + 1) + "/button/Background/Label");
this.addButtonListen(i, this, this.onClickBtn, e + 1);
this.itemList.push(o);
this.tanhaoList.push(s);
this.grayList.push(n);
this.clickBtnLabelList.push(r);
this.clickBtnList.push(i);
}
};
e.prototype.start = function() {
this.bindName.getComponent(cc.Label).string = this.data[1];
this.goldNum = this.data[3];
0 == this.goldNum && (this.rebates.active = !1);
this.rebatesGoldNum.getComponent(cc.Label).string = this.goldNum;
this.showRoleNew();
this.setCompoleteTask(this.taskNum);
};
e.prototype.showRoleNew = function() {
for (var t in this.data[2]) this.index.push(t);
for (var e = 0; e < 5; e++) {
var o = a.getItem(this.index[e], "recruit");
this.itemList[e].getComponent(cc.Label).string = c.getText(o.describe);
if (0 == this.data[2][this.index[e]]) {
this.grayList[e].active = !0;
this.clickBtnList[e].getComponent(cc.Button).interactable = !1;
this.clickBtnLabelList[e].getComponent(cc.Label).string = c.getText("1435");
} else if (1 == this.data[2][this.index[e]]) {
this.clickBtnList[e].getComponent(cc.Button).interactable = !0;
this.clickBtnLabelList[e].getComponent(cc.Label).string = c.getText("593");
} else if (2 == this.data[2][this.index[e]]) {
this.clickBtnList[e].getComponent(cc.Button).interactable = !1;
this.clickBtnLabelList[e].getComponent(cc.Label).string = c.getText("791");
}
this.setCompoleteTaskNum(e);
this.setTanhao(e);
}
};
e.prototype.addEventListeners = function() {
p.MessageCenter.on(h.EvName.CLEAN_RECRUIT_BIND_ITEMNODE, this.cleanTanhao, this);
};
e.prototype.removeEventListeners = function() {
p.MessageCenter.off(h.EvName.CLEAN_RECRUIT_BIND_ITEMNODE, this.cleanTanhao, this);
};
e.prototype.setCompoleteTask = function(t) {
var e = a.getItem(this.index[4], "recruit");
this.itemList[4].getComponent(cc.Label).string = c.getText(e.describe).replace(/\[1\]/, t) + "/4";
};
e.prototype.setCompoleteTaskNum = function(t) {
this.data[2][this.index[t]] > 0 && (this.taskNum >= 4 ? this.taskNum = 4 : this.taskNum++);
};
e.prototype.setTanhao = function(t) {
1 == this.data[2][this.index[t]] && (this.tanhaoList[t].active = !0);
};
e.prototype.cleanTanhao = function() {
this.tanhaoList[this.tanhaoTag].active = !1;
};
e.prototype.onClickBtn = function(t) {
var e = t.node.tag1;
this.tanhaoTag = e - 1;
l.RecruitModel.requestBindingRecruitAward(this.data[0], this.index[this.tanhaoTag]);
this.clickBtnList[this.tanhaoTag].getComponent(cc.Button).interactable = !1;
this.clickBtnLabelList[this.tanhaoTag].getComponent(cc.Label).string = c.getText("791");
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
l.RecruitModel.requestGetRecuirt(2);
};
return n([ u ], e);
}(r.UIComponent));
o.RecruitList = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RecruitModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],
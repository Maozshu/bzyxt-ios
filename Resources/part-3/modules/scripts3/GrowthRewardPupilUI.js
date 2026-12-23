GrowthRewardPupilUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "57d42Lv/cBFw7VnCQFNvvnj", "GrowthRewardPupilUI");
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
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/models/SchoolModel"), l = t("../../../scripts/mgrs/StoryDialogMgr"), h = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/net/HttpConst"), d = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/qiuxueRewardl";
e.itemcell = null;
e.content = null;
e.layout = null;
e.pageList = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemcell = this.getPathByNode("Bg/ScrollView/itemcell");
this.itemcell.removeFromParent(!1);
this.content = this.getPathByNode("Bg/ScrollView/view/content");
this.layout = this.content.getComponent("UISuperLayout");
var e = new cc.Component.EventHandler();
e.target = this.node;
e.component = "GrowthRewardPupilUI";
e.handler = "onRefreshEvent";
this.layout.refreshItemEvents.push(e);
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(u.HttpConst.PUPIL_REWARD, this.onPupilReward, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.HttpConst.PUPIL_REWARD, this.onPupilReward, this);
};
e.prototype.start = function() {
this.showPupilListUI();
};
e.prototype.showPupilListUI = function() {
this.pageList = [];
for (var t in this.data.returnList) this.pageList.push([ t, this.data.returnList[t] ]);
this.layout.total(this.pageList.length);
};
e.prototype.onRefreshEvent = function(t, e) {
var o = this.pageList[e];
if (o) {
var i = a.getItem(o[0], "school_growth"), s = t.getChildByName("title"), n = a.getItem(i.level, "level");
s.getComponent(cc.Label).string = r.getText(8825).replace(/\[1\]/g, r.getText(n.SkillEvaluate));
t.getChildByName("reward").getComponent(cc.Label).string = r.getText(793) + ": " + r.getText(i.des);
var c = t.getChildByName("got");
c.active = !1;
var p = t.getChildByName("Button");
if (0 == o[1]) p.active = !1; else if (1 == o[1]) {
p.active = !0;
p.getComponentInChildren(cc.Label).string = r.getText(1020);
} else {
p.active = !1;
c.active = !0;
c.getComponent(cc.Label).string = r.getText(1021);
}
this.addButtonListen(p, this, this.onReceiveAward, e);
}
};
e.prototype.onReceiveAward = function(t) {
var e = t.node.tag1, o = this.pageList[e];
o && p.SchoolModel.reqPupilReward({
growthId: o[0]
});
};
e.prototype.onPupilReward = function(t, e) {
if (1 == e.eRet) {
l.default.addShowRewardUI1(e.rewardArray, 0, {});
for (var o = 0; o < this.pageList.length; o++) {
var i = this.pageList[o], s = !1;
for (var n in e.returnInfo) if (i[0] == n) {
i[1] = e.returnInfo[n];
s = !0;
break;
}
if (s) break;
}
this.content.getComponent("UISuperLayout").changetotal(this.pageList.length);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemcell.destroy();
};
return n([ d ], e);
}(c.UIComponent);
o.default = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/net/HttpConst": void 0
} ],
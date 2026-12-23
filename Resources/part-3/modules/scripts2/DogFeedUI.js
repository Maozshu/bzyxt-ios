DogFeedUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "60ca6amalhCOItIhWL6LE6/", "DogFeedUI");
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
o.DogFeedUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/mgrs/StoryDialogMgr"), h = t("../../../scripts/models/HomePlantModel"), d = t("../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../scripts/utils/EvName"), g = t("../../../scripts/gui/uicomponents/Alert"), f = t("../../../scripts/gui/uicomponents/UIComponent"), m = cc._decorator.ccclass, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "cultivationUI/DogFeedUI";
e.nameLabel = null;
e.dog = null;
e.backBtn = null;
e.tispBtn = null;
e.feedBtn = null;
e.label1 = null;
e.label2 = null;
e.progressBar = null;
e.progress = null;
e.totalNum = 0;
e.curNum = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.totalNum = 0;
this.curNum = 0;
this.nameLabel = this.getPathByNode("frame1/label");
this.dog = this.getPathByNode("frame1/sprite");
this.backBtn = this.getPathByNode("frame1/B_Esc");
this.addButtonListen(this.backBtn, this, this.onClick);
this.tispBtn = this.getPathByNode("frame1/B_explain");
this.addButtonListen(this.tispBtn, this, this.onClickTisp);
this.progressBar = this.getPathByNode("frame1/jindu/ProgressBar");
this.progress = this.getPathByNode("frame1/jindu/ProgressBar/bar");
this.label1 = this.getPathByNode("frame1/label1");
this.label2 = this.getPathByNode("frame1/jindu/Label2");
this.feedBtn = this.getPathByNode("frame1/feed");
this.addButtonListen(this.feedBtn, this, this.onBuyClick);
this.getPathByNode("frame1").on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(u.EvName.FEED_DOG_EVENT, this.onSuccessFeedEvent, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(u.EvName.FEED_DOG_EVENT, this.onSuccessFeedEvent, this);
};
e.prototype.start = function() {
this.progress.getComponent(cc.Sprite).fillRange = 0;
this.totalNum = c.getConstByID("128");
this.curNum = h.HomePlantModel.dogData.p;
this.label1.getComponent(cc.Label).string = l.getText(2101508) + ": " + d.RoleBaseInfo.getItemNum(6285);
this.label2.getComponent(cc.Label).string = l.getText(3448) + this.curNum + "/" + this.totalNum;
var t = h.HomePlantModel.dogData, e = t.id + "_dogaction/" + t.id + "_dogaction";
this.setSkeletonData(this.dog, e, "Standby", 1, 0, null, !0, !0, cc.assetManager.getBundle("plants"));
this.progress.getComponent(cc.Sprite).fillRange = this.curNum / this.totalNum;
};
e.prototype.onClick = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickTisp = function() {
g.default.show(l.getText(3450));
};
e.prototype.onBuyClick = function() {
p.default.addBuyItemUI({
itemId: 6285
}, 16);
};
e.prototype.onSuccessFeedEvent = function() {
this.totalNum = c.getConstByID("128");
this.curNum = h.HomePlantModel.dogData.p;
this.label1.getComponent(cc.Label).string = l.getText(2101508) + ": " + d.RoleBaseInfo.getItemNum(6285);
this.label2.getComponent(cc.Label).string = l.getText(3448) + (this.curNum + "/") + this.totalNum;
this.progress.getComponent(cc.Sprite).fillRange = this.curNum / this.totalNum;
if (11194 == h.HomePlantModel.dogData.id) {
a.PopUpMgr.removePopUp(this.node);
r.MessageCenter.dispatch(u.EvName.DOG_FEED_STATE_EVENT, {
id: 11193,
state: 4
});
}
};
return n([ m ], e);
}(f.UIComponent);
o.DogFeedUI = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../scripts/models/HomePlantModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],
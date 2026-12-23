AnniversaryTaskUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0c275gaGF5LSZ/+uhftee+R", "AnniversaryTaskUI");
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
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/gameconfigs/AppData"), l = t("../../model3/AnniversaryModel"), h = t("../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../model3/RogueModel"), d = t("../../../scripts/utils/EvName"), g = t("../../../scripts/core/events/MessageCenter"), m = t("../../../scripts/mgrs/BundleMgr"), f = t("../../../scripts/mgrs/LayerMgr"), y = cc._decorator.ccclass, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemTemplate = null;
e.content = null;
e._lockMap = {};
e._nodeMap = {};
e.prefabName = "activeUI/anniversary/AnniversaryTaskUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemTemplate = this.getPathByNode("scrollview/view/content/item");
this.content = this.getPathByNode("scrollview/view/content");
this.initUnlockMap();
this.addButtonListen(this.node, this, this.onClickEmpty);
this.itemTemplate.removeFromParent(!1);
};
e.prototype.addEventListeners = function() {
g.MessageCenter.on(d.EvName.ANN_SCORE_RECEIVE_REWARD, this.onReceiveReward, this);
};
e.prototype.removeEventListeners = function() {
g.MessageCenter.off(d.EvName.ANN_SCORE_RECEIVE_REWARD, this.onReceiveReward, this);
};
e.prototype.onReceiveReward = function(t, e) {
var o = this._nodeMap[e];
o.getChildByName("des").active = !1;
o.getChildByName("receive").active = !1;
o.getChildByName("complete").active = !0;
};
e.prototype.initUnlockMap = function() {
var t = l.AnniversaryModel.liveness, e = a.getTable("anniversary_pass_award");
for (var o in e) e[o].award3 > 0 && t < e[o].liveness && (this._lockMap[e[o].award3] = o);
};
e.prototype.start = function() {
var t = a.getTable("anniversary_pass_task"), e = Object.keys(t);
e.sort(function(t, e) {
return t > e ? 1 : t < e ? -1 : 0;
});
for (var o = l.AnniversaryModel.taskRates, i = 0; i < e.length; i++) {
var s = parseInt(e[i]), n = t[s], r = o[s] ? o[s] : 0, h = l.AnniversaryModel.getTaskValue(s), u = this._lockMap.hasOwnProperty(s) ? this._lockMap[s] : 0, d = 6 == n.type ? r >= 4 : r >= h, g = l.AnniversaryModel.checkTaskReceived(s), m = u <= 0 && !g && (6 == n.type || d), f = cc.instantiate(this.itemTemplate), y = f.getChildByName("des"), v = f.getChildByName("receive"), _ = f.getChildByName("Item").getChildByName("Icon"), M = f.getChildByName("complete"), C = n.score;
this._nodeMap[s] = f;
this.content.addChild(f);
y.active = !m && !g;
if (y.active) {
var I = void 0;
if (u <= 0) I = r + "/" + h; else {
var b = a.getItem(this._lockMap[s], "anniversary_pass_award");
I = c.getText(6007137).replace(/\[1\]/, c.getText(b.name));
}
y.getComponent(cc.Label).string = I;
}
v.active = m;
v.active && (v.getChildByName("title").getComponent(cc.Label).string = c.getText(d ? 6003084 : 6371));
this.addButtonListen(v, this, this.onClickReceive, s);
this.setSpriteFrame(M, "ui/menpai/complete" + ("en" == p.lang ? "_en" : ""), g);
f.getChildByName("name").getComponent(cc.Label).string = c.getText(n.des);
if (C && C.length > 1) {
this.setItemSprite(_, C[0]);
this.addButtonListen(_, this, this.onClickIcon, C[0]);
f.getChildByName("Item").getChildByName("Amount").getComponent(cc.Label).string = "X" + C[1];
}
}
};
e.prototype.onClickReceive = function(t) {
var e = t.node.tag1, o = a.getItem(e, "anniversary_pass_task"), i = l.AnniversaryModel.taskRates[e] ? l.AnniversaryModel.taskRates[e] : 0;
(6 == o.type ? i >= 4 : i >= o.value) ? l.AnniversaryModel.reqFinishTask(e) : 6 == o.type && (i > 0 ? u.RogueModel.historyEnter() : l.AnniversaryModel.reqStartAnnRogue());
};
e.prototype.onClickEmpty = function() {
h.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickIcon = function(t) {
var e = t.node.tag1;
if (e > 0) {
var o = a.getItem(e, "item");
m.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(e, i) {
var s = cc.instantiate(i);
s.getComponent("CheckItem").showDetail(o, t.getComponent(cc.Sprite).spriteFrame);
h.PopUpMgr.addPopUp(s, f.LayerMgr.topLayer, 1, !0);
});
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
};
return n([ y ], e);
}(r.UIComponent);
o.default = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/AnniversaryModel": "AnniversaryModel",
"../../model3/RogueModel": "RogueModel"
} ],
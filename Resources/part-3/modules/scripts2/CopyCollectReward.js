CopyCollectReward: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "16c1fn3vbxOzasHixnrXOcp", "CopyCollectReward");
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
o.CopyCollectReward = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/CopyCollectModel"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/core/events/MessageCenter"), d = t("../../../scripts/utils/EvName"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.maxTime = 0;
e.countNum = 0;
e.idx = 0;
e.id = 0;
e.collet = 0;
e.isState = !1;
e.itemText = null;
e.loadBar = null;
e.rollText = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.maxTime = 0;
this.countNum = 0;
this.idx = 0;
this.id = 0;
this.collet = 0;
this.isState = !1;
this.itemText = this.getPathByNode("moneyback/label").getComponent(cc.Label);
this.loadBar = this.getPathByNode("moneyback/progressBar").getComponent(cc.ProgressBar);
var e = this.getPathByNode("moneyback/team_dice");
this.addButtonListen(e, this, this.onStartRoll);
var o = this.getPathByNode("moneyback/button_b_2");
this.addButtonListen(o, this, this.onQuitCallBack);
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(d.EvName.CHANGE_ROLL_EVENT, this.onChangeRollEvent, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(d.EvName.CHANGE_ROLL_EVENT, this.onChangeRollEvent, this);
};
e.prototype.onChangeRollEvent = function(t, e) {
if (e == this.collet) {
this.isState = !0;
this.removeEventListeners();
this.node.removeFromParent(!1);
} else for (var o = cc.view.getVisibleSize(), i = 50 * a.CopyCollectModel.rewardNodeAy.length, s = 0; s < a.CopyCollectModel.rewardNodeAy.length; s++) a.CopyCollectModel.rewardNodeAy[s] == this.collet && this.node.setPosition(o.width / 2 - this.node.width / 2, i - 100 * s);
};
e.prototype.setData = function(t, e, o) {
this.idx = t;
this.id = e;
this.collet = o;
this.maxTime = 15;
var i = c.getItem(e, "item");
this.itemText.string = l.getText(i.Name);
};
e.prototype.update = function(t) {
if (!this.isState) {
var e = this.maxTime;
this.countNum += t;
if (this.countNum <= e) this.loadBar.progress = this.countNum / e; else {
this.isState = !0;
this.loadBar.progress = 1;
a.CopyCollectModel.reqRollReward(this.idx, !0, this.collet);
}
}
};
e.prototype.onQuitCallBack = function() {
a.CopyCollectModel.reqRollReward(this.idx, !0, this.collet);
};
e.prototype.onStartRoll = function() {
a.CopyCollectModel.reqRollReward(this.idx, !1, this.collet);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
p.default.prefabs.get("fuben/roll", cc.Prefab).decRef();
};
return n([ u ], e);
}(r.UIComponent);
o.CopyCollectReward = g;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/CopyCollectModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],
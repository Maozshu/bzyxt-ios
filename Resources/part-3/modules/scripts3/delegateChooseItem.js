delegateChooseItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6f8b4W9YyZMa6QaFmUb3er+", "delegateChooseItem");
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
o.delegateChooseItem = void 0;
var r = t("../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/utils/EvName"), u = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/mgrs/TimeMgr"), g = cc._decorator, m = g.ccclass, f = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "comUI/tanchuang/ChooseItemYuanbaoUI";
e.itemType = 0;
e.itemId = 0;
e.itemNum = 1;
e.onePrice = 0;
e.btnLabel = null;
e.maxNum = 0;
e.dueTime = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemType = 0;
this.itemId = 0;
this.itemNum = 1;
this.setBatchUsedUI(!0);
};
e.prototype.start = function() {
var t = this;
this.tenBtn.active = !1;
this.howMuch.active = !0;
this.btn.active = !1;
var e = d.TimeMgr.getSTimestamp();
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
var o = this.checkText();
this.titleLabel.getComponent(cc.Label).string = a.getText(o);
cc.assetManager.getBundle("store").load("yuanbao", cc.SpriteFrame, function(e, o) {
t.goldSp.getComponent(cc.Sprite).spriteFrame = o;
});
this.moneyLabel.getComponent(cc.Label).string = a.getText("6000374");
this.onePrice = c.getItem(this.data[1], "AutoDailyTask").cost;
this.totalLabel.getComponent(cc.Label).string = (this.itemNum * this.onePrice).toString();
this.btnLabel = this.getPathByNode("Bg/HowMuch/Button/Background/Label");
this.btnLabel.getComponent(cc.Label).string = a.getText("6000338");
if (this.dueTime && this.dueTime > e) {
this.totalLabel.active = !1;
this.moneyLabel.active = !1;
this.goldSp.active = !1;
}
};
e.prototype.setData = function(t, e, o) {
this.data = t;
this.maxNum = e;
this.dueTime = o;
};
e.prototype.onChangeNumEvent = function(t) {
if (1 == t.node.tag1) {
if (1 != this.itemNum) {
this.itemNum--;
if (this.itemNum <= this.maxNum) {
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
this.totalLabel.getComponent(cc.Label).string = (this.itemNum * this.onePrice).toString();
} else this.itemNum++;
}
} else if (10 == this.itemNum) u.default.show(a.getText("6000388")); else {
this.itemNum++;
if (this.itemNum <= this.maxNum) {
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
this.totalLabel.getComponent(cc.Label).string = (this.itemNum * this.onePrice).toString();
} else {
this.itemNum--;
u.default.show(a.getText("6000388"));
}
}
};
e.prototype.setIsGoldSprite = function() {};
e.prototype.setChipIcon = function() {};
e.prototype.onBuyClick = function() {
if (this.itemNum > this.maxNum) {
u.default.show(a.getText("6000388"));
p.PopUpMgr.removePopUp(this.node);
} else {
l.MessageCenter.dispatch(h.EvName.DELEGATE_ADD_TASK, {
data: this.data,
itemNum: this.itemNum
});
p.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.checkText = function() {
return 3 == this.data[0] ? "6016248" : 1 != this.data[0] ? "6000325" : 1 == this.data[1] ? "6000326" : 2 == this.data[1] ? "6000328" : 3 == this.data[1] ? "6000327" : void 0;
};
return n([ m ], e);
}(r.ChooseItemUI));
o.delegateChooseItem = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],
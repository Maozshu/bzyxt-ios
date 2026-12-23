UpgradeLayerUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7f23cFP4fNP7pTucyOIcCBK", "UpgradeLayerUI");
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
o.UpgradeLayerUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/utils/EvName"), h = t("../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../scripts/gui/uicomponents/Alert"), u = t("../../../scripts/models/WashModel"), g = t("../../../scripts/core/ui/mgrs/PopUpMgr"), f = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/PharmacyReformUI";
e.selectTag = 0;
e.btAy = [];
e.bloodData = {};
e.curType = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.selectTag = -1;
for (var e = 0; e < 4; e++) {
var o = this.getPathByNode("sprite/toggleContainer/toggle" + (e + 1));
this.addButtonListen(o, this, this.onClickSelect, e + 1);
this.btAy.push(o);
}
var i = this.getPathByNode("sprite/button");
this.addButtonListen(i, this, this.onTipCallBack);
var s = this.getPathByNode("sprite/button1");
this.addButtonListen(s, this, this.onSelectUpgrade);
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(p.EvName.CHANGE_BLOOD_SUCCESS, this.onChangeBloodSuccess, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(p.EvName.CHANGE_BLOOD_SUCCESS, this.onChangeBloodSuccess, this);
};
e.prototype.start = function() {};
e.prototype.onClickSelect = function(t) {
var e = t.node.tag1;
t.getComponent(cc.Toggle).isChecked || (t.getComponent(cc.Toggle).isChecked = !0);
e != this.selectTag && (this.selectTag = e);
};
e.prototype.setBuyType = function(t) {
this.curType = t;
this.bloodData = r.getTable("blood");
for (var e = 0; e < this.btAy.length; e++) {
this.btAy[e].getChildByName("label").getComponent(cc.Label).string = a.getText(this.bloodData[e + 1].name);
this.btAy[e].getChildByName("label1").getComponent(cc.Label).string = this.curType > 0 ? this.bloodData[e + 1].price2 : this.bloodData[e + 1].price;
}
};
e.prototype.onSelectUpgrade = function() {
this.selectTag <= 0 || (h.RoleBaseInfo.armStrong + h.RoleBaseInfo.shenFa + h.RoleBaseInfo.bone + h.RoleBaseInfo.understanding >= 90 ? d.default.show(a.getText(1064)) : u.WashModel.buyUpgrade(this.bloodData[this.selectTag], this.curType));
};
e.prototype.onTipCallBack = function() {
d.default.show(a.getText(1058));
};
e.prototype.onChangeBloodSuccess = function() {
g.PopUpMgr.removePopUp(this.node);
};
return n([ f ], e);
}(c.UIComponent);
o.UpgradeLayerUI = m;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/WashModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],
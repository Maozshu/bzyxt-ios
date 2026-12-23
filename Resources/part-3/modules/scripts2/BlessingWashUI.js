BlessingWashUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3b697MFUZ5LwbLnhzAWrFe3", "BlessingWashUI");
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
o.BlessingWashUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/models/InventoryModel"), l = t("../../../scripts/utils/EqUtils"), p = t("../../../scripts/utils/EvName"), h = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/gui/uicomponents/UIComponent"), u = t("../../../scripts/gameconfigs/LangMgr"), g = cc._decorator, f = g.ccclass, m = g.property, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.itemTemplate = null;
e.prefabName = "comUI/tanchuang/BlessingWashUI";
e.curIndex = -1;
e.itemId = 0;
e.otherAttList = null;
e.lockAtt = null;
return e;
}
e.prototype.start = function() {
var t = c.InventoryModel.equipmentDic, e = l.EqUtils.equipChangeNormalEq(this.itemId, t[this.itemId]);
this.otherAttList = l.EqUtils.getEquipOtherRandAtt(e, this.lockAtt);
for (var o = 0; o < this.otherAttList.length; o++) {
var i = cc.instantiate(this.itemTemplate);
i.active = !0;
i.getChildByName("Label").getComponent(cc.Label).string = u.getText(this.otherAttList[o].nameId);
i.getComponent(cc.Toggle).checkEvents[0].customEventData = String(o);
this.content.addChild(i);
}
};
e.prototype.setData = function(t, e) {
this.itemId = t;
this.lockAtt = e;
};
e.prototype.onSelected = function(t, e) {
t.target.getComponent(cc.Toggle);
this.curIndex = parseInt(e);
};
e.prototype.onTapCallBack = function() {
if (this.curIndex > -1) {
var t = this.otherAttList[this.curIndex].id;
r.MessageCenter.dispatch(p.EvName.SPECAIL_ATT_WASH_EVENT, t);
a.PopUpMgr.removePopUp(this.node);
} else h.default.show(u.getText("1263"));
};
e.prototype.onBackBtn = function() {
a.PopUpMgr.removePopUp(this.node);
};
n([ m(cc.Node) ], e.prototype, "content", void 0);
n([ m(cc.Node) ], e.prototype, "itemTemplate", void 0);
return n([ f ], e);
}(d.UIComponent);
o.BlessingWashUI = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0
} ],
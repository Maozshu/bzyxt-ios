CrystalInlaySelectUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "80630wVXd1Hn7Z9bZ2eOM15", "CrystalInlaySelectUI");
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
o.CrystalInlaySelectUI = void 0;
var r = t("../../../../../scripts/core/events/MessageCenter"), a = t("../../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../../scripts/gui/uicomponents/Alert"), p = t("../../../../../scripts/models/InhertEquipModel"), l = t("../../../../../scripts/utils/EvName"), h = t("../../../../../scripts2/ui/equipInhertSys/SelectEquipList"), u = t("../../../../../scripts/gameconfigs/LangMgr"), d = t("../../../../model3/DemonModel"), g = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.getPathByNode("Bg/label").getComponent(cc.Label).string = u.getText(6013558);
};
e.prototype.onTapSelectEvent = function() {
if (this.currentIndex >= 0) {
p.InhertEquipModel.setSelectEquipsData(this.equipTypeList[this.currentIndex]);
var t = this.equipTypeList[this.currentIndex];
r.MessageCenter.dispatch(l.EvName.SELECT_EQUIP_EVENT, t);
a.PopUpMgr.removePopUp(this.node);
} else c.default.show(u.getText(6013558));
};
e.prototype.getInhertEquips = function() {
this.equipList = d.DemonModel.getDemonEquipsData();
this.divisionEquip(this.selectIndex);
};
return n([ g ], e);
}(h.SelectEquipList);
o.CrystalInlaySelectUI = m;
cc._RF.pop();
}, {
"../../../../../scripts/core/events/MessageCenter": void 0,
"../../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../../scripts/models/InhertEquipModel": void 0,
"../../../../../scripts/utils/EvName": void 0,
"../../../../../scripts2/ui/equipInhertSys/SelectEquipList": void 0,
"../../../../model3/DemonModel": "DemonModel"
} ],
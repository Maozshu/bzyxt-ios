TipSettingUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a5eaa3n2GpFIYWAKQ+gvrAx", "TipSettingUI");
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
o.TipSettingUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/models/InventoryModel"), h = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/utils/EvName"), d = cc._decorator, g = d.ccclass, m = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.content = null;
e.item = null;
e.btnSave = null;
e.btnCancel = null;
e.tipSetting = [];
e.allToggle = null;
e.itemToggles = [];
e.allLabel = null;
e.leftIndex = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent();
this.tipSetting = l.InventoryModel.getTipSettingChecks();
this.addButtonListen(this.btnSave, this, this.onClickSave);
this.addButtonListen(this.btnCancel, this, this.onClickCancel);
this.show(1);
};
e.prototype.onClickSave = function() {
this.setChecks();
h.MessageCenter.dispatch(u.EvName.TIP_SETTING_UPDATE);
p.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickCancel = function() {
p.PopUpMgr.removePopUp(this.node);
};
e.prototype.onLeftCheckCall = function(t) {
this.show(parseInt(t.checkEvents[0].customEventData));
};
e.prototype.setChecks = function() {
cc.sys.localStorage.setItem("TipSetting", JSON.stringify(this.tipSetting));
};
e.prototype.getCheck = function(t) {
return !(!this.tipSetting[this.leftIndex] || null == this.tipSetting[this.leftIndex][t]) && this.tipSetting[this.leftIndex][t];
};
e.prototype.setCheck = function(t, e) {
this.tipSetting[this.leftIndex] || (this.tipSetting[this.leftIndex] = []);
this.tipSetting[this.leftIndex][t] = e;
};
e.prototype.saveTemp = function() {
var t = this;
this.setCheck(0, this.allToggle.isChecked);
this.itemToggles.forEach(function(e) {
var o = parseInt(e.checkEvents[0].customEventData);
t.setCheck(o, e.isChecked);
});
};
e.prototype.onAllCheckCall = function(t) {
if (1 == t.isChecked) {
this.itemToggles.forEach(function(t) {
t.isChecked = !0;
});
this.allLabel.string = a.getText(9163);
} else {
this.itemToggles.forEach(function(t) {
t.isChecked = !1;
});
this.allLabel.string = a.getText(9162);
}
this.saveTemp();
};
e.prototype.onItemCheckCall = function(t) {
if (1 == t.isChecked) {
var e = !0;
this.itemToggles.forEach(function(t) {
0 == t.isChecked && (e = !1);
});
if (e) {
this.allToggle.isChecked = !0;
this.allLabel.string = a.getText(9163);
}
} else {
this.allToggle.isChecked = !1;
this.allLabel.string = a.getText(9162);
}
this.saveTemp();
};
e.prototype.show = function(t) {
this.leftIndex = t - 1;
var e = [ 9162 ];
2 == t ? e = e.concat([ 68, 63, 62, 64, 65, 66, 67 ]) : 1 != t && 3 != t && 4 != t || (e = e.concat(c.getItem(t, "effectcategory").name));
this.content.removeAllChildren();
this.itemToggles = [];
for (var o = 0; o < e.length; o++) {
var i = cc.instantiate(this.item);
i.getChildByName("label").getComponent(cc.Label).string = a.getText(e[o]);
this.content.addChild(i);
var s = i.getChildByName("toggle").getComponent(cc.Toggle);
s.checkEvents[0].customEventData = o.toString();
s.isChecked = this.getCheck(o);
if (0 == o) {
i.getChildByName("toggle").on("toggle", this.onAllCheckCall, this);
this.allLabel = i.getChildByName("label").getComponent(cc.Label);
this.allToggle = s;
} else {
i.getChildByName("toggle").on("toggle", this.onItemCheckCall, this);
this.itemToggles.push(s);
}
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ m(cc.Node) ], e.prototype, "content", void 0);
n([ m(cc.Node) ], e.prototype, "item", void 0);
n([ m(cc.Node) ], e.prototype, "btnSave", void 0);
n([ m(cc.Node) ], e.prototype, "btnCancel", void 0);
return n([ g ], e);
}(r.UIComponent);
o.TipSettingUI = f;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],
SpecialNpcUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a8c6fF6ENtEWZDumN2McBxe", "SpecialNpcUI");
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
}, r = this && this.__read || function(t, e) {
var o = "function" == typeof Symbol && t[Symbol.iterator];
if (!o) return t;
var i, s, n = o.call(t), r = [];
try {
for (;(void 0 === e || e-- > 0) && !(i = n.next()).done; ) r.push(i.value);
} catch (t) {
s = {
error: t
};
} finally {
try {
i && !i.done && (o = n.return) && o.call(n);
} finally {
if (s) throw s.error;
}
}
return r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SpecialNpcUI = void 0;
var a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/mgrs/GSceneMgr"), h = t("../../../scripts/models/MarryModel"), d = t("../../../scripts/gui/uicomponents/Alert"), u = t("../../../scripts/gui/uicomponents/UIComponent"), g = t("../../../scripts/core/events/MessageCenter"), f = t("../../../scripts/utils/EvName"), m = t("../../../scripts/mgrs/BundleMgr"), v = t("../../../scripts/models/IceBedModel"), y = t("../../../scripts/mgrs/LayerMgr"), I = cc._decorator, b = I.ccclass, C = (I.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "checkNpc/ConvstnBoard";
e.objectData = {};
e.typeId = 0;
e.btnArray = [];
e.arrayBtn = [];
e.threeNode = null;
e.fourNode = null;
e.sprite_button = null;
e.sprite_spriteHat = null;
e.sprite_Node123_layout1 = null;
e.sprite_Node123_layout2 = null;
e.sprite_Node123_layout3 = null;
e.sprite_label_handSprite = null;
e.sprite_label = null;
e.sprite_bgsprite_1_desLabel = null;
e.checkBtn = null;
return e;
}
e.prototype.initBaseData = function() {
this.btnArray = [ 57, 88, 1194 ];
};
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.checkBtn = this.getPathByNode("checkBtn");
this.sprite_bgsprite_1_desLabel = this.getPathByNode("sprite/bgsprite_1/desLabel");
this.sprite_label = this.getPathByNode("sprite/label");
this.threeNode = this.getPathByNode("sprite/Node123");
this.fourNode = this.getPathByNode("sprite/Node1234");
this.sprite_button = this.getPathByNode("sprite/button");
this.sprite_spriteHat = this.getPathByNode("sprite/spriteHat");
this.sprite_Node123_layout1 = this.getPathByNode("sprite/Node123/layout1");
this.sprite_Node123_layout2 = this.getPathByNode("sprite/Node123/layout2");
this.sprite_Node123_layout3 = this.getPathByNode("sprite/Node123/layout3");
this.sprite_label_handSprite = this.getPathByNode("sprite/label/handSprite");
this.addButtonListen(this.sprite_button, this, this.onClickEvent);
this.addButtonListen(this.sprite_spriteHat, this, this.onHatClickEvent);
this.sprite_spriteHat.active = !1;
this.arrayBtn.push(this.sprite_Node123_layout1);
this.arrayBtn.push(this.sprite_Node123_layout2);
this.arrayBtn.push(this.sprite_Node123_layout3);
this.sprite_label_handSprite.active = !1;
this.threeNode.active = !0;
};
e.prototype.onHatClickEvent = function() {};
e.prototype.addEventListeners = function() {
g.MessageCenter.on(f.EvName.CHECK_NPC_BTN_TYPE, this.selectCheckBtnCall, this);
g.MessageCenter.on(f.EvName.CHECK_NPC_CLOSE_EVENT, this.closeCallBack, this);
};
e.prototype.removeEventListeners = function() {
g.MessageCenter.off(f.EvName.CHECK_NPC_BTN_TYPE, this.selectCheckBtnCall, this);
g.MessageCenter.off(f.EvName.CHECK_NPC_CLOSE_EVENT, this.closeCallBack, this);
};
e.prototype.start = function() {
this.addButtonListen(this.sprite_button, this, this.onClickEvent);
this.sprite_label.getComponent(cc.Label).string = l.getText(this.objectData.name);
var t = l.getText(this.objectData.description).replace(/\[2\]/, l.getText(this.objectData.name));
0 == this.typeId && (t = t.replace(/\[1\]/, this.objectData.capacity));
this.sprite_bgsprite_1_desLabel.getComponent(cc.Label).string = t;
};
e.prototype.setNpcData = function(t, e) {
this.initBaseData();
this.objectData = t;
this.typeId = e;
this.addBtnDatas();
};
e.prototype.addBtnDatas = function() {
for (var t = this.btnArray.length, e = 0; e < t; e++) {
var o = cc.instantiate(this.checkBtn);
o.addComponent("checkBtn").setNameTitle(this.btnArray[e]);
o.active = !0;
this.arrayBtn[e].addChild(o);
}
};
e.prototype.onClickEvent = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.selectCheckBtnCall = function(t, e) {
switch (parseInt(e)) {
case 57:
a.PopUpMgr.removePopUp(this.node);
if (0 == this.typeId) {
var o = new Promise(function(t, e) {
m.default.prefabs.load("warehouse/WarehouseUI", cc.Prefab, function(o, i) {
o ? e(o.stack) : t(i);
});
}), i = new Promise(function(t, e) {
m.default.prefabs.load("comUI/ComBgUI", cc.Prefab, function(o, i) {
o ? e(o.stack) : t(i);
});
});
Promise.all([ o, i ]).then(function(t) {
var e = r(t, 2), o = (e[0], e[1]), i = cc.instantiate(o);
a.PopUpMgr.addPopUp(i, y.LayerMgr.popUpLayer);
i.addComponent("WarehouseBgUI");
});
} else m.default.prefabs.load("comUI/ComBgUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
a.PopUpMgr.addPopUp(o, y.LayerMgr.popUpLayer);
o.addComponent("IceBedUse").setBedDatas();
});
break;

case 88:
var s = l.getText(this.objectData.description).replace(/\[2\]/, l.getText(this.objectData.name));
0 == this.typeId && (s = s.replace(/\[1\]/, this.objectData.capacity));
this.talkShowPopUI(s);
break;

case 1194:
this.upgradeCallBack();
}
};
e.prototype.talkShowPopUI = function(t) {
m.default.prefabs.load("checkNpc/ChatOrCheckNpc", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
a.PopUpMgr.addPopUp(i, y.LayerMgr.popUpLayer, 2, !0, 1);
i.addComponent("ChatOrCheckNpc").setShowStringFun(t);
});
};
e.prototype.closeCallBack = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.upgradeCallBack = function() {
var t = this;
a.PopUpMgr.removePopUp(this.node);
var e = p.GSceneMgr.getCurSceneID(), o = e.toString().substr(0, e.toString().length - 1), i = {};
if (0 == this.typeId) {
var s = h.MarryModel.storageLevel;
i = c.getItem(s, "warehouse");
} else {
var n = h.MarryModel.bedLevel;
i = c.getItem(n, "bedlevel");
}
if (h.MarryModel.houseMap.hasOwnProperty(o)) {
var r = h.MarryModel.houseMap[o];
if (i.conditions <= 0) {
0 == this.typeId ? d.default.show(l.getText(1198)) : d.default.show(l.getText(1210));
return;
}
if (r <= i.conditions) {
var u = "";
if (0 == this.typeId) u = l.getText("1195").replace(/\[1\]/, i.price); else {
var g = Math.floor(h.MarryModel.bedLevel) + 1, f = c.getItem(g, "bedlevel");
u = (u = (u = (u = l.getText("1207").replace(/\[1\]/, f.price)).replace(/\[2\]/, l.getText(f.name))).replace(/\[3\]/, l.getText(f.name))).replace(/\[4\]/, f.capacity);
}
d.default.show(u, [ {
flag: 0,
name: l.getText("10839")
}, {
flag: 1,
name: l.getText("10840")
} ], function(e) {
t.onEnterBuyEvent(e);
});
} else 0 == this.typeId ? d.default.show(l.getText("1197")) : d.default.show(l.getText("1209"));
}
};
e.prototype.onEnterBuyEvent = function(t) {
a.PopUpMgr.removePopUp(this.node);
0 == t && (0 == this.typeId ? v.IceBedModel.reqUpgradeStorage() : v.IceBedModel.sendUpgradeBed());
};
return n([ b ], e);
}(u.UIComponent));
o.SpecialNpcUI = C;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/IceBedModel": void 0,
"../../../scripts/models/MarryModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],
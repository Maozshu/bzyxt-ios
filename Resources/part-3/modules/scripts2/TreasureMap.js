TreasureMap: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "55604Op70tEcYiJDg1KD8Ze", "TreasureMap");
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
o.TreasureMap = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/models/InventoryDB"), d = t("../../../scripts/models/TreasureModel"), u = t("../../../scripts/models/vos/RoleBaseInfo"), g = t("../../../scripts/utils/EvName"), f = t("../../../scripts/gui/uicomponents/Alert"), m = t("../../../scripts/gui/uicomponents/UIComponent"), v = cc._decorator.ccclass, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "treasure/treasureMap";
e.nameLabel = null;
e.numLabel = null;
e.btn = null;
e.mapCoves = [];
e.backBtn = null;
e.coordinate = null;
e.typeid = 0;
e.trmapID = 0;
e.origin = null;
e.treasurePos = null;
e.mapCoveSps = [];
e.itemNeeded = 0;
e.map = null;
e.minimapRes = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.typeid = 0;
this.trmapID = 0;
this.origin = null;
this.treasurePos = null;
this.mapCoveSps = [];
this.coordinate = this.getPathByNode("map/coordinate");
this.coordinate.active = !0;
this.nameLabel = this.getPathByNode("map/name");
this.numLabel = this.getPathByNode("map/label");
this.btn = this.getPathByNode("map/Button");
this.addButtonListen(this.btn, this, this.onClick);
this.backBtn = this.getPathByNode("map/BackButton");
this.addButtonListen(this.backBtn, this, this.onCloseClick);
for (var e = [ 3, 6, 10 ], o = 0; o < 3; o++) {
var i = this.getPathByNode("map/MapCover" + (o + 1));
i.active = !1;
this.mapCoves.push(i);
for (var s = [], n = 0; n < e[o]; n++) {
var r = i.getChildByName("sprite" + (n + 1));
r.active = !1;
s.push(r);
}
this.mapCoveSps.push(s);
}
this.setSpriteFrame(this.btn, "ui/other/MapName11");
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(g.EvName.ON_GET_TRMAP_INFO, this.showUI, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(g.EvName.ON_GET_TRMAP_INFO, this.showUI, this);
};
e.prototype.start = function() {
this.typeid = this.data.typeid;
if (1 == this.typeid) {
var t = c.getItem(this.data.id, "treasure_map");
this.trmapID = t.itemgroup;
} else this.trmapID = this.data.id;
this.nameLabel.getComponent(cc.Label).string = l.getText("trname" + this.trmapID);
d.TreasureModel.reqTreasureInfo(this.trmapID);
};
e.prototype.onClick = function() {
f.default.show(l.getText(4673));
d.TreasureModel.trmapID = this.trmapID;
cc.sys.localStorage.setItem(u.RoleBaseInfo.roleID + "trmapID", JSON.stringify(d.TreasureModel.trmapID));
};
e.prototype.onCloseClick = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.showUI = function(t, e) {
var o = this, i = e.placeArr.split(",");
this.origin = {
x: parseInt(i[0]),
y: parseInt(i[1])
};
this.treasurePos = {
x: parseInt(i[2]),
y: parseInt(i[3])
};
this.itemNeeded = e.needItem;
var s = this.getJsPieces(this.trmapID), n = [ 3, 6, 10 ].indexOf(s.length);
n >= 0 && (this.mapCoves[n].active = !0);
for (var r = 0, a = 0; a < s.length; ++a) if (h.InventoryDB.getItemQuantity(s[a]) > 0) {
++r;
n >= 0 && (this.mapCoveSps[n][a].active = !1);
} else n >= 0 && (this.mapCoveSps[n][a].active = !0);
var d = c.getItem(s[0], "treasure_map");
d && this.setSpriteFrame(this.getPathByNode("map/MAPpaper"), 0 == d.mapbg ? "ui/treasure/trmapfr" : "ui/treasure/trmapfr" + d.mapbg);
var u = l.getText(983);
u = (u = u.replace(/\[1\]/, r)).replace(/\[2\]/, s.length);
this.numLabel.getComponent(cc.Label).string = u;
2 == this.typeid ? this.btn.active = !1 : this.btn.active = !0;
this.map = new cc.Node("map");
this.map.width = 418;
this.map.height = 348;
this.map.addComponent(cc.Sprite);
p.default.common.load("ui/treasure/minimap", cc.SpriteFrame, function(t, e) {
e.addRef();
o.minimapRes = e;
e.setRect(cc.rect(.33 * o.origin.x + 126, .33 * o.origin.y + 120, 418, 348));
o.map.getComponent(cc.Sprite).spriteFrame = e;
});
this.map.setAnchorPoint(cc.v2(.5, .5));
this.map.setScale(cc.v2(1.5, 1.5));
this.map.setPosition(0, 0);
this.coordinate.addChild(this.map);
this.coordinate.setScale(cc.v2(.785, .785));
if (r == s.length) {
n >= 0 && (this.mapCoves[n].active = !1);
this.showMark();
this.btn.getComponent(cc.Button).interactable = !0;
} else {
this.btn.getComponent(cc.Button).interactable = !1;
this.btn.getChildByName("Label").color = cc.color(150, 150, 150, 255);
}
};
e.prototype.getJsPieces = function(t) {
var e = {}, o = c.getTable("treasure_map");
for (var i in o) {
var s = o[i];
e.hasOwnProperty(s.itemgroup) || (e[s.itemgroup] = []);
e[s.itemgroup][s.itemorder - 1] = s.item;
}
return e.hasOwnProperty(t) ? e[t] : null;
};
e.prototype.showMark = function(t) {
void 0 === t && (t = !1);
var e = new cc.Node("spot");
e.addComponent(cc.Sprite);
e.opacity = 255;
e.setAnchorPoint(cc.v2(.5, .5));
var o = .495 * (this.treasurePos.x - this.origin.x), i = .495 * (630 - (this.treasurePos.y - this.origin.y));
e.setPosition(o - 209, i - 174, 1);
this.setSpriteFrame(e, "ui/treasure/spot");
this.map.addChild(e);
for (var s = Math.atan2(i - 174, o - 209), n = Math.sqrt(Math.pow(o - 209, 2) + Math.pow(i - 174, 2)) / 40, r = 0; r < n; ++r) {
var a = new cc.Node("dot");
a.addComponent(cc.Sprite);
a.setAnchorPoint(cc.v2(.5, .5));
a.angle = s / Math.PI * 180;
var c = cc.v3(209 + 40 * Math.cos(s) * r - 209, 174 + 40 * Math.sin(s) * r - 174);
a.setPosition(c);
this.setSpriteFrame(a, "ui/treasure/point");
this.map.addChild(a);
}
t && cc.tween(e).to(.5, {
opacity: 0
}, {
easing: "fade"
}).start();
this.coordinate.setScale(cc.v2(.785, .785));
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.minimapRes && this.minimapRes.decRef();
this.minimapRes = null;
};
return n([ v ], e);
}(m.UIComponent);
o.TreasureMap = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../../scripts/models/TreasureModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],
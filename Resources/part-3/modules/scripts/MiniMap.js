MiniMap: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8e733gqqs5NCK8/IW/Jqeg4", "MiniMap");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MiniMap = void 0;
var a = t("../../core/events/MessageCenter"), s = t("../../core/ui/mgrs/PopUpMgr"), l = t("../../mgrs/BundleMgr"), c = t("../../models/TreasureModel"), p = t("../../models/UserModel"), h = t("../../utils/EvName"), u = t("../guidUI/GuideMgr"), f = t("../../gui/uicomponents/UIComponent"), d = t("../../gameconfigs/LangMgr"), g = t("../../mgrs/LayerMgr"), m = cc._decorator, y = m.ccclass, v = m.property, _ = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.world_1 = null;
e.world_2 = null;
e.treasureBtn = null;
e.guideMask = null;
e.icon = null;
e.defaultX1 = 0;
e.defaultX2 = 0;
e.temp = null;
e.index = 0;
e.guideNodes = [];
e.type = -1;
e.backMapId = 0;
e.playerMark = null;
e.prefabName = "map/WorldMap";
e.guiding = !1;
return e;
}
e.prototype.start = function() {
this.defaultX1 = this.world_1.content.x;
this.defaultX2 = this.world_2.content.x;
c.TreasureModel.trmapID || (this.treasureBtn.active = !1);
if (1e3 == this.backMapId || 5e3 == this.backMapId) {
var t = p.UserModel.getPlayerPos();
this.playerMark = new cc.Node();
this.playerMark.addComponent("MiniMapMark");
this.playerMark.setPosition(.38 * t.x - 750, .36 * t.y - 500);
1e3 == this.backMapId ? this.world_1.content.addChild(this.playerMark) : 5e3 == this.backMapId && this.world_2.content.addChild(this.playerMark);
}
this.showBigMap();
u.GuideMgr.checkBigGuide() && this.initMenpaiGuide();
};
e.prototype.resetMapPos = function() {
if (0 == this.type) {
var t = this.defaultX1;
1e3 == this.backMapId && (t = this.playerMark.x);
this.moveMap(t, this.world_1.content);
} else if (1 == this.type) {
t = this.defaultX2;
5e3 == this.backMapId && (t = this.playerMark.x);
this.moveMap(t, this.world_2.content);
}
};
e.prototype.moveMap = function(t, e) {
var o = cc.view.getVisibleSize(), i = e.getContentSize(), n = e.getPosition(), r = i.width / 2 - o.width / 2;
n.x = t < -r ? r : t > r ? -r : -t;
e.setPosition(n);
};
e.prototype.showBigMap = function() {
this.world_1.node.active = 0 == this.type;
this.world_2.node.active = 1 == this.type;
this.resetMapPos();
};
e.prototype.onTreasureMapBtn = function() {
null != c.TreasureModel.trmapID && 0 != c.TreasureModel.trmapID && l.default.prefabs.load("treasure/treasureMap", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
s.PopUpMgr.addPopUp(o, g.LayerMgr.popUpLayer);
o.addComponent("TreasureMap").setData({
id: c.TreasureModel.trmapID,
typeid: 2
});
});
};
e.prototype.onBackBtn = function() {
a.MessageCenter.dispatch(h.EvName.OPEN_SMALL_MAP, this.backMapId);
};
e.prototype.onMiddleMapBtn = function(t, e) {
a.MessageCenter.dispatch(h.EvName.OPEN_MIDDLE_MAP, e);
};
e.prototype.onBigMapBtn = function(t, e) {
var o = parseInt(e);
this.type = o;
this.showBigMap();
};
e.prototype.initMenpaiGuide = function() {
this.guiding = !0;
this.world_1.scrollToLeft();
this.guideMask.active = !0;
this.index = 0;
this.setGuideOrder();
this.nextMenpai();
u.GuideMgr.setBigGuide(!1);
};
e.prototype.setGuideOrder = function() {
for (var t = {}, e = [ 50010, 50005, 50009, 50003, 50008, 50007, 50004, 50006 ], o = this.world_1.content.children, i = 0; i < o.length; i++) {
var n = o[i].getComponent(cc.Button);
if (n) {
var r = n.clickEvents[0].customEventData;
r.length > 0 && (t[r] = o[i]);
}
}
for (var a = 0; a < e.length; a++) for (var s in t) if (e[a] == parseInt(s)) {
this.guideNodes.push(t[s]);
break;
}
};
e.prototype.setGuideIcon = function(t, e) {
var o = t.x;
this.moveMap(o, this.world_1.content);
this.temp = cc.instantiate(this.icon);
this.temp.active = !0;
this.temp.setPosition(0, 0);
this.temp.getChildByName("Label").getComponent(cc.Label).string = e;
t.addChild(this.temp);
};
e.prototype.nextMenpai = function() {
this.temp && this.temp.removeFromParent();
if (this.index >= this.guideNodes.length) {
this.guideMask.active = !1;
u.GuideMgr.setBigGuide(!1);
} else {
this.setGuideIcon(this.guideNodes[this.index], d.getText([ 73, 71, 75, 72, 74, 78, 77, 76 ][this.index]));
this.index++;
}
};
r([ v(cc.ScrollView) ], e.prototype, "world_1", void 0);
r([ v(cc.ScrollView) ], e.prototype, "world_2", void 0);
r([ v(cc.Node) ], e.prototype, "treasureBtn", void 0);
r([ v(cc.Node) ], e.prototype, "guideMask", void 0);
r([ v(cc.Node) ], e.prototype, "icon", void 0);
return r([ y ], e);
}(f.UIComponent);
o.MiniMap = _;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/UIComponent": "UIComponent",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../models/TreasureModel": "TreasureModel",
"../../models/UserModel": "UserModel",
"../../utils/EvName": "EvName",
"../guidUI/GuideMgr": "GuideMgr"
} ],
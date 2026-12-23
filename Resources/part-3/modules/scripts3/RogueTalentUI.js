RogueTalentUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fb3b5xInbZHtbbX6MR1tZta", "RogueTalentUI");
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
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/gameconfigs/CFMgr"), p = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/core/events/MessageCenter"), h = t("../../../scripts/utils/EvName"), u = t("../../model3/RogueModel"), d = t("../../mgrs3/RogueMgr"), g = t("../../../scripts/gui/uicomponents/Alert"), m = t("../../../scripts/mgrs/BundleMgr"), f = cc._decorator, y = f.ccclass, v = (f.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/RogueTalentUI";
e.numLabel = null;
e.sv = null;
e.content = null;
e.boxTemplate = null;
e.nodeTemplate = null;
e.des_0 = null;
e.des_1 = null;
e.des_2 = null;
e.costNum = null;
e.upBtn = null;
e.resetBtn = null;
e.downArrow = null;
e.nodes = {};
e.costed = !1;
e.floors = {};
e.selectId = 0;
e._num = 0;
e.curFloor = 1;
e.inMap = !1;
return e;
}
Object.defineProperty(e.prototype, "num", {
get: function() {
return this._num;
},
set: function(t) {
this._num = t;
this.numLabel && (this.numLabel.string = "" + t);
},
enumerable: !1,
configurable: !0
});
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.getPathByNode("UINode/back");
this.addButtonListen(e, this, this.onClose);
var o = this.getPathByNode("UINode/tip");
this.addButtonListen(o, this, this.onClickAlert);
var i = this.getPathByNode("UINode/bottomNode/des_2/icon");
this.addButtonListen(i, this, this.onClickCostIcon);
var s = this.getPathByNode("UINode/num");
this.addButtonListen(s, this, this.onClickCostIcon);
this.sv = this.getPathByNode("UINode/scrollview").getComponent(cc.ScrollView);
this.content = this.getPathByNode("UINode/scrollview/view/content");
this.boxTemplate = this.getPathByNode("ItemBox/box");
this.nodeTemplate = this.getPathByNode("ItemBox/node");
this.des_0 = this.getPathByNode("UINode/bottomNode/des_0");
this.des_1 = this.getPathByNode("UINode/bottomNode/scrollview/view/des_1");
this.des_2 = this.getPathByNode("UINode/bottomNode/des_2");
this.costNum = this.getPathByNode("UINode/bottomNode/des_2/num");
this.upBtn = this.getPathByNode("UINode/bottomNode/layout/btn_0");
this.resetBtn = this.getPathByNode("UINode/btn_1");
this.numLabel = this.getPathByNode("UINode/num/title").getComponent(cc.Label);
this.downArrow = this.getPathByNode("UINode/scrollview/arrow");
this.addButtonListen(this.upBtn, this, this.onUpgradeBtn);
this.addButtonListen(this.resetBtn, this, this.onRestBtn);
this.upBtn.active = !1;
this.resetBtn.active = !1;
this.des_2.active = !1;
this.des_0.getComponent(cc.Label).string = "";
this.des_1.getComponent(cc.Label).string = "";
this.initTable();
var n = new cc.Component.EventHandler();
n.target = this.node;
n.component = "RogueTalentUI";
n.handler = "onScrollEvent";
n.customEventData = "";
this.sv.scrollEvents.push(n);
this.initArrowAnim();
};
e.prototype.initArrowAnim = function() {
this.sv.getComponent(cc.Widget).updateAlignment();
this.downArrow.setPosition(0, -this.sv.node.height / 2);
cc.tween(this.downArrow).by(.5, {
position: cc.v3(0, -10)
}).by(.5, {
position: cc.v3(0, 10)
}).union().repeatForever().start();
};
e.prototype.onScrollEvent = function() {
var t = this.content.parent, e = !1;
this.content.y + t.height * t.anchorY >= this.content.height && (e = !0);
this.downArrow.active = !e;
};
e.prototype.start = function() {
this.showPage();
this.content.getComponent(cc.Layout).updateLayout();
this.downArrow.active = this.content.height > this.content.parent.height;
this.data || u.RogueModel.reqGetTalentData();
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(h.EvName.UPDATE_ROGUE_TALENT, this.onUpdateRogueTalent, this);
l.MessageCenter.on(h.EvName.GET_ROGUE_TALENT_DATA, this.onGetTalentData, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(h.EvName.UPDATE_ROGUE_TALENT, this.onUpdateRogueTalent, this);
l.MessageCenter.off(h.EvName.GET_ROGUE_TALENT_DATA, this.onGetTalentData, this);
};
e.prototype.onUpdateRogueTalent = function(t, e) {
this.num = e.points;
var o = e.data;
if (cc.js.isEmptyObject(o)) {
this.costed = !1;
this.curFloor = 1;
this.data = {};
for (var i in this.nodes) this.nodes[i].changeLv(0);
this.selectId > 0 && this.updateNode(this.selectId);
} else {
this.costed = !0;
for (var i in o) {
this.data[i] = o[i];
this.updateNode(parseInt(i));
}
}
this.resetBtn.active = this.costed;
};
e.prototype.onGetTalentData = function(t, e) {
this.inMap = e.isInMap;
this.num = e.points;
this.data = e.data;
this.curFloor = 1;
this.updatePage();
};
e.prototype.setData = function(t) {
this.inMap = t.isInMap;
this.num = t.points;
this.data = t.data;
this.curFloor = 1;
};
e.prototype.updatePage = function() {
if (cc.js.isEmptyObject(this.data)) {
this.costed = !1;
this.curFloor = 1;
for (var t in this.nodes) this.nodes[t].changeLv(0);
this.selectId > 0 && this.updateNode(this.selectId);
} else {
this.costed = !0;
for (var t in this.data) {
this.data[t] = this.data[t];
this.updateNode(parseInt(t));
}
}
this.resetBtn.active = this.costed;
};
e.prototype.showArrow = function(t, e, o) {
var i, s, n = o % 2;
0 == e % 2 ? 0 == n ? (i = 95, s = -28) : (i = 74, s = -24) : 0 == n ? (i = 74, 
s = -57) : (i = 40, s = -55);
t.height = i;
t.y = s;
};
e.prototype.showPage = function() {
this.nodes = {};
this.content.destroyAllChildren();
for (var t = 1, e = 0, o = null; ;) {
var i = this.floors[t];
if (i.length <= 0) t++; else {
var s = i.length, n = cc.instantiate(this.boxTemplate), r = n.getChildByName("line");
this.content.addChild(n);
if (s > 1) {
var a = r.getComponent(cc.Widget), c = Math.floor(100 / (s + 1)) / 100;
a.left = c;
a.right = c;
} else r.active = !1;
e > 0 && o && this.showArrow(o, e, s);
for (var p = 0; p < s; p++) {
var l = 0;
if (this.data && this.data.hasOwnProperty(i[p])) {
l = this.data[i[p]];
this.costed = !0;
}
var h = this.table[i[p]];
l >= h.maxlv && (this.curFloor = t + 1);
var u = cc.instantiate(this.nodeTemplate), d = u.addComponent("TalentNode"), g = u.getComponent(cc.Widget);
n.addChild(u);
d.setData(h, l, this);
g.horizontalCenter = (100 * (p + 1) / (s + 1) - 50) / 100;
this.addButtonListen(u, this, this.onSelectNode, i[p]);
this.nodes[i[p]] = d;
}
t++;
o = n.getChildByName("arrow");
if (!this.floors.hasOwnProperty(t)) {
o.active = !1;
break;
}
e = s;
}
}
this.resetBtn.active = this.costed;
};
e.prototype.updateNode = function(t) {
var e = this.nodes[t], o = this.data[t];
e.changeLv(o);
e.upgradable || this.curFloor != e.floor || (this.curFloor = e.floor + 1);
if (this.floors.hasOwnProperty(this.curFloor)) for (var i = 0; i < this.floors[this.curFloor].length; i++) {
var s = this.floors[this.curFloor][i];
this.nodes[s] && this.nodes[s].changeLv();
}
if (t == this.selectId) {
var n = this.table[t];
this.upBtn.active = e.upgradable && this.curFloor >= e.floor && this.num >= n.price;
}
};
e.prototype.onSelectNode = function(t) {
var e = t.node.tag1;
e != this.selectId && this.selectNode(e);
};
e.prototype.selectNode = function(t) {
var e = this.table[t];
if (e) {
var o = this.nodes[this.selectId];
o && o.onSelected(!1, this.curFloor);
this.selectId = t;
(o = this.nodes[t]).onSelected(!0, this.curFloor);
var i = e.price;
this.upBtn.active = o.upgradable && this.curFloor >= e.floor && this.num >= i;
this.des_0.getComponent(cc.Label).string = p.getText(e.name);
var s = this.des_1.getComponent(cc.Label);
s.string = p.getText(e.description);
s._forceUpdateRenderData();
this.costNum.getComponent(cc.Label).string = "x" + i;
this.des_2.active = !0;
var n = this.des_1.parent.parent, r = n.y + n.height * (1 - n.anchorY);
this.des_1.height >= n.height ? r -= n.height + this.des_2.height * (1 - this.des_2.anchorY) : r -= this.des_1.height + this.des_2.height * (1 - this.des_2.anchorY);
this.des_2.y = r;
}
};
e.prototype.initTable = function() {
var t = u.RogueModel.season, e = c.getTable("rogue_talent");
this.floors = {};
for (var o in e) {
for (var i = e[o], s = [], n = i.name, r = i.description, a = i.talent, p = i.buff.split("|"), l = i.pic.split(","), h = i.unlock, d = 0; d < a.length; d++) if (!(h && h[0] > t)) {
a[d], i.id, n[d], r[d], p[d], i.maxlv[d], i.price[d], l[d];
s.push(a[d]);
}
s.length > 0 && (this.floors[o] = s);
}
};
e.prototype.onUpgradeBtn = function() {
this.inMap ? g.default.show(p.getText(6003686)) : this.selectId > 0 && u.RogueModel.reqTalentUpgrade(this.selectId);
};
e.prototype.onRestBtn = function() {
this.inMap ? g.default.show(p.getText(6003686)) : d.RogueMgr.alert(p.getText(6003560), [ {
name: p.getText(332),
goldNum: c.getConstByID(540),
flag: 0
}, {
name: p.getText(333),
flag: 1
} ], function(t) {
0 == t && u.RogueModel.reqResetTalent();
});
};
e.prototype.onClickAlert = function() {
g.default.show(p.getText(6003663));
};
e.prototype.onClose = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onClickCostIcon = function(t) {
var e = c.getItem(9630, "item");
m.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(o, i) {
var s = cc.instantiate(i);
s.getComponent("CheckItem").showDetail(e, t.getComponent(cc.Sprite).spriteFrame);
r.PopUpMgr.addPopUp(s, void 0, 1, !0);
});
};
Object.defineProperty(e.prototype, "table", {
get: function() {
return c.rogueTalentMap2;
},
enumerable: !1,
configurable: !0
});
return n([ y ], e);
}(a.UIComponent));
o.default = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/utils/EvName": void 0,
"../../mgrs3/RogueMgr": "RogueMgr",
"../../model3/RogueModel": "RogueModel"
} ],
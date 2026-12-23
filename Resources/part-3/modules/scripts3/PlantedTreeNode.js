PlantedTreeNode: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f2dd7bSvhhLoK6UmbZz7+xR", "PlantedTreeNode");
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
o.PlantedTreeNode = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../model3/PlantTreeModel"), c = t("../../../../scripts/gameconfigs/CFMgr"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/gui/uicomponents/Alert"), h = t("../../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), d = t("../../../../scripts/mgrs/LayerMgr"), g = cc._decorator, m = g.ccclass, f = g.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.tree = null;
e.tip = null;
e.nameLabel = null;
e.rewardLabel = null;
e.progressLabel = null;
e.progressBar = null;
e.bar_div1 = null;
e.bar_div2 = null;
e.growNode = null;
e.stateLabel = null;
e.btnWater = null;
e.btnWorm = null;
e.btnManure = null;
e.costLabel = null;
e.remainLabel = null;
e.sunSke = null;
e.wormSke = null;
e.waterSke = null;
e.killWormSke = null;
e.finishNode = null;
e.btnGet = null;
e.fieldId = 1;
e.aniFieldId = -1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.tip.active = !1;
this.nameLabel = this.getPathByNode("nameLabel").getComponent(cc.Label);
this.rewardLabel = this.getPathByNode("rewardLabel").getComponent(cc.Label);
this.progressLabel = this.getPathByNode("progressLabel").getComponent(cc.Label);
this.stateLabel = this.getPathByNode("growNode/stateLabel").getComponent(cc.Label);
this.costLabel = this.getPathByNode("growNode/btnManure/Background/costLabel").getComponent(cc.Label);
this.remainLabel = this.getPathByNode("growNode/remainLabel").getComponent(cc.Label);
this.addButtonListen(this.btnWater, this, this.onClickTending, 1);
this.addButtonListen(this.btnWorm, this, this.onClickTending, 2);
this.addButtonListen(this.btnManure, this, this.onClickTending, 3);
this.addButtonListen(this.btnGet, this, this.onClickGet);
};
e.prototype.onBtnAct = function(t) {
var e = this;
if (0 == this.waterSke.node.active && 0 == this.killWormSke.node.active) {
var o = 1 == t ? this.waterSke : this.killWormSke;
o.node.active = !0;
o.clearTracks();
o.setAnimation(0, "animation", !1);
this.aniFieldId = this.fieldId;
o.setCompleteListener(function() {
o.clearTracks();
o.node.active = !1;
e.aniFieldId = -1;
});
}
if (0 != a.PlantTreeModel.plantingData[this.fieldId.toString()].s) a.PlantTreeModel.reqTendingTrees(this.fieldId, t); else if (0 == this.tip.active) {
this.tip.active = !0;
cc.tween(this.tip).by(1, {
position: cc.v3(0, 150, 0)
}).call(function() {
e.tip.y -= 150;
e.tip.active = !1;
}).start();
}
};
e.prototype.onClickTending = function(t) {
var e = this;
if (1 == t.node.tag1 || 2 == t.node.tag1) this.onBtnAct(t.node.tag1); else {
var o = a.PlantTreeModel.plantingData[this.fieldId.toString()];
if (c.getConstByID(402) - o.c <= 0) {
l.default.show(p.getText(9222));
return;
}
var i = c.getConstByID(397);
if (h.RoleBaseInfo.gold < i) {
l.default.show(p.getText(9223));
return;
}
cc.assetManager.getBundle("plantTree").load("prefabs/ManureUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.getComponent("ManureUI").setData(e.fieldId);
u.PopUpMgr.addPopUp(i, d.LayerMgr.popUpLayer, 2, !0);
});
}
};
e.prototype.onClickGet = function() {
var t = a.PlantTreeModel.plantingData[this.fieldId.toString()];
if (t) {
var e = c.getTable("planting_active")[t.tId];
t.v == e.progress4 && a.PlantTreeModel.reqReceiveReward(this.fieldId);
}
};
e.prototype.getTreePic = function(t, e) {
var o = "";
e < t.progress2 ? o = t.picture1 : e < t.progress3 ? o = t.picture2 : e < t.progress4 ? o = t.picture3 : e == t.progress4 && (o = t.picture4);
return o;
};
e.prototype.getTreeState = function(t) {
var e = "", o = c.getConstByID(395);
switch (t) {
case 0:
e = p.getText(9179);
break;

case 1:
e = p.getText(9180).replace(/\[1\]/g, o);
break;

case 2:
e = p.getText(9181).replace(/\[1\]/g, o);
}
return e;
};
e.prototype.setAni = function() {
var t = a.PlantTreeModel.plantingData[this.fieldId.toString()];
this.sunSke.node.active = 1 == t.s;
this.wormSke.node.active = 2 == t.s;
if (1 == t.s) {
this.sunSke.clearTracks();
this.sunSke.setAnimation(0, "animation", !0);
} else if (2 == t.s) {
this.wormSke.clearTracks();
this.wormSke.setAnimation(0, "animation", !0);
}
if (this.fieldId != this.aniFieldId) {
this.waterSke.node.active = !1;
this.killWormSke.node.active = !1;
}
};
e.prototype.refresh = function(t) {
this.fieldId = t;
var e = a.PlantTreeModel.plantingData[this.fieldId.toString()];
if (e) {
var o = c.getTable("planting_active")[e.tId], i = cc.assetManager.getBundle("plantTree");
this.tree.active = !1;
this.setSpriteFrame(this.tree, "res/" + this.getTreePic(o, e.v), !0, null, i);
this.nameLabel.string = p.getText(o.treename);
this.rewardLabel.string = p.getText(o.describe);
this.progressLabel.string = p.getText(9178).replace(/\[1\]/g, e.v.toString() + "/" + o.progress4);
this.bar_div1.position.x = this.progressBar.node.width * (o.progress2 / o.progress4);
this.bar_div2.position.x = this.progressBar.node.width * (o.progress3 / o.progress4);
this.progressBar.progress = e.v / o.progress4;
var s = e.v < o.progress4;
this.growNode.active = s;
this.finishNode.active = !s;
if (s) {
this.stateLabel.string = this.getTreeState(e.s);
0 == e.s ? this.stateLabel.node.color = cc.color(0, 0, 0) : this.stateLabel.node.color = cc.color(255, 0, 0);
this.costLabel.string = c.getConstByID(397);
var n = c.getConstByID(402);
this.remainLabel.string = p.getText(9185).replace(/\[1\]/g, n - e.c + "/" + n);
this.setAni();
}
}
};
n([ f(cc.Node) ], e.prototype, "tree", void 0);
n([ f(cc.Node) ], e.prototype, "tip", void 0);
n([ f(cc.ProgressBar) ], e.prototype, "progressBar", void 0);
n([ f(cc.Node) ], e.prototype, "bar_div1", void 0);
n([ f(cc.Node) ], e.prototype, "bar_div2", void 0);
n([ f(cc.Node) ], e.prototype, "growNode", void 0);
n([ f(cc.Node) ], e.prototype, "btnWater", void 0);
n([ f(cc.Node) ], e.prototype, "btnWorm", void 0);
n([ f(cc.Node) ], e.prototype, "btnManure", void 0);
n([ f(sp.Skeleton) ], e.prototype, "sunSke", void 0);
n([ f(sp.Skeleton) ], e.prototype, "wormSke", void 0);
n([ f(sp.Skeleton) ], e.prototype, "waterSke", void 0);
n([ f(sp.Skeleton) ], e.prototype, "killWormSke", void 0);
n([ f(cc.Node) ], e.prototype, "finishNode", void 0);
n([ f(cc.Node) ], e.prototype, "btnGet", void 0);
return n([ m ], e);
}(r.UIComponent);
o.PlantedTreeNode = y;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../model3/PlantTreeModel": "PlantTreeModel"
} ],
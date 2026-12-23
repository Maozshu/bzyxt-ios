sevendays: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "45f78HPKqhCL5feDJEC0/nH", "sevendays");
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
o.sevendays = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/models/RoleOtherInfo"), c = t("../../../scripts/models/vos/RoleBaseInfo"), l = t("../../../scripts/net/HttpConst"), p = t("../../../scripts/net/NetMgr"), h = t("../../../scripts/gui/uicomponents/Alert"), d = t("../../../scripts/gui/uicomponents/UIComponent"), u = t("../../../scripts/gameconfigs/LangMgr"), g = t("../../../scripts/gameconfigs/CFMgr"), f = t("../../../scripts/utils/EvName"), m = cc._decorator, v = m.ccclass, y = (m.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/sevendays";
e.signBtn = null;
e.role = null;
e.roleHead = null;
e.roleOver = null;
e.roleSkelon = null;
e.signLight1 = null;
e.signLight2 = null;
e.signLight3 = null;
e.awardArr = [];
e.awardLabel = null;
e.roleAniamation = null;
e.LayerNode = {
0: [],
1: [],
2: []
};
e.itemNode = null;
e.itemNode1 = null;
e.signMaxNum = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.signBtn = this.getPathByNode("Button1");
this.signBtn.active = !1;
this.addButtonListen(this.signBtn, this, this.onClickSignBtn);
this.signLight1 = this.getPathByNode("Button1/light1");
this.signLight2 = this.getPathByNode("Button1/light2");
this.signLight3 = this.getPathByNode("Button1/light3");
this.signLight3.opacity = 0;
this.roleHead = this.getPathByNode("bg/roleHead");
this.role = this.getPathByNode("bg/role");
this.roleOver = this.getPathByNode("bg/roleOver");
this.roleSkelon = this.getPathByNode("bg/roleSkelon");
this.roleSkelon.active = !1;
this.awardLabel = this.getPathByNode("awardLabel");
this.awardLabel.opacity = 0;
this.itemNode = this.getPathByNode("dayItem");
this.itemNode1 = this.getPathByNode("dayItem1");
this.itemNode1.removeFromParent(!1);
this.itemNode.removeFromParent(!1);
this.LayerNode[0].push(this.getPathByNode("signNode0"));
this.LayerNode[1].push(this.getPathByNode("signNode1/cellItem0"));
this.LayerNode[1].push(this.getPathByNode("signNode1/cellItem1"));
this.LayerNode[2].push(this.getPathByNode("signNode2/cellItem0"));
this.LayerNode[2].push(this.getPathByNode("signNode2/cellItem1"));
this.LayerNode[2].push(this.getPathByNode("signNode2/cellItem2"));
};
e.prototype.start = function() {
var t = this, e = a.RoleOtherInfo.SevenDaysArr, o = 1 == e[e.length - 1] ? e.length - 1 : e.length, i = cc.assetManager.getBundle("sevendaySign");
this.roleAniamation = cc.tween(this.roleHead).then(cc.tween().delay(5).call(function() {
t.setSpriteFrame(t.roleHead, "signing_head1", !0, null, i);
}).delay(.2).call(function() {
t.setSpriteFrame(t.roleHead, "signing_head0", !0, null, i);
})).repeatForever();
this.roleAniamation.start();
cc.tween(this.signLight1).then(cc.tween().to(.75, {
scale: 1.3
}).to(.75, {
scale: 1
})).repeatForever().start();
cc.tween(this.signLight2).then(cc.tween().to(.75, {
scale: 1.3
}).to(.75, {
scale: 1
})).repeatForever().start();
cc.tween(this.signLight3).then(cc.tween().to(.75, {
scale: 1.4
}).call(function() {
t.signLight3.opacity = 255;
}).to(.75, {
scale: 2,
opacity: 0
}, {
easing: "cubicInOut"
}).call(function() {
t.signLight3.scale = 1;
})).repeatForever().start();
var s = g.getTable("SignIn"), n = [];
for (var r in s) n.push(s[r]);
this.signMaxNum = n.length;
var c = n.length, l = 1;
c > 4 && c <= 8 ? l = 2 : c > 8 && c <= 10 ? l = 2 : c > 10 && c <= 15 && (l = 3);
cc.log("当前有几行 = " + l);
var p = 4;
c > 8 && (p = 5);
for (var h = c > 8 ? this.itemNode1 : this.itemNode, d = [ 15, -15, 0, -15, 15 ], u = 0; u < l; u++) for (var f = 0; f < p && u * p + f < c; f++) {
var m = n[u * p + f], v = cc.instantiate(h);
v.y -= d[f];
var y = v.addComponent("SignItemRender");
y.setItemData(m);
this.LayerNode[l - 1][u].addChild(v);
this.awardArr.push(v);
u * p + f < o && y.setReceived();
}
if (o == c) {
this.role.active = !1;
this.roleHead.active = !1;
this.roleSkelon.active = !1;
this.roleOver.active = !0;
this.roleAniamation.stop();
}
this.setSpriteFrame(this.roleOver, "signing_renwu1", this.roleOver.active, null, i);
if (1 == e[e.length - 1]) {
this.signBtn.active = !0;
this.signBtn.getComponent(cc.Button).interactable = !0;
}
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(l.HttpConst.SEVEN_DAYS_AWARDS, this.sevenDaysAwardsEvent, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(l.HttpConst.SEVEN_DAYS_AWARDS, this.sevenDaysAwardsEvent, this);
};
e.prototype.sevenDaysAwardsEvent = function(t, e) {
if (0 == e.eRet) {
h.default.show(u.getText("1093"));
a.RoleOtherInfo.SevenDaysArr = [];
} else if (1 == e.eRet) {
this.signBtn.getComponent(cc.Button).interactable = !1;
e.hasOwnProperty("SevenDaysArr") && (a.RoleOtherInfo.SevenDaysArr = e.SevenDaysArr);
var o = a.RoleOtherInfo.SevenDaysArr;
o[o.length - 1], o.length;
if (e.hasOwnProperty("rewardArray")) {
this.roleHead.active = !1;
this.showAnim(this.awardArr[e.SevenDaysArr.length - 1], e.rewardArray);
}
r.MessageCenter.dispatch(f.EvName.REFRESH_ACTIVE_TIP);
}
};
e.prototype.showAnim = function(t, e) {
var o = this, i = a.RoleOtherInfo.SevenDaysArr, s = 1 == i[i.length - 1] ? i.length - 1 : i.length, n = t.convertToWorldSpaceAR(cc.v3());
n = this.node.convertToNodeSpaceAR(n);
var r = cc.instantiate(t);
t.opacity = 0;
r.removeComponent("SignItemRender");
r.setPosition(n);
this.node.addChild(r);
cc.tween(r).to(1, {
position: cc.v3(0, -100, 0)
}).call(function() {
o.signBtn.active = !1;
o.roleHead.active = !0;
o.popLabels(e);
if (s == o.signMaxNum) {
o.role.active = !1;
o.roleHead.active = !1;
o.roleSkelon.active = !0;
o.roleSkelon.getComponent(sp.Skeleton).setAnimation(0, "atk01", !1);
o.roleSkelon.getComponent(sp.Skeleton).setCompleteListener(function() {
o.roleSkelon.active = !1;
o.roleOver.active = !0;
o.roleAniamation.stop();
});
}
}).start();
this.scheduleOnce(function() {
t.getComponent("SignItemRender").setReceived();
t.opacity = 255;
o.node.removeChild(r);
r.destroy();
}, 1);
};
e.prototype.onClickSignBtn = function() {
p.NetMgr.http.sendRequest(l.HttpConst.SEVEN_DAYS_AWARDS, {
roleID: c.RoleBaseInfo.roleID
});
};
e.prototype.popLabels = function(t) {
var e = this;
this.awardLabel.setPosition(0, -100);
this.awardLabel.opacity = 255;
var o = "";
for (var i in t) {
var s = g.getItem(i, "item");
o += u.getText(s.Name) + "  *" + t[i] + "\n";
}
this.awardLabel.getComponent(cc.Label).string = o;
cc.tween(this.awardLabel).by(2, {
position: cc.v3(0, 150, 0)
}).call(function() {
e.awardLabel.setPosition(0, -100);
e.awardLabel.opacity = 0;
}).start();
};
return n([ v ], e);
}(d.UIComponent));
o.sevendays = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/net/HttpConst": void 0,
"../../../scripts/net/NetMgr": void 0,
"../../../scripts/utils/EvName": void 0
} ],
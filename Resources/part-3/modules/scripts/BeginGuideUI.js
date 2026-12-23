BeginGuideUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7f911kDrpZFvqquThCsZqYA", "BeginGuideUI");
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
o.BeginGuideUI = void 0;
var a = t("../../core/ui/mgrs/PopUpMgr"), s = t("../../mgrs/GSceneMgr"), l = t("../../gui/uicomponents/UIComponent"), c = t("./GuideMgr"), p = t("../../gameconfigs/LangMgr"), h = t("../../mgrs/LayerMgr"), u = t("../../mgrs/LoginMgr"), f = cc._decorator, d = f.ccclass, g = f.property, m = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.icon = null;
e.mask = null;
e.showText = null;
e.layer = null;
e.anim = null;
e.testNode = null;
e.controlAy = [];
e.textAy = [];
e.guideID = 0;
e.callback = null;
e.target = null;
e.findingUI = !1;
e.last = null;
e.index = 0;
e.st = null;
e.checking = !1;
e.lockT = 0;
e.scaleX = 1;
e.scaleY = 1;
e.prefabName = "BeginGuideUI";
return e;
}
e.prototype.start = function() {
this.startGuide();
};
e.prototype.setGuidData = function(t) {
for (var e = t.way.split("|"), o = 0; o < e.length; o++) this.controlAy[o] = e[o].split(",");
this.textAy = t.interval;
this.guideID = t.id;
};
e.prototype.startGuide = function() {
var t = this, e = this.controlAy[this.index], o = e[0];
this.target = null;
this.checking = !0;
if (0 == o) this.findingUI = !0; else if (1 == o) this.findingUI = !0; else if (2 == o) if ("npc" == e[1]) {
var i = s.GSceneMgr.scene.getNpcById(e[2]);
if (i) {
c.GuideMgr.catching = !0;
c.GuideMgr.aimNpc = i;
this.setMask(i);
}
} else {
var n = cc.view.getVisibleSize(), r = h.LayerMgr.camera.node.getPosition(), l = cc.v3(parseInt(e[1]) - (r.x - n.width / 2), parseInt(e[2]) - (r.y - n.height / 2));
this.setMapMask(l);
} else if (3 == o) this.findingUI = !0; else if (4 == o) {
c.GuideMgr.setBigGuide(!0);
c.GuideMgr.reqCurrentGuideId(this.guideID);
a.PopUpMgr.removePopUp(this.node);
} else if (5 == o) {
this.findingUI = !1;
var p = setTimeout(function() {
clearTimeout(p);
for (var o = null, i = h.LayerMgr.topLayer.children, n = 0; n < i.length; n++) "Alert4" != i[n].name && "Alert" != i[n].name && "RewardUI" != i[n].name && "ShowHurtUI" != i[n].name || (o = i[n]);
if (o) {
var r = cc.view.getVisibleSize();
t.setMapMask(cc.v3(r.width * e[1] / 100, r.height * e[2] / 100));
} else t.nextGuide();
}, 500);
}
};
e.prototype.update = function() {
var t = this, e = this.controlAy[this.index], o = e[0];
if (this.findingUI) {
if (0 == o) {
if ((p = c.GuideMgr.getGuidePage("MiniMap<MiniMapScene>")) && !c.GuideMgr.mapLoading) {
this.findingUI = !1;
var i = p.touchLayer.getContentSize(), n = cc.v3(e[1] * p.endScale - i.width / 2, e[2] * p.endScale - i.height / 2), r = p.node.getContentSize(), a = p.node.getPosition(), s = r.width / 2 - cc.view.getVisibleSize().width / 2;
n.x < -s ? a.x = s : n.x > s ? a.x = -s : a.x = -n.x;
p.node.setPosition(a);
var l = p.touchLayer.convertToWorldSpaceAR(n);
this.setMapMask(l);
}
} else if (1 == o) {
var p;
if ((p = c.GuideMgr.getGuidePage(e[1])) && cc.isValid(p)) {
this.findingUI = !1;
this.checkScale(p);
this.setMask(this.getChildByPath(p.node, e[2]));
this.node.setSiblingIndex(this.node.parent.children.length - 1);
} else if (e[1] == this.last) {
this.findingUI = !1;
this.checkStopped();
this.nextGuide();
} else cc.log("can`t find ui, data is : " + e);
} else if (3 == o) {
var f = c.GuideMgr.getGuidePage(e[1]);
if (f) {
this.findingUI = !1;
this.scheduleOnce(function() {
var o = f.content.children;
e[2] - 1 < o.length && f.content.children[e[2] - 1].active ? t.setMask(f.content.children[e[2] - 1]) : t.scheduleOnce(function() {
t.index++;
t.nextGuide();
}, .2);
}, .1);
}
}
} else if (this.target && !cc.isValid(this.target) && this.index < this.controlAy.length && (1 == o || 3 == o || 5 == o)) {
this.nextGuide();
this.target = null;
}
u.LoginMgr.only || this.node.setSiblingIndex(h.LayerMgr.topLayer.children.length - 1);
};
e.prototype.checkScale = function() {};
e.prototype.setMask = function(t) {
var e = this;
this.checkStopped();
cc.director.once(cc.Director.EVENT_AFTER_DRAW, function() {
e.anim.setPosition(0, 0);
e.mask.active = !0;
var o = t.convertToWorldSpaceAR(cc.v2(0, 0)), i = cc.view.getVisibleSize(), n = cc.v3((o.x - i.width / 2) * e.scaleX, (o.y - i.height / 2) * e.scaleY);
if ("npc" == e.controlAy[e.index][1]) {
o = t.getPosition();
var r = h.LayerMgr.camera.node.getPosition();
n = cc.v3(o.x - r.x, o.y - r.y + 60);
}
e.mask.setPosition(n);
var a = 2 == e.controlAy[e.index][0] ? t.children[0] : t;
e.mask.setContentSize(a.width * a.scaleX, a.height * a.scaleY);
e.icon.setPosition(n);
e.icon.setContentSize(t.getContentSize());
var s = e.icon.convertToNodeSpaceAR(cc.v3(0, 0));
e.layer.setPosition(s);
e.target = t;
if (0 != e.textAy[e.index]) {
e.showText.string = p.getText(e.textAy[e.index]);
e.letTextInFrame();
} else e.showText.string = "";
});
};
e.prototype.setMapMask = function(t) {
var e = this;
this.checkStopped();
cc.director.once(cc.Director.EVENT_AFTER_DRAW, function() {
e.mask.active = !0;
var o = cc.view.getVisibleSize(), i = cc.v3(t.x - o.width / 2, t.y - o.height / 2);
e.mask.setPosition(i);
e.mask.setContentSize(70, 70);
var n = e.mask.convertToNodeSpaceAR(cc.v3(0, 0));
e.layer.setPosition(n);
e.icon.setPosition(i);
if (0 != e.textAy[e.index]) {
e.showText.string = p.getText(e.textAy[e.index]);
e.letTextInFrame();
} else e.showText.string = "";
e.icon.setContentSize(cc.size(0, 0));
});
};
e.prototype.checkStopped = function() {};
e.prototype.letTextInFrame = function() {
var t = this.showText.node, e = Math.abs(t.getPosition().y), o = this.showText.node.getContentSize(), i = cc.sys.getSafeAreaRect();
cc.log(i.width + "/" + i.height);
var n = cc.size(i.width - 20, i.height - 20), r = this.icon.convertToNodeSpaceAR(cc.v3(0 + o.width / 2, 0)).x, a = this.icon.convertToNodeSpaceAR(cc.v3(n.width - o.width / 2, 0)).x, s = this.icon.convertToNodeSpaceAR(cc.v3(0, n.height - o.height / 2)).y;
t.getPosition().x < r ? t.setPosition(cc.v3(r, e)) : t.getPosition().x > a ? t.setPosition(cc.v3(a, e)) : t.setPosition(cc.v3(0, e));
if (e > s) {
t.setPosition(cc.v3(t.getPosition().x, -e));
t.setAnchorPoint(.5, 1);
} else t.setAnchorPoint(.5, 0);
};
e.prototype.onClickHand = function() {
var t = this;
if (!(this.lockT > 0)) {
this.lockT = 1e3;
var e = setTimeout(function() {
clearTimeout(e);
t.lockT = 0;
}, 1e3);
cc.log("点击触发第" + this.index + "事件");
var o = this.controlAy[this.index], i = o[0];
if (0 == i) c.GuideMgr.getGuidePage("MiniMap<MapTouchHelper>").movePlayer(o[1], o[2]); else if (1 == i) if (this.target.func) {
var n = null;
this.target.getComponent(cc.Button) ? n = this.target.getComponent(cc.Button) : this.target.getComponent(cc.Toggle) && (n = this.target.getComponent(cc.Toggle));
n.interactable && this.target.emit("click", n);
} else this.target.getComponent(cc.Button) ? (r = this.target.getComponent(cc.Button).clickEvents[0]).emit([ r.target, r.customEventData ]) : cc.log("something is wrong here: --" + o + "--"); else if (2 == i) if ("npc" == o[1]) {
if (this.target.getComponent("HumanNpc")) {
this.target.convertToWorldSpaceAR(cc.v2(0, 0));
this.target.getComponent("HumanNpc").touchEnd();
}
} else c.GuideMgr.getGuidePage("scenecontent").movePlayer(cc.v2(parseInt(o[1]), parseInt(o[2]))); else if (3 == i) {
if (this.target.func) this.target.emit("click"); else if ("ItemCell" == this.target.name || "ItemCell1" == this.target.name) (l = this.target.getChildByName("eventNode")).emit("click"); else if (this.target.getComponent(cc.Button)) {
var r;
(r = this.target.getComponent(cc.Button).clickEvents[0]).emit([ r.target, r.customEventData ]);
}
} else if (5 == i) {
for (var s = h.LayerMgr.topLayer.children, l = null, p = 0; p < s.length; p++) "Alert4" != s[p].name && "Alert" != s[p].name && "RewardUI" != s[p].name && "ShowHurtUI" != s[p].name || (l = s[p]);
l && a.PopUpMgr.removePopUp(l);
}
this.last = o[1];
this.nextGuide();
}
};
e.prototype.nextGuide = function() {
c.GuideMgr.catching = !1;
this.icon.setPosition(0, 1200);
this.mask.active = !1;
var t = this.controlAy[this.index], e = t[0];
this.index++;
cc.log("下一个步骤：" + this.controlAy[this.index]);
if (this.index < this.controlAy.length) if (3 == e) {
e = (t = this.controlAy[this.index])[0];
if (t[1] == this.target.name) {
var o = this.getChildByPath(this.target, t[2]);
this.setMask(o);
} else {
cc.log("引导表有问题，对应字段是" + t[0] + "," + t[1] + "," + t[2] + "直接跳出咯");
this.startGuide();
}
} else if (1 == e) {
0 == (e = (t = this.controlAy[this.index])[0]) && (c.GuideMgr.mapLoading = !0);
this.startGuide();
} else this.startGuide(); else {
c.GuideMgr.reqCurrentGuideId(this.guideID);
a.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.getWorldPt = function(t, e) {
return h.LayerMgr.camera.getScreenToWorldPoint(t, e);
};
e.prototype.getChildByPath = function(t, e) {
for (var o = e.split("/"), i = 0; i < o.length; i++) if (!(t = t.getChildByName(o[i])) || !cc.isValid(t)) {
t = null;
cc.log("策划改下表，当前路径无效");
break;
}
return t;
};
e.prototype.onClick = function() {
a.PopUpMgr.removePopUp(this.node);
};
r([ g(cc.Node) ], e.prototype, "icon", void 0);
r([ g(cc.Node) ], e.prototype, "mask", void 0);
r([ g(cc.Label) ], e.prototype, "showText", void 0);
r([ g(cc.Node) ], e.prototype, "layer", void 0);
r([ g(cc.Node) ], e.prototype, "anim", void 0);
r([ g(cc.Node) ], e.prototype, "testNode", void 0);
return r([ d ], e);
}(l.UIComponent);
o.BeginGuideUI = m;
cc._RF.pop();
}, {
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/UIComponent": "UIComponent",
"../../mgrs/GSceneMgr": "GSceneMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../mgrs/LoginMgr": "LoginMgr",
"./GuideMgr": "GuideMgr"
} ],